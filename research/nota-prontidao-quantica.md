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

## 11. Ressalvas

- Quase todas as pesquisas de prontidão vêm de **empresas que vendem a solução** (DigiCert, Entrust, IBM, Keyfactor).
- Os números do Citi e da Moody's foram lidos em reportagens, não nos relatórios originais.
- O risco competitivo é real: Moody's, S&P, BitSight e as certificadoras já estão perto desse espaço.
- Não foi verificado se a Norte investe em cibersegurança ou em infraestrutura financeira.
