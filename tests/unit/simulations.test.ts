import { describe, expect, it } from "vitest";
import { binomial, mulberry32, poisson } from "../../lib/simulations/rng";
import * as patientFlow from "../../lib/simulations/patient-flow";
import * as epidemic from "../../lib/simulations/epidemic";
import * as supplyChain from "../../lib/simulations/supply-chain";
import * as claims from "../../lib/simulations/claims";
import * as network from "../../lib/simulations/network-propagation";
import * as cascade from "../../lib/simulations/infrastructure-cascade";

describe("rng", () => {
  it("is deterministic for a seed and differs across seeds", () => {
    const a = mulberry32(123), b = mulberry32(123), c = mulberry32(124);
    const xs = Array.from({ length: 20 }, () => a());
    expect(Array.from({ length: 20 }, () => b())).toEqual(xs);
    expect(Array.from({ length: 20 }, () => c())).not.toEqual(xs);
    expect(xs.every((x) => x >= 0 && x < 1)).toBe(true);
  });
  it("poisson and binomial have roughly the right mean and stay bounded", () => {
    const rng = mulberry32(1);
    let sp = 0, sb = 0;
    const n = 20000;
    for (let i = 0; i < n; i += 1) { sp += poisson(rng, 4); const k = binomial(rng, 10, 0.3); expect(k).toBeLessThanOrEqual(10); sb += k; }
    expect(sp / n).toBeCloseTo(4, 1);
    expect(sb / n).toBeCloseTo(3, 1);
    expect(poisson(rng, NaN)).toBe(0);
    expect(poisson(rng, -1)).toBe(0);
    expect(poisson(rng, 500)).toBeGreaterThan(300);
  });
});

describe("determinism", () => {
  it("same params and seed give identical output", () => {
    expect(patientFlow.run({ seed: 5 })).toEqual(patientFlow.run({ seed: 5 }));
    expect(supplyChain.run({ seed: 5 })).toEqual(supplyChain.run({ seed: 5 }));
    expect(claims.run({ seed: 5 })).toEqual(claims.run({ seed: 5 }));
    expect(network.run({ seed: 5 })).toEqual(network.run({ seed: 5 }));
    expect(epidemic.run()).toEqual(epidemic.run());
    expect(cascade.run()).toEqual(cascade.run());
  });
  it("a different seed changes stochastic output", () => {
    expect(patientFlow.run({ seed: 1 }).series).not.toEqual(patientFlow.run({ seed: 2 }).series);
    expect(supplyChain.run({ seed: 1 }).series).not.toEqual(supplyChain.run({ seed: 2 }).series);
    expect(claims.run({ seed: 1 }).series).not.toEqual(claims.run({ seed: 2 }).series);
    expect(network.run({ seed: 1 }).network.edges).not.toEqual(network.run({ seed: 2 }).network.edges);
  });
});

describe("input validation", () => {
  it("rejects NaN, out-of-range and non-integer values", () => {
    expect(() => patientFlow.run({ arrivalRate: NaN })).toThrow();
    expect(() => patientFlow.run({ beds: 0 })).toThrow();
    expect(() => patientFlow.run({ days: 100000 })).toThrow();
    expect(() => patientFlow.run({ clinicians: 2.5 })).toThrow();
    expect(() => epidemic.run({ gamma: 0 })).toThrow();
    expect(() => epidemic.run({ beta: -1 })).toThrow();
    expect(() => epidemic.run({ days: Infinity })).toThrow();
    expect(() => epidemic.run({ model: "SIS" as never })).toThrow();
    expect(() => supplyChain.run({ leadTimeHospital: 0 })).toThrow();
    expect(() => supplyChain.run({ supplierAvailabilityPct: 150 })).toThrow();
    expect(() => claims.run({ denialProbability: 1.2 })).toThrow();
    expect(() => claims.run({ claimsPerDay: NaN })).toThrow();
    expect(() => network.run({ restartProbability: 0 })).toThrow();
    expect(() => network.run({ nodes: 5000 })).toThrow();
    expect(() => cascade.run({ outageHours: -3 })).toThrow();
    expect(() => cascade.run({ target: "moon" as never })).toThrow();
  });
  it("clamps where documented", () => {
    const e = epidemic.run({ population: 100, initialInfected: 5000 });
    expect(e.params.initialInfected).toBe(100);
    expect(e.series[0].S).toBe(0);
    const n = network.run({ nodes: 10, seedNodes: [3, 3, 40] });
    expect(n.seedNodes).toEqual([3]);
    expect(network.run({ nodes: 10, seedNodes: [50] }).seedNodes).toEqual([0]);
  });
});

describe("patient flow", () => {
  it("keeps all state within physical bounds", () => {
    const r = patientFlow.run({ arrivalRate: 12, beds: 40, edCapacity: 30, days: 20 });
    expect(r.series).toHaveLength(20 * 24);
    for (const p of r.series) {
      expect(p.queue).toBeGreaterThanOrEqual(0);
      expect(p.boarding).toBeGreaterThanOrEqual(0);
      expect(p.queue + p.boarding).toBeLessThanOrEqual(30);
      expect(p.occupiedBeds).toBeGreaterThanOrEqual(0);
      expect(p.occupiedBeds).toBeLessThanOrEqual(40);
    }
    expect(r.summary.totalArrivals).toBe(r.summary.totalAssessed + r.summary.totalDiverted + r.summary.finalQueue);
  });
  it("queue grows when the arrival rate exceeds clinician capacity", () => {
    const r = patientFlow.run({ arrivalRate: 12, clinicians: 2, treatmentHours: 1, edCapacity: 500, admitFraction: 0, days: 2 });
    expect(r.summary.rhoClinicians).toBe(6);
    expect(r.series[47].queue).toBeGreaterThan(r.series[11].queue);
    expect(r.series[47].queue).toBeGreaterThan(300);
    expect(r.summary.bottleneck).toBe("clinicians");
  });
  it("identifies beds as the bottleneck when beds are scarce", () => {
    const r = patientFlow.run({ beds: 30 });
    expect(r.summary.bottleneck).toBe("beds");
    expect(r.summary.peakBoarding).toBeGreaterThan(0);
  });
  it("reports no bottleneck with ample resources", () => {
    const r = patientFlow.run({ arrivalRate: 2, beds: 500, clinicians: 20, edCapacity: 200 });
    expect(r.summary.bottleneck).toBe("none");
    expect(r.summary.totalDiverted).toBe(0);
  });
});

describe("epidemic", () => {
  for (const model of ["SIR", "SEIR"] as const) {
    it(`${model} conserves population, S is non-increasing, compartments non-negative`, () => {
      const r = epidemic.run({ model, interventionIntensity: 0.4, interventionStartDay: 20 });
      const N = r.params.population;
      let prevS = Infinity, prevR = -Infinity;
      for (const p of r.series) {
        expect(p.S + p.E + p.I + p.R).toBeCloseTo(N, 4);
        expect(p.S).toBeLessThanOrEqual(prevS + 1e-9);
        expect(p.R).toBeGreaterThanOrEqual(prevR - 1e-9);
        for (const v of [p.S, p.E, p.I, p.R]) expect(v).toBeGreaterThanOrEqual(0);
        prevS = p.S; prevR = p.R;
      }
    });
  }
  it("computes R0 and matches the SIR final-size relation", () => {
    const r = epidemic.run({ beta: 0.3, gamma: 0.1, days: 730, initialInfected: 1, population: 1_000_000 });
    expect(r.summary.r0).toBeCloseTo(3, 10);
    // Final size z solves z = 1 - exp(-R0 z); for R0 = 3, z ≈ 0.9405.
    expect(r.summary.attackRatePct / 100).toBeCloseTo(0.9405, 3);
    expect(r.summary.herdImmunityThresholdPct).toBeCloseTo(66.667, 2);
  });
  it("does not take off when R0 < 1, and interventions reduce the peak", () => {
    const sub = epidemic.run({ beta: 0.05, gamma: 0.1 });
    expect(sub.summary.peakDay).toBe(0);
    expect(sub.summary.attackRatePct).toBeLessThan(0.1);
    const base = epidemic.run();
    const mitigated = epidemic.run({ interventionIntensity: 0.5, interventionStartDay: 10 });
    expect(mitigated.summary.peakInfections).toBeLessThan(base.summary.peakInfections);
    expect(mitigated.summary.finalSize).toBeLessThan(base.summary.finalSize);
  });
  it("SIR keeps E at zero", () => {
    expect(epidemic.run({ model: "SIR" }).series.every((p) => p.E === 0)).toBe(true);
  });
});

describe("supply chain", () => {
  it("never has negative inventory and balances demand", () => {
    for (const seed of [1, 2, 3]) {
      const r = supplyChain.run({ seed, interruptionDays: 40, safetyDays: 1 });
      for (const p of r.series) {
        expect(p.hospital).toBeGreaterThanOrEqual(0);
        expect(p.distributor).toBeGreaterThanOrEqual(0);
        expect(p.manufacturer).toBeGreaterThanOrEqual(0);
        expect(p.unmet).toBeGreaterThanOrEqual(0);
        expect(p.served + p.unmet).toBe(p.demand);
      }
      expect(r.summary.totalServed + r.summary.totalUnmet).toBe(r.summary.totalDemand);
      expect(r.summary.fillRatePct).toBeGreaterThanOrEqual(0);
      expect(r.summary.fillRatePct).toBeLessThanOrEqual(100);
    }
  });
  it("has a full fill rate without interruption and a lower one with a long interruption", () => {
    const calm = supplyChain.run({ interruptionDays: 0 });
    expect(calm.summary.fillRatePct).toBe(100);
    expect(calm.summary.timeToRecoverDays).toBeNull();
    const hit = supplyChain.run({ interruptionDays: 30 });
    expect(hit.summary.fillRatePct).toBeLessThan(100);
    expect(hit.summary.firstShortageDay).toBeGreaterThan(hit.params.interruptionStartDay);
    expect(hit.summary.timeToRecoverDays).toBeGreaterThan(0);
  });
  it("more safety stock does not worsen the shortage; short interruptions are absorbed", () => {
    const lean = supplyChain.run({ interruptionDays: 20, safetyDays: 0 });
    const buffered = supplyChain.run({ interruptionDays: 20, safetyDays: 8 });
    expect(buffered.summary.totalUnmet).toBeLessThanOrEqual(lean.summary.totalUnmet);
    expect(supplyChain.run({ interruptionDays: 2 }).summary.totalUnmet).toBe(0);
  });
  it("flags chronic undersupply", () => {
    const r = supplyChain.run({ supplierAvailabilityPct: 50, interruptionDays: 0 });
    expect(r.summary.chronicUndersupply).toBe(true);
    expect(r.summary.fillRatePct).toBeLessThan(100);
  });
});

describe("claims", () => {
  it("keeps the accounting identity and monotone cumulative series", () => {
    const r = claims.run();
    let prev = { b: 0, c: 0, w: 0, d: 0 };
    for (const p of r.series) {
      expect(p.accountsReceivable).toBeCloseTo(p.cumulativeBilled - p.cumulativeCollected - p.cumulativeWrittenOff, 6);
      expect(p.accountsReceivable).toBeGreaterThanOrEqual(0);
      expect(p.cumulativeBilled).toBeGreaterThanOrEqual(prev.b);
      expect(p.cumulativeCollected).toBeGreaterThanOrEqual(prev.c);
      expect(p.cumulativeWrittenOff).toBeGreaterThanOrEqual(prev.w);
      expect(p.cumulativeDenied).toBeGreaterThanOrEqual(prev.d);
      prev = { b: p.cumulativeBilled, c: p.cumulativeCollected, w: p.cumulativeWrittenOff, d: p.cumulativeDenied };
    }
    const s = r.summary;
    expect(s.claimsPaid + s.claimsWrittenOff + s.claimsOutstanding).toBe(s.claimsSubmitted);
    expect(s.totalCollected).toBeLessThanOrEqual(s.totalBilled);
  });
  it("with no rejections or denials everything is collected after the payment delay", () => {
    const r = claims.run({ rejectionProbability: 0, denialProbability: 0, paymentDelayDays: 10, days: 60, claimsPerDay: 100, averageClaimAmount: 10 });
    expect(r.summary.totalWrittenOff).toBe(0);
    expect(r.summary.reworkCost).toBe(0);
    expect(r.series[8].cumulativeCollected).toBe(0);
    expect(r.summary.totalCollected).toBe(50 * 100 * 10);
    expect(r.summary.finalDaysInAR).toBe(10);
  });
  it("writes off every denial when appeals never succeed, and more denials mean less cash", () => {
    const r = claims.run({ denialProbability: 1, appealSuccessProbability: 0, rejectionProbability: 0 });
    expect(r.summary.totalCollected).toBe(0);
    expect(r.summary.totalWrittenOff).toBeGreaterThan(0);
    const low = claims.run({ denialProbability: 0.05 });
    const high = claims.run({ denialProbability: 0.4 });
    expect(high.summary.totalCollected).toBeLessThan(low.summary.totalCollected);
    expect(high.summary.reworkCost).toBeGreaterThan(low.summary.reworkCost);
  });
});

describe("network propagation", () => {
  it("generates a connected simple graph with the expected edge count", () => {
    const { network: g, params } = network.run({ nodes: 40, edgesPerNode: 3 });
    const m = params.edgesPerNode;
    expect(g.nodes).toHaveLength(40);
    expect(g.edges).toHaveLength((m * (m + 1)) / 2 + (40 - m - 1) * m);
    expect(new Set(g.edges.map(([a, b]) => `${Math.min(a, b)}-${Math.max(a, b)}`)).size).toBe(g.edges.length);
    expect(g.edges.every(([a, b]) => a !== b)).toBe(true);
    const seen = new Set([0]);
    const stack = [0];
    while (stack.length) for (const v of g.adjacency[stack.pop() as number]) if (!seen.has(v)) { seen.add(v); stack.push(v); }
    expect(seen.size).toBe(40);
    expect(g.nodes[0].label).toBe("G01");
  });
  it("conserves probability, converges, and satisfies the fixed-point equation", () => {
    const r = network.run({ seedNodes: [2, 7], restartProbability: 0.4 });
    expect(r.converged).toBe(true);
    expect(r.iterations).toBeLessThanOrEqual(r.params.maxIterations);
    for (const snap of r.snapshots) {
      expect(snap.reduce((a, b) => a + b, 0)).toBeCloseTo(1, 10);
      expect(snap.every((v) => v >= 0)).toBe(true);
    }
    const again = network.rwrStep(r.network.adjacency, r.scores, r.snapshots[0], 0.4);
    again.forEach((v, i) => expect(v).toBeCloseTo(r.scores[i], 5));
    for (let i = 1; i < r.deltas.length; i += 1) expect(r.deltas[i]).toBeLessThanOrEqual(r.deltas[i - 1] * (1 - 0.4) + 1e-12);
    expect(r.ranking[0].score).toBeGreaterThanOrEqual(r.ranking[1].score);
  });
  it("higher restart keeps more score on the seed; the loop is bounded", () => {
    const lo = network.run({ restartProbability: 0.1 });
    const hi = network.run({ restartProbability: 0.8 });
    const seed = lo.seedNodes[0];
    expect(hi.scores[seed]).toBeGreaterThan(lo.scores[seed]);
    expect(hi.scores[seed]).toBeGreaterThanOrEqual(0.8);
    const capped = network.run({ restartProbability: 0.05, maxIterations: 3 });
    expect(capped.iterations).toBe(3);
    expect(capped.converged).toBe(false);
  });
});

describe("infrastructure cascade", () => {
  it("starts and (for a short outage) ends fully operating, with the target down during the outage", () => {
    const r = cascade.run({ target: "telecom", outageHours: 10 });
    const ti = r.nodes.findIndex((n) => n.id === "telecom");
    expect(r.states[0].every((s) => s === 0)).toBe(true);
    expect(r.states[r.states.length - 1].every((s) => s === 0)).toBe(true);
    for (let t = cascade.OUTAGE_START_HOUR; t < cascade.OUTAGE_START_HOUR + 10; t += 1) expect(r.states[t][ti]).toBe(2);
    expect(r.summary.timeToFullRecoveryHours).not.toBeNull();
    expect(r.summary.timeToFullRecoveryHours as number).toBeGreaterThanOrEqual(10);
    expect(r.timeline).toHaveLength(r.summary.horizonHours);
    expect(r.summary.horizonHours).toBeLessThanOrEqual(348);
  });
  it("redundancy reduces the number of affected nodes and the total impact", () => {
    for (const target of cascade.SERVICES) {
      let prev = cascade.run({ target, redundancyHours: 0, outageHours: 12 }).summary;
      for (const redundancyHours of [2, 6, 12, 24, 48]) {
        const cur = cascade.run({ target, redundancyHours, outageHours: 12 }).summary;
        expect(cur.nodesAffected).toBeLessThanOrEqual(prev.nodesAffected);
        expect(cur.areaUnderDegradedCurve).toBeLessThanOrEqual(prev.areaUnderDegradedCurve);
        expect(cur.peakImpactPct).toBeLessThanOrEqual(prev.peakImpactPct);
        prev = cur;
      }
    }
    const none = cascade.run({ redundancyHours: 0, outageHours: 12 }).summary;
    const lots = cascade.run({ redundancyHours: 48, outageHours: 12 }).summary;
    expect(lots.nodesAffected).toBeLessThan(none.nodesAffected);
    expect(lots.hospitalsAffected).toBe(0);
  });
  it("longer outages and slower recovery do not reduce impact", () => {
    const short = cascade.run({ outageHours: 6 }).summary;
    const long = cascade.run({ outageHours: 48 }).summary;
    expect(long.areaUnderDegradedCurve).toBeGreaterThanOrEqual(short.areaUnderDegradedCurve);
    const fast = cascade.run({ recoveryDelayHours: 1 }).summary;
    const slow = cascade.run({ recoveryDelayHours: 12 }).summary;
    expect(slow.timeToFullRecoveryHours as number).toBeGreaterThan(fast.timeToFullRecoveryHours as number);
  });
  it("a hospital without the dependency is unaffected (Hospital D does not use cloud hosting)", () => {
    const r = cascade.run({ target: "cloud", redundancyHours: 0 });
    expect(r.outcomes.find((o) => o.id === "hospital-d")?.worstState).toBe(0);
    expect(r.outcomes.find((o) => o.id === "hospital-a")?.worstState).toBe(1);
  });
});
