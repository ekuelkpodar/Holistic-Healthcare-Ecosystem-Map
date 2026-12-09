# Simulation models

The Simulation Lab (`/simulations`) contains six small models. **All of them are synthetic and educational.**
They use invented parameters and textbook simplifications, have not been calibrated or validated against real
data, and must never be presented or used as clinical, epidemiological, operational or financial forecasting tools.

## Architecture

| Piece | Path |
|---|---|
| Seeded PRNG and samplers | `lib/simulations/rng.ts` |
| Pure model functions | `lib/simulations/<model>.ts` |
| Client UI (controls, charts, tables) | `components/simulations/*Sim.tsx`, shared parts in `shared.tsx` |
| Titles, model write-ups, assumptions, limitations, links | `components/simulations/registry.tsx` |
| Pages | `app/simulations/page.tsx`, `app/simulations/[slug]/page.tsx` |
| Tests | `tests/unit/simulations.test.ts` |

Conventions shared by every model:

- Each model exports a **Zod schema** with bounds and defaults, a `<name>Defaults` object and `run(params)`.
- `run` is **pure and deterministic**: the same parameters (including `seed`) always give identical output.
- `run` validates with `schema.parse`. Missing fields take defaults; `NaN`, infinite, out-of-range or non-integer
  values throw a `ZodError`. Two documented cases are clamped instead: epidemic `initialInfected` is capped at the
  population, and out-of-range network seed nodes are dropped (falling back to node 0).
- Every loop is bounded by schema maxima (days, hours, iterations, node counts).
- Randomness comes from **mulberry32** (32-bit state). Samplers: `poisson` (Knuth's method for λ < 30, rounded
  normal approximation above), `binomial` (exact Bernoulli sum up to 5,000 trials, normal approximation above),
  `exponential`, `bernoulli`, `normal` (Box–Muller).
- The UI keeps inputs inside schema bounds; if validation still fails it shows the default scenario with a notice.

| Slug | Registry id | Type | Time step |
|---|---|---|---|
| `hospital-patient-flow` | `sim-hospital-patient-flow` | Stochastic | 1 hour |
| `disease-transmission` | `sim-disease-transmission` | Deterministic ODE | RK4, 0.05 day |
| `supply-chain-disruption` | `sim-supply-chain-disruption` | Stochastic | 1 day |
| `claims-cash-flow` | `sim-claims-cash-flow` | Stochastic | 1 day |
| `network-propagation` | `sim-network-propagation` | Deterministic walk on a seeded random graph | 1 iteration |
| `infrastructure-cascade` | `sim-infrastructure-cascade` | Deterministic | 1 hour |

---

## A. Hospital patient flow (`patient-flow.ts`)

Discrete-time stochastic queueing model of an emergency department (ED) feeding inpatient beds.

**Parameters:** arrival rate λ (per hour), clinicians c, average treatment duration τ (hours), ED capacity K,
beds B, discharge rate d (fraction of inpatients per day), admitted fraction a, days, seed.

**Hourly update, in order:**

```
discharges_t ~ Binomial(occupied, 1 − exp(−d/24))
arrivals_t   ~ Poisson(λ)
accepted_t   = min(arrivals_t, K − queue − boarding);  diverted_t = arrivals_t − accepted_t
slots_t      = floor(carry + c/τ);  carry keeps only the fractional remainder
assessed_t   = min(queue, slots_t)
admitted_t   ~ Binomial(assessed_t, a)          → boarding
placed_t     = min(boarding, B − occupied)      → occupied
```

**Outputs:**

```
wait_t               = queue_t / (c/τ)                     estimated hours to be seen
bed occupancy_t      = occupied_t / B
clinician util_t     = assessed_t / slots_t
ρ_ED                 = λ / (c·μ),  μ = 1/τ                 M/M/c offered load (approximation)
ρ_beds               = λ·a / (B·d/24)
```

Initial state: `occupied = min(B, round(λ·a / (d/24)))`, empty ED.

**Bottleneck rule:** *beds* if mean occupancy > 90% and boarding occurs in > 20% of hours; *clinicians* if mean
clinician utilisation > 95% or ρ_ED ≥ 1; if both, the larger ρ; otherwise *ED capacity* if > 2% of arrivals are
diverted; otherwise *none*.

**Assumptions:** constant-rate Poisson arrivals; identical patients; deterministic clinician throughput;
memoryless inpatient discharge (mean length of stay 1/d days); boarders use ED space but no clinician time;
no patients leave without being seen.

**Limitations:** no acuity mix, triage, time-of-day patterns, shifts, diagnostics or transfers. The M/M/c ρ assumes
exponential service and an infinite waiting room, so it is intuition only. Waiting time is an aggregate estimate.

---

## B. Infectious disease transmission (`epidemic.ts`)

Deterministic SIR / SEIR compartmental model.

```
SIR:   dS/dt = −β(t)·S·I/N        dI/dt = β(t)·S·I/N − γ·I        dR/dt = γ·I
SEIR:  dS/dt = −β(t)·S·I/N        dE/dt = β(t)·S·I/N − σ·E
       dI/dt = σ·E − γ·I          dR/dt = γ·I

β(t) = β                for t <  t₀
β(t) = β·(1 − u)        for t ≥ t₀          u = intervention intensity, t₀ = start day

R₀ = β/γ      R_eff(t) = (β(t)/γ)·S(t)/N      final size = N − S(end)
herd-immunity threshold = 1 − 1/R₀  (R₀ > 1)
```

Initial state `S = N − I₀, E = 0, I = I₀, R = 0`. Integrated with classical RK4, 20 sub-steps per day
(`dt = 0.05`), β held constant within a day; values are floored at zero. `S + E + I + R = N` is conserved
(tested), `S` is non-increasing (tested), and for SIR the final size matches `z = 1 − exp(−R₀·z)` (tested).

**Assumptions:** homogeneous mixing; closed population; no waning immunity or reinfection; constant rates;
deterministic continuous populations.

**Limitations:** no age or contact structure, stochastic extinction, superspreading, behaviour change, vaccination,
variants or reporting effects. Default parameter values describe no real pathogen.

---

## C. Healthcare supply chain disruption (`supply-chain.ts`)

Three echelons — manufacturer (M) → distributor (D) → hospital (H) — each with an order-up-to policy.

```
S_e = round(d·(L_e + 1 + s))       d = mean demand, L_e = lead time into e, s = safety days
initial: one day of demand in every pipeline slot; on_hand_e = S_e − d·L_e
```

**Daily update:**

```
1. on_hand_e += pipeline_e due today                         (all echelons)
2. D_t ~ Poisson(d);  served = min(D_t, on_hand_H);  unmet = D_t − served     (lost sales)
3. want_H = max(0, S_H − on_hand_H − in_transit_H);  ship min(want_H, on_hand_D), arrives in L_H days
   want_D = max(0, S_D − on_hand_D − in_transit_D);  ship min(want_D, on_hand_M), arrives in L_D days
4. production = min(max(0, S_M − on_hand_M − WIP_M), capacity_t), finished in L_M days
   capacity_t = 0 in the interruption window, else floor(C · availability/100)
```

**Outputs:** inventory per echelon, daily and cumulative unmet demand, `fill rate = Σserved / Σdemand`,
stock-out days, and time to recover.

**Time to recover** uses a counterfactual run with the same seed and no interruption (the RNG is consumed only by
demand, so both runs see identical demand). A day is *affected* if `unmet > unmet_cf` or
`hospital < 0.8·hospital_cf`. `time to recover = last affected day + 1 − interruption end day`; `0` if no affected
day follows the interruption end; `null` if the last day of the horizon is still affected (or there is no
interruption).

**Assumptions:** single product, single source per echelon; daily review; no backorders (unfilled orders are
re-requested next day); fixed lead times; stationary Poisson demand; interruption halts production completely.

**Limitations:** no substitution, allocation, expiry, multi-sourcing, costs, or behavioural effects (hoarding,
bullwhip). Inventory can never go negative by construction (tested).

---

## D. Healthcare financial workflow (`claims.ts`)

Daily cohorts of `n` claims of `v` synthetic credits each.

```
day t:      rejected ~ Binomial(n, r)
            n − rejected  → adjudicated on day t + T
            rejected      → corrected, adjudicated on day t + 3 + T
adjudication (due claims):  denied ~ Binomial(due, d);  due − denied are PAID
denied      → rework/appeal, decided T days later:  won ~ Binomial(appeals, a) PAID;  rest WRITTEN OFF
```

```
billed_t      = t·n·v
collected_t   = Σ paid·v
written_off_t = Σ lost appeals·v
A/R_t         = billed_t − collected_t − written_off_t
days in A/R_t = A/R_t / (n·v)
rework cost   = denied·c_rework;   rework touches = rejected + denied

expected yield           = (1 − d) + d·a
expected first-pass rate = (1 − r)(1 − d)
expected days to resolve = 3r + T + d·T
```

Events scheduled beyond the horizon remain outstanding A/R.

**Assumptions:** identical claim amounts paid in full; one payer and one fixed delay `T`; a single appeal round;
every rejection is fixed and every denial is worked; constant independent probabilities.

**Limitations:** no contractual adjustments, partial or patient payments, payer mix, timely-filing limits,
underpayments or rework staffing constraints. "Days in A/R" is a simplification of the usual metric.
Currency and probabilities are synthetic, not benchmarks.

---

## E. Biological network propagation (`network-propagation.ts`)

**Network generator (seeded, Barabási–Albert-style).** Start with a complete graph on `m + 1` nodes. Each new node
attaches to `m` distinct existing nodes sampled proportionally to degree (sampling from a list containing each node
once per incident edge; at most `20m` attempts, then a deterministic fill). The graph is simple and connected, with
`m(m+1)/2 + (n − m − 1)·m` edges. Nodes are labelled `G01…` and laid out on a circle. **They are not real genes.**

**Random walk with restart.**

```
p_(t+1) = (1 − r)·W·p_t + r·p_0
W[i][j] = A[i][j] / degree(j)            (column-normalised adjacency)
p_0[i]  = 1/|seeds| for seed nodes, else 0
stop when ‖p_(t+1) − p_t‖₁ < tolerance (default 1e−6) or after maxIterations (default 300, max 500)
closed form:  p_∞ = r·(I − (1 − r)·W)⁻¹·p_0
```

`Σp = 1` at every iteration, and the L1 change contracts by at least `(1 − r)` per step (both tested). All
intermediate vectors are returned so the UI can step through the walk.

**Assumptions:** undirected, unweighted edges; random topology with no biological meaning; equal seed weights;
network proximity as the only notion of relevance.

**Limitations:** not a clinically validated disease model. Scores are degree-biased (hubs score highly for any seed
set); real interactomes are incomplete and study-biased; real use needs normalisation, statistics and validation.

---

## F. Healthcare infrastructure cascade (`infrastructure-cascade.ts`)

**Synthetic graph (14 nodes).** `A ← B` means "A depends on B"; `(down)` / `(degraded)` is the severity.

```
grid       (no dependencies)
water      ← grid (down)
telecom    ← grid (down)
transport  ← telecom (degraded)
cloud      ← grid (down), telecom (down)
depot      ← grid (degraded), telecom (degraded), transport (down)
Hospital X ← [grid OR Generator X] (down), water, telecom, cloud*, depot, transport (all degraded)
             * Hospital D has no cloud dependency
Generator fuel factors: A 1.0, B 0.5, C 1.5, D 0.25 (× reference fuel hours, minimum 1 hour)
```

**States:** Operating (capacity 1), Degraded (0.5), Down (0). Synchronous hourly update from the previous hour's
states; outage window `[6, 6 + outage)`.

```
target in window:  Down

generator:   if grid not Operating:
                 fuel −= 1 unless depot and transport are both Operating
             else if fuel < full and depot, transport Operating:
                 after recovery_delay hours → fuel = full
             state = Operating if fuel > 0 else Down

other node:  a dependency group is as available as its best member
             unavailable = #groups Down;  partial = #groups Degraded
             if unavailable + partial > 0:
                 if buffer > 0:  buffer −= 1; Operating
                 else: Down if (a down-severity group is unavailable or unavailable ≥ 3) else Degraded
             else:
                 if already Operating: buffer = redundancy
                 else: after recovery_delay consecutive hours → Operating, buffer = redundancy
```

`buffer` starts at the redundancy level (hours of local backup coverage). The horizon is
`max(48, 6 + outage + 6·(recovery_delay + 1) + 24)` hours (at most 348).

**Metrics:**

```
capacity(t)  = mean hospital capacity (%)
peak impact  = 100 − min_t capacity(t)
area under the degraded curve = Σ_t Σ_hospitals (1 − capacity_h(t))        hospital-hours
time to full recovery = (last hour with any impaired node + 1) − 6;  null if impaired at the horizon
nodes affected = nodes that were ever not Operating
```

Note that the interrupted service itself restarts `recovery_delay` hours after its window ends, so effective
downtime is slightly longer than the outage duration.

**Assumptions:** invented topology and severities; three coarse states; deterministic, synchronous transitions;
uniform backup hours that cover any missing dependency; a single interruption.

**Limitations:** generic and educational only — it describes no real facility or network and is not a vulnerability
assessment. Real failures are partial and probabilistic and involve repair logistics, load shedding, manual
workarounds and mutual aid. Tests check that more redundancy never increases nodes affected, peak impact or area.

---

## Charts and accessibility

- Recharts is imported only in client components (`components/simulations/shared.tsx`).
- Every chart has a text summary computed from the output, a legend, and a collapsed data table.
- Series are distinguished by dash pattern as well as colour. Colours come from the theme tokens in
  `app/globals.css` (`--blue`, `--amber`, `--purple`, `--accent`, `--rose`). Some token pairs are close under
  colour-vision deficiency (notably `--accent` vs `--rose` in the dark theme), which is why dash patterns and
  legend labels naming the pattern are mandatory; no chart uses two y-axes.
- SVG node states are shown with a text label, glyph and border style in addition to colour.
- Controls pair a labelled number input with a range slider; key results are in `aria-live` regions.

## Running the tests

```
npx vitest run tests/unit/simulations.test.ts
```
