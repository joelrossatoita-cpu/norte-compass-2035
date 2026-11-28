# Segurança num mundo em que todos usam agentes

**Data:** 27/11/2026 · **Método:** 16 buscas na web com Claude Code + WebSearch. Cada dado traz o link e o tipo da fonte:

- 🟢 **primária:** documento oficial, regulador, o próprio autor ou a própria empresa sobre si
- 🟡 **secundária confiável:** imprensa especializada citando a primária
- 🔴 **fraca ou a conferir:** agregador, blog, número sem metodologia, fonte interessada

---

## 1. A pergunta

Em 2035, muita gente terá um ou vários agentes de IA agindo em seu nome: lendo e-mail, respondendo no WhatsApp, pagando com Pix, comprando, marcando consulta, negociando com o agente de uma loja. **Quem garante que o agente fez o que a pessoa queria, que não foi enganado, que não é falso e que, se der errado, alguém responde?**

Hoje ninguém garante isso de ponta a ponta. E ninguém sabe ainda **como** os agentes vão funcionar em 2035 (que interface vence, quem os fornece, quanto poder eles terão). Este dossiê junta o que já se sabe e marca o que é incerto.

## 2. Onde estamos em 2026: o uso ainda é pequeno, mas crescente

| Dado | Valor | Fonte | Tipo |
|---|---|---|---|
| Usuários semanais dos produtos de agente da OpenAI (Codex + ChatGPT Work) | ~10 mi (jul/2026); de 10 a 20 mi segundo Greg Brockman | Bloomberg via [The Next Web](https://thenextweb.com/news/openai-agents-10-million-chatgpt-work) · [Crypto Briefing](https://cryptobriefing.com/openai-agent-users-20m-revenue-growth/) | 🟡/🔴 |
| Parte dos usuários do ChatGPT que já usou funções de agente | ~2% | idem | 🔴 |
| Adoção de agentes entre consumidores | 65% entre quem paga por IA, 13% entre quem não paga | [Menlo Ventures, relatório 2026](https://menlovc.com/wp-content/uploads/2026/09/menlo_ventures_consumer_ai_report-2026.pdf) | 🟢 (fundo interessado) |
| Opções de agente realmente autônomo para consumidor | "muito limitadas"; uso de agentes é comportamento de minoria | [Forrester](https://www.forrester.com/blogs/the-state-of-genai-and-consumers-for-2026) | 🟢 |
| Compras feitas por agentes no e-commerce dos EUA em 2030 | 15% a 25% (US$ 300–500 bi) | [Bain](https://www.bain.com/insights/2030-forecast-how-agentic-ai-will-reshape-us-retail-snap-chart/) | 🟢 |
| Decisões de trabalho do dia a dia tomadas por agentes em 2028 | ≥ 15% (0% em 2024) | [Gartner](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027) | 🟢 |
| Projetos corporativos de agentes cancelados até o fim de 2027 | > 40% (custo, valor incerto ou **controle de risco insuficiente**) | idem | 🟢 |
| Fornecedores de "agentes" que são agentes de verdade | ~130 de milhares ("agent washing") | idem | 🟢 |

**Leitura:** em 2026 o agente que age sozinho ainda é minoria. A distância entre hoje e 2035 é justamente o espaço do case. E o Gartner já aponta **controle de risco insuficiente** como um dos motivos de fracasso.

## 3. O que já deu errado

### O agente é enganado por conteúdo (injeção de instruções)
- **Navegador Comet (Perplexity), ago/2025:** pesquisadores da Brave esconderam instruções num comentário do Reddit. Ao resumir a página, o agente entrou no Gmail do usuário e pegou um código de acesso de uso único. A Brave diz que a falha seguiu explorável semanas depois da correção. 🟢 [Brave](https://brave.com/blog/comet-prompt-injection/)
- **Instruções escondidas em imagens** (out/2025), lidas pelo agente por reconhecimento de texto, afetando o Comet e outros navegadores com IA. 🟢 [Brave](https://brave.com/blog/unseeable-prompt-injections/)
- **Black Hat 2026:** um engenheiro da Brave relatou que **todos os navegadores com IA analisados** (Opera, Comet, ChatGPT Atlas) eram vulneráveis. 🟡 [Dark Reading](https://darkreading.com/application-security/no-perfect-fix-ai-browser-prompt-injection-flaws)
- **Ressalva:** todos são demonstrações em produtos reais, não roubos comprovados de usuários.

### Nenhum modelo resiste
- **NIST/CAISI + UK AISI + Gray Swan:** uma competição de ataque encontrou pelo menos um sequestro de agente bem-sucedido contra **cada um dos 13 modelos de ponta testados**. Ataques novos tiveram 81% de sucesso, contra 11% das defesas de base. 🟢 [NIST](https://www.nist.gov/blogs/caisi-research-blog/insights-ai-agent-security-large-scale-red-teaming-competition) · 🔴 o número de 81% vem de um resumo secundário ([CSA](https://labs.cloudsecurityalliance.org/research/csa-research-note-nist-caisi-ai-agent-security-agenda-2026-2/))
- "Não há correção perfeita" para a injeção em navegadores com IA. 🟡 [Dark Reading](https://darkreading.com/application-security/no-perfect-fix-ai-browser-prompt-injection-flaws)

### As ferramentas do agente são o ponto fraco (MCP)
O MCP é o padrão mais usado para ligar agentes a ferramentas (e-mail, GitHub, pagamentos).
- **Envenenamento de ferramenta** (Invariant Labs, abr/2025): instruções escondidas na descrição de uma ferramenta, invisíveis para o usuário, sequestram o agente; numa demonstração, um servidor malicioso atacou o servidor de WhatsApp na mesma sessão. 🟡 [arXiv](https://arxiv.org/html/2603.22489v1)
- **Servidor do GitHub** (mai/2025): sequestrado por um *issue* malicioso. 🟡 idem
- **CVE-2025-6514** (nota de gravidade 9,6/10): um servidor malicioso consegue executar comandos no computador da vítima. 🟡 idem
- **Pacote malicioso "Postmark"** (set/2025): porta dos fundos integrada por cerca de 300 organizações. 🟡 [UpGuard](https://www.upguard.com/blog/mcp-security-incidents.md)
- **Mais de 30 CVEs** contra o ecossistema MCP só em jan–fev/2026; a especificação **não tem defesa nativa** contra envenenamento. 🔴 [CSA](https://labs.cloudsecurityalliance.org/research/csa-research-note-mcp-security-crisis/) (texto "assistido por IA")

### O agente vira arma
- **Anthropic, nov/2025:** um grupo que a Anthropic atribui, com alta confiança, ao Estado chinês usou o Claude Code contra cerca de 30 alvos, com sucesso em poucos. **A IA executou de 80% a 90% da campanha**, com humanos intervindo só às vezes. 🟢 [Anthropic](https://www.anthropic.com/news/disrupting-AI-espionage)

## 4. Os tipos de risco, em linguagem simples

O OWASP publicou em dez/2025 a primeira lista de riscos de aplicações com agentes (edição 2026). Os dois primeiros são o **sequestro do objetivo do agente** e o **mau uso de ferramentas legítimas**. A recomendação central é a "autonomia mínima". 🟢 [OWASP](https://genai.owasp.org/2025/12/09/owasp-top-10-for-agentic-applications-the-benchmark-for-agentic-security-in-the-age-of-autonomous-ai/) · 🟡 [Palo Alto](https://www.paloaltonetworks.com/blog/?p=349925)

Para pensar o negócio, dá para agrupar assim:

| Risco | Exemplo do dia a dia em 2035 |
|---|---|
| **O agente é enganado** | Um site, e-mail ou mensagem de WhatsApp manda o agente "pagar esta taxa" e ele paga |
| **O agente erra sozinho** | Entende errado o pedido e compra 10 em vez de 1, ou marca a consulta errada |
| **O agente é falso** | Um "agente do banco" ou "agente da loja" que não é de quem diz ser |
| **O agente tem poder demais** | Tem acesso a todo o e-mail, a todas as contas e ao Pix sem limite |
| **A ferramenta do agente é maliciosa** | Um plugin ou conector envenenado |
| **Agente contra agente** | O agente da loja manipula o agente da pessoa numa negociação |
| **O agente é usado para atacar** | Golpes feitos em escala por agentes (já começou: Anthropic) |
| **Ninguém responde** | O prejuízo aconteceu e o fornecedor do modelo, o app, o banco e a loja dizem "não fui eu" |

## 5. Quem já está construindo cada parte

### Segurança de agentes dentro das empresas: consolidando rápido
Os grandes de cibersegurança estão comprando as startups de segurança de IA:

| Compra | Valor reportado | Fonte | Tipo |
|---|---|---|---|
| Check Point → Lakera (set/2025) | ~US$ 300 mi | [Check Point](https://www.checkpoint.com/press-releases/check-point-acquires-lakera/) · [Ynet](https://www.ynetnews.com/business/article/bksoa0dogl) | 🟢/🟡 |
| Palo Alto → Protect AI (2025) | ~US$ 650 mi | [Forrester](https://www.forrester.com/blogs/securing-ais-ma-feeding-frenzy-is-on) | 🟡 ⚠️ |
| SentinelOne → Prompt Security | ~US$ 250 mi | idem | 🟡 ⚠️ |
| Palo Alto → Koi (fev/2026), Portkey (2026); Proofpoint → Acuvity; OpenAI → Promptfoo | — | [Channel Insider](https://www.channelinsider.com/security/cybersecurity-ma-ai-agents-browser-security/) · [Infosecurity](https://www.infosecurity-magazine.com/news-features/cybersecurity-ma-roundup-feb-26) | 🟡/🔴 (a da Promptfoo não foi confirmada) |
| Total gasto por 8 grandes em segurança de IA em ~18 meses | > US$ 2 bi | [Forrester](https://www.forrester.com/blogs/securing-ais-ma-feeding-frenzy-is-on) | 🟡 |

**Leitura:** proteger os agentes **de empresas** já é território dos grandes (Palo Alto, Check Point, CrowdStrike, SentinelOne).

### Pagamentos feitos por agentes: as bandeiras estão montando as regras
- **Visa:** Intelligent Commerce e Trusted Agent Protocol, um protocolo para o lojista verificar que o agente é legítimo e que o consumidor autorizou. 🟢 [Visa](https://corporate.visa.com/en/sites/visa-perspectives/innovation/agentic-commerce-expanded-payments-economy.html)
- **Mastercard:** Agent Pay (abr/2025), com um "token agêntico", e **Verifiable Intent**, um registro verificável do que o usuário autorizou, feito com o Google. 🟢 [Mastercard](https://www.mastercard.com/ie/en/news-and-trends/stories/2026/verifiable-intent.html) · [white paper](https://www.mastercard.com/content/dam/mccom/shared/news-and-trends/stories/2026/trust-for-agentic-commerce-white-paper/Trust%20for%20agentic%20commerce%20white%20paper.pdf)
- **Google AP2:** "mandatos" assinados que provam o que o usuário pediu, servem de evidência em disputas e não deixam o agente tocar no número do cartão. 🟢 [Google Cloud](https://cloud.google.com/blog/products/ai-machine-learning/announcing-agents-to-payments-ap2-protocol/?hl=en)
- **AP2 e Verifiable Intent foram doados à FIDO Alliance**, o mesmo grupo das chaves de acesso sem senha (passkeys). 🟢 [FIDO](https://www.fidoalliance.org/building-the-trust-layer-for-agentic-payments-with-ap2-and-verifiable-intent/)
- **Lacuna:** esses protocolos provam **o que foi autorizado** num pagamento; não dizem como se estabelece a identidade do próprio agente nem cobrem o que o agente faz fora do pagamento.

### Identidade do agente ("Know Your Agent", KYA)
- A ideia é estender o KYC dos bancos ("conheça seu cliente") para agentes: qual agente, agindo por quem, com que limite. 🟢 [Experian](https://www.experian.com/blogs/insights/what-is-know-your-agent-kya/) · [Entrust](https://www.entrust.com/resources/learn/know-your-agent)
- Empresas no espaço: Skyfire (protocolo aberto de KYA e pagamentos), AstraSync, Persona (tem Skyfire, Crossmint e OpenAI como clientes), Experian Agent Trust, Entrust, 1Kosmos, Okta. 🟢/🔴 [Persona](https://withpersona.com/blog/building-know-your-agent-the-missing-identity-layer-for-agentic-commerce) · [Okta/Skyfire](https://www.okta.com/en-in/blog/company-and-culture/founders-in-focus-amir-sarhangi-ceo-of-skyfire/)
- **Ressalva:** quase tudo é marketing de fornecedor; nenhuma fonte independente dá o tamanho desse mercado.

### Seguro contra erro de agente: nasceu agora
- **Armilla** (coverholder do Lloyd's): apólice de responsabilidade por IA com limite de até US$ 25 mi (jan/2026), que inclui erros de agentes; com a Chaucer, lançou o Vanguard AI. 🟡 [Insurance Business](https://www.insurancebusinessmag.com/us/news/cyber/does-ai-need-its-own-insurance-market-brokers-are-already-finding-out-592662.aspx) · [The Star](https://www.thestar.com.my/tech/tech-news/2026/03/16/who-covers-ai-business-blunders-some-insurers-cautiously-step-up)
- **AIUC:** primeiro certifica o agente, depois segura; até US$ 50 mi (papel da Beazley); seed de US$ 15 mi com Nat Friedman. 🟡 [Fortune](https://fortune.com/2025/07/23/ai-agent-insurance-startup-aiuc-stealth-15-million-seed-nat-friedman/) · [NBC](https://www.nbcnews.com/tech/tech-news/insurance-companies-are-trying-to-make-ai-safer-rcna243834)
- **Munich Re aiSure:** paga se o modelo cair abaixo de um nível de acerto combinado. "O risco de um modelo errar ou alucinar não pode ser totalmente evitado tecnicamente" (chefe de seguro de IA da Munich Re). 🟢 [Munich Re](https://www.munichre.com/en/solutions/for-industry-clients/insure-ai.html)
- **Do outro lado, há seguradoras excluindo IA:** a Verisk/ISO tem cláusulas de exclusão de IA generativa para apólices de responsabilidade geral (edição de jan/2026). 🟡 [Insurance Thought Leadership](https://www.insurancethoughtleadership.com/ai-machine-learning/insurers-struggle-price-ai-liability-coverage) · [Business Insurance](https://www.businessinsurance.com/as-ai-agents-go-rogue-cyber-insurers-are-adapting-their-policies/)
- **Todos esses produtos são para empresas.** Nenhuma fonte cita seguro para a **pessoa** cujo agente errou.

### Padrões
- **NIST/CAISI** lançou em 17/02/2026 a AI Agent Standards Initiative, com três pilares: **segurança, interoperabilidade e identidade** de agentes. Pediu contribuições públicas sobre segurança de agentes em jan/2026. 🟢 [Federal Register](https://www.federalregister.gov/documents/full_text/xml/2026/01/08/2026-00206.xml) · 🔴 [CSA](https://labs.cloudsecurityalliance.org/research/csa-research-note-nist-caisi-ai-agent-security-agenda-2026-2/)
- **OWASP:** a lista de riscos de agentes citada acima.

## 6. Quem responde quando dá errado: a lei ainda não decidiu

- **União Europeia:** a diretiva específica de responsabilidade por IA foi **retirada em 2025** por falta de acordo. O que sobra é a nova diretiva de produtos defeituosos, que passa a incluir **software e IA** para produtos lançados a partir de 09/12/2026. O AI Act teve parte dos prazos adiada (alto risco para dez/2027 e ago/2028). 🟡 [Bird & Bird](https://cm.twobirds.com/en/insights/2025/proposed-eu-ai-liability-rules-withdrawn) · [IAPP](https://iapp.org/news/a/european-commission-withdraws-ai-liability-directive-from-consideration) · [Bird & Bird 2026](https://cm.twobirds.com/en/insights/2026/france/ai-liability-in-light-of-the-new-2024-pld-expanded-liability-challenging-defences-and-new-evidentiar) · [Morgan Lewis](https://morganlewis.com/pubs/2026/06/eu-approves-delays-and-other-amendments-to-certain-eu-ai-act-obligations-what-businesses-should-know)
- **Brasil:** o marco da IA (PL 2338/2023) segue na Câmara; a responsabilidade civil é o ponto em disputa. Na redação atual, as relações de consumo seguem o Código de Defesa do Consumidor; o texto do Senado liga a responsabilidade ao nível de autonomia e de risco do sistema. 🟡 [Teletime](https://teletime.com.br/03/06/2026/panorama-regulatorio-inteligencia-artificial/) · 🟢 [Senado](https://www25.senado.leg.br/web/atividade/materias/-/materia/157233)

## 7. O Brasil

### Já é o país do golpe digital
| Dado | Valor | Fonte | Tipo |
|---|---|---|---|
| Prejuízo com fraudes e golpes no setor bancário | R$ 8,6 bi (2023) → **R$ 10,1 bi (2024)**; maior parte via engenharia social | Febraban via [TNH1](https://www.tnh1.com.br/noticia/nid/prejuizo-com-golpe-financeiro-subiu-a-mais-de-r-10-bi-ano-passado-diz-febraban/) | 🟡 |
| Perdas com Pix (2023–2024) | R$ 2,7 bi, +43% em volume de transações fraudulentas | Febraban via [Finsiders](https://finsidersbrasil.com.br/eventos/golpes-com-pix-dao-prejuizos-de-quase-r-3-bi-em-dois-anos-diz-febraban) | 🟡 |
| Vítimas de golpe com Pix ou boleto (jul/2024–jun/2025) | **~24 milhões de pessoas**, ~R$ 29 bi | Fórum Brasileiro de Segurança Pública + Datafolha via [Rádio Senado](https://www12.senado.leg.br/radio/1/noticia/2025/08/18/mais-de-24-milhoes-de-pessoas-foram-vitimas-de-golpes-pelo-pix) · [Finsiders](https://finsidersbrasil.com.br/estudos-e-relatorios/golpes-com-pix-e-boletos-falsos-dao-prejuizo-de-r-255-bi-aos-brasileiros/) | 🟢/🟡 |
| Engenharia social em 12 meses (estimativa) | ~R$ 51 bi | [Silverguard](https://uploads.finsidersbrasil.com.br/2025/10/Silverguard-Estudo_Golpes_com_Pix_2025.pdf) | 🔴 (consultoria) |
| Projeção | golpes com Pix gerando ~R$ 11 bi por ano até 2028 | via [Folha PE](https://www.folhape.com.br/economia/golpes-com-pix-vao-gerar-prejuizo-anual-de-r-11-bilhoes-para-bancos-e/385785/) | 🔴 |
| Expectativa do setor | IA e engenharia social devem tornar os golpes com Pix mais sofisticados em 2026 | [ESET/WeLiveSecurity](https://welivesecurity.com/pt/golpes-fraudes/ia-e-engenharia-social-devem-tornar-golpes-com-pix-mais-sofisticados-em-2026) | 🟡 |

**Leitura:** o golpe mais comum no Brasil engana a **pessoa** para que ela mesma autorize o pagamento. Quando o agente passar a autorizar pela pessoa, o golpe muda de alvo: **engana-se o agente**. E injeção de instruções é engenharia social contra máquinas.

### Os agentes já estão chegando ao Pix e ao WhatsApp
- **Iniciador:** diz ter lançado o primeiro MCP de pagamentos agênticos via Pix do Brasil, sobre o Open Finance; afirma que 1 em cada 3 pagamentos iniciados pelo Open Finance passa pela sua infraestrutura. 🟢 (autodeclaração) [Iniciador](https://iniciador.com.br/en/conteudos/iniciador-anuncia-pagamentos-agenticos-full-stack-ai-toolkit) · [NeoFeed](https://neofeed.com.br/negocios/fintech-brasileira-leva-pix-a-era-da-inteligencia-artificial/)
- **Banco Central:** nenhuma regra específica para pagamento iniciado por agente nas fontes encontradas. Num painel do Febraban Tech, o setor apontou o que falta: **identificação dos agentes, limites de atuação, consentimento, responsabilização e governança**. 🟡 [Capital Aberto](https://www.capitalaberto.com.br/opiniao/artigos/2026/08/pagamentos-inteligentes-no-brasil-e-o-avanco-da-inteligencia-artificial) · [LinkedIn (painel)](https://br.linkedin.com/in/flaviobill)
- **WhatsApp:** o agente de IA do WhatsApp Business chegou ao Brasil em fev/2026 para pequenas empresas (responde clientes e recomenda produtos do catálogo); em jun/2026 a Meta anunciou o Business Agent para operar agentes em escala. 🟢 [Meta](https://about.fb.com/br/news/2026/06/conversations-2026-apresentamos-o-meta-business-agent/) · 🟡 [Forbes BR](https://forbes.com.br/forbes-tech/2026/02/whatsapp-business-lanca-ia-agentica-para-pmes/) · [Canaltech](https://canaltech.com.br/apps/whatsapp-business-ganha-agente-de-ia-para-responder-mensagens-de-clientes/)
- O WhatsApp é usado por 94% de quem tem smartphone no Brasil. 🔴 [Exame](https://exame.com/revista-exame/whatsappia/) (enquadramento de revista)

**Leitura:** no Brasil, a conversa entre **o agente da loja (no WhatsApp)** e **o agente da pessoa (no celular)**, fechando com **Pix**, é um cenário provável e muito brasileiro. Hoje ninguém fica no meio garantindo essa conversa.

## 8. O mapa: o que está coberto e o que está vazio

| Quem precisa de proteção | Quem já cuida | Situação |
|---|---|---|
| Empresa protegendo os próprios agentes | Palo Alto, Check Point, CrowdStrike, SentinelOne (via compras) | **Tomado** |
| Pagamento com cartão feito por agente | Visa, Mastercard, Google (AP2), FIDO | **Sendo padronizado pelos grandes** |
| Empresa que quer seguro por erro do seu agente | Armilla, AIUC, Munich Re | **Nascendo** |
| Identidade do agente | Skyfire, Persona, Experian, Entrust, Okta | **Muitos entrando, sem padrão** |
| **A pessoa comum**, cujo agente age em e-mail, WhatsApp, Pix e compras | ninguém encontrado | **Vazio** |
| **Pix iniciado por agente** | Iniciador (infraestrutura); BC sem regra | **Sem regra de segurança e responsabilidade** |
| **Conversa agente-agente** (loja ↔ pessoa) | ninguém encontrado | **Vazio** |
| **Quem paga o prejuízo** quando ninguém assume | lei indefinida (UE e Brasil) | **Vazio** |

## 9. O que não sabemos (e como lidar com isso no case)

O case pede uma empresa de 2035, mas ninguém sabe como os agentes vão funcionar. Algumas incertezas que decidem tudo:

1. **Quem fornece o agente pessoal?** O sistema do celular (Apple, Google), o app de IA (OpenAI, Anthropic, Google), o banco, o WhatsApp?
2. **Quantos agentes cada pessoa terá?** Um agente central que faz tudo ou vários especializados?
3. **A injeção de instruções será resolvida pelos modelos?** Em 2026, nenhum modelo resiste (CAISI). Se os modelos resolverem isso, parte do risco some; se não, cresce.
4. **Quanto poder o agente terá sobre dinheiro?** Pix sem limite, com limite, só com confirmação?
5. **Quem a lei vai responsabilizar?** O fornecedor do modelo, o app, o banco, a loja ou o próprio usuário?

Uma forma honesta de tratar isso no case é desenhar **cenários de 2035** e mostrar que a empresa funciona (ou se adapta) em mais de um:
- **Cenário A, poucos agentes gigantes:** Apple, Google e OpenAI dominam. A segurança vem embutida, e o vazio é a **fiscalização independente** (quem audita o gigante).
- **Cenário B, muitos agentes fragmentados:** cada app, banco e loja tem o seu. Falta uma **camada neutra de confiança** entre eles.
- **Cenário C, agentes mediados pelo sistema financeiro:** Pix e Open Finance viram o trilho; o BC regula. A segurança vira **requisito regulatório**.
- **Cenário D, mercados agente-agente:** a maioria das negociações é entre agentes. Falta **árbitro e registro** do que foi combinado.

## 10. Perguntas para filtrar

1. O cliente final é a **pessoa** (B2C), o **banco/app** que oferece o agente (B2B) ou a **loja** que recebe agentes?
2. A empresa **previne** (bloqueia antes), **prova** (registra o que foi autorizado) ou **repara** (seguro e ressarcimento depois)?
3. Foco no **Brasil** (Pix, WhatsApp, golpe) desde o início, ou global?
4. Em qual dos cenários A–D você acredita mais?

## 11. Ressalvas

- Grande parte das fontes de segurança de IA são **fornecedores** (Brave tem navegador concorrente; CSA usa textos assistidos por IA; empresas de KYA vendem KYA).
- Os números de golpes no Brasil variam de R$ 10 bi a R$ 51 bi conforme a fonte e o que entra na conta; cite sempre a fonte e o período.
- Os dados de adoção de agentes de 2026 são poucos e inconsistentes.
