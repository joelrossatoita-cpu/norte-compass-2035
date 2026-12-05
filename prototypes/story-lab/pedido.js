const layerCopy = {
  path: [
    "It is 11:05 in the factory I imagined for 2035. A carmaker wants 800 wiring harnesses a day early. Sales can answer in seconds. What would it take for the factory to keep the promise?",
    "I arrived at that question after exploring five other ideas. I set climate adaptation aside because I expected many candidates to choose it. For two quantum security ideas, a search turned up companies already selling versions of what I had in mind. I also explored insurance for people using agents and security for payments between agents.",
    "On 5 December I put the payments idea aside and started again. I wanted to explore what happens inside a company when people give AI more authority. The order in this story is a test I built into the demo. It lets you follow one decision across departments and see where the owner's judgment still matters."
  ],
  vision: [
    "To answer the carmaker, someone needs the revised order, the stock on hand, and the hours available on the production line. Sales has the first fact. The other two belong to people with different jobs. In many plants, a manager would make the calls and piece together a reply.",
    "Now suppose each department in 2035 has an agent that can act on its own records. Sales can confirm a date while Production assigns those same hours to another customer. Both agents can follow their instructions. The factory still owes two customers the same hours.",
    "That is why I chose shared context. In my scenario, people and local models work from the same record of orders, capacity, and prior decisions. Employees can settle routine questions within the authority the owner gives them. The owner sees the exceptions with the facts needed to decide."
  ],
  bet: [
    "Checking whether a production cell has enough hours for Thursday is a specific task. My economic bet is that by 2035 a small model on the plant's equipment can handle enough jobs like this to justify a local installation.",
    "Two prices matter. The research tracks the rising cost of developing or running the strongest models and the falling price of a given level of performance. That second trend gives a manufacturer a reason to revisit what its own hardware could do. It does not establish that a small model can run a department.",
    "I chose models that stay inside each plant. The manufacturer keeps its orders and production history on its equipment. The company I designed takes responsibility for selecting, adapting, and maintaining the models. The customer still needs people who can judge whether a proposed action makes sense."
  ],
  problem: [
    "The customer I chose is a mid-size Brazilian manufacturer. Its owner already pays for machines, stock, and people who know how long a batch really takes. Hiring a permanent team of AI engineers adds another expense before the plant has shipped a single extra order.",
    "Industry gives my company a place to start. Each plant schedules equipment, buys materials, and promises dates. Its parts and customers vary. The repeated work gives us something to build once. The differences tell us what each installation must learn on site."
  ],
  why2035: [
    "A consultancy could assemble a team to integrate one plant today. The harder test comes after a successful first installation. How many of those engineers must start again at plant two?",
    "My scenario needs capable local models, hardware a mid-size plant can afford, and software that can adapt the models with less engineering time. Each assumption does a different job. The first two let a plant run the system. The third gives my company a way to serve many plants.",
    "The evidence alongside this chapter describes conditions visible in 2026. I use 2035 to test what becomes possible if the trends continue. If each installation still takes the same amount of specialist work, the case for a repeatable software business weakens even if the technology works."
  ],
  factory: [
    "I designed a software factory. Its shared base contains small models for work such as scheduling and purchasing. With the client's permission, the installation software reads local records, selects the models, and adapts them to the plant. The client reviews permissions and approval rules before the system takes action.",
    "For the order in our demo, the plant reserves a promise to a carmaker for the owner. The delivery model can check stock, compare dates, and prepare a proposal. The operator who knows the line can work from the same schedule. Nobody has to collect those facts again before the owner can answer.",
    "The manufacturer pays for the installation and its continued operation. I left the pricing formula open. The financial figures in the demo show how the customer could examine its operating gains. My company's economics depend on how much work it can reuse at the next installation."
  ],
  learn: [
    "Once a carmaker accepts a split shipment, the local system records the agreed dates and the reason the owner approved them. Next time, the plant has a record of what it promised and why. The original order and its terms stay on site.",
    "Another factory could use a general lesson about checking capacity before proposing a split delivery. In the proposed design, a separate AI reviewer, Revy, checks the report inside the plant. Only a report cleared of client data can reach the shared model base. The customer can inspect what leaves its site."
  ],
  client: [
    "To test the company's design, I created Condutta, a fictional supplier of high-voltage wiring harnesses in Camaçari, Bahia. A wiring harness is a set of cables and connectors assembled for a vehicle. A carmaker needs the right harnesses on the day its cars reach the line.",
    "I sized Condutta as a mid-size industrial customer using Brazilian headcount bands and a comparison with revenue per worker in the auto-parts industry. The 2035 scenario has 210 employees and annual revenue of R$180 million in 2026 reais. Its owner, Marina Costa, has the authority to commit to a delivery date."
  ],
  process: [
    "I used Claude Code to search for evidence, compare competitors, draft the specification, and build several interfaces. Two parallel investigations tested the idea from different directions. One looked at buyers and installation work. The other examined the technical changes the company would need by 2035.",
    "An early draft attributed a 48-hour model build to Palantir. I requested the training document. It described a bootcamp lasting one to five days. I corrected the claim. The bootcamp gave me an example of what engineers and a customer could do together. It left open how my company could repeat that work at another plant.",
    "The prototype let me check the proposal at the level of a single decision. I could specify which records the model reads, who can approve a promise, and what changes in Production after the owner answers."
  ],
  enter: [
    "In Operation, follow Vento EV's request to bring 800 harnesses forward from Friday to Thursday. At 11:05, the delivery model reads the plan, the stock, and the free hours. It can offer 640 harnesses on Thursday and the other 160 at 08:00 on Friday.",
    "The model waits for Marina to approve the split. After her approval, Vento EV gets the new dates, Lúcia receives the update, and Production sees the same commitment. The plant, the orders, and the results are simulated. The decision shows what my software factory would have to deliver for a real owner to trust it."
  ]
};
