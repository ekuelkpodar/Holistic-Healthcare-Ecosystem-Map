import type { ComponentType } from "react";
import ClaimsSim from "./ClaimsSim";
import EpidemicSim from "./EpidemicSim";
import InfrastructureCascadeSim from "./InfrastructureCascadeSim";
import NetworkPropagationSim from "./NetworkPropagationSim";
import PatientFlowSim from "./PatientFlowSim";
import SupplyChainSim from "./SupplyChainSim";

export interface SimulationEntry {
  /** Canonical id from data/registry.json. */
  id: string;
  slug: string;
  title: string;
  summary: string;
  /** "Stochastic (seeded)" or "Deterministic". */
  kind: string;
  component: ComponentType;
  /** Markdown explaining the maths / algorithm. */
  model: string;
  assumptions: string[];
  /** How to read the outputs. */
  interpretation: string[];
  limitations: string[];
  relatedLinks: { label: string; href: string }[];
}

const COMMON_LIMITATION =
  "All inputs and outputs are synthetic. The model has not been calibrated or validated against real data and must not be used for clinical, epidemiological, operational or financial decisions.";

export const SIMULATIONS: Record<string, SimulationEntry> = {
  "hospital-patient-flow": {
    id: "sim-hospital-patient-flow",
    slug: "hospital-patient-flow",
    title: "Hospital patient flow",
    summary: "An hourly stochastic queueing model of an emergency department feeding inpatient beds: see how arrivals, clinicians, beds and ED space interact and where the bottleneck forms.",
    kind: "Stochastic (seeded)",
    component: PatientFlowSim,
    model: `The model advances in **one-hour steps**. Each hour, in this order:

1. **Discharges.** Each occupied inpatient bed is freed with probability \`p = 1 − exp(−d/24)\`, where \`d\` is the daily discharge rate (mean length of stay \`1/d\` days).
2. **Arrivals.** \`A ~ Poisson(λ)\` patients arrive. Only as many as fit in the ED (capacity minus patients waiting and boarding) enter; the rest are counted as diverted.
3. **Assessment.** \`c\` clinicians each take \`τ\` hours per patient, so at most \`c/τ\` patients are assessed per hour (fractional capacity carries over to the next hour).
4. **Admission.** Each assessed patient needs a bed with probability \`a\` (binomial draw). Admitted patients *board* in the ED until a bed is free; the others go home.
5. **Placement.** Boarding patients move into free inpatient beds.

\`\`\`
discharges_t ~ Binomial(occupied, 1 − exp(−d/24))
arrivals_t   ~ Poisson(λ)
accepted_t   = min(arrivals_t, K − queue − boarding)        K = ED capacity
assessed_t   = min(queue, floor(capacity carried + c/τ))
admitted_t   ~ Binomial(assessed_t, a)
placed_t     = min(boarding, beds − occupied)
wait_t       ≈ queue_t / (c/τ)                               hours
\`\`\`

For intuition the page also reports the **offered load** from M/M/c queueing theory:

\`\`\`
ρ_ED   = λ / (c · μ)          with μ = 1/τ
ρ_beds = λ · a / (beds · d/24)
\`\`\`

\`ρ ≥ 1\` means demand exceeds capacity on average and the queue grows without bound; \`ρ\` just below 1 still gives long queues because arrivals are random. The M/M/c formula assumes exponential service times and an unlimited waiting room, so here it is **only an approximation**.

The **bottleneck** is identified from the run: *beds* if mean occupancy exceeds 90% and patients board during more than 20% of hours; *clinicians* if clinician utilisation exceeds 95% (or \`ρ_ED ≥ 1\`); *ED capacity* if neither is saturated but more than 2% of arrivals are diverted. If beds and clinicians are both saturated, the one with the larger \`ρ\` is reported.`,
    assumptions: [
      "Arrivals are Poisson with a constant hourly rate — no time-of-day, weekday or seasonal pattern.",
      "All patients are identical: one average treatment duration, one admission probability, no triage priorities.",
      "Clinician capacity is deterministic (c ÷ treatment duration per hour); inpatient discharge is memoryless.",
      "Boarding patients occupy ED space but no clinician time; patients never leave without being seen except by diversion on arrival.",
      "The run starts with beds occupied near the analytical steady state and an empty ED.",
    ],
    interpretation: [
      "Watch which curve saturates first. Boarding with beds near 100% means the inpatient side is the constraint; a growing ED queue with free beds points to clinicians.",
      "Compare ρ with 1. Above 1 the queue trend is upward for the whole run; slightly below 1 the queue is volatile and sensitive to the random seed.",
      "Change one input at a time — for example add clinicians while beds are the bottleneck — to see why relieving a non-bottleneck resource changes little.",
      "Re-run with different seeds: differences between runs show how much of a result is random variation rather than the effect of the input you changed.",
    ],
    limitations: [
      COMMON_LIMITATION,
      "Real departments have acuity mix, fast-track streams, shift patterns, diagnostics, transfers and discharge timing that dominate real performance and are absent here.",
      "The waiting-time figure is a rough queue ÷ capacity estimate, not a per-patient measurement.",
    ],
    relatedLinks: [
      { label: "Hospital operations intelligence", href: "/domains/hospital-operations-intelligence" },
      { label: "Multiscale view of health systems", href: "/multiscale" },
      { label: "Healthcare infrastructure", href: "/infrastructure" },
    ],
  },

  "disease-transmission": {
    id: "sim-disease-transmission",
    slug: "disease-transmission",
    title: "Infectious disease transmission",
    summary: "Deterministic SIR and SEIR compartmental models: explore how transmission, recovery and incubation rates and an intervention shape an epidemic curve.",
    kind: "Deterministic",
    component: EpidemicSim,
    model: `The population \`N\` is split into compartments whose sizes change according to ordinary differential equations.

**SIR**

\`\`\`
dS/dt = −β(t) · S · I / N
dI/dt =  β(t) · S · I / N − γ · I
dR/dt =  γ · I
\`\`\`

**SEIR** adds an Exposed compartment (infected but not yet infectious), left at rate \`σ\`:

\`\`\`
dS/dt = −β(t) · S · I / N
dE/dt =  β(t) · S · I / N − σ · E
dI/dt =  σ · E − γ · I
dR/dt =  γ · I
\`\`\`

The **intervention** reduces transmission from a chosen day \`t₀\`:

\`\`\`
β(t) = β                 for t <  t₀
β(t) = β · (1 − u)       for t ≥ t₀        u = intervention intensity
\`\`\`

Derived quantities:

\`\`\`
R₀         = β / γ
R_eff(t)   = (β(t) / γ) · S(t) / N
final size = N − S(end)
herd-immunity threshold = 1 − 1/R₀      (for R₀ > 1)
\`\`\`

The equations are integrated with the classical fourth-order **Runge–Kutta (RK4)** method using a step of 0.05 days, and reported once per day. Because the right-hand sides sum to zero, \`S + E + I + R = N\` is conserved.`,
    assumptions: [
      "Homogeneous mixing: every person is equally likely to contact every other person.",
      "Closed population: no births, deaths, migration or importation after day 0.",
      "No waning immunity and no reinfection — recovered people stay recovered.",
      "Constant rates: β, γ and σ do not vary by age, setting, season or behaviour (apart from the single intervention step).",
      "Deterministic and continuous: population counts are real numbers, so chance extinction of small outbreaks is not represented.",
    ],
    interpretation: [
      "R₀ above 1 means the outbreak can grow; the curve turns over when the effective R crosses 1, not when everyone has been infected.",
      "An intervention that leaves the effective R above 1 lowers and delays the peak (\"flattening\"); one that pushes it below 1 makes infections decline while it lasts.",
      "Switching SIR to SEIR with the same β and γ keeps R₀ and the final size the same but slows the epidemic — the latent period delays each generation.",
      "If transmission is still active at the end of the horizon, the reported final size is not final: extend the days simulated.",
    ],
    limitations: [
      COMMON_LIMITATION,
      "Real epidemics involve age and contact structure, superspreading, behaviour change, vaccination, variants, under-reporting and stochastic effects that this model omits.",
      "Parameter values here are arbitrary teaching values and do not describe any specific pathogen.",
    ],
    relatedLinks: [
      { label: "Public health intelligence", href: "/domains/public-health-intelligence" },
      { label: "Multiscale view of health systems", href: "/multiscale" },
      { label: "Hospital operations intelligence", href: "/domains/hospital-operations-intelligence" },
    ],
  },

  "supply-chain-disruption": {
    id: "sim-supply-chain-disruption",
    slug: "supply-chain-disruption",
    title: "Healthcare supply chain disruption",
    summary: "A three-echelon base-stock inventory model (manufacturer → distributor → hospital): interrupt supply and watch buffers drain, shortages appear and the chain recover.",
    kind: "Stochastic (seeded)",
    component: SupplyChainSim,
    model: `Three stock-holding echelons are simulated in **daily steps**. Each echelon \`e\` follows an **order-up-to (base-stock) policy** with level

\`\`\`
S_e = d · (L_e + 1 + s)
\`\`\`

where \`d\` is mean daily demand, \`L_e\` the lead time into that echelon (days), the \`+1\` covers the daily review period and \`s\` is the safety stock in days.

Each day:

\`\`\`
1. Receive   on_hand_e += shipments due today
2. Demand    D_t ~ Poisson(d)
             served_t = min(D_t, on_hand_hospital);   unmet_t = D_t − served_t   (lost, not backordered)
3. Order     want_e = max(0, S_e − (on_hand_e + in_transit_e))
             shipped = min(want_e, on_hand_upstream)   → arrives after L_e days
4. Produce   production_t = min(want_manufacturer, capacity_t)   → finished after L_M days
             capacity_t = 0                         during the interruption window
             capacity_t = C · availability%          otherwise
\`\`\`

Outputs:

\`\`\`
fill rate        = Σ served / Σ demand
time to recover  = (last affected day + 1) − interruption end day
\`\`\`

A day is *affected* when hospital stock is below 80% of — or unmet demand is above — the value in a **counterfactual run with the same random seed and no interruption**. Using the same seed gives both runs identical demand, so the comparison isolates the effect of the interruption.`,
    assumptions: [
      "A single product, a single hospital and one supplier per echelon — no substitution, allocation rules or alternative sources.",
      "Daily review; an upstream echelon ships whatever it has and the unfilled remainder is simply re-requested the next day.",
      "Unmet hospital demand is lost (counted as shortage) rather than backordered.",
      "Lead times are fixed; demand is Poisson with a constant mean (no panic buying or demand surge during the disruption).",
      "The interruption stops manufacturer output entirely for its duration; supplier availability scales capacity at all other times.",
    ],
    interpretation: [
      "Note the delay between the start of the interruption and the first hospital shortage: buffers and in-transit stock absorb the shock in upstream-to-downstream order.",
      "Recovery typically takes longer than the interruption because each echelon must refill through its lead time and production capacity is finite.",
      "Raising safety stock trades holding cost (not modelled) for resilience; raising production capacity mainly shortens recovery.",
      "If supplier availability pushes effective capacity below mean demand, the shortage is structural and no amount of safety stock prevents it — it only delays it.",
    ],
    limitations: [
      COMMON_LIMITATION,
      "Real medical supply chains have many products and suppliers, allocation and rationing, expiry, substitution, group purchasing and regulatory constraints not represented here.",
      "Behavioural effects such as hoarding and order inflation (the bullwhip effect) are deliberately excluded.",
    ],
    relatedLinks: [
      { label: "Healthcare supply chain", href: "/domains/healthcare-supply-chain" },
      { label: "Healthcare infrastructure", href: "/infrastructure" },
      { label: "Hospital operations intelligence", href: "/domains/hospital-operations-intelligence" },
    ],
  },

  "claims-cash-flow": {
    id: "sim-claims-cash-flow",
    slug: "claims-cash-flow",
    title: "Healthcare financial workflow",
    summary: "A synthetic claims cohort simulation: follow daily claims through clearinghouse edits, adjudication, denial rework and payment to see cash lag, write-offs and rework burden.",
    kind: "Stochastic (seeded)",
    component: ClaimsSim,
    model: `Each day a cohort of \`n\` claims worth \`v\` synthetic credits each is submitted and followed through a fixed pathway:

\`\`\`
submitted ──(1 − r)──────────────► adjudication after T days
          └─ r: rejected ─ fix (3 days) ─► adjudication after 3 + T days

adjudication ──(1 − d)──► PAID
             └─ d: denied ─ rework/appeal ─ decision after T more days
                                 ├─ a      ──► PAID
                                 └─ 1 − a  ──► WRITTEN OFF
\`\`\`

\`r\` = clearinghouse rejection probability, \`d\` = denial probability, \`a\` = appeal success probability, \`T\` = payment delay. Counts at each branch are binomial draws from the seeded generator:

\`\`\`
rejected_t  ~ Binomial(n, r)
denied_t    ~ Binomial(claims adjudicated on day t, d)
overturned  ~ Binomial(appeals decided on day t, a)
\`\`\`

Daily accounting:

\`\`\`
billed_t      = billed_(t−1) + n · v
collected_t   = collected_(t−1) + (paid on first pass + overturned) · v
written_off_t = written_off_(t−1) + (appeals lost) · v
A/R_t         = billed_t − collected_t − written_off_t
days in A/R_t = A/R_t / (n · v)              (simplified: outstanding ÷ average daily billing)
rework cost   = denied claims · cost per denied claim
\`\`\`

Long-run expectations, shown for comparison:

\`\`\`
expected yield            = (1 − d) + d · a
expected first-pass rate  = (1 − r) · (1 − d)
expected days to resolve  = 3r + T + d · T
\`\`\``,
    assumptions: [
      "Every claim has the same amount and is paid in full when paid — no contractual adjustments, partial payments or patient responsibility.",
      "One payer with a single fixed payment delay; one round of appeal; every denial is worked.",
      "Clearinghouse rejections are always corrected (fixed 3-day turnaround) and are no more or less likely to be denied later.",
      "Probabilities are constant over time and independent between claims.",
      "Rework cost is charged per denied claim; rejections add delay and are counted as rework touches without a cost.",
    ],
    interpretation: [
      "The gap between the billed and collected curves is accounts receivable. It opens during the first payment-delay period and then stays roughly constant in steady state.",
      "Days in A/R settles near the average time a claim takes to resolve, so it is driven by payment delay and by how many claims take the slow denial path.",
      "The collection rate within the horizon is lower than the long-run expected yield because recent claims are still in process.",
      "Lowering the denial probability improves three things at once: faster cash, fewer write-offs and lower rework cost.",
    ],
    limitations: [
      COMMON_LIMITATION,
      "Real revenue cycles involve multiple payers and contracts, coding and prior-authorisation rules, timely-filing limits, underpayments, patient billing and staffing limits on rework.",
      "The currency is synthetic and the probabilities are illustrative, not benchmarks.",
    ],
    relatedLinks: [
      { label: "Revenue cycle management", href: "/domains/revenue-cycle-management" },
      { label: "Insurance claims lifecycle workflow", href: "/workflows/insurance-claims-lifecycle" },
      { label: "Healthcare economics", href: "/economics" },
    ],
  },

  "network-propagation": {
    id: "sim-network-propagation",
    slug: "network-propagation",
    title: "Biological network propagation",
    summary: "Random walk with restart on a synthetic gene/protein interaction network: perturb seed nodes and watch the signal spread, step by step, to network neighbours.",
    kind: "Deterministic walk on a seeded random network",
    component: NetworkPropagationSim,
    model: `**Network.** A synthetic scale-free-like network is generated with a seeded Barabási–Albert-style process: start from a complete graph on \`m + 1\` nodes, then add nodes one at a time, each attaching to \`m\` distinct existing nodes chosen with probability proportional to their degree. Nodes are labelled \`G01, G02, …\` — placeholders, **not real genes or proteins**. They are drawn on a circle in index order.

**Propagation.** Random walk with restart (RWR) repeatedly spreads each node's score equally to its neighbours, while returning a fraction \`r\` of the score to the seed nodes:

\`\`\`
p_(t+1) = (1 − r) · W · p_t + r · p_0
\`\`\`

- \`p_0\` puts equal probability on each seed node and zero elsewhere.
- \`W\` is the **column-normalised adjacency matrix**: \`W[i][j] = A[i][j] / degree(j)\`.
- \`r\` is the restart probability.

Because every column of \`W\` sums to 1, the scores always sum to 1. Iteration stops when

\`\`\`
‖p_(t+1) − p_t‖₁ < 10⁻⁶      (or after 300 iterations)
\`\`\`

The error shrinks by at least a factor \`(1 − r)\` per iteration, so convergence is guaranteed and faster for larger \`r\`. The limit has the closed form

\`\`\`
p_∞ = r · (I − (1 − r) · W)⁻¹ · p_0
\`\`\``,
    assumptions: [
      "The network is undirected and unweighted: every interaction is equally strong and equally reliable.",
      "The topology is random (preferential attachment) and has no biological meaning.",
      "All seed nodes carry equal weight.",
      "Proximity in the network is taken as the only source of relevance — there is no direction of effect, no tissue or context specificity.",
    ],
    interpretation: [
      "A high score means a node is close to the seeds through many short paths. Step through the first few iterations to watch the signal move outwards one hop at a time.",
      "Hubs collect score from many neighbours regardless of the seeds — compare a node's score with its degree before reading anything into it.",
      "Lowering the restart probability spreads the signal further and flattens the ranking; raising it keeps the ranking local to the seeds.",
      "Increasing connectivity shortens paths, so the signal reaches more of the network and individual non-seed scores shrink.",
    ],
    limitations: [
      COMMON_LIMITATION,
      "This is not a clinically validated disease model: node labels are placeholders and scores are not gene–disease associations.",
      "Real interactomes are incomplete, noisy and biased towards well-studied proteins; real analyses need degree-aware normalisation, statistical testing and experimental validation.",
    ],
    relatedLinks: [
      { label: "Systems biology and network medicine", href: "/domains/systems-biology-and-network-medicine" },
      { label: "Multiscale view of health systems", href: "/multiscale" },
      { label: "Knowledge graph", href: "/knowledge-graph" },
    ],
  },

  "infrastructure-cascade": {
    id: "sim-infrastructure-cascade",
    slug: "infrastructure-cascade",
    title: "Healthcare infrastructure cascade",
    summary: "A synthetic dependency graph of four hospitals and the services they rely on: interrupt one service and follow the failure as it propagates and recovers.",
    kind: "Deterministic",
    component: InfrastructureCascadeSim,
    model: `**Graph.** Six infrastructure services (grid power, water, telecom, transport, cloud / EHR hosting, supplier depot), four backup generators and four synthetic hospitals ("Hospital A–D") are linked by *depends-on* edges. Each edge has a severity: losing the dependency eventually takes the dependent node **Down**, or only **Degrades** it. A hospital's power dependency is met by the grid **or** its own generator.

**States.** Every node is Operating (capacity 100%), Degraded (50%) or Down (0%). Time advances in **one-hour steps**; each node's next state is computed from its dependencies' states in the previous hour, so a failure travels one hop per hour.

\`\`\`
interrupted service:  Down for t in [6, 6 + outage)

for every other node, each hour:
  unavailable = number of dependencies that are Down
  partial     = number of dependencies that are Degraded

  if unavailable + partial > 0:
      if backup_hours_left > 0:   stay Operating; backup_hours_left −= 1
      else if a "Down"-severity dependency is unavailable
              or unavailable ≥ 3:  state = Down
      else:                        state = Degraded
  else (all dependencies restored):
      after recovery_delay consecutive hours → Operating, backup refilled
\`\`\`

\`backup_hours_left\` starts at the **redundancy level** (hours of local backup coverage).

**Generators.** Each hospital's generator holds \`fuel × factor\` hours (factors 1, 0.5, 1.5 and 0.25 for Hospitals A–D). It burns one hour of fuel per hour while the grid is down, unless the supplier depot and transport are both operating (fuel deliveries keep the tank level). At zero fuel it is Down. After the grid returns it is refuelled once deliveries have been available for the recovery delay.

**Resilience metrics.**

\`\`\`
capacity(t)   = mean hospital capacity at hour t                     (%)
peak impact   = 100 − min_t capacity(t)
area under the degraded curve = Σ_t Σ_hospitals (1 − capacity_h(t))   (hospital-hours lost)
time to full recovery = first hour after which all nodes stay Operating − outage start
\`\`\``,
    assumptions: [
      "The graph, its edges and their severities are invented for teaching; they do not describe any real facility, utility or region.",
      "States are coarse (three levels) and transitions are deterministic and synchronous.",
      "Every non-generator node has the same hours of local backup, and the backup covers any combination of missing dependencies.",
      "Exactly one service is interrupted, once; repair of that service takes exactly the outage duration.",
      "Hospitals differ only in generator fuel and in whether they depend on hosted records (Hospital D keeps records on site).",
    ],
    interpretation: [
      "Compare when the outage starts with when hospitals first lose capacity — the gap is the time bought by generator fuel and local redundancy.",
      "Peak impact tells you how bad it gets; the area under the degraded curve tells you how much service is lost in total; time to full recovery shows the length of the tail.",
      "Interrupting a service near the top of the graph (grid power) reaches more nodes than interrupting a leaf service, because other services depend on it.",
      "Redundancy longer than the outage plus restart time prevents the cascade entirely; shorter redundancy only delays it. Recovery delay accumulates along dependency chains.",
    ],
    limitations: [
      COMMON_LIMITATION,
      "Real infrastructure failures are probabilistic and partial, involve repair logistics, load shedding, manual workarounds and mutual aid, and depend on site-specific engineering.",
      "The model is deliberately generic: it is not a vulnerability assessment and reveals nothing about real systems.",
    ],
    relatedLinks: [
      { label: "Healthcare infrastructure", href: "/infrastructure" },
      { label: "Healthcare supply chain", href: "/domains/healthcare-supply-chain" },
      { label: "Hospital operations intelligence", href: "/domains/hospital-operations-intelligence" },
      { label: "Multiscale view of health systems", href: "/multiscale" },
    ],
  },
};

/** Display order for the index page. */
export const SIMULATION_SLUGS = [
  "hospital-patient-flow", "disease-transmission", "supply-chain-disruption",
  "claims-cash-flow", "network-propagation", "infrastructure-cascade",
] as const;
