/* Condutta Comp. — sample data shared by the three prototypes.
   Every figure is illustrative (SPEC-pagina §3.4–3.5) and is computed here once,
   so the same fact never shows two different values. Totals are summed from parts. */

const D = {};

/* ---------- The company ---------- */
D.company = {
  name: "Condutta Comp.",
  place: "Camaçari Industrial Hub, Bahia, Brazil",
  makes: "High-voltage wiring harnesses and connectors for electric cars",
  founded: 1998,
  people2026: 200,
  people2035: 210,
  revenue2026: 60,   // R$ million / year, in 2026 reais
  revenue2035: 180,
  owner: "Marina Costa",           // sample name, daughter of the founder
  ownerRole: "Owner since 2028",
  customers: ["Aurora Motors", "Vento EV"], // fictional carmakers
};

D.now = { date: "Tuesday, 6 Nov 2035", time: "08:00", shortDate: "6 Nov" };
D.brlPerUsd = 5.4;

/* ---------- Additional profit, October 2035 (closed month) ---------- */
D.profit = {
  month: "October 2035",
  sources: [
    { key: "changeovers", label: "Fewer changeovers, more good parts", value: 368 },
    { key: "scrap",       label: "Scrap and rework avoided",            value: 214 },
    { key: "downtime",    label: "Unplanned stops avoided",             value: 187 },
    { key: "stock",       label: "Leaner stock, no rush freight",       value: 73 },
  ],
  // how we calculate: gross gain against the 8-week baseline, minus what the network did not cause
  discounts: [
    { label: "Higher order volume than the baseline weeks", value: 141 },
    { label: "Copper and aluminium price change",            value: 48 },
  ],
  // previous months, R$ thousand, for the trend
  history: [
    { m: "May", v: 412 }, { m: "Jun", v: 507 }, { m: "Jul", v: 563 },
    { m: "Aug", v: 641 }, { m: "Sep", v: 733 }, { m: "Oct", v: null },
  ],
};
D.profit.total = D.profit.sources.reduce((s, x) => s + x.value, 0);           // 842
D.profit.discountTotal = D.profit.discounts.reduce((s, x) => s + x.value, 0); // 189
D.profit.gross = D.profit.total + D.profit.discountTotal;                     // 1031
D.profit.history[5].v = D.profit.total;
console.assert(D.profit.total === 842, "profit total");

/* ---------- Process metrics (what a supplier reports to the carmaker) ---------- */
const oee = (a, p, q) => Math.round(a * p * q * 1000) / 10;
D.metrics = {
  oee:  { now: oee(0.875, 0.90, 0.98), base: oee(0.78, 0.84, 0.977), parts: { a: 87.5, p: 90, q: 98 } },
  ppm:  { now: 50,  base: 180, defects: 10, shipped: 200000 },
  otif: { onTime: 56, total: 60, base: 81 },
  stops:{ now: 6.5, base: 31, unit: "h / month" },
};
D.metrics.otif.now = Math.round(D.metrics.otif.onTime / D.metrics.otif.total * 100); // 93
console.assert(D.metrics.ppm.defects / D.metrics.ppm.shipped * 1e6 === D.metrics.ppm.now, "ppm");

/* ---------- The five agents (one small model each, from the base) ---------- */
D.agents = [
  { id: "production",  name: "Production",  owns: "The sequence and state of every cell",
    model: "Sequencer 3B", base: "Base v14 · harness assembly", tuned: "Condutta, 41 cells",
    today: 241, undone: 1, metricLabel: "Changeovers a day", metric: "18 → 7", cost: 0.002 },
  { id: "quality",     name: "Quality",     owns: "Tests, defects and rework",
    model: "Inspect 7B (vision + test)", base: "Base v14 · HV testing", tuned: "Condutta, 6 test benches",
    today: 38, undone: 0, metricLabel: "Defects caught before shipping", metric: "99.2%", cost: 0.006 },
  { id: "maintenance", name: "Maintenance", owns: "Health of robots and machines",
    model: "Wear 4B", base: "Base v14 · crimping and robots", tuned: "Condutta, 58 machines",
    today: 14, undone: 0, metricLabel: "Failures predicted that came true", metric: "32 of 35", cost: 0.003 },
  { id: "supply",      name: "Supply",      owns: "Stock and purchase orders",
    model: "Stock 3B", base: "Base v14 · materials", tuned: "Condutta, 1,240 part numbers",
    today: 19, undone: 1, metricLabel: "Stock-outs this month", metric: "0", cost: 0.002 },
  { id: "delivery",    name: "Delivery",    owns: "Carmaker orders and promised dates",
    model: "Promise 8B", base: "Base v14 · automotive supply", tuned: "Condutta, 2 carmakers",
    today: 0, proposals: 1, undone: 0, metricLabel: "Orders on time and complete", metric: "93%", cost: 0.009 },
];
D.decisionsToday = D.agents.reduce((s, a) => s + a.today, 0); // 312
D.undoneToday = D.agents.reduce((s, a) => s + a.undone, 0);   // 2
D.andonToday = 9;
console.assert(D.decisionsToday === 312, "decisions");

/* ---------- What the network solved today (only categories in the autonomy table) ---------- */
D.solvedToday = [
  { label: "Production resequenced", n: 241, agent: "production" },
  { label: "Parts sent to rework",   n: 38,  agent: "quality" },
  { label: "Replacement orders",     n: 19,  agent: "supply" },
  { label: "Maintenance scheduled",  n: 14,  agent: "maintenance" },
];
console.assert(D.solvedToday.reduce((s, x) => s + x.n, 0) === D.decisionsToday, "solved");

/* ---------- Common case: the sequence that rearranges itself ---------- */
D.commonCase = {
  title: "The sequence that rearranges itself",
  text: "Each terminal type needs a different applicator on the crimping robot, and every swap stops the cell. Every night the network regroups tomorrow's orders by terminal, within the promised dates.",
  before: 18, after: 7, unit: "changeovers per cell per day",
  gain: "about 2 h more production per cell per day",
  // last 14 working days, changeovers per cell per day (installation on day 6)
  series: [18, 19, 17, 18, 18, 12, 9, 8, 8, 7, 7, 8, 7, 7],
  installIndex: 5,
};

/* ---------- Autonomy: what the network may decide alone ---------- */
D.levels = [
  { n: 1, name: "Informs",            text: "The network shows the situation. A person decides and acts." },
  { n: 2, name: "Proposes and waits", text: "The network proposes and lights the andon. A person approves or refuses." },
  { n: 3, name: "Acts and tells",     text: "The network acts and tells. A person can undo it." },
  { n: 4, name: "Acts within limits", text: "The network acts alone and only calls someone outside the agreed limits." },
];
D.autonomy = [
  { id: "reseq",   decision: "Reorder the production sequence in a cell", level: 4, who: "Production supervisor", perMonth: 5300 },
  { id: "rework",  decision: "Send an out-of-spec part to rework",         level: 3, who: "Production supervisor", perMonth: 830 },
  { id: "po",      decision: "Open a replacement order up to R$ 20k",      level: 3, who: "Owner and managers",    perMonth: 420 },
  { id: "maint",   decision: "Schedule maintenance in a free window",      level: 3, who: "Production supervisor", perMonth: 310 },
  { id: "promise", decision: "Change a date promised to a carmaker",       level: 2, who: "Owner and managers",    perMonth: 22 },
  { id: "param",   decision: "Change a quality or process parameter",      level: 1, who: "Owner and managers",    perMonth: 6 },
  { id: "safety",  decision: "Safety stop of a machine",                   level: 0, who: "No one through the network (NR-12)", perMonth: null },
];
// minutes a person spends per decision at each level (illustrative)
D.minutesPerDecision = { 1: 12, 2: 4, 3: 0.5, 4: 0 };

/* ---------- The rupture: "The Tuesday the insulation failed" ---------- */
D.rupture = {
  title: "The Tuesday the insulation failed",
  steps: [
    { t: "06:10", who: "Electrical test cell", agent: "quality", cycle: 0, people: [],
      head: "Three harnesses fail the high-voltage test in a row",
      body: "Insulation failure on three harnesses in a row. The tester's safety stop is local and happens on its own, outside the network." },
    { t: "06:11", who: "Quality agent", agent: "quality", cycle: 1, people: [], links: ["production", "maintenance", "supply"],
      head: "The network connects the facts",
      body: "All three went through crimping robot C-4. Its sensor shows crimp height drifting since 04:00. The wire lot in use came from a supplier approved last week." },
    { t: "06:12", who: "Production, Quality, Supply", agent: "production", cycle: 2, people: [], links: ["quality", "supply"],
      head: "The network acts within its limits",
      body: "Moves production to crimping cell C-2 (level 4), sets aside the 41 parts made since 04:00 for rework (level 3) and orders a replacement applicator (level 3)." },
    { t: "06:15", who: "Robotic cell operator", agent: "quality", cycle: 3, people: ["operator"],
      head: "Andon: a person is called",
      body: "Joana, the cell operator, gets the call with the full context, sees residue from the new wire on the applicator, has it cleaned and records why. The network learns this wire needs more frequent cleaning." },
    { t: "06:20", who: "Mechatronics technician", agent: "maintenance", cycle: 3, people: ["technician"],
      head: "The applicator swap is scheduled",
      body: "Rafael, the technician, receives the robot's history. The applicator swap goes into the lunch window (level 3)." },
    { t: "07:00", who: "Planning and sales analyst", agent: "delivery", cycle: 2, people: ["planner"],
      head: "Tomorrow's delivery may be 4 hours late",
      body: "The network proposes a partial delivery: 312 harnesses on time, the other 88 in the afternoon (level 2). It waits for the owner." },
    { t: "08:00", who: "Owner", agent: "delivery", cycle: 2, people: ["owner"], decision: true,
      head: "The owner opens the panel",
      body: "Marina sees what happened, what it would have cost without the network, and decides on the partial delivery." },
    { t: "18:00", who: "Revy", agent: null, cycle: 4, people: [],
      head: "End of day: the base learns, without Condutta's data",
      body: "A report with no company data goes to the base: “wire type X needs applicator cleaning every N cycles”. Revy checks it and releases it. Other factories on the base learn without seeing anything from Condutta." },
  ],
  withoutNetwork: [
    { label: "Harnesses made out of spec by end of shift", value: "≈ 190" },
    { label: "Cost of scrap and rework", value: "R$ 228k" },
    { label: "Delivery to Aurora Motors", value: "Missed" },
  ],
  proposal: {
    order: "Aurora Motors · order AM-2035-1187",
    total: 400, onTime: 312, later: 88, onTimeAt: "Wed 7 Nov, 10:00", laterAt: "Wed 7 Nov, 14:00",
  },
};
console.assert(D.rupture.proposal.onTime + D.rupture.proposal.later === D.rupture.proposal.total, "partial");

D.cycle = [
  { name: "Perceive",   text: "Everything becomes an event in the factory state: robots, sensors, tests, orders, purchases." },
  { name: "Understand", text: "The agent of that area reads the event with its context: order, deadline, history, why earlier decisions were made." },
  { name: "Decide",     text: "It decides within its autonomy level. Outside the limit, it lights the andon and calls a person." },
  { name: "Act",        text: "The order goes to the robot, the system or the person." },
  { name: "Learn",      text: "The result and the reason return to the context. At the end of the day a report with no data passes through Revy and improves the base." },
];

D.people = {
  operator:   { name: "Joana",  role: "Robotic cell operator" },
  technician: { name: "Rafael", role: "Mechatronics technician" },
  supervisor: { name: "Diego",  role: "Production supervisor" },
  planner:    { name: "Lúcia",  role: "PCP (production planning and control) and sales analyst" },
  owner:      { name: "Marina", role: "Owner" },
};

/* ---------- Where the network does not act yet (expansion) ---------- */
D.notYet = [
  { area: "Finance", process: "Supplier payment scheduling", note: "Base model ready; needs 6 weeks of Condutta data" },
  { area: "Sales",   process: "Quotes for new harness designs", note: "Base model in test at 3 factories" },
];

/* ---------- The opening story ---------- */
D.story = [
  { key: "changes", title: "What changed by 2035",
    lead: "Small models now do whole jobs, robots are cheap, and AI runs inside the company instead of in someone else's cloud.",
    signals: [
      { fact: "The price of a fixed level of AI performance fell about 13× a year", src: "Epoch AI, 2025", url: "https://epoch.ai/publications/the-plunging-price-of-thought" },
      { fact: "Open models trailed the frontier by about 4 months", src: "Epoch AI, 2026", url: "https://epoch.ai/data-insights/open-closed-eci-gap" },
      { fact: "Gartner predicted 60% of regulated companies would move AI onto their own infrastructure by 2028", src: "Gartner, 2026", url: "https://www.gartner.com/en/newsroom/press-releases/2026-01-29-gartner-predicts-35-percent-of-countries-will-be-locked-into-region-specific-ai-platforms-by-2027" },
    ] },
  { key: "factories", title: "What it did to factories",
    lead: "Automation and agents reached the shop floor. Robots, AI and people started working on one shared context, and people moved to the exceptions.",
    signals: [
      { fact: "Brazil had about 9 to 19 robots per 10,000 workers, against 152 worldwide", src: "CNI / IFR, 2025–26", url: "" },
      { fact: "Only 4% of mid-size Brazilian manufacturers invested to automate, held back by cost and lack of people", src: "CNI", url: "" },
    ] },
  { key: "condutta", title: "Condutta, in Camaçari",
    lead: "In 2026, about 200 people built high-voltage harnesses almost by hand. In 2035, 210 people make three times as much, with robotic cells and agents. No one was laid off: people moved from assembly to running the cells, mechatronics and planning.",
    figures: [
      { label: "People", a: "200", b: "210" },
      { label: "Revenue a year (2026 reais)", a: "R$ 60m", b: "R$ 180m" },
      { label: "Revenue per person", a: "R$ 300k", b: "R$ 860k" },
    ] },
  { key: "us", title: "A software factory",
    lead: "We build each factory's network from one base of small models, one per area, then tune it to that company with its own data, inside its own walls. No AI team to hire, no data leaving the building.",
    points: [
      "One base, many factories: what is common comes from the base; what is Condutta's is tuned in-house.",
      "Everything runs on equipment we install and maintain inside the client.",
      "Each factory improves the base through a data-free report checked by Revy, our independent reviewer.",
      "Unlike shop-floor apps or a vendor's copilot, the network connects floor and office, robots and people, on one context.",
    ] },
  { key: "enter", title: "Enter Condutta's network",
    lead: "You are about to see the platform as Condutta uses it on Tuesday, 6 November 2035, at 08:00." },
];

/* ---------- The opening story, prototype A (linear: the path → the vision → the company → one client) ----------
   Content from SPEC.md §0–§5, SPEC-pagina §3.4, docs/jornada.md and research/. Every 2026 figure carries its source;
   2035 is the vision. Each slide: a headline, a few short paragraphs (body) and the supporting material beside them.
   D.story above stays as it is because prototypes B and C read its shape. */
D.storyA = [
  { key: "path", tab: "The path", title: "Five ideas came before this one",
    body: [
      "The case asks for a company that only makes sense in 2035. So every idea had to pass two questions. First: could it be founded in 2026? If yes, it is too weak for this case. Second: does it need magic? If the change behind it shows no sign today, it is fiction.",
      "A good idea sits between the two. The change is already visible in 2026, and by 2035 it opens a new market.",
      "Climate came first. It looked too easy, and many other candidates would choose it. Two quantum ideas came next. A check of competitors found both markets already taken.",
      "Then we looked at AI agents that buy and pay on people's behalf. The idea narrowed to security for payments between agents. On 5 December we set it aside and started again with the idea on this page.",
      "Two lessons stayed with us. Start from the world of 2035 and use 2026 only for signals. Look for something that grows in value with each client. Both shape the company on the next slides.",
    ],
    path: [
      { idea: "Adapting to climate change", why: "Too easy, and many other candidates would choose it", kept: "A filter for originality" },
      { idea: "A quantum readiness score for companies", why: "Market already taken by Black Kite, SandboxAQ and Cloudflare", kept: "Check competitors before going further" },
      { idea: "Protecting crypto assets from quantum computers", why: "Already served at the top by Coinbase, BitGo and Project Eleven", kept: "Dates set by regulators matter: NIST's deadline to retire RSA is 2035" },
      { idea: "Antivirus and insurance for people who use agents", why: "Norton already protects agents", kept: "Prevent first, then repair" },
      { idea: "Security for payments between AI agents", why: "Set aside on 5 December for a fresh start", kept: "Start from 2035, and build something that grows with each client" },
    ],
    pathNote: "Ideas dropped before this one, from the project's decision log" },

  { key: "vision", tab: "The vision", title: "Why we chose context",
    body: [
      "This idea started with one question. Why does AI fail inside companies? The most cited cause in the research was missing memory and context.",
      "In 2026 most AI tools start each task from zero. They do not know why an order was late, why a machine stopped last week or what the owner decided in a meeting. That knowledge sits in pieces: in people's heads, emails, spreadsheets and separate systems.",
      "Gartner calls the result context debt. Each AI tool builds its own small context, so costs grow and nothing scales. Our answer is one shared context for the whole company, kept by AI and open to everyone who needs it.",
      "That changes how people work. The owner and the person on the shop floor see the same facts. Layers that only carry information up and down are no longer needed. The work becomes horizontal. AI does the heavy work, and people do the creative and strategic part.",
      "This view was not new in 2026. Analysts already named context as the bottleneck. That confirmed the problem, and it meant our difference had to be in how we deliver it. The next slides show how.",
    ],
    diagram: "context",
    signals: [
      { fact: "Only about 5% of AI pilots paid off fast. The main cause: tools that keep no memory and do not adapt to context", src: "MIT NANDA, via Fortune, 2025", url: "https://fortune.com/2025/08/18/mit-report-95-percent-generative-ai-pilots-at-companies-failing-cfo/" },
      { fact: "Gartner treats “context engineering” as its own discipline and warns of “context debt” when each AI tool builds its own context", src: "Gartner, 2026", url: "https://www.gartner.com/en/articles/context-engineering" },
      { fact: "80% of people say AI made them more productive, but only 37% of companies see it in profit. The ones that gained redesigned the work", src: "McKinsey", url: "https://www.mckinsey.com/capabilities/people-and-organization/our-insights/ai-is-changing-work-now-it-has-to-change-the-organization" },
      { fact: "Forecast: hierarchies give way to flat networks of small teams, each with its own AI agents", src: "McKinsey, The agentic organization", url: "https://www.mckinsey.com/capabilities/people-and-organizational-performance/our-insights/the-agentic-organization-contours-of-the-next-paradigm-for-the-ai-era" },
    ] },

  { key: "bet", tab: "The bet", title: "Frontier models cost more, small ones less",
    body: [
      "The second idea is about cost. Two prices move in opposite directions. Running frontier models, the most advanced ones, costs more each year, because they grow larger and reason longer. Reaching a fixed level of performance costs less each year.",
      "If both trends hold, a small model on a company's own server in 2035 does work that only frontier models could do a few years before. That led to two decisions.",
      "The first decision: no frontier models. An early draft kept them for the hardest tasks. We dropped that. Each call to a frontier model sends data out and adds to a bill that keeps growing. Each task goes to the smallest model that does it whole.",
      "The second decision: everything in-house. Company data is sensitive, and it will matter more by 2035. What belongs to the company stays inside it. Small models are what make this affordable for a mid-size company.",
      "This is the riskiest bet in the plan. In 2026, small tuned models win only narrow tasks. If that has not changed by 2035, the plan is to split the work into smaller tasks, each one handled by its own small model.",
    ],
    signals: [
      { fact: "Running frontier models became 3 to 18 times more expensive a year", src: "MIT FutureTech, The Price of Progress", url: "https://arxiv.org/abs/2511.23455" },
      { fact: "The price of a fixed level of AI performance fell about 13 times a year", src: "Epoch AI", url: "https://epoch.ai/publications/the-plunging-price-of-thought" },
      { fact: "Forecast: by 2027 companies use small task-specific models at least 3 times more than general ones", src: "Gartner, 2025", url: "https://www.gartner.com/en/newsroom/press-releases/2025-04-09-gartner-predicts-by-2027-organizations-will-use-small-task-specific-ai-models-three-times-more-than-general-purpose-large-language-models" },
      { fact: "A builder tuned an open model of 4 billion parameters on its own project data. It beat larger models on that task at a much lower cost", src: "CryptoBriefing, on Palantir's bootcamp, 2026", url: "https://cryptobriefing.com/palantir-nvidia-4b-model-outperforms-larger/" },
      { fact: "The limit today: small tuned models beat GPT-4 on narrow tasks such as classification and arithmetic", src: "arXiv 2510.21970", url: "https://arxiv.org/pdf/2510.21970v1" },
    ] },

  { key: "problem", tab: "The problem", title: "The mid-size company is stuck",
    body: [
      "Why mid-size companies? In 2026, AI built on a company's own context and its own models is something only large companies buy. Palantir, consultancies and the new deployment firms of OpenAI and Anthropic deliver it with engineers at each client. That approach does not reach a company of 200 people.",
      "Mid-size Brazilian companies want AI, but most stop at the pilot. Three obstacles hold them back, and none can be removed alone.",
      "Why industry first? Most plants have the same areas: production, stock, maintenance and purchasing. A model built for one plant's maintenance also fits the next plant. Profit in a plant is easy to measure, so the gain can be shown in numbers.",
      "The buyer is the owner. In a mid-size company, the owner signs and thinks in profit. The owner wants to know how much the company gains, that the data stays inside and that no AI team is needed.",
    ],
    obstacles: [
      { head: "Its context is scattered",
        text: "Each person, spreadsheet and system holds one piece of the company. An AI without that context makes mistakes and does not learn.",
        signal: { fact: "Gartner advises one reusable company context, with shared funding and rules, instead of one per AI agent", src: "Gartner, 2026", url: "https://www.gartner.com/en/articles/ai-context-platforms-agentic-ai-value-gap" } },
      { head: "Ready-made models take its data out",
        text: "The company's own data leaves the building, and the bill for frontier models grows every year.",
        signal: { fact: "89% of companies cut back or redid AI plans over cost. 1 in 5 had a breach linked to unapproved AI", src: "ITPro", url: "https://www.itpro.com/uk/technology/artificial-intelligence/ais-price-tag-is-starting-to-shape-its-path-through-the-enterprise-89-percent-of-enterprises-have-scaled-back-ai-deployments-over-token-costs-and-theyre-still-struggling-to-track-spending", src2: "VentureBeat", url2: "https://venturebeat.com/business/ibm-shadow-ai-breaches-cost-670k-more-97-of-firms-lack-controls" } },
      { head: "It has no AI team",
        text: "Tuning, installing and maintaining models in-house is work for specialist engineers it does not have.",
        signal: { fact: "48% of Brazilian companies name the lack of AI professionals as a main barrier", src: "AWS study, via TI Inside", url: "https://tiinside.com.br/19/03/2026/empresas-brasileiras-querem-ia-mas-ainda-esbarram-no-conhecimento-tecnico-mostra-pesquisa/" } },
    ],
    notes: [
      { fact: "61% of Brazilian companies are at an early stage of AI adoption", src: "Amcham and Humanizadas, via Folha PE", url: "https://www.folhape.com.br/economia/61-das-empresas-brasileiras-ainda-estao-nos-estagios-iniciais-de/524978/" },
      { fact: "80% of Brazilian companies use AI, but only 7% at the core of the business", src: "Forbes Brasil, 2026", url: "https://forbes.com.br/forbes-tech/2026/10/ia-chega-a-80-das-empresas-brasileiras-mas-so-7-usa-no-centro-do-negocio/" },
    ] },

  { key: "why2035", tab: "Why 2035", title: "Why it can only happen in 2035",
    body: [
      "Back to the two questions. Could this company be founded in 2026? No. Small models do not yet do whole jobs. A company's own models still need engineers at every client. Few mid-size companies have the hardware to run models.",
      "Does it need magic? No. Each piece exists in 2026, in tests or at large companies. The table shows where each one stands today and where we expect it in 2035.",
      "No single piece is enough. Microsoft, Glean and others already sell a shared company context in 2026. Mistral and Palantir already tune models for each client. What needs 2035 is all of it together, inside the company, at a price a mid-size company can pay.",
    ],
    needs: [
      { need: "Small models do the whole job",
        now: "Open models trail frontier models by about 4 months, but small tuned ones only win narrow tasks", src: "Epoch AI", url: "https://epoch.ai/data-insights/open-closed-eci-gap",
        then: "Models that fit a mid-size company's server do what frontier models did a few years earlier" },
      { need: "AI hardware is ordinary",
        now: "33% of PCs sold in 2025 had an AI chip. Forecast: 79% in 2030", src: "Omdia", url: "https://omdia.tech.informa.com/blogs/2026/oct/as-enterprise-ai-spend-continues-to-rise-the-pc-ecosystem-must-define-the-on-device-case-for-hybrid-ai",
        then: "Running models in-house is as normal as having a server" },
      { need: "AI that builds AI",
        now: "Palantir takes a client from zero to a use case in 1 to 5 days, with its engineers beside them", src: "Palantir", url: "https://www.hannovermesse.de/apollo/hannover_messe_2024/obs/Binary/A1354173/Palantir%20AIP%20Bootcamp.pdf",
        then: "Our factory reads the company's context and tunes the models with little human help" },
      { need: "Data stays at home",
        now: "Forecast: 60% of regulated companies move AI onto their own infrastructure by 2028", src: "Gartner", url: "https://www.gartner.com/en/newsroom/press-releases/2026-01-29-gartner-predicts-35-percent-of-countries-will-be-locked-into-region-specific-ai-platforms-by-2027",
        then: "Keeping data and models inside the company is the norm, and the rule in regulated sectors" },
      { need: "Flat organizations are accepted",
        now: "74% expect AI to bring smaller teams", src: "Gartner, 2026", url: "https://www.gartner.com/en/articles/ai-shaped-organization",
        then: "Working side by side on one context is the expected way to run a company" },
    ] },

  { key: "factory", tab: "Our company", title: "A software factory for AI",
    body: [
      "Both research reports raised the same objection. Built the usual way, this company is a consultancy. Each client needs engineers, so growth follows headcount and margins stay low.",
      "The answer came from one observation. Companies differ, but most of their work is alike. Every plant plans production, keeps stock, maintains machines and buys material. So we build those parts once, as a base of small models, one per area.",
      "For each client, our factory reads the company's context, matches it to the base and assembles that company's own network of models. People at the client review the rules and limits. The rest is done by machine.",
      "Palantir gets a client to a first use case in 1 to 5 days, with its engineers beside the client. Our factory aims at the same result with no engineers on site. That step lets one factory serve thousands of mid-size companies, and it is the step that needs 2035.",
      "We also deliver everything: the equipment, the installation, the models and the upkeep. The client buys and configures nothing.",
    ],
    diagram: "line",
    options: [
      { name: "A consultancy with engineers at each client", why: "Fits each client well. Growth follows headcount, and margins stay low." },
      { name: "One ready-made model for every company", why: "Quick to start. The data leaves the company, and the bill follows frontier prices." },
      { name: "A software factory with one base", why: "The base is shared and each client gets its own network. A new client costs little human work.", chosen: true },
    ] },

  { key: "learn", tab: "How it learns", title: "Better each client, no data out",
    body: [
      "A factory only beats a consultancy if it improves with each client. That raised a conflict. The base should learn from every plant, yet no plant's data may leave it.",
      "So learning happens in two places. Inside each client, the network improves with that client's own data, and the data stays there. Out of the client goes only a short report on what worked and what did not, with no company data in it.",
      "Before a report leaves, Revy reads it inside the client. Revy is a reviewer AI that we build and run apart from the factory. It releases a report only if it holds no company data.",
      "The base learns from patterns and results. A report might say that one wire type needs the crimping tool cleaned more often. Every plant on the base gets that lesson without knowing which plant sent it.",
      "Revy belongs to us, so a client has to trust it. That is why the client can read every report Revy releases.",
    ],
    diagram: "loop",
    signals: [
      { fact: "Federated learning trains one model across many devices without pooling their data. Google has used it since 2017", src: "Google Research", url: "https://research.google/blog/federated-learning-collaborative-machine-learning-without-centralized-training-data/" },
    ] },

  { key: "client", tab: "One client", title: "One client: Condutta",
    body: [
      "To show the company at work, this prototype follows one client in 2035. Condutta Comp. is a fictional supplier in Camaçari, Bahia. It makes high-voltage wiring harnesses for electric cars.",
      "Why this kind of client? Carmakers that build electric cars in Brazil want more local parts. Harness assembly is still mostly manual in 2026, so the change by 2035 is easy to see.",
      "In our scenario, about 200 people built harnesses almost by hand in 2026. In 2035, 210 people make three times as much. Robotic cells, autonomous carts and camera inspection share one context with the people. No one was laid off. People moved from assembly to running the cells, maintenance and planning.",
      "We checked the figures against real ranges. Brazil counts an industry with 100 to 499 people as mid-size, so 210 fits. R$ 180m a year falls in a BNDES mid-size band. R$ 860k per person is close to the 2025 auto-parts average of about R$ 900k.",
    ],
    figures: [
      { label: "People", a: "200", b: "210" },
      { label: "Revenue a year (2026 reais)", a: "R$ 60m", b: "R$ 180m" },
      { label: "Revenue per person", a: "R$ 300k", b: "R$ 860k" },
    ],
    signalsNote: "Signals and checks, 2025 and 2026",
    signals: [
      { fact: "BYD aims to make over half of the parts of its Camaçari cars in Brazil and is looking for local suppliers", src: "BYD", url: "https://www.byd.com/br/noticias-byd-brasil/byd-reforca-compromisso-com-a-producao-nacional-e-lanca-campanha.html" },
      { fact: "Electrified cars reached 21.8% of Brazil's light-vehicle sales in August 2026", src: "Band", url: "https://www.band.com.br/bandmotor/carros-eletrificados-chegam-a-1-milhao-no-brasil-participacao-supera-21" },
      { fact: "Sebrae and IBGE count an industry with 100 to 499 employees as mid-size", src: "DIEESE and Sebrae", url: "https://www.dieese.org.br/anuario/2011/anuarioSebrae10-11/15.html" },
      { fact: "BNDES places companies with R$ 90m to R$ 300m a year in its “Medium II” band", src: "BNDES", url: "https://www.bndes.gov.br/wps/portal/site/home/financiamento/guia/porte-de-empresa" },
      { fact: "Auto-parts makers expected about R$ 276bn in 2025 with about 305,000 workers, near R$ 900k per person", src: "Sindipeças, via AutoData", url: "https://www.autodata.com.br/noticias/2025/10/20/sindipecas-estima-crescimento-de-3-para-o-ano-que-vem/95608/" },
    ] },

  { key: "enter", tab: "Enter", title: "Enter Condutta's network",
    body: [
      "You are about to see the network we built for Condutta, as it runs on Tuesday, 6 November 2035, at 08:00.",
      "Times and counts inside are illustrative. They follow the metrics in the spec and add up across the page.",
    ] },
];

/* ---------- How we built this with AI ---------- */
D.builtWithAI = {
  lead: "One person, two days, Claude Code as the working partner. The decisions were human; the research, drafting and prototypes were done with AI and checked against sources.",
  rows: [
    { what: "Reading the case and filtering ideas", tool: "Claude Code", outcome: "A “why 2035” test that discarded climate, quantum and agent-payment ideas before this one." },
    { what: "Research with sources", tool: "Claude Code + web search, parallel sessions", outcome: "Market and 2035 reports where every figure is tagged primary, secondary or weak; a claim about Palantir that did not hold up was corrected." },
    { what: "A written spec, decision by decision", tool: "Claude Code", outcome: "Two specs (the company and this page) in which every decision is recorded in the founder's own words." },
    { what: "Industry vocabulary", tool: "Claude Code, /reframe skill", outcome: "Roles and terms renamed to what a Brazilian plant actually says: andon, PCP, OEE, OTIF." },
    { what: "Three visual prototypes", tool: "Claude Code, design skill", outcome: "Three ways to show the network, compared before choosing one." },
    { what: "An outside reviewer of the process", tool: "A Claude Code agent", outcome: "A log of every choice, tool and source, ready for the summary video." },
  ],
};

/* ---------- Formatting ---------- */
const F = {
  brlk: v => "R$ " + v.toLocaleString("en-US") + "k",
  int: v => v.toLocaleString("en-US"),
  pct: v => v.toFixed(1) + "%",
  usdk: v => "US$ " + Math.round(v / D.brlPerUsd) + "k",
};
