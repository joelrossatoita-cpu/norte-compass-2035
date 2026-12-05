const layerCopy = {
  path: [
    "I started with a test for each idea. Could someone found this company in 2026? What evidence today makes the company plausible in 2035?",
    "I set climate adaptation aside because I expected many candidates to choose it. A competitor search changed my view of two quantum ideas. Companies already sold readiness assessments and protection for crypto assets.",
    "Next I explored insurance for people using AI agents, then security for payments between agents. On 5 December I set that work aside. I kept one question for the next idea. What could a company learn from each customer that would help the next one?"
  ],
  vision: [
    "Why would an AI system miss a delivery problem that a plant manager could see? Sales knows the customer changed the date. Production has the old schedule. Someone on the shop floor knows the machine has stopped.",
    "I chose to work on shared context. In the company I imagine for 2035, the owner and the operator can see the same order, the same deadline, and why the plan changed. They can spend their time deciding what to do.",
    "Gartner already described the cost of maintaining separate context for each AI tool. That gave me a reason to believe the problem existed. I still needed a way to deliver the system to factories that could afford few specialists."
  ],
  bet: [
    "The cost research put two different prices side by side. One is the cost of running the most capable model available. The other is the price of completing a task at a fixed level of performance.",
    "My bet for 2035 is that a small model on a manufacturer's own equipment can complete a job that once required a frontier model. I dropped an early proposal to send harder tasks to an outside provider. Local models keep the plant's records inside and let the owner plan for equipment costs.",
    "This is the largest technical uncertainty in the case. Today's evidence concerns narrow tasks. If small models still struggle with a whole job in 2035, the system would need to divide the job into tasks that each model can complete."
  ],
  problem: [
    "I chose mid-size Brazilian manufacturers because plants share enough work to reuse part of an installation. Each plant schedules production, orders materials, and maintains machines. The workers, equipment, and rules differ at each site.",
    "The owner signs the purchase. A plant may have years of production records and still lack the people to tune models, install them, and keep them running. Its owner needs to see what changed in operating profit and know who can read the records."
  ],
  why2035: [
    "Palantir's bootcamp showed what a client and a team of engineers could build together in 2026. It also exposed the cost of serving the next client. Someone still had to do the installation work again.",
    "My 2035 scenario requires small models that can finish useful jobs, affordable equipment on site, and software that can adapt those models with little help. The table pairs each assumption with evidence available when I built the case. The 2035 column contains my projections."
  ],
  factory: [
    "Two research reports raised the same objection. If every new customer requires its own team of engineers, the business grows by hiring more engineers. I chose a software factory with a shared base of models for work that plants have in common.",
    "For each installation, the factory reads the plant's records with permission and selects models for its departments. It adapts them to the equipment and the way the plant works. People at the site review spending limits, permissions, and decisions that need approval.",
    "The company supplies the equipment, installation, and upkeep. The business depends on how much skilled work the next installation takes. I left pricing and market size open. The financial figures in the demo estimate the client's operating gains."
  ],
  learn: [
    "One plant might learn that a certain type of wire requires more frequent cleaning of its crimping tool. Its own model can use the maintenance history to improve the schedule. Other plants could use the lesson without seeing the original records.",
    "In the proposed system, a separate reviewer called Revy checks a short report inside the plant before it leaves. The shared base receives the approved lesson. The client can inspect every released report because the same company that builds the factory also owns Revy."
  ],
  client: [
    "I needed a customer with enough detail to test the idea. I created Condutta, a fictional supplier of high-voltage wiring for electric cars in Camaçari, Bahia. Carmakers' plans to buy more parts locally informed the choice of location.",
    "In the scenario, Condutta employs 210 people in 2035 and earns R$180 million a year in 2026 reais. I checked the headcount against Brazilian industrial size bands and compared revenue per worker with the auto-parts sector. Those checks helped size a fictional customer."
  ],
  enter: [
    "The demo opens at 08:00 on 6 November 2035. Its clock, decisions, and financial results are simulated. Follow an event across the plant or inspect a source of operating profit to see how the assumptions work together.",
    "In one example, a sensor detects wear on a crimping tool. Maintenance checks the stockroom and the production schedule, then books the change during lunch. Rafael receives the machine history and can undo the booking."
  ],
  process: [
    "I used Claude Code to research markets, compare evidence, and draft the specification. On 5 December I asked for two parallel investigations. One examined buyers and delivery costs. The other examined which changes by 2035 could make local AI practical.",
    "When an early draft claimed Palantir could build a model in 48 hours, I asked to see the training document. It described a bootcamp of one to five days. I corrected the claim and used the distinction to define the work our software factory would have to automate.",
    "I used AI to build several interfaces from the same specification. Comparing those versions gave me a concrete choice about what an evaluator should see, from the reasoning behind the idea to a working example on the factory floor."
  ]
};
