const trajectoryIntro = [
  {
    "key": "intro0",
    "tab": "The test",
    "body": [
      "The case asks for a company for 2035, so I turned it into a test with two questions. The first asks whether someone could found the company in 2026. If someone could, the year adds nothing, and the idea is too weak for this case. The second asks whether the company depends on a change that shows no sign today. If it does, the idea is fiction. An idea worth keeping has a change already visible in 2026 and only works once that change has gone further by 2035.",
      "Five ideas came before the one on this page. Climate adaptation was the first, on 27 November. I dropped it within minutes because it looked too easy, and I expected many other applicants to choose it. Originality stayed as a filter after that.",
      "Two quantum ideas came next. One was a score that tells a company how exposed it is to quantum computers. The other was protection for crypto assets against those computers. A competitor check found Black Kite, SandboxAQ and Cloudflare already selling the first, and Coinbase, BitGo and Project Eleven already serving the second. Both failed the first question, because companies already ran them in 2026.",
      "Next came antivirus with insurance for people who use AI agents. Norton already protects agents, so I narrowed the idea to security for payments between agents, built on a closed reputation network that tells a business whom its agent is paying.",
      "The more detail I added to the payments idea, the more it became a 2026 problem. The final discussions were about winning the first sellers, for example by giving bakeries free protection in exchange for their data. I was solving the launch of a product that could exist today. When the deadline moved to Sunday, 6 December, I set it aside on 5 December and started over with an idea that interested me more.",
      "The five ideas left two lessons. Start from the world of 2035 and use 2026 only for signals. Look for something that grows in value with each client."
    ]
  },
  {
    "key": "intro1",
    "tab": "The idea",
    "body": [
      "Four minutes after I dropped the payments idea, I described the new one in full. It came from a conviction I already held about where AI is going.",
      "In 2026, each AI tool in a company works alone. The sales assistant does not know what purchasing promised a supplier last week. Each person, spreadsheet and system holds one piece of the company. I believe the largest gain from AI comes from keeping the context of the whole company, so that every person and every tool works on the same facts. AI does the heavy work, and people keep the creative and strategic part. I call that a horizontal company, and chapter 5 shows what it means in practice.",
      "An economic bet came with the conviction. Frontier AI, the most capable models, keeps getting more expensive to run, while a fixed level of performance keeps getting cheaper. So instead of tying companies to ready-made models from a lab, my company implements models built for each case, small enough to run inside the client.",
      "Factories were not part of the idea at the start. It was an idea about companies in general."
    ],
    "signals": [
      {
        "fact": "Only about 5% of AI pilots paid off fast, and the main cause was tools that keep no memory and do not adapt to context.",
        "src": "MIT NANDA, via Fortune",
        "url": "https://fortune.com/2025/08/18/mit-report-95-percent-generative-ai-pilots-at-companies-failing-cfo/"
      },
      {
        "fact": "Gartner treats context engineering as its own discipline and warns of context debt when each AI tool builds its own context.",
        "src": "Gartner",
        "url": "https://www.gartner.com/en/articles/context-engineering"
      },
      {
        "fact": "Running frontier models became 3 to 18 times more expensive a year.",
        "src": "MIT FutureTech, The Price of Progress",
        "url": "https://arxiv.org/abs/2511.23455"
      },
      {
        "fact": "The price of a fixed level of AI performance fell about 13 times a year.",
        "src": "Epoch AI",
        "url": "https://epoch.ai/publications/the-plunging-price-of-thought"
      }
    ]
  },
  {
    "key": "intro2",
    "tab": "The choices",
    "body": [
      "Right after I described the idea, I asked for two research reports in parallel sessions, one on the market and one on AI inside companies in 2035. The market report found that each piece of the idea already had an owner in 2026. Glean and Microsoft sell a shared company context, and Mistral and Palantir tune models for each client. Both reports raised the same objection. Built the usual way, my company was a consultancy.",
      "So the idea on its own failed the first question of the test, and the year had to come from how the company delivers it. I made each later choice by asking what would fail in 2026.",
      "The first choice was the client. In 2026, AI built on a company's own context and its own models is something large companies buy. Palantir, consultancies and the deployment firms of OpenAI and Anthropic deliver it with engineers at each client, and a company of 200 people cannot pay for that. I chose mid-size Brazilian companies, because by 2035 the same delivery can reach many more of them. The buyer is the owner, who signs in a mid-size company and thinks in profit.",
      "The second choice answered the objection. A consultancy builds the system for one client. The trouble is the second client. If another team redoes most of the work, the cost follows engineering hours. I chose a software factory with a shared model library instead. Most companies do similar work, so the software reuses models from one client to the next and adapts them to each one. Engineers still take part, and the business metric is engineering hours per installation, falling from client to client. In 2026, nobody repeats an installation at the next client with far fewer hours. That step belongs to 2035.",
      "The third choice was the models. Company data is sensitive and will matter more by 2035, so it stays inside the company, and frontier models are out. Each task goes to the smallest model that does it whole, on equipment inside the client. In 2026 this choice fails, because small tuned models win only narrow tasks. It is the riskiest bet in the plan. If small models still cannot do whole jobs by 2035, the fallback is to split the work into smaller tasks, each handled by its own small model.",
      "The fourth choice was the first sector. I chose industry because a plant is where AI with the company's context acts on physical things, and the gain shows up in money: less scrap, fewer stoppages and deliveries on time. Almost every plant has the same areas, such as production, stock, maintenance and purchasing, so what the library learns in one plant serves the next. That overlap pays once software takes over part of the adaptation at each new plant, which is the 2035 condition from the second choice."
    ],
    "signals": [
      {
        "fact": "Small tuned models beat GPT-4 only on narrow tasks such as classification and arithmetic.",
        "src": "arXiv 2510.21970",
        "url": "https://arxiv.org/pdf/2510.21970v1"
      },
      {
        "fact": "48% of Brazilian companies name the lack of AI professionals as a main barrier.",
        "src": "AWS study, via TI Inside",
        "url": "https://tiinside.com.br/19/03/2026/empresas-brasileiras-querem-ia-mas-ainda-esbarram-no-conhecimento-tecnico-mostra-pesquisa/"
      },
      {
        "fact": "Anthropic's new services firm with Blackstone and Goldman aims at mid-size companies in the United States.",
        "src": "Anthropic",
        "url": "https://www.anthropic.com/news/enterprise-ai-services-company"
      }
    ]
  }
];
const trajectoryTitles = [
  "The test every idea had to pass",
  "The idea I already had",
  "How the year decided each choice",
  "Why 2035",
  "How the company works in a plant",
  "What one plant teaches the next",
  "Condutta, one client in 2035",
  "How I built the case with AI",
  "A Tuesday at Condutta"
];
const trajectoryCopy = {
  why2035: [
    "Only after I chose industry did I picture the plant of 2035. This is my view of that year. Most factories are moving toward automation, and in Brazil, a little behind, the process is arriving too. Automated factories are real, and the goal of my company is for agents to take control and guide most of a plant's operations.",
    "The view reinforced the choice of industry. In a 2035 plant, robotic cells, autonomous carts and camera inspection do much of the work next to older machines fitted with sensors. Each machine and each agent acts fast on its own, and someone has to coordinate all of them on the same context. That coordination is what my company sells. In 2026, a mid-size Brazilian plant would give the same company little to coordinate, because few of them invest in automation.",
    "Three pieces carry the company: small models that do whole jobs, hardware that runs them inside a mid-size plant, and software that adapts models from the library to each new plant. Each piece shows a signal in 2026, so the company needs no magic, and the table beside this chapter lists them. Only by 2035 do the three work together inside a mid-size plant."
  ],
  factory: [
    "In each plant we install a network of agents. Each agent runs a small model from our library and owns one kind of information, and all of them read and write one shared context with the plant's people, robots and machines. We supply the equipment the network runs on, install it, run it and maintain it. The client buys and configures nothing.",
    "At a new plant, our team reviews the plant's records with the people who use them. The software matches what this plant shares with the library and adapts those models to the plant's own data, inside the plant. Our engineers spend their hours on equipment or rules the software has not handled before.",
    "The plant's people set the limits. Production says which machines can replace one another. Purchasing sets how much an agent may spend alone. The owner names the commitments that need approval.",
    "Horizontal work means delegation inside those limits. Because everyone reads the same context, the company can hand routine decisions to people and agents. The maintenance agent books a tool change in a free slot, and the supply agent reorders stock below the spending limit. The owner receives only the trade-offs that need approval, each with both options. If a customer wants an earlier delivery and the slot is already promised to another customer, the owner sees both commitments and decides which customer to call.",
    "In 2026, Tulip and Augmentir already put configurable agents on the shop floor, and Siemens introduced AI agents for industrial automation. Glean and Microsoft keep the context of the office. We connect the floor, the office and the machines on one context that runs inside the plant, and we do the installation ourselves."
  ],
  learn: [
    "A software factory beats a consultancy only if it improves with each client, yet no plant's data may leave the plant. My answer was to split learning into two places.",
    "Inside each plant, the models improve with the plant's own data. Suppose maintenance finds that one wire type wears out its crimping tool sooner. The maintenance model uses the plant's records to change how often that tool gets replaced, and the records stay in the plant.",
    "What leaves the plant is a short report on what worked and what did not. Before it leaves, Revy reads it. Revy is our review AI. It runs inside the client, separate from the models that wrote the report, and it releases a report to our shared model library only if the report holds no client data. Revy belongs to us, so the client has to trust it. That is why the client can read every report that Revy releases. Revy is also the point of trust for the whole library. If it lets client data through once, every client loses a reason to trust the library.",
    "Other plants that use the same wire get the lesson without learning which plant sent it. Each released report covers a case that our engineers no longer need to handle by hand at the next plant, and that is how engineering hours per installation fall."
  ],
  client: [
    "The platform after this opening follows one fictional client, Condutta Comp. It makes high-voltage wiring harnesses for electric cars in Camaçari, Bahia, near the BYD plant. I chose this client because BYD wants more of its parts made locally, and harness assembly is still mostly manual in 2026, so the change by 2035 is easy to see.",
    "Founded in 1998 for combustion cars, Condutta moved to high voltage between 2027 and 2030 under Marina Costa, the founder's daughter and owner since 2028.",
    "In 2026, about 200 people built harnesses almost by hand. In 2035, 210 people produce about three times as much. Nobody was laid off. People moved from assembly to running the robotic cells, to maintenance and to planning. Two groups lose something in a horizontal company. Middle managers lose the task of carrying information up and down, and we help each client redesign those roles. Juniors lose the routine work where they used to learn, and the case leaves open where they will learn instead.",
    "Condutta's network includes agents for Production, Quality, Maintenance, Supply and Delivery. The Production agent reorders a cell's sequence on its own. A change to a date promised to a carmaker waits for Marina. Safety stops never enter the network and stay on the machine."
  ],
  process: [
    "I designed and ran agent workflows in Claude Code and Codex, using Orkas to connect the two. For each stage I set the question, assigned the work and decided what to carry into the spec. Independent questions could run in parallel. When a result would shape the business or the prototype, I gave another agent the evidence or the build to review.",
    "In Claude Code I opened two research sessions at the same time. One investigated who already sold company-specific AI. The other investigated what might become possible by 2035. Reading the reports together exposed a problem with my idea. If a team had to rebuild the system at every plant, Ceres would be a consultancy. I made engineering hours per installation a measure of whether the product could scale.",
    "I built a retrieval-augmented generation (RAG) system for the case so agents could look up relevant material as they worked. A passage retrieved from a document still needed my judgment. For example, when a claim about a model built in 48 hours reached the spec, I sent reading agents to the original Palantir brochure and the press coverage. The brochure described a one-to-five-day bootcamp with engineers on site. I removed the unsupported claim from both the report and the spec.",
    "I kept the product decisions myself. On 27 November I redirected the research toward what could change by 2035. On 5 December I ruled out frontier models for the hardest tasks. I recorded decisions in Git, and a reviewer agent maintained a journey log so I could trace a choice back to the discussion that produced it.",
    "In Codex I used the same approach to build the opening you just scrolled through. I asked one agent to study two animation references, then split the implementation. One agent built the nine stations while another synchronized the line and the chapters. A reviewer worked alongside them and tested the integrated page on desktop and mobile. When I asked for a model distinct from the operating plant, the team replaced the geometry and the reviewer checked that scrolling backward restored each station.",
    "I also used Ollama to run models locally and Promptfoo to evaluate their responses. The Tuesday shift illustrates why those responses matter. Booking a repair requires a spare and a time slot. Promising a customer an earlier delivery requires Marina's approval."
  ],
  enter: [
    "The platform opens on an ordinary Tuesday, 6 November 2035, at 08:00, and the day runs while the page is open.",
    "At 09:40 a sensor shows the applicator on robot C-4 at 92% of its life. The Maintenance agent finds a spare in stock and a free slot at lunch, books the change for 12:00 and sends the job to Rafael, the mechatronics technician. At 11:05 Vento EV asks to bring forward 800 harnesses. A promised date is Marina's decision, so the Delivery agent proposes a split across Thursday and Friday and waits for her.",
    "At 23:00 the day's lessons pass through Revy to the library. Times and counts inside are illustrative, and they add up across the screens."
  ]
};
