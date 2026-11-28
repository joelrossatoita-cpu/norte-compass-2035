# Dinheiro digital exposto ao computador quântico

**Data:** 27/11/2026 · **Método:** buscas na web com Claude Code + WebSearch. Cada dado traz o link de onde saiu e o tipo da fonte:

- 🟢 **primária:** documento oficial, o próprio autor ou dado do regulador
- 🟡 **secundária confiável:** imprensa especializada que cita a primária
- 🔴 **fraca ou a conferir:** blog de corretora, agregador, número sem metodologia

Continua [criptografia-possibilidades.md](criptografia-possibilidades.md) (possibilidade E).

---

## 1. O problema em uma frase

Bitcoin, Ethereum e quase todas as blockchains protegem o dinheiro com **assinaturas de curva elíptica** (ECDSA e Schnorr). Um computador quântico grande o bastante, rodando o algoritmo de Shor, consegue **descobrir a chave privada a partir da chave pública**. Quem tiver essa máquina pode gastar moedas que não são suas. E, ao contrário de um banco, **a blockchain não desfaz transações**.

> "Muitos sistemas de blockchain oferecem capacidade limitada de reverter transações ou recuperar ativos depois que os controles criptográficos são comprometidos." Moody's, maio de 2026, citada pelo Quantum Insider. 🟡 [Quantum Insider](https://thequantuminsider.com/2026/05/20/moodys-report-warns-quantum-threat-could-reshape-digital-finance-risk/) · [Investment Executive](https://www.investmentexecutive.com/news/regulation/the-crypto-sectors-quantum-threat/)

## 2. Quanto está exposto

| Dado | Valor | Fonte | Tipo |
|---|---|---|---|
| BTC em endereços com chave pública exposta | ~6,04 milhões (30,2% da oferta) | Glassnode, maio de 2026 · [Glassnode](https://insights.glassnode.com/measuring-bitcoins-quantum-exposed-supply/) | 🟢 |
| ...exposição "estrutural" (tipo de endereço antigo) | 1,92 milhão BTC | Glassnode · [Cointelegraph](https://cointelegraph.com/news/nearly-10-bitcoin-supply-structurally-unsafe-quantum-breakthrough-glassnode) | 🟢/🟡 |
| ...exposição "operacional" (reuso de endereço, má gestão de chaves) | 4,12 milhões BTC | Glassnode · idem | 🟢/🟡 |
| Valor em dólares da exposição | ~US$ 470–500 bi | [Decrypt](https://decrypt.co/368721/nearly-500b-bitcoin-exposed-future-quantum-computing-attacks-glassnoden) · [Crypto Briefing](https://cryptobriefing.com/bitcoin-quantum-computing-risk-470-billion/) | 🟡 (depende do preço do dia) |
| Estimativas alternativas | ~7 milhões BTC (Galaxy); 6,89 milhões (Project 11) | [Crypto Briefing](https://cryptobriefing.com/bitcoin-quantum-computing-risk-470-billion/) · [Cointelegraph](https://cointelegraph.com/magazine/all-21m-bitcoin-risk-quantum-computers) | 🟡 |
| Moedas atribuídas a Satoshi | ~1,1 milhão BTC (+ ~620 mil de outros mineradores da época) | Glassnode via [Cointelegraph](https://cointelegraph.com/news/nearly-10-bitcoin-supply-structurally-unsafe-quantum-breakthrough-glassnode) | 🟡 |
| BTC considerados perdidos (nunca vão migrar) | 3 a 4 milhões | Galaxy via [Crypto Briefing](https://cryptobriefing.com/bitcoin-quantum-computing-risk-470-billion/) | 🟡 |
| BTC que continuariam vulneráveis mesmo se todos os usuários ativos migrassem | ≥ 2,6 milhões | autores do BIP-361 · [BIP-361](https://raw.githubusercontent.com/bitcoin/bips/master/bip-0361.mediawiki) | 🟢 |

**Leitura:** a ameaça não é só "alguém roubar Satoshi". Cerca de dois terços da exposição vêm de **má prática de usuários e custodiantes** (reuso de endereço), algo que dá para corrigir com produto e serviço.

## 3. Quão perto está o ataque

- **Demonstração real mais avançada:** em abril de 2026, o pesquisador Giancarlo Lelli ganhou o Q-Day Prize (1 BTC) da Project Eleven ao quebrar uma chave de curva elíptica de **15 bits** em hardware quântico público. O Bitcoin usa 256 bits. 🟢 [Project Eleven](https://www.projecteleven.com/blog/project-eleven-awards-1-btc-q-day-prize-for-largest-quantum-attack-on-elliptic-curve-cryptography-to-date) · 🟡 [CoinDesk](https://www.coindesk.com/tech/2026/04/24/researcher-wins-1-bitcoin-bounty-for-largest-quantum-attack-on-underlying-tech)
- **Contraponto:** Craig Gidney (Google) criticou o resultado: trocar as chamadas quânticas por chamadas aleatórias deu resultados indistinguíveis, e o feito "poderia ter sido produzido décadas antes". 🟢 [Blog do Gidney](https://algassert.com/post/2601)
- **Pior caso segundo a Project Eleven:** dia Q em 2029 (quem dá a data é o CEO de uma empresa que vende segurança quântica, então há conflito de interesse). 🟡 [Decrypt](https://decrypt.co/365444/bitcoin-q-day-draws-nearer-quantum-researcher-breaks-simplified-key)
- **Visão acadêmica:** cerca de 1 em 6 de chance de um computador capaz de quebrar o Bitcoin até 2035, e uma migração rápida iniciada em 2026 terminaria entre 2029 e 2031. 🟢 [arXiv 2606.14484](https://arxiv.org/html/2606.14484v1)
- **Especialistas:** de 28% a 49% de chance de um computador desses em até 10 anos (pesquisa de 2025). 🟢 [Global Risk Institute](https://globalriskinstitute.org/publication/quantum-threat-timeline-report-2025b/)

## 4. Como cada rede está reagindo

### Bitcoin: sem dono, sem consenso
- **BIP-360** (rascunho): cria um tipo de endereço sem a "porta" vulnerável do Taproot. Não protege transações que esperam confirmação no mempool. 🟢 [Glassnode](https://insights.glassnode.com/measuring-bitcoins-quantum-exposed-supply/) · 🟡 [Cointelegraph](https://cointelegraph.com/magazine/all-21m-bitcoin-risk-quantum-computers)
- **BIP-361, "Post Quantum Migration and Legacy Signature Sunset"** (rascunho, Jameson Lopp e mais cinco autores): 🟢 [texto do BIP](https://raw.githubusercontent.com/bitcoin/bips/master/bip-0361.mediawiki) · [lista bitcoindev](https://groups.google.com/g/bitcoindev/c/uEaf4bj07rE)
  - Fase A: cerca de 3 anos depois do BIP-360, fica proibido enviar moedas para endereços antigos.
  - Fase B: cerca de 2 anos depois, assinaturas antigas deixam de valer. **Moedas não migradas ficam congeladas**, inclusive as de Satoshi.
  - Fase C (opcional): recuperação por prova de conhecimento zero da frase-semente.
  - O próprio Lopp diz que não gosta da proposta, mas gosta ainda menos da alternativa, e que ela "não está em posição de ser adotada". 🟡 [Cointelegraph](https://cointelegraph.com/news/bitcoin-devs-and-researchers-propose-freezing-quantum-vulnerable-coins-bip-361) · [Bitcoin Magazine](https://bitcoinmagazine.com/print/the-quantum-issue-to-freeze-coins-or-not)
- **O dilema:** congelar é "confisco", dizem os críticos. Não congelar deixa milhões de BTC para quem tiver o computador quântico, o que Lopp chama de "redistribuição de riqueza". 🟢 [Lopp, "Against Allowing Quantum Recovery"](https://groups.google.com/g/bitcoindev/c/uUK6py0Yjq0)

### Ethereum: tem roteiro e equipe
- A Ethereum Foundation criou uma equipe de segurança pós-quântica em janeiro de 2026 e mira a infraestrutura pós-quântica principal **por volta de 2029**, como meta de planejamento e não promessa. 🟢 [ethereum.org](https://ethereum.org/en/roadmap/future-proofing/)
- Vitalik publicou em 2024 um plano de emergência: uma bifurcação da rede (hard fork) em que os donos provam a posse para migrar a endereços pós-quânticos. 🟡 [Cointelegraph](https://cointelegraph.com/news/ethereum-post-quantum-resilience-interview)
- Em maio de 2026, a ethereum.org afirmou que nenhum computador quântico atual quebra a criptografia da rede. 🟢 [ethereum.org](https://ethereum.org/en/roadmap/future-proofing/)

### Instituições: o risco já está no papel
- Em maio de 2025, a BlackRock ampliou o aviso de risco quântico no prospecto do seu ETF de bitcoin (IBIT), o maior do mundo, e do de ether. O analista James Seyffart (Bloomberg) chamou o texto de "padrão". 🟡 [The Quantum Insider](https://thequantuminsider.com/2025/05/13/blockrock-updates-bitcoin-etf-with-broadened-warning-about-quantum-computing/) · [Cointelegraph](https://cointelegraph.com/news/blackrock-flags-quantum-computing-as-risk-for-bitcoin-etfs) · ⚠️ texto original no EDGAR da SEC, não lido
- A Moody's (maio de 2026) diz que a regulação caminha para incluir a prontidão quântica nas avaliações de supervisão. 🟡 [Quantum Insider](https://thequantuminsider.com/2026/05/20/moodys-report-warns-quantum-threat-could-reshape-digital-finance-risk/)

## 5. O Brasil nesse mapa

| Dado | Valor | Fonte | Tipo |
|---|---|---|---|
| Posição no índice global de adoção cripto 2026 | **1º do mundo** (metodologia nova) | Chainalysis via [Crowdfund Insider](https://www.crowdfundinsider.com/2026/09/312875-brazil-tops-global-crypto-adoption-as-latin-america-grows-during-bear-market-research/) · [BeInCrypto](https://beincrypto.com/brazil-tops-crypto-adoption-2026/) | 🟡 |
| Tamanho da economia cripto brasileira (12 meses até jun/2026) | US$ 252,5 bi, ~42% da América Latina | Chainalysis via idem | 🟡 |
| Valor recebido em 2025 | US$ 318,8 bi | Chainalysis 2025 via [Monitor do Mercado](https://monitordomercado.com.br/noticias/329838-participacao-do-brasil-no-mercado-cripto-dobra-em-2025-aponta-estudo-pais-lidera-america-latina/) | 🟡 |
| Parte do fluxo cripto que é stablecoin | ~90% | Gabriel Galípolo (presidente do BC), fev/2025 · [Reuters via The Star](https://www.thestar.com.my/tech/tech-news/2025/02/07/brazil039s-galipolo-sees-surge-in-crypto-use-says-90-of-flow-tied-to-stablecoins) | 🟢 (declaração oficial; dado de 2025) |
| Investidores de bitcoin identificados pela Receita | 237.369 (R$ 20,5 bi declarados) | declarações de 2023 · [Diário do Comércio](https://diariodocomercio.com.br/economia/bitcoins-pessoas-malha-fina-imposto-de-renda/) | 🟡 (dado antigo) |

**Regulação brasileira:**
- **Resoluções BCB 519, 520 e 521 (10/11/2025):** criam autorização, funcionamento e supervisão das exchanges e custodiantes (as PSAVs). Exigem **segregação entre os ativos da empresa e os dos clientes**, carteiras separadas, regras de custódia (inclusive no exterior), segurança cibernética e auditoria independente a cada dois anos. Exigem também identificar o dono de carteiras autocustodiadas. A entrada em vigor costuma ser dada como 02/02/2026, mas há divergência entre as fontes. 🟡 [Chambers](https://chambers.com/articles/o-novo-marco-regulatório-do-banco-central-para-ativos-virtuais-análise-das-resoluções) · [InfoMoney](https://www.infomoney.com.br/onde-investir/bc-define-regras-para-o-mercado-de-criptomoedas-no-brasil-veja-o-que-muda/) · [RSM](https://www.rsm.global/brazil/en/node/331) · [Machado Meyer](https://www.machadomeyer.com.br/pt/inteligencia-juridica/publicacoes-ij/bancario-seguros-e-financeiro-ij/bcb-regulamenta-o-mercado-de-ativos-virtuais-no-brasil)
- **DeCripto (IN RFB 2.291/2025):** nova declaração de criptoativos à Receita, em vigor na prática desde 01/07/2026. As exchanges informam todo mês, e pessoas físicas declaram acima de R$ 35 mil por mês em situações específicas. 🟡 [Investidor10](https://investidor10.com.br/noticias/receita-federal-aumenta-cerco-sobre-quem-investe-em-criptomoedas-entenda-decripto-116831/) · 🟢 [Manual da Receita](https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/manuais/manual-orientacao-leiaute-criptoativos/manual-de-orientacao-do-leiaute-da-decripto-v1.pdf)
- **Nenhuma regra brasileira menciona risco quântico** em cripto nas fontes consultadas.

**O que acontece com o Drex:**
- A plataforma de testes saiu do ar em novembro de 2025, com retomada esperada para 2027, segundo o Valor via Central do Varejo. O motivo foram questões de privacidade e segurança. Uma matéria de julho de 2026 diz o contrário (que o BC "avança"). 🔴 [Central do Varejo](https://centraldovarejo.com.br/?p=46627) · [Finsiders](https://finsidersbrasil.com.br/pagamentos/drex/drex-abandona-blockchain-em-nova-fase-tokenizacao-continua/) · ⚠️ conferir na página oficial do BC
- Sem o Drex, a tokenização brasileira está com B3, Anbima, Núclea e Cerc. A Anbima começou testes de fundos e debêntures tokenizados em julho de 2026, com cerca de 50 instituições. 🔴 [Let's Money](https://www.letsmoney.com.br/noticias/drex-parado-b3-anbima-tokenizacao/)

## 6. O mercado em volta

| Dado | Valor | Fonte | Tipo |
|---|---|---|---|
| Ativos do mundo real tokenizados em 2030 (cenário base) | ~US$ 2 tri (de 1 a 4 tri), sem cripto nem stablecoins | McKinsey 2024 · [McKinsey](https://www.mckinsey.com/industries/financial-services/our-insights/from-ripples-to-waves-the-transformational-power-of-tokenizing-assets) | 🟢 |
| Idem, visão otimista | US$ 9,4 tri em 2030; 18,9 tri em 2033 | BCG + Ripple, abr/2025 · [Ripple/BCG](https://ripple.com/lp/bcg-tokenization-report/) | 🟢 (interessada: a Ripple vende infraestrutura de tokenização) |
| Volume tokenizado real hoje | ~US$ 27,65 bi (abr/2026) | agregador citado em [CoinPaprika](https://coinpaprika.com/education/the-16-trillion-tokenization-market-forecast-explained/) | 🔴 |
| Mercado de custódia de ativos digitais | de US$ 6 bi a 1,6 tri em 2030, conforme a definição | consultorias de mercado ([Business Research Co.](https://www.thebusinessresearchcompany.com/report/digital-asset-custody-global-market-report), [GII](https://giiresearch.com/report/ires1600678-crypto-custody-provider-market-by-type-self.html)) | 🔴 (sem metodologia; confunde ativos sob custódia com receita) |

**Leitura:** todo ativo tokenizado (fundo, debênture, imóvel, stablecoin) depende de assinaturas digitais. Se a tokenização crescer até 2035, **a superfície exposta ao quântico cresce junto**, e não só no Bitcoin.

## 7. Onde há atrito (o que ninguém resolveu)

1. **Quem decide sobre as moedas que não migram?** No Bitcoin não há dono para decidir. Congelar e não congelar são ambos politicamente explosivos. ([BIP-361](https://raw.githubusercontent.com/bitcoin/bips/master/bip-0361.mediawiki))
2. **A migração depende de cada usuário agir.** Quem esquecer, morrer ou perder a senha fica para trás. Os 3 a 4 milhões de BTC perdidos nunca vão migrar. ([Galaxy via Crypto Briefing](https://cryptobriefing.com/bitcoin-quantum-computing-risk-470-billion/))
3. **Custodiantes têm milhões de clientes e endereços.** Dois terços da exposição vêm de má gestão de chaves. A regra do BC exige segregação e cibersegurança, mas não fala de quântico. ([Glassnode](https://insights.glassnode.com/measuring-bitcoins-quantum-exposed-supply/) · [RSM](https://www.rsm.global/brazil/en/node/331))
4. **Herança e espólio.** Moedas de quem morreu, guardadas em carteiras antigas, precisam migrar antes do prazo. Quem faz isso por um espólio?
5. **Moedas "achadas" depois do dia Q:** propriedade, crime, tributação. Não há resposta jurídica em lugar nenhum nas fontes consultadas.
6. **Seguro:** quem segura um roubo quântico, se o roubo não pode ser revertido e a data é incerta?

## 8. Formas que isso pode tomar (sem escolher ainda)

- **Para quem guarda o dinheiro dos outros** (exchanges, custodiantes, gestoras de ETF, bancos com cripto): auditoria de exposição, migração de endereços em massa, cofres com assinatura pós-quântica.
- **Para pessoas:** migração assistida de carteiras pessoais e de herança; "plano de sucessão quântico".
- **Para o ecossistema:** registro e arbitragem de moedas recuperadas; seguro de roubo quântico; dados de exposição em tempo real (um "Glassnode quântico").
- **Fora do Bitcoin:** ativos tokenizados (fundos, debêntures, stablecoins) que vão precisar provar que a assinatura é pós-quântica.

## 9. Quem já ocupa o espaço (verificação de 27/11/2026)

| Camada | Quem está lá | Fonte | Tipo |
|---|---|---|---|
| **Custódia institucional grande** | **Coinbase**: constrói o PQ-CoreKMS, versão pós-quântica do sistema que protege cerca de 99,9% dos ativos que guarda (jul/2026), e desenha custódia compatível com qualquer assinatura que o Bitcoin adotar | [Decrypt](https://decrypt.co/379000/coinbase-playbook-post-quantum-bitcoin-custody?amp=1) · [Crypto Times](https://www.cryptotimes.io/2026/05/05/exclusive-coinbase-outlines-multi-year-quantum-migration-plan-to-user-assets/) · [Bitcoin Magazine](https://bitcoinmagazine.com/news/coinbase-building-post-quantum-solutions) | 🟡 |
| | **BitGo**: primeira simulação de transação pós-quântica com assinatura compartilhada (MPC) feita por um custodiante regulado (mai/2026, com Silence Laboratories) | [The Block](https://www.theblock.co/post/407661/bitgo-quantum-protection-institutional-bitcoin-wallets) · [Crypto Briefing](https://cryptobriefing.com/bitgo-quantum-protection-bitcoin-wallets/) | 🟡 |
| | **Anchorage**: já esconde as chaves públicas até a transação, evita reuso de endereço e prepara a migração dos clientes | [Anchorage via agregador](https://san-1510.aid.brainsum.com/news/top-news/anchorage-digital-details-post-quantum-strategy-institutional-crypto-custody) | 🔴 |
| | **Fireblocks**: só um roteiro de prontidão | [PostQuantum](https://postquantum.com/security-pqc/coinbase-bitcoin-post-quantum-requirements) | 🟡 |
| **Coalizão da indústria** | **Bitcoin Security Consortium** (jul/2026): Coinbase, BlackRock, Strategy, Fidelity, ARK, Block, Blockstream, Anchorage e Galaxy | [Decrypt](https://decrypt.co/379000/coinbase-playbook-post-quantum-bitcoin-custody?amp=1) | 🟡 |
| | Conselho Consultivo Quântico da Coinbase: apontou Algorand e Aptos como as redes mais preparadas (abr/2026) | via [CoinGecko/BeInCrypto](https://beincrypto.com/quantum-resistant-tokens-market-2026) | 🔴 |
| **Startup especializada** | **Project Eleven**: Série A de US$ 20 mi a US$ 120 mi de avaliação (jan/2026), com Coinbase Ventures e Castle Island; total captado de cerca de US$ 26 mi. Produto *yellowpages*: registro que liga chaves pós-quânticas a endereços de Bitcoin existentes, "a única solução em produção" (segundo a própria empresa). Trabalha com a Solana Foundation | [The Block](https://www.theblock.co/news/deals/2026-01-14-project-eleven-series-a-funding-crypto-quantum-threats-385583) · [SiliconANGLE](https://siliconangle.com/2026/01/15/project-eleven-raises-20m-prepare-cryptoasset-blockchains-quantum-era/) · [SecurityWeek](https://www.securityweek.com/project-eleven-raises-20-million-for-post-quantum-security/) | 🟡 (divergência sobre o investidor líder) |
| **Redes já resistentes** | **Algorand** (assinaturas Falcon desde 2022, proteção parcial, resiliência ampla prevista para 2027); **QRL** (resistente desde 2017, cerca de US$ 110–130 mi de valor de mercado); categoria total de ~US$ 9–10 bi | [Cointelegraph](https://www.cointelegraph.com/news/algorand-plans-broad-quantum-resilience-by-2027) · [CoinGecko](https://www.coingecko.com/en/categories/quantum-resistant) | 🟡/🔴 |
| **Seguro cripto** | Nicho no Lloyd's e nas Bermudas; a facilidade da Lockton tem capacidade estimada acima de US$ 850 mi para custódia; 79% dos donos de ativos se dizem preocupados com a segurança da custódia (Lockton/EY, 2026) | [Risk & Insurance](https://riskandinsurance.com/the-steady-advance-of-cryptocurrency-insurance/) · [Lockton](https://www.global.lockton.com/us/en/news-insights/digital-asset-security-concerns-surge-as-insurance-readiness-lags-at-financial-institutions) · [Business Insurance](https://www.businessinsurance.com/lockton-rolls-out-digital-asset-custody-insurance/) | 🟡 |
| | Tamanho do mercado de seguro cripto: ~US$ 9,5 bi (2025) → 13,8 bi (2026); roubo em custódia é o maior segmento (36%) | Grand View/Data Bridge via [Spark](https://www.spark.money/research/crypto-custody-insurance-market-growth) | 🔴 |
| | Hack de US$ 6,3 bi na Binance relatado em out/2026; a cobertura de seguro não foi esclarecida | Reuters via [Insurance Journal](https://www.insurancejournal.com/news/international/2026/10/30/890982.htm) | 🟡 ⚠️ conferir |
| **Brasil** | Mercado Bitcoin e Foxbit pediram autorização ao BC como PSAVs (prazo encerrado em 30/10/2026; análise pode levar até 12 meses); setor em consolidação (clientes da Bitso migraram para o Mercado Bitcoin; os da NovaDAX receberam oferta da Foxbit). **Nenhuma menção a quântico.** | [A Crítica](https://acritica.net/economia/empresas-cripto-regulacao-banco-central-psav-prazo/) · [Finsiders](https://finsidersbrasil.com.br/regulamentacao/bc-admite-que-ainda-nao-tem-estrutura-pronta-para-fiscalizar-empresas-de-cripto/) · [CriptoNoticias](https://www.criptonoticias.com/regulacion/brasil-regulaciones-banco-central-dejar-vender-bitcoin/) | 🟡 |

## 10. Pontos fortes e fracos

### Fortes
1. **O dano é total e irreversível.** Diferente de um banco, a blockchain não desfaz o roubo (Moody's). É a forma mais forte de "por que pagar para se proteger".
2. **A exposição é pública.** Endereços e chaves públicas estão na blockchain. Dá para medir o risco de qualquer carteira, custodiante ou fundo **sem pedir acesso**, a mesma vantagem que faltava à nota de prontidão.
3. **O valor exposto é grande e concentrado:** cerca de 6 milhões de BTC (US$ 470–500 bi), e a superfície cresce com a tokenização (US$ 2 a 9 tri em 2030, McKinsey e BCG).
4. **O calendário combina com 2035.** O ponto alto não é antes da migração, é **durante e depois**: se algo como o BIP-361 for adotado (fases de cerca de 3 + 2 anos depois do BIP-360), os prazos de congelamento caem nos anos 2030. Diferente da nota, a relevância **cresce** perto de 2035.
5. **A governança não tem dono.** Congelar ou não congelar, recuperar ou não recuperar: a indecisão do Bitcoin cria demanda por serviços (migração, prova de posse, arbitragem) por anos.
6. **Os grandes cuidam dos grandes.** Coinbase, BitGo e Anchorage protegem clientes institucionais. **Pessoas físicas com autocustódia, herdeiros, espólios e custodiantes médios** de mercados emergentes ficam para trás.
7. **No Brasil, o setor está sendo licenciado agora.** As PSAVs passam pelo BC até cerca de 2027, o mercado se consolida, o país é o 1º do mundo em adoção (Chainalysis) e não há nenhuma regra sobre quântico. Custodiantes locais dificilmente vão construir sozinhos o que a Coinbase constrói.
8. **O seguro não sabe dar preço a isso.** O roubo em custódia já é o maior segmento do seguro cripto, e o risco quântico ainda não tem preço.

### Fracos
1. **O topo já está ocupado e organizado.** Coinbase, BitGo e Anchorage já têm projetos. Há um consórcio com BlackRock e Fidelity. A Project Eleven tem US$ 26 mi, Coinbase Ventures e produto em produção. A custódia institucional pós-quântica é dos incumbentes.
2. **O produto depende de decisões de terceiros.** Enquanto o Bitcoin não escolher uma assinatura pós-quântica (o BIP-360 ainda é rascunho), ninguém consegue migrar de verdade. O cronograma da empresa fica refém da comunidade.
3. **Data binária e incerta.** De 1 em 6 a 1 em 2 de chance de dia Q até 2035. Sem ele, a urgência fica baixa. Com ele, o preço do BTC pode desabar e **o próprio mercado servido encolhe**.
4. **Volatilidade.** O valor exposto em dólar e a disposição de pagar oscilam com os ciclos do mercado cripto (a Chainalysis 2026 fala em mercado em baixa).
5. **O Brasil é de stablecoin, não de bitcoin.** Cerca de 90% do fluxo é stablecoin (Galípolo). Esse risco é resolvido pelos emissores (Tether, Circle) e pelas redes, não pelo usuário. O dado de quantos brasileiros têm BTC é antigo (237 mil investidores, Receita).
6. **A pessoa física é difícil de alcançar e cobrar.** Quem faz autocustódia costuma desconfiar de intermediários. E moedas perdidas não podem ser salvas por ninguém, porque não há chave.
7. **As carteiras viram concorrentes.** Ledger, Trezor e os apps de carteira tendem a lançar a migração como atualização de software: funcionalidade, não empresa.
8. **Risco jurídico e de reputação.** Recuperar ou arbitrar moedas "achadas" depois do dia Q pode ser visto como facilitar roubo. Cripto ainda carrega associação com fraude e lavagem, e não sabemos se a Norte investe no setor.
9. **Muitas fontes do setor são interessadas** (Project Eleven, Glassnode, Ripple, corretoras), o que pode inflar o problema.

### Saldo
A custódia institucional pós-quântica está **tomada**, pelos mesmos motivos da nota de prontidão: os grandes já constroem. Mas esta oportunidade tem duas vantagens que a nota não tinha: **a exposição é medível de fora** (dados públicos na blockchain) e **o calendário cresce perto de 2035** em vez de acabar. Os pontos fracos mais graves são o 1, o 2 e o 5. O espaço que sobra está nas pontas que os grandes não atendem (pessoas, herdeiros, custodiantes médios, mercados emergentes) e na **ligação com seguro**, onde o risco ainda não tem preço.

## 11. Ressalvas

- Cripto é um setor com muito interesse próprio: quem mede o risco (Project Eleven, Glassnode, Ripple) frequentemente vende a solução.
- Valores em dólar mudam com o preço do BTC; use quantidades em BTC.
- A tese da Norte sobre cripto não foi verificada; vale conferir o portfólio antes de escolher este caminho.
