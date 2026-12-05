/* Condutta Comp. — sample data for the panel variants (prototypes/paineis).
   An ordinary Tuesday: no failure, no crisis. Copied from shared/data.js and changed here.
   Every figure is illustrative and computed once from its parts; the assertions at the end of each
   block are read in the console. Money in R$; "k" is thousand. */

const D = {};

D.company = { name: "Condutta Comp.", place: "Camaçari plant", owner: "Marina Costa", customers: ["Aurora Motors", "Vento EV"] };
D.now = { date: "Tuesday, 6 Nov 2035", short: "Tue 6 Nov 2035", start: 8 * 60 }; // minutes since 00:00
D.brlPerUsd = 5.4;

/* ---------- The five agents: one small model each, tuned for Condutta, running on site ---------- */
D.agents = [
  { id: "production",  name: "Production",  model: "Sequencer 3B", watches: "Sequence of 41 robotic cells",
    tuned: "Base v14 · harness assembly", today: 241, undoneToday: 1, month: 5300, monthUndone: 19,
    perfLabel: "Changeovers per cell a day", perfBefore: 18, perfNow: 7, perfUnit: "" },
  { id: "quality",     name: "Quality",     model: "Inspect 7B",   watches: "HV test on 6 benches, cameras at 9 stations",
    tuned: "Base v14 · HV testing", today: 38, undoneToday: 0, month: 830, monthUndone: 2,
    perfLabel: "Defects caught before shipping", perfBefore: 96.1, perfNow: 99.2, perfUnit: "%" },
  { id: "maintenance", name: "Maintenance", model: "Wear 4B",      watches: "Health of 58 robots and machines",
    tuned: "Base v14 · crimping and robots", today: 14, undoneToday: 0, month: 310, monthUndone: 1,
    perfLabel: "Unplanned stops a month", perfBefore: 31, perfNow: 6.5, perfUnit: " h" },
  { id: "supply",      name: "Supply",      model: "Stock 3B",     watches: "Stock of 1,240 part numbers",
    tuned: "Base v14 · materials", today: 19, undoneToday: 1, month: 420, monthUndone: 3,
    perfLabel: "Stock-outs a month", perfBefore: 4, perfNow: 0, perfUnit: "" },
  { id: "delivery",    name: "Delivery",    model: "Promise 8B",   watches: "Orders and dates for 2 carmakers",
    tuned: "Base v14 · automotive supply", today: 0, undoneToday: 0, month: 0, monthUndone: 0,
    proposals: { month: 22, accepted: 20 },
    perfLabel: "Orders on time and in full", perfBefore: 81, perfNow: 93, perfUnit: "%" },
];
D.agentById = Object.fromEntries(D.agents.map(a => [a.id, a]));
D.decidedToday0 = D.agents.reduce((s, a) => s + a.today, 0);        // 312 at 08:00
D.undoneToday0 = D.agents.reduce((s, a) => s + a.undoneToday, 0);   // 2
D.andonToday0 = 9;                                                  // calls to a person since 00:00
console.assert(D.decidedToday0 === 312, "decided today");

/* ---------- Additional profit, October 2035 (closed month) ---------- */
D.profit = {
  month: "October",
  // each source is earned by one kind of decision; the October count of that decision is the agent's month
  sources: [
    { key: "changeovers", label: "Fewer changeovers",       agent: "production",  value: 368 },
    { key: "scrap",       label: "Scrap and rework avoided", agent: "quality",     value: 214 },
    { key: "downtime",    label: "Unplanned stops avoided",  agent: "maintenance", value: 187 },
    { key: "stock",       label: "Leaner stock",             agent: "supply",      value: 73 },
  ],
  discounts: [
    { label: "Higher order volume than in the baseline weeks", value: 141 },
    { label: "Copper and aluminium price change",              value: 48 },
  ],
  history: [ { m: "May", v: 412 }, { m: "Jun", v: 507 }, { m: "Jul", v: 563 }, { m: "Aug", v: 641 }, { m: "Sep", v: 733 } ],
};
D.profit.total = D.profit.sources.reduce((s, x) => s + x.value, 0);            // 842
D.profit.discountTotal = D.profit.discounts.reduce((s, x) => s + x.value, 0);  // 189
D.profit.gross = D.profit.total + D.profit.discountTotal;                      // 1031
D.profit.history.push({ m: "Oct", v: D.profit.total });
D.profit.sinceInstall = D.profit.history.reduce((s, x) => s + x.v, 0);          // 3698
// average gain of one decision of each kind, in reais, from October
D.profit.sources.forEach(s => { s.perDecision = Math.round(s.value * 1000 / D.agentById[s.agent].month); });
console.assert(D.profit.total === 842 && D.profit.gross === 1031, "profit");

/* ---------- November so far: closed days, then today ---------- */
D.nov = {
  days: [ { d: "Thu 1", v: 37.9 }, { d: "Fri 2", v: 39.4 }, { d: "Sat 3", v: 21.6 }, { d: "Mon 5", v: 40.8 } ], // R$ k
};
D.nov.closed = Math.round(D.nov.days.reduce((s, x) => s + x.v, 0) * 10) / 10;   // 139.7
// today until 08:00: each kind of decision times its October average gain, in reais
D.today0 = Object.fromEntries(D.profit.sources.map(s => [s.key, D.agentById[s.agent].today * s.perDecision]));
D.todayGain0 = Object.values(D.today0).reduce((s, v) => s + v, 0);
console.assert(Math.abs(D.nov.closed - 139.7) < 1e-9, "nov closed");

/* ---------- Process metrics a supplier reports to the carmaker (October) ---------- */
const oee = (a, p, q) => Math.round(a * p * q * 1000) / 10;
D.metrics = {
  oee:  { now: oee(0.875, 0.90, 0.98), base: oee(0.78, 0.84, 0.977) },   // 77.2 · 64.0
  ppm:  { now: 50, base: 180, defects: 10, shipped: 200000 },
  otif: { onTime: 56, total: 60, base: 81 },
};
D.metrics.otif.now = Math.round(D.metrics.otif.onTime / D.metrics.otif.total * 100); // 93
D.decidedOct = D.agents.reduce((s, a) => s + a.month, 0);       // 6,860
D.undoneOct = D.agents.reduce((s, a) => s + a.monthUndone, 0);  // 25
console.assert(D.metrics.ppm.defects / D.metrics.ppm.shipped * 1e6 === D.metrics.ppm.now, "ppm");
console.assert(D.decidedOct === 6860 && D.undoneOct === 25, "october decisions");

/* ---------- Autonomy: what the network may decide alone ---------- */
D.levels = [
  { n: 1, name: "Informs" }, { n: 2, name: "Proposes and waits" },
  { n: 3, name: "Acts and tells" }, { n: 4, name: "Acts within limits" },
];
D.autonomy = [
  { id: "reseq",   decision: "Reorder the sequence in a cell",     agent: "production",  level: 4, perMonth: 5300 },
  { id: "rework",  decision: "Send a part to rework",              agent: "quality",     level: 3, perMonth: 830 },
  { id: "po",      decision: "Order stock up to R$ 20k",           agent: "supply",      level: 3, perMonth: 420 },
  { id: "maint",   decision: "Schedule maintenance in a free window", agent: "maintenance", level: 3, perMonth: 310 },
  { id: "promise", decision: "Change a date promised to a carmaker", agent: "delivery",  level: 2, perMonth: 22 },
  { id: "param",   decision: "Change a quality or process parameter", agent: "quality",  level: 1, perMonth: 6 },
];
D.minutesPerDecision = { 1: 12, 2: 4, 3: 0.5, 4: 0 }; // a person's minutes per decision at each level

/* ---------- Actions: what needs the owner today (an ordinary day) ---------- */
const po = { qty: 12000, price: 3.9 };            // metres of 35 mm² HV cable, R$ per metre
po.amount = Math.round(po.qty * po.price);        // 46,800
const maintEvidence = { days: 90, total: 928, undone: 3 };
D.actions = [
  { id: "po", agent: "supply", due: "Today, 14:00", key: "R$ 46,800 · 9 days of stock left",
    title: "Buy 12 km of HV cable above your R$ 20k limit",
    amount: po.amount, amountLabel: "R$ " + po.amount.toLocaleString("en-US"),
    facts: [
      ["Why", "Aurora Motors raised its December order by 18%"],
      ["Quantity", "12,000 m × R$ 3.90"],
      ["Supplier", "Cabos do Recôncavo, usual price"],
      ["Stock today", "9 days at the new rate; delivery takes 7"],
      ["Due", "The supplier holds the price until 14:00"],
    ],
    yes: "Approve R$ 46.8k", no: "Decline", saidYes: "Approved", saidNo: "Declined",
    doneYes: "Approved. Supply sent the order to Cabos do Recôncavo.", doneNo: "Declined. Supply keeps the current order plan." },
  { id: "auto", agent: "maintenance", due: "No deadline", key: "925 of 928 right in 90 days",
    title: "Let maintenance schedule on its own (level 3 → 4)",
    autonomyId: "maint", to: 4,
    evidence: maintEvidence,
    facts: [
      ["Last 90 days", `${maintEvidence.total} schedules, ${maintEvidence.undone} undone by Diego`],
      ["Right", `${(100 * (1 - maintEvidence.undone / maintEvidence.total)).toFixed(1)}% of the time`],
      ["What changes", "Diego is no longer told about each one"],
      ["Diego's time", ""], // filled below from the October count
      ["Diego", "Agrees"],
    ],
    yes: "Raise to level 4", no: "Keep at level 3", saidYes: "Raised to level 4", saidNo: "Kept at level 3",
    doneYes: "Maintenance now acts within limits. Logged with your name.", doneNo: "Kept at level 3." },
  { id: "extend", agent: null, due: "No deadline", key: "Model ready · needs 6 weeks of data",
    title: "Extend the network to supplier payments",
    facts: [
      ["Area", "Finance"],
      ["Process", "Scheduling supplier payments"],
      ["Model", "Ready in the base, running at 3 factories"],
      ["Needs", "6 weeks of Condutta's payment data"],
    ],
    yes: "Ask for a plan", no: "Not now", saidYes: "Plan requested", saidNo: "Not now",
    doneYes: "Plan requested. Our team replies by Thursday.", doneNo: "Kept for later." },
];
const hoursAt = (perMonth, lvl) => Math.round(perMonth * D.minutesPerDecision[lvl] / 60);
D.actions[1].savedHours = hoursAt(D.agentById.maintenance.month, 3) - hoursAt(D.agentById.maintenance.month, 4); // 3
D.actions[1].facts[3][1] = `About ${D.actions[1].savedHours} h a month saved`;
console.assert(po.amount === 46800 && D.actions[1].savedHours === 3, "actions");

/* ---------- The live feed: ordinary decisions as they land ----------
   Each event belongs to one source (or none, for a call to a person) and carries its gain in reais.
   The engine in shell.js plays them in order; today's gain = D.todayGain0 + the gains played. */
D.feed = [
  { m: 2,  agent: "production",  src: "changeovers", n: 1,  text: "Resequenced cell 12: 1 changeover saved" },
  { m: 3,  agent: "quality",     src: "scrap", n: 1, text: "Sent harness H-48213 to rework: terminal seated short" },
  { m: 5,  agent: "production",  src: "changeovers", n: 2, text: "Resequenced cell 3: 2 changeovers saved" },
  { m: 6,  agent: "supply",      src: "stock", n: 1, text: "Ordered 2,000 HV terminals, R$ 5.6k" },
  { m: 8,  agent: "production",  src: "changeovers", n: 1,  text: "Resequenced cell 27: 1 changeover saved" },
  { m: 9,  agent: "maintenance", src: "downtime", n: 1, text: "Moved the applicator check on C-4 to the 12:00 window" },
  { m: 11, agent: "production",  src: "changeovers", n: 1,  text: "Resequenced cell 8: 1 changeover saved" },
  { m: 12, agent: null,          src: null, n: 0, text: "Called Joana: label printer jammed at cell 5", person: "Joana" },
  { m: 14, agent: "production",  src: "changeovers", n: 2, text: "Resequenced cell 19: 2 changeovers saved" },
  { m: 15, agent: "quality",     src: "scrap", n: 1, text: "Sent harness H-48251 to rework: sleeve misplaced" },
  { m: 17, agent: "production",  src: "changeovers", n: 1,  text: "Resequenced cell 33: 1 changeover saved" },
  { m: 19, agent: "supply",      src: "stock", n: 1, text: "Cut a cable reorder by 800 m: demand fell" },
  { m: 20, agent: "production",  src: "changeovers", n: 1,  text: "Resequenced cell 6: 1 changeover saved" },
  { m: 22, agent: "maintenance", src: "downtime", n: 1, text: "Booked a gripper swap on robot R-11 for the night shift" },
  { m: 23, agent: "production",  src: "changeovers", n: 2, text: "Resequenced cell 40: 2 changeovers saved" },
  { m: 25, agent: "quality",     src: "scrap", n: 1, text: "Sent harness H-48302 to rework: crimp height low" },
];
// each event is n decisions of its kind, each worth that kind's October average
const perDecision = k => D.profit.sources.find(s => s.key === k).perDecision;
D.feed.forEach(e => { e.gain = e.src ? e.n * perDecision(e.src) : 0; });
// what happened before 08:00, for the opening rows of the feed
D.earlier = [
  { t: 7 * 60 + 58, agent: "production",  src: "changeovers", n: 1, text: "Resequenced cell 21: 1 changeover saved" },
  { t: 7 * 60 + 51, agent: "quality",     src: "scrap",       n: 1, text: "Sent harness H-48190 to rework: terminal seated short" },
  { t: 7 * 60 + 41, agent: "supply",      src: "stock",       n: 1, text: "Ordered 6,000 sleeves, R$ 3.1k" },
  { t: 7 * 60 + 20, agent: "maintenance", src: "downtime",    n: 1, text: "Moved a grease check on robot R-4 to 12:00" },
];
D.earlier.forEach(e => { e.gain = e.n * perDecision(e.src); });
D.feedTotal = D.feed.reduce((s, e) => s + e.gain, 0);

/* ---------- How we built this with AI ---------- */
D.builtWithAI = {
  lead: "One person, two days, Claude Code as the working partner. The decisions were human; the research, drafting and prototypes were done with AI and checked against sources.",
  rows: [
    ["Reading the case and filtering ideas", "Claude Code", "A “why 2035” test that discarded several ideas before this one."],
    ["Research with sources", "Claude Code + web search", "Every figure tagged primary, secondary or weak."],
    ["A written spec, decision by decision", "Claude Code", "Two specs with each decision in the founder's own words."],
    ["Visual prototypes", "Claude Code, design skill", "Several ways to show the network, compared before choosing."],
  ],
};

/* ---------- Formatting ---------- */
const F = {
  int: v => Math.round(v).toLocaleString("en-US"),
  brl: v => "R$ " + Math.round(v).toLocaleString("en-US"),                 // reais
  brlk: v => "R$ " + (Math.round(v * 10) / 10).toLocaleString("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + "k", // from R$ k
  brlm: v => "R$ " + (v / 1000).toFixed(2) + "m",                                      // from R$ k
  brlkInt: v => "R$ " + Math.round(v).toLocaleString("en-US") + "k",
  usdk: v => "US$ " + Math.round(v / D.brlPerUsd) + "k",
  time: m => String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0"),
};
