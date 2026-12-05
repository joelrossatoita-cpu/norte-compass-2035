# Pesquisa: a rede de robôs, IAs e pessoas na indústria (05/12/2026)

Apoio à nova direção do contexto geral (SPEC da página §3.3): em 2035, o contexto é a rede que conecta robôs, agentes de IA, máquinas e pessoas da média indústria. Legenda: 🟢 fonte primária · 🟡 secundária confiável · 🔴 fraca ou a conferir.

## 1. Robôs na indústria: onde o Brasil está

| Dado | Valor | Fonte |
|---|---|---|
| Média mundial de robôs por 10 mil trabalhadores da manufatura (2025) | 152 | 🟡 [computer-automation.de, citando o World Robotics 2026 da IFR](https://www.computer-automation.de/robotics-en/international-federation-of-robotics-south-korea--singapore--and-germany-lead-the-world-in-robot-density.htm?thema=robots) |
| Coreia do Sul · Alemanha · EUA · China | 1.066 · 469 · 323 · 193 | 🟡 mesma fonte · 🟡 [Robotics 24/7](https://www.robotics247.com/article/ifr-robot-density-in-manufacturing-reaches-a-new-peak) |
| **Brasil** | **~9 a 19** (cerca de 139 no setor automotivo e 13 nas demais indústrias) | 🔴 reportagens citando a IFR, com anos diferentes ([Bem Paraná](https://www.bemparana.com.br/tecnologia/aumenta-numero-de-robos-na-industria-aponta-pesquisa-global-275465/), [InvestNews](https://investnews.com.br/economia/maquinas-velhas-e-juros-altos-travam-a-produtividade-da-industria-brasileira/?noamp=mobile)). O número oficial está na seção 3.3.5 do [World Robotics 2026](https://ifr.org/img/worldrobotics/Contents_WR_2026_-_Industrial_Robots.pdf), não conferida |
| Instalações de robôs no mundo (2025) | 603 mil (+11%); os robôs colaborativos são 11% | 🟢 [IFR, relatório do presidente 2026](https://ifr.org/ifr-press-releases/news/presidents-report-by-jane-heffner-3-2026) |

**Leitura:** a indústria brasileira tem uma das menores densidades de robôs entre as economias grandes, cerca de 10 vezes abaixo da média mundial. Fora do setor automotivo, é ainda menor.

## 2. A média indústria brasileira automatiza pouco

- 74% das indústrias investiram em máquinas novas no ano anterior (72% das médias). Mas só **4% das médias** investiram com o objetivo de automatizar a produção, contra 7% das grandes 🟡 [CNI, Sondagem Especial](https://noticias.portaldaindustria.com.br/noticias/economia/cni-industria-compra-maquinas-novas-mas-investimento-em-automatizacao-segue-baixo/).
- 69% das indústrias usavam ao menos uma tecnologia digital em 2021 (48% em 2016). O custo é a maior barreira (66%), seguido da falta de profissionais qualificados (37%) 🟢 [CNI, Indústria 4.0](https://noticias.portaldaindustria.com.br/noticias/inovacao-e-tecnologia/industria-40-69-das-industrias-brasileiras-fazem-uso-de-tecnologia-digital-no-brasil/).

**Leitura (H):** o mesmo padrão da IA aparece nos robôs. A grande empresa automatiza, e a média fica para trás por custo e por falta de gente. É o mesmo problema que a fábrica de software resolve (SPEC §1, obstáculo 3).

## 3. Sinais de 2026: IA física na fábrica

- **BMW e Figure:** em 11 meses de piloto em Spartanburg (EUA), dois humanoides carregaram mais de 90 mil peças em 1.250 horas de operação e participaram da produção de mais de 30 mil BMW X3. O Figure 03 entra na logística da fábrica em 2026 🟢 [BMW Group](https://www.press.bmwgroup.com/global/article/detail/T0458778EN) · 🟡 [The Robot Report](https://www.therobotreport.com/bmw-group-deploys-figure-03-humanoid-after-tests-previous-version/).
- **BMW em Leipzig:** piloto com humanoides AEON, da Hexagon, a partir do verão europeu de 2026 🟢 [BMW Group](https://www.press.bmwgroup.com/global/article/detail/T0458778EN).
- **Siemens:** agentes de IA que montam a programação da produção (Autonomous Production Planner, nov/2026), um robô de IA física desembalando mercadorias na fábrica de Erlangen e um orquestrador que coordena agentes especializados 🟢 [Siemens, nov/2026](https://press.siemens.com/global/en/node/7507) · 🟢 [Siemens, mai/2025](https://press.siemens.com/global/en/pressrelease/siemens-introduces-ai-agents-industrial-automation). A Siemens também anunciou agentes para robôs móveis e um agente "Safe Velocity" que supervisiona veículos autônomos 🟢 [Siemens, jun/2025](https://assets.new.siemens.com/siemens/assets/api/uuid:5c0a0acc-74a2-4174-831b-6bd651f9ba39/HQDIPR202506187188EN.pdf).
- **Tulip e Augmentir:** agentes de IA no chão de fábrica (ver [visao-funcionario.md](visao-funcionario.md)).

## 4. Conexão: o Unified Namespace

- **O que é:** um estado único da fábrica, em tempo real, que todos os sistemas leem e escrevem. Fica num ponto central em vez de ligações ponto a ponto. Com 50 sistemas, as ligações diretas chegariam a 2.450 🟡 [IIoT World](https://iiot-world.com/smart-manufacturing/unified-namespace-manufacturing-2026).
- **Padrões:** em geral, MQTT com Sparkplug B, ou OPC UA. Os dados seguem a hierarquia do ISA-95: empresa, unidade, área, linha, célula 🟡 [HiveMQ](https://hivemq.com/resources/smart-manufacturing-using-isa95-mqtt-sparkplug-and-uns) · 🟡 [Automation World](https://www.automationworld.com/communication/article/55355934/control-system-integrators-association-csia-beyond-isa-95-how-unified-namespace-solves-manufacturings-data-silo-problem).
- **Máquinas antigas entram sem troca:** tradutores levam OPC UA, Modbus e Siemens S7 para MQTT 🟡 [HiveMQ](https://www.hivemq.com/blog/unified-namespace-agentic-ai/).
- **O que falta:** o próprio fornecedor admite que o Unified Namespace resolve a integração, mas não o contexto, as regras e a estrutura de que os agentes precisam 🟡 [HiveMQ](https://www.hivemq.com/blog/the-business-case-for-an-agent-ready-unified-namespace-in-industrial-ai/). **(H)** Esse é o espaço da nossa empresa: o motivo de cada decisão, as permissões e quem pode decidir o quê, em cima do estado da fábrica.
- Cuidado: quase todas essas fontes são de fornecedores de MQTT (HiveMQ, Solace).

## 5. O que isso diz para 2035 (H)

- **Plausível:** uma média indústria brasileira em 2035 com robôs colaborativos em algumas células, veículos autônomos na logística, inspeção por câmera e máquinas antigas com sensores, tudo conectado.
- **Pouco plausível:** uma média indústria brasileira sem operadores, cheia de humanoides. O Brasil parte de ~10 a 19 robôs por 10 mil trabalhadores, e humanoides ainda estão em piloto nas montadoras.
- **O argumento de 2035:** a mesma fábrica de software que monta a IA também liga robôs e máquinas de marcas e idades diferentes, sem integrador em cada cliente. Em 2026, isso exige integradores e engenheiros; é por isso que só 4% das médias investem para automatizar.
- **Limite de segurança:** a rede coordena (o que fazer, em que ordem e por quê). O controle e a parada de segurança de cada máquina continuam locais (NR-12, ISO 10218). A rede nunca fica dentro do circuito de segurança.

## A conferir
- O número oficial do Brasil no World Robotics 2026 (seção 3.3.5).
- A NR-12 e a ISO 10218 ou a ISO/TS 15066, para citar com precisão.
- Os modelos de IA física (Gemini Robotics, Physical Intelligence π0): não encontrei fonte primária nesta busca.
