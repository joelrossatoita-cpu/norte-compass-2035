# IA dentro das empresas: mercado atual e viabilidade

**Data:** 05/12/2026 · **Método:** cerca de 25 buscas na web (Claude Code + WebSearch) e leitura direta de 4 fontes primárias (Anthropic, OpenAI, SEC/Palantir, arXiv).
**Ideia avaliada:** uma empresa que implementa IA dentro de empresas. A IA gerencia o contexto geral da empresa, todos trabalham "horizontalizados" sob o mesmo contexto, e em vez de prender o cliente a um modelo pronto ela monta modelos específicos (menores, mais baratos, adaptados) para cada caso.

Legenda: 🟢 fonte primária · 🟡 secundária confiável · 🔴 fraca ou a conferir · **[F]** fato · **[O]** opinião (minha ou de terceiros, sempre marcada)

---

## Resumo em 5 linhas

1. **O problema é real e medido:** a maior parte dos projetos de IA não dá retorno (MIT: ~95% dos pilotos sem efeito no resultado; McKinsey 2026: só 37% veem efeito no lucro), e as empresas temem vazamento, dependência de fornecedor e conta de tokens imprevisível.
2. **O espaço está lotado e os gigantes entraram em 2026:** OpenAI (DeployCo, US$ 4 bi+) e Anthropic (firma com Blackstone/Goldman, foco em empresas médias) criaram braços de implantação com engenheiros dentro do cliente; Palantir cresceu 148% no comercial dos EUA vendendo exatamente isso.
3. **Cada pedaço da ideia já tem dono:** "contexto da empresa" (Glean US$ 300 mi ARR, Microsoft Work IQ com 30 mi+ licenças, dezenas de startups de "context layer"); "modelo próprio por cliente" (Mistral Forge, Cohere North, Arcee, Palantir com modelos abertos ajustados).
4. **A economia dos modelos apoia a tese, com ressalva:** rodar a IA de ponta encarece de 3x a 18x por ano, enquanto o mesmo nível de desempenho barateia de 5x a 10x por ano; modelos pequenos ajustados vencem os grandes em tarefas estreitas, mas não em raciocínio aberto.
5. **O risco central é ser consultoria e não produto** (escala por gente, margem baixa); a originalidade provável não está em "implantar IA", e sim em algum recorte ainda vazio: o "horizontalizar" o trabalho como objetivo, um público (médias empresas brasileiras, LGPD, português) ou um ativo que acumula com o tempo.

---

## 1. Quem já faz algo parecido

### 1.1 Laboratórios de IA virando consultoria (o movimento mais importante de 2026)

- **[F] OpenAI Deployment Company ("DeployCo"), 11/05/2026.** Empresa nova, de maioria da OpenAI, com "mais de US$ 4 bilhões de investimento inicial", 19 sócios (TPG lidera; Bain & Company, Capgemini e McKinsey são investidores). Compra a consultoria Tomoro, que traz cerca de 150 engenheiros que trabalham dentro do cliente (FDEs, *forward deployed engineers*). 🟢 [OpenAI](https://openai.com/index/openai-launches-the-deployment-company/)
- **[F] O chefe de FDE da OpenAI, Colin Jarvis, diz que em ~80% dos casos o problema é a implantação, não a capacidade do modelo.** 🟡 [The Next Web](https://thenextweb.com/news/openai-colin-jarvis-enterprise-ai-deployment-fde-humanx)
- **[F] Anthropic, 04/05/2026:** nova empresa de serviços de IA com Blackstone, Hellman & Friedman e Goldman Sachs (mais General Atlantic, Apollo, GIC, Sequoia e outros). Engenheiros da firma trabalham junto com a equipe de IA aplicada da Anthropic para construir sistemas sob medida com Claude. **Público declarado: empresas médias** (bancos regionais, indústrias médias, redes regionais de saúde). O valor investido não aparece na página. 🟢 [Anthropic](https://www.anthropic.com/news/enterprise-ai-services-company)
  - A imprensa chama a firma de **Ode** e cita US$ 1,5 bi; esses números não estão na página oficial. 🔴 [MarketScale](https://www.marketscale.com/industries/software-and-technology/anthropics-15b-joint-venture-ode-puts-forward-deployed-engineers-inside-enterprise-clients-to-close-the-ai-implementation-gap)
  - Anthropic também teria lançado um programa de US$ 100 mi para formar 10 mil engenheiros de implantação (out/2026). 🔴 [Channel Insider](https://www.channelinsider.com/channel-business/news-anthropic-100m-claude-enterprise-ai-engineers/)
- **[F] Palantir, 3º tri 2026:** receita total de US$ 2,313 bi (+96% no ano); receita comercial nos EUA de US$ 984 mi (+148%), passando a receita de governo dos EUA pela primeira vez. A plataforma AIP inclui "modelos abertos ajustados" (*fine-tuned open-weight models*) organizados na ontologia do cliente, e o CEO fala em "movimento de IA soberana". 🟢 [SEC 8-K](https://www.sec.gov/Archives/edgar/data/0001321655/000132165526000045/a2026q3ex991pressrelease.htm)
  - Analistas ligam o crescimento a "IA soberana", descrita como pós-treinar modelos abertos com dados do cliente dentro da AIP, e a "bootcamps". _(Corrigido em 05/12: esta linha dizia que um funcionário do cliente teria feito, em 48 h, um modelo melhor que os de fronteira. Nenhuma das fontes citadas diz isso. Ver [palantir-bootcamp.md](palantir-bootcamp.md).)_ A frase "com dados do cliente" não está no comunicado oficial. 🟡 [Futurum](https://futurumgroup.com/insights/palantir-q3-fy-2026-earnings-us-commercial-revenue-overtakes-us-government/) · 🟡 [Constellation](https://www.constellationr.com/insights/news/palantirs-q3-highlights-enterprise-inflection-point-due-sovereign-ai-llm)

### 1.2 Consultorias tradicionais

- **[F] Accenture:** no 1º tri do ano fiscal 2026, US$ 2,2 bi em novos contratos de "IA avançada" (quase o dobro do ano anterior) e ~US$ 1,1 bi de receita. Depois disso parou de divulgar o número separado, dizendo que a IA está "em tudo". 🟢 [transcrição Accenture](https://investor.accenture.com/~/media/Files/A/accenture-v4/investors/earnings-reports/2026/accenture-first-quarter-fiscal-2026-conference-call-transcript.pdf)
- **[F] Deloitte + Anthropic (out/2025):** Claude para mais de 470 mil funcionários da Deloitte, centro de excelência e certificação de 15 mil profissionais, foco em setores regulados. 🟢 [Anthropic](https://www.anthropic.com/news/deloitte-anthropic-partnership)
  - **[F]** Em 2026 a Deloitte Digital cita 50 mil profissionais treinados em Claude e 2,5 mil "Claude Certified Architects". 🟢 [Deloitte Digital](https://www.deloittedigital.com/us/en/news/news-coverage/2026/deloitte-salesforce-anthropic-claudeforce-agentic-front-office-experiences.html)

### 1.3 Plataformas de "contexto/conhecimento da empresa"

| Quem | O que é | Números | Fonte |
|---|---|---|---|
| **Glean** | Busca e agentes sobre todos os sistemas da empresa ("grafo de conhecimento") | US$ 300 mi de ARR em mai/2026 (só assinatura, sem serviços); avaliada em US$ 7,2 bi (jun/2025) | 🟢 [Glean](https://glean.com/press/glean-surpasses-300m-arr-unrivaled-enterprise-context-fuels-ai-adoption) · 🟡 [TechCrunch](https://techcrunch.com/2026/05/28/gleans-top-line-crosses-300m-as-ai-budget-cutting-becomes-its-major-selling-point/) |
| **Microsoft 365 Copilot + Work IQ** | "Camada de inteligência" que entende como o trabalho acontece na organização | Mais de 30 mi de licenças pagas (jul/2026), de 15 mi em jan/2026; base de 450 mi+ de licenças do M365 | 🟢 [Microsoft](https://www.microsoft.com/en-us/microsoft-365/blog/2026/07/30/the-next-measure-of-ai-momentum-is-work-transformed/) · 🟡 [Directions on Microsoft](https://www.directionsonmicrosoft.com/microsoft-claims-15-million-paid-m365-copilot-seats/) |
| **Google Gemini Enterprise** (ex-Agentspace) | Agentes sobre os dados da empresa | US$ 30/usuário/mês (Business: US$ 21) | 🟢 [Google Cloud](https://cloud.google.com/gemini-enterprise) |
| **Atlassian Rovo + Teamwork Graph** | "Camada de contexto" ligando trabalho, pessoas e sistemas | Mudou o preço por dificuldade de adoção | 🟢 [Atlassian](https://atlassian.com/software/rovo/pricing) · 🟡 [TechTarget](https://techtarget.com/searchitoperations/news/366622263/Atlassian-Rovo-pricing-shifts-amid-AI-adoption-struggles) |

- **[F] Uma leva de startups de "camada de contexto" captou em 2026:** Jedify (US$ 24 mi), Euno (US$ 23 mi), Modus (US$ 10 mi), Uvi (US$ 7,5 mi), Graphon (US$ 35 mi), Cognee (US$ 7,5 mi), Engram (US$ 98 mi), Qontext, Ekai, Solid. 🟡 [TechCrunch/Jedify](https://techcrunch.com/2026/06/10/jedify-raises-24m-to-help-companies-arm-ai-agents-with-context-on-their-business/) · 🟡 [The Next Web/Euno](https://thenextweb.com/news/euno-raises-23m-series-a-n47-ai-agent-context-platform) · 🟡 [The Next Web/Modus](https://thenextweb.com/news/modus-10m-seed-insight-partners-context-warehouse-enterprise-ai) · 🟡 [SiliconANGLE/Uvi](https://siliconangle.com/2026/10/14/uvi-raises-7-5m-help-ai-agents-learn-business-context/) · 🟡 [Dealroom/Engram](https://dealroom.co/news/135964-engram-emerges-from-stealth-with-98m-to-build-a-learned-memory-layer-for/)
- **[O, da Dealroom]** O espaço de "memória para IA" já está ficando lotado. 🟡 [Dealroom/Cognee](https://dealroom.co/news/125999-cognee-raises-7-5m-to-build-memory-layer-for-ai-agents/)

### 1.4 Modelos específicos ou próprios por cliente

- **[F] Mistral Forge (mar/2026):** sistema para a empresa construir modelos próprios a partir do seu conhecimento, partindo dos modelos abertos da Mistral. 🟢 [Mistral](https://mistral.ai/news/forge) · 🟡 [TechCrunch](https://techcrunch.com/2026/03/17/mistral-forge-nvidia-gtc-build-your-own-ai-enterprise)
  - Segundo a Sacra, o Forge cobra licença, serviço de dados e "cientistas" alocados no cliente, ou seja, é meio produto, meio serviço. Mistral teria ~US$ 400 mi de ARR em jan/2026. 🔴 [Sacra](https://sacra.com/research/mistral) (estimativa de terceiros)
- **[F] Cohere:** cerca de 85% da receita vem de implantações privadas (dentro da infraestrutura do cliente); a plataforma North roda "em apenas duas GPUs". 🟡 [TechCrunch](https://techcrunch.com/2025/08/06/coheres-new-ai-agent-platform-north-promises-to-keep-enterprise-data-secure/) · 🔴 [Sacra](https://sacra.com/c/cohere/) (ARR ~US$ 240 mi no fim de 2025; avaliações de 2026 conflitantes)
- **[F] Arcee AI:** foca em modelos pequenos (até 72 bi de parâmetros) treinados por domínio; cita um cliente financeiro com ganho de 23% nos testes e custo 96% menor. 🔴 [Arcee](https://www.arcee.ai/blog/small-models-big-impact-how-arcee-ai-is-redefining-ai-for-enterprises) (dado do próprio fornecedor)
- **Não cobertos com dados nesta rodada:** Writer, Databricks/Mosaic. Ficam como pendência.

### 1.5 Brasil

- **[F] Khal** (agentes de IA para atendimento, vendas e cobrança) captou R$ 10 mi em dez/2026, liderada pela Big Bets, **com participação da Norte Ventures**, Vivo Ventures e Valutia. Usa ChatGPT, Gemini e Claude hoje e planeja modelo próprio; clientes como Vivo, Hapvida e Cogna. 🟡 [Brazil Journal](https://braziljournal.com/big-bets-e-vivo-investem-na-khal-que-automatiza-call-centers-com-ai) · 🟡 [Baguete](https://www.baguete.com.br/noticias/khal-capta-r-10-milhoes-para-agentes)
- **[F] A Norte Ventures também investiu na Nekt (dados).** 🟡 [Baguete](https://www.baguete.com.br/noticias/nekt-capta-r-13-mi-com-norte-ventures)
- **[F] Outras rodadas de 2026:** Freedom (agentes para grandes empresas, R$ 14,5 mi), PX Data/Luria (R$ 15 mi, fundo do Bradesco; áreas de negócio criam agentes sem TI), Inner AI (R$ 30 mi), Tess AI (US$ 5 mi), Drachma (US$ 1 mi, agentes sob medida). 🟡 [Baguete/Freedom](https://www.baguete.com.br/noticias/freedom-ai-capta-r-145-milhoes) · 🟡 [Baguete/PX Data](https://www.baguete.com.br/public/noticias/px-data-capta-r-15-milhoes) · 🟡 [Startupi/Inner AI](https://startupi.com.br/inner-ai-levanta-r-30-milhoes/) · 🟡 [Startupi/Drachma](https://startupi.com.br/startup-brasileira-levanta-us-1-milhao-para-conectar-ia-as-operacoes-das-empresas/)
- **[F] Maritaca AI (Sabiá-4):** modelo brasileiro para português; a empresa diz que rodar sua bateria de testes custa ~R$ 206, contra R$ 449 no GPT-5.4 e R$ 590 no Opus 4.8, com acurácia média de 90,8% contra ~92,5% dos concorrentes. 🔴 [Alura](https://www.alura.com.br/noticias/maritaca-ai-lanca-sabia-4-thinking-modelo-raciocinio-brasileiro) (números da própria empresa)
  - **[O, de Thiago Laitz, do Sabiá]:** "especializar um modelo aberto quase sempre é mais barato, mas isso nos deixa dependentes". 🟡 [Alura](https://www.alura.com.br/artigos/especializar-um-modelo-aberto-thiago-laitz-do-sabia)
- **[F] Integradores grandes:** CI&T cresceu 23% no 1º tri de 2026, atribuindo à IA 🟡 [IT Forum](https://itforum.com.br/?p=9623077); TOTVS lançou um modelo de base B2B (LYNN) e diz que a IA já é parte relevante da receita nova 🟡 [Exame](https://exame.com/inteligencia-artificial/ia-ja-movimenta-um-terco-do-crescimento-da-totvs-mostra-balanco-do-2t26/).
- **[F]** O Brasil concentrou 74% dos US$ 2,7 bi investidos em IA na América Latina (jan/2025 a jan/2026). 🟡 [Bloomberg Línea](https://www.bloomberglinea.com.br/startups/rodadas-da-semana-brasil-concentra-74-dos-aportes-em-ia-na-america-latina/?outputType=amp)

---

## 2. Economia dos modelos

### 2.1 O que fica mais caro
- **[F] Rodar o modelo de fronteira encarece de 3x a 18x por ano** (modelos maiores e mais "raciocínio" por pergunta), enquanto o preço para um mesmo nível de desempenho cai 5x a 10x por ano. Gundlach, Lynch, Mertens e Thompson, arXiv 2511.23455 (v2, mar/2026). 🟢 [arXiv](https://arxiv.org/abs/2511.23455)
  - Atenção: o "18x" que aparece em [sinais-2035.md](sinais-2035.md) é o **topo** da faixa, não o valor central.
- **[F] Treinar um modelo de fronteira encarece ~2,4x por ano desde 2016** (Epoch AI, dados até 2024); previsão de mais de US$ 1 bi por treino em 2027. 🟢 [Epoch/arXiv](https://arxiv.org/abs/2405.21015)
- **[F] Preço por milhão de tokens (meados de 2026, a conferir nas páginas oficiais):** topo de linha a US$ 10 entrada / US$ 50 saída; GPT-5.5 Pro a US$ 30 / US$ 180; Claude Haiku 4.5 a US$ 1 / US$ 5; DeepSeek V4 a ~US$ 0,44 / US$ 0,87. Ou seja, **o modelo mais caro custa mais de 100 vezes o mais barato por token.** 🔴 [CometAPI](https://www.cometapi.com/2026-llm-api-pricing-comparison-gpt-5-5-claude-gemini/) · 🔴 [G2](https://www.g2.com/articles/ai-api-pricing) (sites agregadores; nomes e preços divergem entre si)
  - **[F]** O GPT-5.5 Pro custaria 150 vezes o GPT-5.4 Nano por token. 🟡 [The National](https://www.thenationalnews.com/future/technology/2026/07/10/the-ai-adoption-race-is-over-the-ai-cost-war-has-begun/)

### 2.2 O que fica mais barato
- **[F] O preço de um mesmo nível de desempenho cai muito rápido** (Epoch AI: ~13x por ano em média, variando por tarefa). 🟢 [Epoch](https://epoch.ai/publications/the-plunging-price-of-thought)
- **[F] A distância entre o melhor modelo fechado e o melhor aberto era de 3,3% em mar/2026** (tinha caído a 0,5% em ago/2024 e voltou a abrir). Stanford AI Index 2026. 🟢 [Stanford HAI](https://hai.stanford.edu/ai-index/2026-ai-index-report)

### 2.3 A conta real das empresas
- **[F] O gasto total sobe mesmo com o token mais barato:** segundo a Deloitte, "preço cai, consumo sobe". 🟢 [Deloitte](https://www.deloitte.com/us/en/insights/topics/emerging-technologies/ai-tokens-how-to-navigate-spend-dynamics.html)
- **[F] Gasto empresarial com IA chegou a US$ 176,8 bi (set/2026), 5,4x o ano anterior;** os laboratórios de fronteira ficam com ~69%. Menlo Ventures (que é investidora da Anthropic). 🟢 [Menlo](https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/)
- **[F] 89% das organizações reduziram ou redesenharam planos de IA por causa do custo de tokens** (pesquisa Cloudera). 🟡 [ITPro](https://www.itpro.com/uk/technology/artificial-intelligence/ais-price-tag-is-starting-to-shape-its-path-through-the-enterprise-89-percent-of-enterprises-have-scaled-back-ai-deployments-over-token-costs-and-theyre-still-struggling-to-track-spending)
- **[F] O consumo de tokens para a mesma tarefa pode variar até 30 vezes** (McKinsey). 🟢 [McKinsey](https://www.mckinsey.com/our-insights/the-cost-of-intelligence-how-cios-can-manage-ai-demand-at-scale)
- **[F] Recomendação comum (Deloitte e outros):** mandar o trabalho rotineiro para modelos menores e ajustados e guardar o de fronteira para o que vale a pena. 🟢 [Deloitte](https://www.deloitte.com/us/en/insights/topics/emerging-technologies/ai-tokens-how-to-navigate-spend-dynamics.html)

### 2.4 Modelos pequenos em tarefas específicas
- **[F] Estudos mostram modelos pequenos ajustados superando o GPT-4 em tarefas estreitas** (aritmética, classificação de intenção, saúde mental, ferramentas pedagógicas). 🟢 [arXiv 2510.21970](https://arxiv.org/pdf/2510.21970v1)
- **[F] Em vendas e marketing, modelos pequenos ajustados precisaram de 10 a 1.000 exemplos para igualar ou superar os grandes.** 🟢 [arXiv 2508.15617](https://arxiv.org/pdf/2508.15617)
- **[F] Estudo de out/2026 propõe combinar modelo pequeno ajustado + modelo grande** pelo custo e desempenho. 🟢 [arXiv 2610.24260](https://arxiv.org/pdf/2610.24260) (só título e resumo vistos)
- **Relatos práticos (fracos):** Mistral-7B ajustado com 94,5% contra 91,1% do GPT-4 na triagem de chamados, com custo >90% menor. 🔴 [DEV](https://dev.to/rakshath/why-i-chose-a-fine-tuned-7b-model-over-gpt-4-for-high-volume-it-support-ticket-routing-3o27)
- **[F] Limite conhecido:** a vantagem vale para tarefas estreitas, com formato fixo e dados rotulados. Em geração aberta e raciocínio complexo, os modelos de fronteira continuam na frente (dito pelos próprios estudos acima).

---

## 3. Dores das empresas ao adotar IA

### 3.1 Projetos que não dão retorno
- **[F] MIT NANDA, "The GenAI Divide" (jul/2025):** ~95% dos pilotos de IA generativa sem efeito mensurável no resultado; base de 150 entrevistas, 350 funcionários e 300 implantações públicas. A causa apontada **não é o modelo**, e sim sistemas que não guardam contexto, não se adaptam e não aprendem com o tempo. Comprar de fornecedores especializados dá certo ~67% das vezes; construir em casa, um terço disso. 🟡 [Fortune](https://fortune.com/2025/08/18/mit-report-95-percent-generative-ai-pilots-at-companies-failing-cfo/) · 🟡 [The Register](https://www.theregister.com/software/2025/08/18/generative-ai-does-nothing-for-95-percent-of-companies/1118115) (relatório original não lido; a amostra é pequena e o "95%" é muito citado de forma imprecisa)
- **[F] Gartner (jun/2025): mais de 40% dos projetos de IA agêntica serão cancelados até o fim de 2027** por custo, valor incerto ou falta de controle de risco; só ~130 dos milhares de fornecedores de "agentes" seriam reais. 🟢 [Gartner](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)
- **[F] McKinsey, "State of AI 2026":** 37% dizem que a IA contribuiu para o lucro operacional (EBIT), praticamente igual a 2025; nas grandes empresas, quem escala agentes subiu de 27% para 40%; nas menores, ficou em 22%. Em 2025, só ~6% eram "alto desempenho" (≥5% do EBIT vindo de IA). 🟢 [McKinsey 2026](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai) · 🟢 [McKinsey 2025](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai-2025)

### 3.2 Segurança e vazamento
- **[F] IBM 2025:** 1 em cada 5 organizações sofreu ataque ligado a "IA na sombra" (ferramentas não aprovadas), com custo médio US$ 670 mil maior; 63% das violadas não tinham política de governança de IA. 🟡 [VentureBeat](https://venturebeat.com/business/ibm-shadow-ai-breaches-cost-670k-more-97-of-firms-lack-controls) · 🟢 [IBM](https://www.ibm.com/think/insights/data-matters/cost-of-a-data-breach)
- **[F]** Três quartos de quem usa IA não aprovada admitem ter colocado dados possivelmente sensíveis (de clientes, funcionários, documentos internos). 🔴 [Journal of Accountancy, citando nexos.ai](https://www.journalofaccountancy.com/news/2025/nov/lurking-in-the-shadows-the-costs-of-unapproved-ai-tools/) (pesquisa de fornecedor)
- **[F]** 59% dos funcionários nos EUA usam IA não aprovada no trabalho. 🔴 [WICPA](https://www.wicpa.org/news/articles/2858:survey-59-of-us-employees-use-unapproved-ai-tools-for-work)

### 3.3 Dependência de fornecedor
- **[F]** 81% dos CIOs esperam depender de 2+ provedores de modelo em 2026; 74% se arrependem de ao menos uma escolha de fornecedor de IA nos últimos 18 meses (Dataiku/Harris, 600 CIOs). 🔴 [Dataiku](https://www.dataiku.com/blog/ai-switching-problem) (fornecedor interessado)
- **[F]** 68% estão preocupados em ficar presos a um modelo/provedor (Box). Só 8% das organizações usam um único provedor; 25% usam cinco ou mais (Stack Overflow). 🔴 [Box](https://blog.box.com/SAI26-flexible-architecture-prevents-ai-lock-in) · 🟡 [Stack Overflow](https://stackoverflow.blog/2026/10/21/survey-says-you-ll-swap-the-model-but-everything-you-build-around-it-is-staying-put/)
- **[O, do Stack Overflow, importante para a ideia]:** trocar de modelo já ficou fácil; **o que prende é tudo o que se constrói em volta** (integrações, dados, fluxos). 🟡 [Stack Overflow](https://stackoverflow.blog/2026/10/21/survey-says-you-ll-swap-the-model-but-everything-you-build-around-it-is-staying-put/)
- **[F] a16z (pesquisa de CIOs):** o mercado está se concentrando em poucos provedores dominantes, não se fragmentando. 🔴 [eWeek](https://www.eweek.com/news/enterprise-ai-arms-race/) (resumo secundário)

### 3.4 Brasil, LGPD e soberania
- **[F] Adoção ampla, maturidade baixa:** Bain (140 empresas, jul/2026) diz que 95% usam IA 🟢 [Bain](https://www.bain.com/pt-br/insights/uso-de-ia-chega-a-95-das-empresas-no-brasil/); Deloitte diz que só 1% tem adoção avançada e 47% adoção mínima 🟢 [Deloitte BR](https://www.deloitte.com/br/pt/about/press-room/state-of-ai-2026.html); KPMG: 31% em adoção acelerada, acima da média global de 22% 🟢 [KPMG](https://kpmg.com/br/pt/insights/2026/09/global-ai-pulse-q2-2026.html).
- **[F]** 56,6% das empresas dizem que a LGPD influencia a adoção de IA generativa; 46,1% não têm nenhuma diretriz ética de IA. 🔴 [Convergência Digital](https://www.convergenciadigital.com.br/seguranca/inteligencia-artificial-vira-alerta-de-privacidade-em-95-das-empresas-no-brasil) (atribuído a "estudo do MIT", original não localizado)
- **[F] Marco legal da IA (PL 2338/2023):** aprovado no Senado em dez/2024, segue na Câmara; votações adiadas ao longo de 2026, sem aprovação final encontrada até jun/2026. 🟢 [Senado](https://www25.senado.leg.br/web/atividade/materias/-/materia/157233) · 🟡 [Exame](https://exame.com/inteligencia-artificial/marco-legal-da-inteligencia-artificial-pl-2338-o-que-muda-para-empresas-com-a-nova-lei/) (conferir status atual na Câmara)

---

## 4. Sinais sobre trabalho "horizontalizado" e IA como memória da empresa

- **[F] Gartner previu que 20% das organizações usariam IA para cortar mais da metade dos cargos de gerência média até 2026.** É previsão; não encontrei medição de quanto se cumpriu. 🟡 [Peoplemanagingpeople, citando Gartner](https://peoplemanagingpeople.com/hr-strategy/ai-middle-management/)
- **[F] Amazon** cortou ~14 mil cargos corporativos (out/2025) para "remover camadas"; antes, Andy Jassy mirou aumentar em 15% a proporção de não gestores por gestor. 🟡 [Fortune](https://fortune.com/2025/10/29/amazon-layoffs-ai-middle-managers-robots-factory-workers/)
- **[F]** 41% de 15 mil profissionais disseram que a empresa cortou camadas de gestão no último ano (Korn Ferry). 🔴 [via agregador](https://peoplemanagingpeople.com/hr-strategy/ai-middle-management/)
- **[F] Contraponto:** não está claro que a IA faz o trabalho dos gestores; o corte parece ser corte de custo para pagar a IA. 🟡 [Axios](https://axios.com/2025/07/08/ai-middle-managers-flattening-layoffs). Em 2026 o ritmo de "achatamento" estaria diminuindo. 🟡 [Newsweek](https://newsweek.com/when-ai-cuts-middle-management-what-do-companies-lose-12132410)
- **[F] Empresas montando novo "manual" para gestão com agentes.** 🟡 [Fortune, jun/2026](https://dc.fortune.com/2026/06/09/ai-agents-flattening-corporate-hierarchies-companies-managers-develop-new-playbook/)
- **[F] IA como memória da empresa já é o discurso dos grandes:** Microsoft (Work IQ entende "como o trabalho é feito" na organização), Atlassian (Teamwork Graph como "camada de contexto"), Glean (contexto como diferencial). Ver tabela 1.3.
- **[F] O MIT liga o fracasso dos pilotos à falta de memória e aprendizado dos sistemas** (seção 3.1). Isso é o argumento mais forte encontrado para "gerenciar o contexto da empresa" como produto.
- **Lacuna:** não achei estudo que mostre empresas **organizando o trabalho** em torno de um contexto único de IA (todos sob o mesmo contexto). Há muito sobre ferramentas de contexto e sobre corte de gerência, mas pouco que ligue as duas coisas com dados.

---

## 5. Feedback franco

> Tudo nesta seção é **[O] opinião minha**, apoiada nos fatos acima. Não é tese pronta; são pontos para você pesar.

### Pontos fortes
- **O problema tem prova forte:** MIT, Gartner e McKinsey dizem que o gargalo é a implantação e o contexto, não o modelo. O próprio chefe de FDE da OpenAI diz isso. A ideia ataca o lugar certo.
- **A tese econômica bate com dados:** a fronteira encarece no uso, o desempenho comum barateia, e consultorias como Deloitte já recomendam modelos menores para tarefas rotineiras. "Modelo certo para cada tarefa" é defensável.
- **Validação de mercado:** OpenAI, Anthropic, Palantir, Mistral e Cohere apostaram bilhões nesse formato em 2026. O mercado existe.
- **Ligação com o avaliador:** a Norte Ventures investiu em 2026 na Khal (agentes de IA para empresas, planejando modelo próprio) e na Nekt (dados). O tema conversa com a carteira deles; isso pode ajudar ou exigir mostrar o que a sua ideia tem de diferente.

### Pontos fracos e riscos
- **"É consultoria, não produto?" Sim, do jeito descrito hoje.** Implantar sob medida para cada cliente escala por número de engenheiros. A própria Mistral, com o Forge, virou parte serviço. Margem de consultoria é bem menor que a de software (a Glean faz questão de dizer que seu ARR não inclui serviços).
- **Os concorrentes mais perigosos têm o que a ideia não tem:**
  1. **Microsoft e Google:** já estão onde os dados da empresa moram (e-mail, documentos, agenda). O "contexto da empresa" deles vem de fábrica.
  2. **OpenAI DeployCo e a firma da Anthropic:** fazem a implantação com acesso privilegiado ao modelo e bilhões de capital. A da Anthropic mira empresas médias, exatamente o público mais óbvio de uma startup.
  3. **Palantir:** já vende "contexto organizado (ontologia) + modelos abertos ajustados + engenheiros dentro do cliente". É a coisa mais próxima da ideia inteira, e cresce 148% ao ano no comercial.
- **"Modelo específico por cliente" pode não ser vantagem duradoura:** o Stack Overflow mostra que trocar de modelo já é fácil; o valor está no que se constrói em volta. Se cada modelo pequeno é refeito a cada geração, isso vira custo recorrente, não ativo.
- **Modelos pequenos não fazem a parte difícil:** os estudos mostram vitória só em tarefas estreitas. A parte "estratégica" que a ideia deixa para o humano pode exigir justamente o modelo caro.
- **"Horizontalizar" é a parte menos comprovada:** os cortes de gerência existem, mas há dúvida se são por causa da IA. E é uma mudança organizacional, mais difícil de vender que uma ferramenta.
- **Contexto único = alvo único:** juntar todo o contexto da empresa num lugar aumenta o dano se vazar (IA na sombra já custa US$ 670 mil a mais por incidente). Precisa de resposta de segurança forte.

### Onde pode estar a originalidade (perguntas, não respostas)
- **O objetivo, não a técnica:** todo mundo vende "contexto para a IA". Quase ninguém vende "reorganizar o trabalho das pessoas em torno de um contexto único". Isso é original, mas é o pedaço com menos evidência.
- **O recorte de público:** empresas médias brasileiras, em português, com LGPD e soberania de dados, longe do foco dos americanos? (A firma da Anthropic também mira médias, mas nos EUA.)
- **O ativo que acumula:** o que fica mais valioso a cada cliente? Um contexto da empresa que melhora com o tempo e não depende de modelo, ou um conjunto de modelos pequenos por setor reaproveitáveis entre clientes, transformaria consultoria em produto.
- **O "roteador" de custo:** decidir automaticamente qual tarefa vai para o modelo barato e qual vai para o caro é uma dor medida (89% reviram planos por custo de token). Pode ser produto por si.
- **Por que só em 2035?** Hoje muita coisa já existe. O case pede uma empresa que só faça sentido em 2035; vale cruzar com a pesquisa de futuro da outra sessão para achar o que muda até lá (ex.: o custo de rodar fronteira subir tanto que o "modelo certo por tarefa" vire obrigatório).

---

## Pendências e o que não foi verificado
- Writer e Databricks/Mosaic sem dados nesta rodada.
- Relatório original do MIT NANDA não lido (só imprensa).
- Preços por token vêm de agregadores; conferir nas páginas oficiais antes de usar no case.
- Status atual do PL 2338 na Câmara após jun/2026.
- Nome "Ode" e valor de US$ 1,5 bi da firma da Anthropic: só imprensa.
