const layerCopy = {
  path: [
    "Suppose I can build the right AI system for one Brazilian factory. What happens when a second owner calls? If I need to send another team of engineers for the same work, I have to charge the second owner for those hours, too. That question shaped the company I designed for 2035.",
    "I reached it after a change of direction. I had explored climate adaptation, then two ideas about quantum computing. A search for competitors turned up companies already addressing both quantum proposals. I also explored insurance for people using AI agents and security for payments between agents.",
    "On 5 December I put the payments idea aside and started again. My new question concerned what happens inside a company once several departments can act through AI. Two research reports brought me back to the second installation. A team could already build a custom system. What would make it affordable to repeat?"
  ],
  vision: [
    "In the factory I imagine for 2035, sales can respond to a customer in seconds. Production can revise the day's schedule just as quickly. If sales sees an old schedule, the company can promise a delivery that the plant has already lost the capacity to make.",
    "Shared context means that both teams work with the same order, machine availability, and customer commitments. When a customer asks for an earlier delivery, the sales representative can see which other order would move. The representative can negotiate with the customer. The owner can reserve the final call when changing a promise to another buyer.",
    "Giving a plant that capability means learning its machines, records, and rules. Another manufacturer needs many of the same decisions, but its commitments and permissions will differ. I chose to build the means of producing a local system for each customer."
  ],
  bet: [
    "The price of reaching the highest level of AI performance and the price of doing a familiar task can move in different directions. A manufacturer deciding when to reorder a part cares about the cost and reliability of that decision.",
    "My technical bet is that by 2035 a small model running at the plant can handle more of a department's routine work. The company can then reuse a model built for purchasing and adapt it to the next buyer's records. The buyer keeps its purchase orders on site.",
    "Model capability comes first. If a local model cannot do the work within the plant's limits, a cheaper installation still delivers the wrong product."
  ],
  problem: [
    "A mid-size Brazilian manufacturer is large enough for a late delivery to involve production, purchasing, and sales. Its owner may still lack a team that can build, deploy, and maintain models for all three.",
    "I chose industry as the starting market because equipment maintenance, materials, and production schedules recur across plants. The owner's question is concrete. What will this change on my floor, and how much of the gain will remain after I pay for the equipment and service?"
  ],
  why2035: [
    "In 2026, Palantir's bootcamp already shows a client and engineers working together on a problem. It establishes that an assisted installation is possible. It leaves open how much specialist work a mid-size customer must buy.",
    "Three conditions have to hold in my 2035 scenario. Local models must perform the jobs that buyers need. The hardware must fit a mid-size plant's budget. The software must handle enough of the adaptation that a specialist can concentrate on what is unusual about the next site.",
    "I would compare two similar installations. How many specialist hours did each require before its users could trust the system? Which parts had to be rebuilt? If the same work returns at every site, the main economic assumption has failed. The demo illustrates what the buyer receives. Actual installations would be needed to test the cost."
  ],
  factory: [
    "My company supplies the equipment, installs the models, and maintains the system. It starts each installation with a shared base of models for common industrial work. With the customer's permission, the software reads local records, selects relevant models, and adapts them on site.",
    "A plant may allow an agent to order a standard part within a spending limit. Moving a customer's delivery date may require the owner's approval. The people responsible for the operation review those limits before the system acts. A new customer can reuse the purchasing model and set different limits.",
    "This separates two economic questions. The first is whether the plant earns more through better decisions. The second is what my company spends to install and support the system. I left pricing open in the case. A simulated gain for the plant is only one input to that decision."
  ],
  learn: [
    "Suppose a maintenance team learns that a type of wire calls for more frequent cleaning of a crimping tool. The local model can use the machine's service history to revise the schedule. The next plant could benefit from knowing which relationship to check in its own records.",
    "In the proposed system, the local installation writes a report about the lesson. Revy checks that report inside the plant before any lesson can enter the shared base. The customer can inspect what was released. The original machine readings and service records stay on site.",
    "The second installation gains a better starting point. Its maintenance team still has to establish whether the relationship holds for its own tools."
  ],
  client: [
    "I created Condutta as a customer of the software factory. It is a fictional high-voltage wiring supplier in Camaçari, Bahia. Its delivery promises depend on the condition of a tool, the availability of terminals, and the production sequence.",
    "I sized the scenario at 210 employees and annual revenue of R$180 million in 2026 reais. Brazilian industrial size bands and auto-parts revenue per worker informed those assumptions. A specific buyer let me ask who authorizes a change and where its financial effect would appear."
  ],
  process: [
    "I used Claude Code to run two investigations. One examined the market and the work involved in serving customers. The other examined which changes by 2035 could make local AI practical. Both raised the cost of assigning engineers to every installation. I responded by specifying the shared model base and the work that each plant must still do.",
    "I also asked for Palantir's original training document after a draft claimed a model could be built in 48 hours. The document described a bootcamp of one to five days. It did not establish how long a production installation takes. I corrected the draft and kept installation effort as an assumption to test.",
    "I used AI to turn the specification into interface studies. The owner view made me account for approvals and operating gains. The plant view let me trace a decision back to the records and people involved."
  ],
  enter: [
    "The simulated shift begins at 08:00 on 6 November 2035. Later that morning a sensor reports wear on robot C-4. The maintenance model uses the production schedule and the spare in stock to book a tool change at lunch. Rafael receives the job and can undo the booking.",
    "Operation shows the evidence behind that decision. Actions shows where Marina's approval is required. Data breaks down the plant's estimated operating gains. Together the three views describe what the first owner would buy. The business I propose depends on delivering the same capabilities to the second owner with fewer hours of specialist work."
  ]
};
