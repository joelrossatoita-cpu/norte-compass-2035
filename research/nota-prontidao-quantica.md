# Nota de prontidão quântica

**Data:** 27/11/2026 · **Método:** buscas na web com Claude Code + WebSearch. Cada dado traz o link e o tipo da fonte:

- 🟢 **primária:** documento oficial, regulador, o próprio autor
- 🟡 **secundária confiável:** imprensa especializada citando a primária
- 🔴 **fraca ou a conferir:** agregador, número sem metodologia, fonte interessada

Continua [criptografia-possibilidades.md](criptografia-possibilidades.md) (possibilidade F).

---

## 1. A ideia em uma frase

Hoje ninguém de fora consegue saber **quão preparada uma empresa está para o computador quântico**. Uma nota de prontidão quântica seria o equivalente ao **rating de crédito** ou à **nota de segurança cibernética**: um número que seguradoras, bancos, reguladores, compradores e investidores usam para dar preço ao risco sem auditar a empresa por dentro.

## 2. Por que isso vira obrigação: os prazos já existem

| Quem | O que definiu | Prazo | Fonte | Tipo |
|---|---|---|---|---|
| **NIST (EUA)** | RSA e curvas elípticas desaconselhados e depois proibidos, em qualquer tamanho de chave | desaconselhados após **2030**, proibidos após **2035** | IR 8547 final, 27/10/2026 · [NIST PDF](https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf) · [Help Net Security](https://www.helpnetsecurity.com/2026/10/28/nist-post-quantum-cryptography-migration-roadmap/) | 🟢/🟡 |
| **Governo dos EUA** | Sistemas críticos federais com troca de chaves e assinaturas pós-quânticas | 2030 (chaves), 2031 (assinaturas) | EO 14412 e OMB M-26-15, via [CSA](https://labs.cloudsecurityalliance.org/research/csa-research-note-nist-ir8547-pqc-transition-20261030-csa-st/) | 🟡 |
| **Reino Unido (NCSC)** | Plano completo de migração → upgrades prioritários → migração total | **2028 → 2031 → 2035** | [NCSC](https://ncsc.gov.uk/guidance/pqc-migration-timelines) | 🟢 |
| **União Europeia** | Todos os Estados-membros começam a transição; infraestrutura crítica migrada | começo até o fim de **2026**; infraestrutura crítica até o fim de **2030** | Roteiro coordenado, jun/2025 · [Comissão Europeia](https://digital-strategy.ec.europa.eu/en/news/eu-reinforces-its-cybersecurity-post-quantum-cryptography) | 🟢 |
| **G7 (setor financeiro)** | Roteiro de 6 fases para bancos, reguladores e fornecedores; ênfase em inventário e interdependência; **não vinculante** | 2035 como referência | G7 Cyber Expert Group, jan/2026 · [Tesouro dos EUA](https://home.treasury.gov/system/files/136/G7-CEG-Quantum-Roadmap.pdf) · [GOV.UK](https://www.gov.uk/government/publications/advancing-a-coordinated-roadmap-for-the-transition-to-post-quantum-cryptography-in-the-financial-sector) | 🟢 |
| **Suíça (FINMA)** | Cita "colha agora, decifre depois" e exige agilidade criptográfica | — | Orientação 05/2026, via [Deloitte CH](https://www.deloitte.com/ch/en/services/consulting/perspectives/post-quantum-readiness-for-swiss-financial-institutions.html) | 🟡 |

**Leitura:** o padrão é parecido em todo lugar. Primeiro **saber onde está a criptografia** (inventário), depois **migrar o crítico** até cerca de 2030 e **migrar tudo** até cerca de 2035. Cada uma dessas etapas pode ser medida, e o que é medido pode virar nota.

## 3. O Brasil: a regra de cripto existe, a de quântico não

- **Resolução CMN 4.893/2021**, alterada pela **CMN 5.274 (18/12/2025)**: a política de segurança cibernética das instituições financeiras passa a ter que cobrir, no mínimo, **autenticação e mecanismos de criptografia**. Não especifica algoritmos nas fontes lidas. 🟢 [Legisweb (texto)](https://www.legisweb.com.br/legislacao/?id=455252) · [Voto CMN 88/2025](https://normativos.bcb.gov.br/Votos/CMN/202588/Voto_do_CMN_88_2025.pdf) · 🟡 [Monitor Mercantil](https://monitormercantil.com.br/instituicoes-financeiras-devem-se-adaptar-a-novas-exigencias-de-seguranca-cibernetica/)
- **Resolução BCB 498/2025:** regras mais duras de gestão de chaves no Pix e **seguro obrigatório** de responsabilidade civil e de riscos operacionais no sistema financeiro. 🟡 [AWS Brasil](https://aws.amazon.com/pt/blogs/aws-brasil/fortalecendo-a-seguranca-do-pix-como-aws-key-management-service-e-aws-cloudhsm-atendem-aos-novos-requisitos-das-resolucoes-bcb-494-498) · [Revista Apólice](https://revistaapolice.com.br/2025/12/seguro-cibernetico-cresce-no-brasil-e-demonstra-amadurecimento-do-mercado/)
- **Banco Central sobre quântico:** o tema "é emergente" e "está em estudo"; testou assinaturas pós-quânticas no Pix em 2022 com a Brazil Quantum e a Microsoft; não há prazo oficial. 🟢 [Microsoft/BC](https://news.microsoft.com/pt-br/com-apoio-da-fenasbac-banco-central-brazil-quantum-e-microsoft-exploram-o-uso-de-criptografia-pos-quantica-para-melhorar-seguranca-do-sistema-pix/) · 🟡 [Finsiders](https://finsidersbrasil.com.br/tecnologia-para-fintechs/bc-estuda-regulacao-para-ia-e-criptografia-quantica/)
- **ICP-Brasil:** ⚠️ o ITI teria começado a adotar algoritmos pós-quânticos (IN ITI nº 35/2026). 🔴 [Contadores](https://contadores.cnt.br/projetos/34/noticias/tecnicas/2026/02/04/iti-certificado-digital-e-assinatura-gov-br-adotam-criptografia-quantica.html)

**Leitura:** o Brasil já obriga as instituições financeiras a ter política de criptografia e seguro, mas **não diz o que é estar pronto para o quântico**. Em algum momento entre 2026 e 2035 isso deve mudar, provavelmente seguindo o G7 e o NIST (hipótese, não verificada).

## 4. O tamanho do despreparo (pesquisas com empresas)

| Pesquisa | Achado principal | Fonte | Tipo |
|---|---|---|---|
| **DigiCert**, jul/2026 (1.001 líderes; EUA, Reino Unido e Austrália) | 87% dizem planejar, testar ou implementar; a implantação real subiu só cerca de 2 pontos em um ano | [DigiCert](https://www.digicert.com/news/quantum-security-deployment-remains-stuck) · [SecurityBrief](https://securitybrief.co.uk/story/post-quantum-cryptography-adoption-stalls-digicert-finds) | 🟢 (fonte interessada: vende certificados) |
| **Entrust/Ponemon**, jan/2026 (mais de 4.000 profissionais) | Só 38% estão em transição ativa; a prontidão **caiu** em relação ao ano anterior; **falta de visibilidade** sobre a própria criptografia é a barreira nº 1 (41%) | [Entrust](https://www.entrust.com/company/newsroom/entrust-global-report-finds-cryptographic-visibility-stagnant-as-quantum-threat-nears) | 🟢 (fonte interessada) |
| **IBM** | 73% têm estratégia quantum-safe, mas só 19% têm metas de curto prazo | via [Network World](https://www.networkworld.com/article/4117438/quantum-computing-is-getting-closer-but-quantum-proof-encryption-remains-hard%20to%20find.html) | 🟡 |
| **Trusted Computing Group**, dez/2025 | 91% não têm roteiro formal pós-quântico | via [Help Net Security](https://www.helpnetsecurity.com/2025/12/04/tcg-post-quantum-readiness/) | 🟡 |
| **CSIS** (bancos dos EUA) | FIS, Fiserv e Jack Henry, que atendem boa parte dos bancos, não publicaram um cronograma completo | [CSIS](https://www.csis.org/analysis/us-banking-system-ready-post-quantum-future) | 🟢 |

**Leitura:** todo mundo diz que tem plano, pouca gente fez alguma coisa, e **a própria empresa não sabe onde usa criptografia**. Esse é exatamente o tipo de lacuna de informação que um rating externo resolve.

## 5. Quem já está olhando para isso

- **Moody's (maio de 2026):** o quântico pode ampliar o risco cibernético das finanças digitais; o risco não é imediato, mas o horizonte longo exige preparação agora; a regulação caminha para incluir prontidão e governança nas avaliações de supervisão. 🟡 [Quantum Insider](https://thequantuminsider.com/2026/05/20/moodys-report-warns-quantum-threat-could-reshape-digital-finance-risk/)
- **Moody's:** a adoção lenta de criptografia pós-quântica pode virar **risco de crédito**. 🟡 [TechRadar](https://techradar.com/pro/forget-ai-credit-rating-giant-feared-by-all-countries-just-issued-an-alarming-warning-as-google-and-cloudflare-make-crucial-moves-pqc-spending-will-compete-directly-with-ai-investment)
- **Moody's (ago/2024):** o quântico pode quebrar a criptografia atual "nos próximos cinco anos", e a migração leva de 10 a 15 anos. 🟡 [Advisor.ca](https://www.advisor.ca/industry-news/industry/quantum-threat-could-be-y2k-2-0-moodys/)
- **Citi Institute** (citado pela Moody's): uma interrupção quântica na infraestrutura de pagamentos poderia causar perdas indiretas de **US$ 2 a 3 trilhões**. ⚠️ metodologia não lida. 🔴 [American Banker](https://www.americanbanker.com/news/citi-banks-face-3-trillion-risk-from-quantum-cyberattacks)
- **MIT Quantum Index Report:** "aumento acentuado" das menções a quântico em comunicações corporativas nos últimos dois anos. Não há contagem específica de avisos de risco em 10-K. 🟢 [MIT QIR](https://qir.mit.edu/wp-content/uploads/2025/06/QIR2025-Chapter4-Quantum-in-Corporate-Communications.pdf)
- **Ferramentas de inventário (CBOM)** já existem (IBM/PQCA, Encryption Consulting, DuoKey e outras); medem **por dentro**, não dão uma nota comparável **para fora**. 🟡 [PostQuantum](https://postquantum.com/post-quantum/cryptographic-inventory-vendors/) · [Dark Reading](https://darkreading.com/cybersecurity-operations/getting-past-post-quantum-cryptography-discovery)

## 6. O análogo que já existe: notas de segurança cibernética

Ratings de segurança cibernética (BitSight, SecurityScorecard) medem a empresa **de fora**: o que ela expõe na internet. Seguradoras usam essas notas para dar preço a apólices.

| Dado | Valor | Fonte | Tipo |
|---|---|---|---|
| Rodada da BitSight em 2021 | US$ 250 mi, **liderada pela Moody's**, avaliação de ~US$ 2,4 bi | [CB Insights](https://www.cbinsights.com/company/bitsight-technologies/financials) · [Multiples.vc](https://multiples.vc/private-comps/bitsight) | 🟡 |
| Receita da BitSight | ~US$ 200 mi (não auditado) | idem | 🔴 |
| Clientes da BitSight | mais de 1.200 | [SecurityWeek](https://www.securityweek.com/bitsight-raises-60-million-series-d-funding-round/amp/) | 🟡 (dado antigo) |
| Uso em seguro | as notas ajudam seguradoras a definir cobertura e preço | [BitSight](https://www.bitsight.com/security-ratings-explained-rc) · [Dark Reading](https://www.darkreading.com/vulnerabilities---threats/security-ratings-answer-big-questions-in-cyber-insurance/d/d-id/1332019) | 🟢 (fonte interessada) |

**Leitura:** o fato de a **Moody's ter liderado a rodada da BitSight** mostra que agências de rating de crédito já veem a nota cibernética como extensão do seu negócio. Uma nota quântica seria o próximo passo natural, o que é ao mesmo tempo **validação** (há comprador) e **ameaça** (a Moody's pode fazer sozinha).

## 7. O mercado de quem pagaria

### Seguro cibernético
| Dado | Valor | Fonte | Tipo |
|---|---|---|---|
| Mercado global de seguro cibernético, 2025 | ~US$ 15 bi em prêmios | Munich Re 2026 · [Munich Re](https://www.munichre.com/en/insights/cyber/global-cyber-risk-and-insurance-survey-2026.en.html) | 🟢 |
| Projeção para 2030 | ~US$ 32 bi (dobra) | Munich Re · [entrevista](https://www.munichre.com/en/insights/cyber/interview-juergen-reinhart-the-market-will-double-every-five-years.html) | 🟢 |
| Concentração | América do Norte com 69% (2024) | [Munich Re 2025](https://www.munichre.com/en/insights/cyber/cyber-insurance-risks-and-trends-2025.html) | 🟢 |
| **Brasil**, jan–set/2025 | R$ 173 mi em prêmios (+5%) | CNseg via [Revista Apólice](https://revistaapolice.com.br/2025/12/seguro-cibernetico-cresce-no-brasil-e-demonstra-amadurecimento-do-mercado/) | 🟡 |
| **Brasil**, jan–abr/2026 | R$ 134,6 mi (+71%); indenizações +253% | CNseg via [Revista Apólice](https://revistaapolice.com.br/2026/08/indenizacoes-do-seguro-cibernetico-crescem-253-no-brasil/) | 🟡 |
| Impulso regulatório | BCB 498/2025 tornou obrigatório o seguro de responsabilidade civil e de riscos operacionais no sistema financeiro | via [Revista Apólice](https://revistaapolice.com.br/2025/12/seguro-cibernetico-cresce-no-brasil-e-demonstra-amadurecimento-do-mercado/) | 🟡 |

**Leitura:** o seguro cibernético no Brasil é pequeno, mas está crescendo rápido e já tem obrigação regulatória no setor financeiro. As **indenizações crescendo mais rápido que os prêmios** indicam que as seguradoras estão errando o preço do risco, que é justamente o problema que uma nota resolve.

### Outros compradores possíveis
- **Bancos e credores:** a Moody's já fala em risco de crédito.
- **Fusões e aquisições e fundos (inclusive VCs):** due diligence técnica antes de comprar ou investir.
- **Reguladores:** BC, CVM, SUSEP, ANPD e Anatel, para supervisionar setores inteiros.
- **Grandes compradores:** avaliar se um fornecedor ainda usa criptografia antiga (o G7 enfatiza a interdependência entre empresas).
- **Mercado de capitais:** aviso de risco em prospecto, como o da BlackRock para bitcoin. 🟡 [The Quantum Insider](https://thequantuminsider.com/2025/05/13/blockrock-updates-bitcoin-etf-with-broadened-warning-about-quantum-computing/)

## 8. O que dá para medir de fora (sem a empresa abrir nada)

Hipóteses técnicas a validar:
- os algoritmos que o site, a API e o e-mail negociam (TLS, certificados), o que já se faz hoje para medir o tamanho das chaves;
- se a empresa já oferece troca de chaves híbrida ou pós-quântica (ML-KEM);
- a idade e o tipo dos certificados públicos (registros públicos de Certificate Transparency);
- endereços de blockchain da empresa e se há reuso de chave pública (no caso de custodiantes, conecta com [dinheiro-digital-quantico.md](dinheiro-digital-quantico.md));
- avisos públicos de risco (prospectos, relatórios anuais) e vagas abertas na área.

E por dentro, com a empresa:
- inventário de criptografia (CBOM), equipamentos que não podem ser atualizados e dados que precisam ficar secretos por mais de 10 anos (risco de "colha agora, decifre depois").

## 9. Onde há atrito (o que ninguém resolveu)

1. **Não existe padrão do que é "estar pronto".** O NIST, o NCSC, a UE e o G7 dão prazos, mas não uma escala. Quem define a escala tende a ganhar o mercado.
2. **As empresas não se enxergam:** falta de visibilidade é a barreira nº 1. ([Entrust](https://www.entrust.com/company/newsroom/entrust-global-report-finds-cryptographic-visibility-stagnant-as-quantum-threat-nears))
3. **Seguradoras não sabem dar preço a um risco com data incerta e perda que pode ser total** (como no roubo de cripto).
4. **Cadeia de fornecedores:** uma empresa pronta, ligada a um fornecedor que não está, continua exposta. O G7 cita a interdependência como tema central. ([GOV.UK](https://www.gov.uk/government/publications/advancing-a-coordinated-roadmap-for-the-transition-to-post-quantum-cryptography-in-the-financial-sector))
5. **No Brasil, não há régua oficial**, o que deixa espaço para alguém propor a régua (como a Anbima faz com autorregulação).

## 10. Formas que isso pode tomar (sem escolher ainda)

- **Agência de nota independente:** nota pública ou privada, vendida a seguradoras e investidores (modelo BitSight/Moody's).
- **Selo ou certificação:** a empresa paga para ser auditada e exibe o selo para clientes e reguladores (modelo ISO e PCI).
- **Índice setorial:** "quão pronto está o setor bancário brasileiro?", vendido a reguladores, imprensa e associações.
- **Dados para seguro:** a nota entra no modelo de preço da seguradora; receita por apólice avaliada.

## 11. Quem já ocupa o espaço (verificação de 27/11/2026)

| Camada | Quem está lá | Fonte | Tipo |
|---|---|---|---|
| **Inventário e migração por dentro** | SandboxAQ (AQtive Guard; contrato de 5 anos com o Pentágono; avaliação entre US$ 5,3 e 13,9 bi conforme a fonte), IBM, DigiCert, Entrust, Keyfactor e várias startups de CBOM | [SecurityWeek](https://www.securityweek.com/sandboxaq-raises-300-million-at-5-3-billion-valuation/) · [S&P Global](https://www.spglobal.com/market-intelligence/en/news-insights/articles/2026/2/quantitative-ai-company-s-us-defense-deal-highlights-evolving-cybersecurity-97460811) · [DefiLlama](https://defillama.com/pre-ipo/sandbox-aq) | 🟡/🔴 (avaliações conflitantes) |
| **Nota externa de fornecedores** | **Black Kite** já incluiu controles de prontidão quântica no seu rating cibernético (troca de chaves híbrida, assinatura dos certificados, ativos sem caminho de migração), como parte da nota e não como nota separada | [IT Brief](https://itbrief.com.au/story/black-kite-adds-quantum-readiness-to-supplier-cyber-ratings) | 🟡 |
| **Metodologia de avaliação de terceiros** | IDC: framework com 11 domínios e 48 perguntas; diz que **nenhuma plataforma de risco de terceiros tinha módulo quântico pronto em maio de 2026** | [IDC](https://www.idc.com/resource-center/blog/quantum-risk-is-already-here-what-buyers-must-demand-and-vendors-must-build/) | 🟡 (consultoria) |
| **Autoavaliação gratuita do governo** | Singapura (CSA): Quantum Readiness Index, um questionário de autoavaliação | [CSA Singapura](https://isomer-user-content.by.gov.sg/36/9002b9b1-bb24-46de-8e16-e09458a14d22/Quantum%20Readiness%20Index%20dtd%2016%20Jul%2026%20V1.pdf) | 🟢 |
| **Índices de fornecedores** | IBM Quantum-Safe Readiness Index; EY/NQCC Business Readiness Report 2026 | [IBM](https://www.ibm.com/downloads/documents/us-en/1443d5f5af4f5316) · [EY/NQCC](https://www.nqcc.ac.uk/wp-content/uploads/2026/04/EY-NQCC-Quantum-Business-Readiness-Report-2026.pdf) | 🟢 (interessados) |
| **Medição pública e gratuita** | Cloudflare Radar mostra o quanto do tráfego de cada rede já é pós-quântico; no fim de 2025, **52% do tráfego TLS 1.3** já usava proteção pós-quântica, por atualização dos navegadores | [Cloudflare](https://www.cloudflare.com/the-net/year-in-review-25/) · [heise](https://heise.de/-11116190) · [Radar](https://radar.cloudflare.com/post-quantum/as5766) | 🟢 |
| BitSight / SecurityScorecard | **Não confirmado** se têm nota quântica | — | — |

## 12. Pontos fortes e fracos

### Fortes
1. **Demanda com data marcada.** NIST, NCSC, UE e G7 definem etapas até 2030–2035. A prontidão deixa de ser opcional e passa a ser cobrada. (seção 2)
2. **A informação falta de verdade.** A empresa não enxerga a própria criptografia (barreira nº 1 para 41%, Entrust), e a IDC diz que nenhuma plataforma de risco de terceiros tinha módulo quântico pronto em maio de 2026.
3. **Há compradores com dinheiro e precedente.** Seguro cibernético (US$ 15 bi → 32 bi até 2030, Munich Re), crédito (Moody's fala em risco de crédito) e a Moody's já pagou caro por uma empresa de notas (BitSight, US$ 2,4 bi).
4. **No Brasil não existe régua.** A CMN 5.274/2025 exige política de criptografia, mas ninguém define o que é estar pronto para o quântico. Os líderes globais são americanos e focados nos EUA.
5. **Quem define a escala tende a ficar com o mercado.** Ratings costumam virar oligopólio (Moody's, S&P, Fitch), e o histórico de dados vira barreira com o tempo.
6. **Uma parte é medível de fora sem pedir nada:** certificados públicos, TLS e endereços de blockchain (liga com [dinheiro-digital-quantico.md](dinheiro-digital-quantico.md)).

### Fracos
1. **Quem já está ao lado entra rápido.** A Black Kite já fez. BitSight e SecurityScorecard só precisam adicionar um módulo. A SandboxAQ tem bilhões e já tem o dado de dentro. Para elas é uma **funcionalidade**, não uma empresa.
2. **A parte medível de fora fica sem valor sozinha.** A Cloudflare mede de graça, e CDNs e navegadores migram o tráfego automaticamente (52% em 2025). A nota externa tende a 100 para todo mundo e para de diferenciar.
3. **O risco real está por dentro, e por dentro não escala.** Equipamentos legados, arquivos antigos e dados de longa vida exigem acesso à empresa, o que vira auditoria ou consultoria: margem baixa e venda lenta.
4. **Prazo de validade coincide com o case.** O valor da nota é máximo entre 2026 e 2035. **Em 2035, quando todos tiverem migrado, a nota converge e perde a razão de existir.** Uma "empresa de 2035" com esse produto estaria no fim do seu ciclo, não no auge.
5. **Não há perdas para calibrar.** Seguradoras precificam com histórico de sinistros. Ainda não houve nenhum ataque quântico real, então a nota não pode provar que prevê perda. Isso mina a credibilidade justamente com quem mais pagaria.
6. **Rating exige confiança institucional.** Reconhecimento por regulador e por seguradora leva anos; uma startup sem histórico tem dificuldade de ser a "régua".
7. **O mercado brasileiro é pequeno.** O seguro cibernético no Brasil está na casa de centenas de milhões de reais por ano (CNseg), uma fração do mercado global.
8. **Os dados sobre o problema vêm de quem vende a solução** (DigiCert, Entrust, IBM), o que pode inflar o tamanho da dor.

### Saldo
A leitura de que o espaço "já está tomado" está **certa para a nota genérica de prontidão**: a medição externa está virando grátis ou funcionalidade, e a interna é dominada por quem tem bilhões. Os pontos fracos 1, 2 e 4 são os mais graves para o case. Os pontos fortes que sobrevivem são mais estreitos: a ausência de régua no Brasil e a medição externa de exposição on-chain, onde os ativos são públicos e o dano é irreversível.

## 13. Ressalvas

- Quase todas as pesquisas de prontidão vêm de **empresas que vendem a solução** (DigiCert, Entrust, IBM, Keyfactor).
- Os números do Citi e da Moody's foram lidos em reportagens, não nos relatórios originais.
- O risco competitivo é real: Moody's, S&P, BitSight e as certificadoras já estão perto desse espaço.
- Não foi verificado se a Norte investe em cibersegurança ou em infraestrutura financeira.
