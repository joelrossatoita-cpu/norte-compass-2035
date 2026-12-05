const layerCopy = {
  path: [
    "What would a business owner in 2035 struggle to do, even with capable AI in every department? I reached that question after five earlier ideas. Looking back, the hardest part was finding a reason for the year itself.",
    "I set climate adaptation aside because I expected many applicants to explore it. Then I looked at quantum readiness assessments and protection for crypto assets. A competitor search turned up companies already selling versions of both. I still owed the reader an explanation for why either business belonged in 2035.",
    "I explored insurance for people who use AI agents, then security for payments between agents. On 5 December I put the payments work away and started again. This time I began with an assumption about work. If people routinely let software make decisions for them by 2035, what does each decision depend on?"
  ],
  vision: [
    "Suppose a customer asks for an earlier delivery. Sales can answer in seconds. Production can draw up a new schedule just as fast. But sales knows what the customer will accept, while someone on the shop floor knows a machine needs repair. Both departments can do their jobs well and still promise a date the plant will miss.",
    "I chose shared context because giving each department more autonomy makes this gap more expensive. By context I mean the facts behind a decision, including which orders are due, which equipment is available, and who can approve a change. The people and models working on an order need access to the same current facts.",
    "This changes who can act. If the earlier delivery fits the schedule, the sales team can respond within its authority. If it displaces another customer's order, the owner sees both commitments and decides which to honor. People can delegate the checks and still own the trade-off."
  ],
  bet: [
    "I needed a way for a manufacturer to run that system on its own equipment. Two trends in the research described different costs. Building or running the most capable model can grow more expensive. At the same time, the price of completing a familiar task at a fixed level of quality can fall.",
    "My bet is that by 2035 a small model can do a bounded industrial job that once required a much larger model. Checking whether an order fits the production schedule is one such job. I chose to keep the work inside the plant, including the records the model needs to answer.",
    "Evidence from a specialized task cannot tell me that a model can run an entire department. Each installation therefore needs to establish which decisions the model can make and when a person must step in."
  ],
  problem: [
    "I chose mid-size Brazilian manufacturers because the same tension appears twice. A single plant has enough equipment, people, and orders to make coordination difficult. Across plants, much of the work repeats. Every manufacturer has to keep stock, maintain machines, and commit to delivery dates.",
    "The owner who signs the contract has a practical question. Will the system earn enough through fewer delays, less scrap, or better use of equipment to cover its cost? A plant can have years of records and still lack the specialists to turn those records into a working system."
  ],
  why2035: [
    "Engineers can already assemble a custom system for one client. The economic test I chose is the second installation. If the same number of engineers must spend the same amount of time at the next factory, serving more clients still means hiring more engineers.",
    "My 2035 scenario depends on two changes. Small models must do useful work on equipment a mid-size plant can afford. Software must also take over part of the work of adapting those models to each customer. A cheaper model alone leaves most of the installation bill intact.",
    "The evidence beside this account is what I could observe in 2026. The 2035 figures and capabilities are assumptions. I would test the business by recording the specialist hours required at successive installations and the decisions each plant can safely delegate."
  ],
  factory: [
    "Two research reports raised the same objection to my idea. Custom implementation sounds like consulting. My answer was a software factory with a common base of small models for work that manufacturers share.",
    "With permission, the system reads the new plant's records, selects models for its departments, and adapts them to its equipment. People at the plant review permissions and spending limits. A replacement part within the purchasing limit can be ordered locally. A commitment that affects an important customer can go to the owner.",
    "My company supplies the equipment, installation, and upkeep. Its ability to serve more plants depends on how much of the installation work repeats in software. The buyer's return depends on a different measure, the change in the plant's own operating profit."
  ],
  learn: [
    "I wanted the first installation to improve the second while keeping each plant's records private. A maintenance team might find that a particular wire calls for more frequent cleaning of a tool. Its model can retain the machine history inside the plant.",
    "For a lesson that could help another plant, the system prepares a report. Revy, a separate review model, checks the report locally before release. The common base receives the approved lesson. The customer can inspect what left the plant. That matters because my company also builds Revy."
  ],
  client: [
    "To see whether the proposal held together, I needed a customer with identifiable machines, workers, and buyers. I created Condutta, a fictional manufacturer of high-voltage wiring for electric vehicles in Camaçari, Bahia. Automakers' plans for local sourcing helped me choose the location.",
    "In the 2035 scenario, Condutta employs 210 people and has annual revenue of R$180 million in 2026 reais. I compared those assumptions with industrial employment bands and revenue per worker in the auto-parts sector. Condutta gives the evaluator a place to inspect what an installation would do."
  ],
  process: [
    "I used Claude Code to collect sources and explore alternatives. When the first suggestions moved too quickly toward choosing a company, I asked for research first. Once I had chosen the context problem, I commissioned two parallel investigations into the market and the conditions that could change by 2035.",
    "One draft said Palantir could build a model in 48 hours. I asked for the training document. The brochure described a bootcamp lasting one to five days with Palantir engineers working alongside the client. It gave no such training time. I corrected the specification. The example supported a narrower claim, that a team could demonstrate a use case with close engineering support.",
    "I used the specification to build and compare interfaces with AI. The demo makes several choices inspectable, including who approves an exception, what stays inside the plant, and how the owner can check a reported gain."
  ],
  enter: [
    "The demo begins on 6 November 2035. During the simulated shift, a sensor flags wear on robot C-4's applicator. Maintenance finds a spare and a break in the production schedule. Rafael receives a change booked for noon and can undo it.",
    "Operation follows the event across departments. Actions shows the decisions that still need the owner's approval. Data lets the owner inspect how the simulation calculates additional profit. Together they let you test the original question against one working example. What can a plant delegate once its people and models share the facts behind a decision?"
  ]
};
