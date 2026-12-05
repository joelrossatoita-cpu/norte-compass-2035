/* Condutta Comp. — where each gain comes from (v1, Data screen details).
   Extends D (../data.js) without changing it. Every figure is illustrative and built from its parts;
   the October bridge of each source closes on D.profit (gross − discounts = net, in R$ k), and the
   assertions at the end are read in the console. Money in R$; "k" is thousand. */

D.baseline = {
  weeks: 8, from: "12 Feb", to: "8 Apr 2035", installed: "April 2035",
  rule: "The average of the 8 weeks before installation, comparing only the same type of order (harness family and volume band).",
};

/* October's discounts, split by the source they touch (R$ k). Volume: October's orders ran 14% above
   the baseline weeks, which lengthens runs and dilutes fixed stops by itself. Metal: copper and
   aluminium rose 6% since the baseline, so each scrapped harness and each unit of stock is worth more
   without the network doing anything. */
D.discountSplit = {
  volume: { changeovers: 96, scrap: 18, downtime: 27, stock: 0 },
  metal:  { changeovers: 0,  scrap: 34, downtime: 0,  stock: 14 },
};

/* Per source: what one decision does, the baseline, how its gross value is measured (exact reais),
   and the November days already closed (measured each night). */
D.gains = {
  changeovers: {
    what: "sequences 41 robotic cells",
    decision: "Reorders the queue at a robotic cell so harnesses that share terminals and cable run back to back.",
    perfKey: "production",
    measure: [
      ["Cell time a decision frees", "7 min"],
      ["Contribution margin of a cell minute", "R$ 12.50"],
    ],
    unit: 7 * 12.5,                    // R$ 87.50 gross per decision
    grossExact: n => n * 7 * 12.5,     // October: 5,300 decisions
    grossWords: n => `${F.int(n)} decisions × 7 min × R$ 12.50`,
    volumeWhy: "Bigger orders give longer runs of the same harness, so some changeovers disappear on their own.",
    novClosed: { value: 61.1, decisions: 880 },
  },
  scrap: {
    what: "checks every harness at HV test",
    decision: "Sends a harness that fails the HV test or a camera check to the rework bench instead of to scrap or to the carmaker.",
    perfKey: "quality",
    measure: [
      ["Cost of scrapping a harness", "R$ 361"],
      ["Cost of reworking it at the bench", "R$ 41"],
    ],
    unit: 361 - 41,                    // R$ 320 gross per decision
    grossExact: n => n * (361 - 41),
    grossWords: n => `${F.int(n)} decisions × (R$ 361 − R$ 41)`,
    volumeWhy: "More harnesses made means more caught by sheer number; that share is removed.",
    metalWhy: "A harness is mostly copper and aluminium; since they cost 6% more, part of each saving is price.",
    novClosed: { value: 35.5, decisions: 141 },
  },
  downtime: {
    what: "watches 58 robots and machines",
    decision: "Moves a check, a gripper swap or a tool change into a free window before the machine fails.",
    perfKey: "maintenance",
    measure: [
      ["Unplanned stops a month", "31 h before · 6.5 h now"],
      ["Cost of an hour of stopped line", "R$ 8,735"],
    ],
    unit: null,                        // measured in hours, not per decision
    grossExact: () => (31 - 6.5) * 8735,
    grossWords: () => "24.5 h fewer stops × R$ 8,735",
    volumeWhy: "With more orders, every hour of line is worth more; the gain from volume alone is removed.",
    novClosed: { value: 31.0, decisions: 50 },
  },
  stock: {
    what: "buys 1,240 part numbers",
    decision: "Orders material just in time and cuts reorders when demand falls, within its R$ 20k limit.",
    perfKey: "supply",
    measure: [
      ["Average stock", "R$ 14.90m before · R$ 10.55m now"],
      ["Monthly cost of holding stock", "2.0% (capital, space, obsolescence)"],
    ],
    unit: null,
    grossExact: () => (14.9e6 - 10.55e6) * 0.02,
    grossWords: () => "R$ 4.35m less stock × 2.0% a month",
    metalWhy: "Metal prices rose, so the same stock is worth more; that rise is not the network's.",
    novClosed: { value: 12.1, decisions: 72 },
  },
};

D.profit.sources.forEach(s => {
  const g = D.gains[s.key], n = D.agentById[s.agent].month;
  g.octDecisions = n;
  g.gross = Math.round(g.grossExact(n) / 1000);                            // R$ k
  g.volume = D.discountSplit.volume[s.key];
  g.metal = D.discountSplit.metal[s.key];
  console.assert(g.gross - g.volume - g.metal === s.value, "bridge closes for " + s.key);
});
console.assert(D.profit.sources.reduce((t, s) => t + D.gains[s.key].gross, 0) === D.profit.gross, "gross by source = gross");
console.assert(Object.values(D.discountSplit.volume).reduce((a, b) => a + b, 0) === D.profit.discounts[0].value, "volume split");
console.assert(Object.values(D.discountSplit.metal).reduce((a, b) => a + b, 0) === D.profit.discounts[1].value, "metal split");
console.assert(Math.abs(Object.values(D.gains).reduce((t, g) => t + g.novClosed.value, 0) - D.nov.closed) < 1e-9, "closed days by source = closed days");

/* The carmaker metrics, each from its parts (October), and the agent that moves it. */
D.metricParts = {
  oee: {
    parts: [
      { label: "Availability", before: 0.78, now: 0.875, agent: "maintenance", why: "fewer unplanned stops" },
      { label: "Performance", before: 0.84, now: 0.90, agent: "production", why: "fewer changeovers" },
      { label: "Quality", before: 0.977, now: 0.98, agent: "quality", why: "fewer harnesses scrapped" },
    ],
  },
  ppm: { agent: "quality", caughtBefore: 96.1, caughtNow: 99.2 },
  otif: { agent: "delivery" },
};
{
  const p = D.metricParts.oee.parts, prod = k => Math.round(p.reduce((t, x) => t * x[k], 1) * 1000) / 10;
  console.assert(prod("now") === D.metrics.oee.now && prod("before") === D.metrics.oee.base, "OEE = A × P × Q");
}
