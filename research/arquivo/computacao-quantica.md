# Computação quântica: o que é e o que muda até 2035

**Data:** 27/11/2026 · **Método:** 10 buscas na web (Claude Code + WebSearch). ⚠️ = dado vindo de fonte secundária, a conferir na original.

---

## 1. O que é, sem matemática

Um computador comum trabalha com bits, que valem 0 ou 1. Um computador quântico trabalha com **qubits**, que usam efeitos da física quântica (superposição e emaranhamento) para explorar muitas possibilidades de uma vez em certos tipos de problema.

**Ele não é um computador mais rápido para tudo.** Planilha, vídeo, IA e site continuam nos computadores comuns. Ele só é muito superior em poucos tipos de problema:

| Tipo de problema | Exemplo | Por que importa |
|---|---|---|
| **Fatorar números e logaritmo discreto** (algoritmo de Shor) | Quebrar RSA e curvas elípticas | Quase toda a segurança da internet, dos bancos, do Pix e das assinaturas digitais se apoia nisso |
| **Simular moléculas e materiais** | Catalisadores, baterias, remédios | A natureza é quântica; computadores comuns erram ou levam séculos |
| **Busca** (algoritmo de Grover) | Ataque de força bruta | Ganho menor (raiz quadrada); se resolve dobrando o tamanho das chaves |
| **Otimização** (logística, finanças) | Rotas, carteiras | Promessa muito citada, mas sem prova clara de vantagem; trate com ceticismo |

Há ainda duas áreas vizinhas que **não precisam de um computador quântico** e estão mais perto do mercado:
- **Sensoriamento quântico:** sensores que medem campo magnético, gravidade e tempo com precisão absurda.
- **Comunicação quântica:** distribuição de chaves que denuncia quem tenta espionar.

## 2. Quando chega

O que importa é o **CRQC** (*cryptographically relevant quantum computer*), um computador quântico capaz de quebrar a criptografia atual.

- **Hoje:** as máquinas com taxas de erro relevantes têm entre 100 e 1.000 qubits. [Google](https://blog.google/security/tracking-cost-of-quantum-factori/?hl=en)
- **Quanto precisa:** em 2019 a estimativa para quebrar RSA-2048 era de cerca de 20 milhões de qubits. Em 2025, Craig Gidney (Google) baixou para **menos de 1 milhão**, rodando por menos de uma semana. A barra cai 20 vezes por melhoria de algoritmo, não de hardware. [arXiv](https://arxiv.org/abs/2505.15917)
- **O plano da IBM:** primeiro computador tolerante a falhas em **2029** (Starling, 200 qubits lógicos) e máquinas maiores em **2033+**. A própria IBM avisa que são metas, não promessas. [IBM](https://www.ibm.com/quantum/blog/large-scale-ftqc)
- **O que os especialistas acham:** o Global Risk Institute (26 especialistas, 2025) dá **28% a 49% de chance de um CRQC em até 10 anos** (ou seja, por volta de 2035) e 51% a 70% em até 15 anos. É a maior probabilidade da história do relatório. [GRI](https://globalriskinstitute.org/publication/quantum-threat-timeline-report-2025b/)
- **Visão mais cética:** um artigo de junho de 2026 dá cerca de 1 chance em 6 até 2035. [arXiv](https://arxiv.org/html/2606.14484v1)

**Leitura:** em 2035 o "dia Q" é uma possibilidade séria (entre 1 em 6 e 1 em 2), mas não uma certeza. Como mostra a seção seguinte, isso pouco importa para o mercado de criptografia, porque a migração é obrigatória de qualquer jeito.

## 3. Implicação 1: criptografia (a mais certa e a mais próxima)

### O prazo já foi definido, e é 2035
- O **NIST** (o órgão de padrões dos EUA) publicou em 27/10/2026 a versão final do IR 8547: **RSA e curvas elípticas passam a ser desaconselhados depois de 2030 e proibidos depois de 2035**, em qualquer tamanho de chave. [Help Net Security](https://www.helpnetsecurity.com/2026/10/28/nist-post-quantum-cryptography-migration-roadmap/) · [CSA](https://labs.cloudsecurityalliance.org/research/csa-research-note-nist-ir8547-pqc-transition-20261030-csa-st/) · [NIST PDF](https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf)
- Os substitutos já estão padronizados: ML-KEM (FIPS 203) para troca de chaves; ML-DSA e SLH-DSA para assinaturas.
- O governo dos EUA exige sistemas críticos migrados até 2030 (troca de chaves) e 2031 (assinaturas). ⚠️ [CSA](https://labs.cloudsecurityalliance.org/research/csa-research-note-nist-ir8547-pqc-transition-20261030-csa-st/)

**Ou seja: 2035 é o ano do prazo final.** Como no bug do milênio, a migração acontece mesmo que o computador quântico nunca chegue a tempo.

### "Colha agora, decifre depois"
Atacantes já guardam hoje tráfego cifrado para decifrar quando houver um CRQC. Dado que precisa ficar secreto por 10 anos ou mais (prontuário médico, segredo industrial, dado de governo, biometria) **já está exposto hoje**. O regulador suíço (FINMA, 2026) cita isso nominalmente. [CSIS](https://www.csis.org/analysis/us-banking-system-ready-post-quantum-future) · [Deloitte CH](https://www.deloitte.com/ch/en/services/consulting/perspectives/post-quantum-readiness-for-swiss-financial-institutions.html) · [CSA](https://labs.cloudsecurityalliance.org/research/csa-research-note-pqc-harvest-now-decrypt-later-enterprise-2/)

### A migração é lenta e está atrasada
- Os grandes fornecedores de tecnologia dos bancos dos EUA (FIS, Fiserv, Jack Henry) não publicaram um cronograma completo. [CSIS](https://www.csis.org/analysis/us-banking-system-ready-post-quantum-future)
- ⚠️ O Citi fala em um risco de US$ 3 trilhões para os bancos, sem metodologia acessível. [American Banker](https://www.americanbanker.com/news/citi-banks-face-3-trillion-risk-from-quantum-cyberattacks)

### Bitcoin
- **Cerca de 30% de todo o bitcoin** (cerca de 6 milhões de BTC) está em endereços com a chave pública exposta, vulnerável a um CRQC. Disso, cerca de 1,1 milhão de BTC são atribuídos a Satoshi e não podem ser migrados. [Glassnode](https://insights.glassnode.com/measuring-bitcoins-quantum-exposed-supply/) · [Decrypt](https://decrypt.co/368721/nearly-500b-bitcoin-exposed-future-quantum-computing-attacks-glassnoden)
- Entre 3 e 4 milhões de BTC são considerados perdidos e também nunca vão migrar. [Crypto Briefing](https://cryptobriefing.com/bitcoin-quantum-computing-risk-470-billion/)
- A proposta BIP-360 tenta corrigir parte do problema, mas não todo. [Cointelegraph](https://cointelegraph.com/magazine/all-21m-bitcoin-risk-quantum-computers)

## 4. Implicação 2: simular a natureza (a de maior valor, mas com data incerta)

- O caso clássico é o **FeMoco**, a molécula que as bactérias usam para fixar nitrogênio do ar. Ninguém entende direito como ela funciona. Entender poderia levar a fertilizante muito mais barato que o processo atual (Haber-Bosch, que consome muita energia). É o problema-referência da área. [Microsoft Research](https://www.microsoft.com/en-us/research/blog/problems-will-solve-quantum-computer/) · [Quantum Frontiers](https://quantumfrontiers.com/2026/03/12/the-femo-cofactor-and-classical-and-quantum-computing/)
- Outros alvos: baterias, catalisadores para hidrogênio e captura de carbono, remédios, supercondutores.
- **Ressalva honesta:** nenhuma fonte dá data confiável para a primeira aplicação útil; a própria indústria diz que o benefício econômico "ainda não está claramente definido". [arXiv](https://web3.arxiv.org/pdf/2009.12472)
- **Ligação com o Brasil:** o Brasil é grande produtor agrícola e importa a maior parte do fertilizante que usa. ⚠️ (dado a conferir: participação das importações)

## 5. Implicação 3: sensores quânticos (a mais próxima do mercado)

- **Navegação sem GPS:** sensores magnéticos quânticos podem chegar ao uso comercial "nos próximos anos", segundo a McKinsey. Um voo de teste da Q-CTRL manteve a rota onde o sistema inercial comum se desviou. Isso importa porque o GPS pode ser bloqueado ou falsificado, como já acontece em zonas de guerra. [McKinsey](https://www.mckinsey.com/capabilities/tech-and-ai/our-insights/quantum-sensings-untapped-potential-insights-for-leaders) · [TechTarget](https://www.techtarget.com/ai/feature/EmTech-Future-2026-Quantum-sensing-is-here-more-to-come) · [FIU](https://news.fiu.edu/2026/quantum-sensors-use-atoms-electrons-and-light-as-ultrasteady-rulers-detecting-faint-motion-magnetism-and-gravity-for-navigation-medicine-and-science)
- **Ver debaixo da terra:** medir a gravidade com precisão revela minério, água, cavidades e tubulações. **Ligação com o Brasil:** mineração, petróleo e infraestrutura urbana.
- **Medicina:** magnetômetros que leem cérebro e coração sem a máquina gigante de hoje. Ainda sem produtos clínicos confirmados nas fontes.
- Sinal de mercado: a IonQ comprou a Vector Atomic (sensores) em 2025. [Quantum Insider](https://thequantuminsider.com/2026/03/02/understanding-quantum-sensing-industrial-potential/)

## 6. Tamanho do mercado

- McKinsey (2025): **até US$ 97 bi em 2035**, sendo computação até US$ 72 bi, comunicação de US$ 11 a 15 bi e sensores de US$ 7 a 10 bi. [McKinsey 2025](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-year-of-quantum-from-concept-to-reality-in-2025)
- McKinsey (2026): **de US$ 60 a 100 bi em 2035** para o mercado de hardware, software e serviços, com uma métrica diferente da de 2025. [McKinsey 2026](https://www.mckinsey.com/capabilities/quantumblack/our-insights/mckinsey-quantum-technology-monitor-2026-a-commercial-tipping-point)
- Para comparar: é bem menor que o mercado de IA. O valor maior está no **que a quântica destrava ou quebra em outros setores**, não na venda de computadores.

## 7. O Brasil hoje

- **Pix:** o Banco Central, com a Brazil Quantum e a Microsoft, testou assinaturas pós-quânticas no Pix em 2022. Hoje o BC diz que o tema "é emergente e está em estudo"; não há prazo oficial de migração. [Microsoft](https://news.microsoft.com/pt-br/com-apoio-da-fenasbac-banco-central-brazil-quantum-e-microsoft-exploram-o-uso-de-criptografia-pos-quantica-para-melhorar-seguranca-do-sistema-pix/) · [Finsiders](https://finsidersbrasil.com.br/tecnologia-para-fintechs/bc-estuda-regulacao-para-ia-e-criptografia-quantica/)
- **ICP-Brasil (certificado digital, assinatura gov.br):** ⚠️ o ITI teria começado a adotar algoritmos pós-quânticos (IN ITI nº 35/2026). Há artigos acadêmicos sobre como fazer isso em escala nacional. [Contadores](https://contadores.cnt.br/projetos/34/noticias/tecnicas/2026/02/04/iti-certificado-digital-e-assinatura-gov-br-adotam-criptografia-quantica.html) · [SBSeg](https://sol.sbc.org.br/index.php/sbseg/article/view/44306)
- **Pesquisa e formação:** o SENAI CIMATEC (Salvador) tem o primeiro centro de computação quântica voltado a empresas (com Atos e FINEP), um Centro de Competência Embrapii em tecnologias quânticas e a primeira pós-graduação na área. A IBM tem parcerias de capacitação. Não foi encontrada uma estratégia nacional formal. [Portal da Indústria](https://noticias.portaldaindustria.com.br/noticias/inovacao-e-tecnologia/primeiro-centro-de-computacao-quantica-no-brasil-e-inaugurado-no-senai-cimatec/) · [Embrapii](https://embrapii.org.br/wp-content/uploads/2025/03/CENTRO-DE-COMPETENCIA-EMBRAPII-QUIIN.pdf) · [Times Brasil](https://timesbrasil.com.br/empresas-e-negocios/tecnologia-e-inovacao/brasil-avanca-como-player-em-computacao-quantica-com-parcerias-da-ibm/)

## 8. Espaços para explorar (perguntas, não teses)

Uma observação de produto antes: **em 2035, a migração pós-quântica deveria estar terminando**, porque é o prazo final. Uma empresa de 2035 que só "ajuda a migrar" chega atrasada. As perguntas mais interessantes são sobre **o que sobra, o que quebra e o que nasce depois** disso.

**O que sobra sem migrar**
- Quem não migra a tempo: prefeituras, hospitais, cartórios, pequenos bancos, equipamentos industriais e sensores que ficam 20 anos instalados sem atualização?
- Como saber que um sistema ainda usa criptografia antiga?

**O que quebra quando o dia Q chegar**
- Documentos assinados digitalmente há 20 anos com RSA (escrituras, contratos, diplomas, procurações na ICP-Brasil): a assinatura antiga deixa de provar alguma coisa. Quem "re-autentica" o passado?
- Dados roubados nos anos 2020 e decifrados nos 2030: quem avisa, indeniza, segura?
- Cerca de 30% do bitcoin fica vulnerável, incluindo moedas "perdidas" que podem ser "achadas" por quem tiver o computador. O que acontece com o mercado e com a custódia?

**O que nasce**
- Fertilizante, bateria ou catalisador descobertos por simulação: o Brasil agrícola ganha o quê?
- Sensores de gravidade e campo magnético: o que muda em mineração, petróleo, obras urbanas, achar vazamento de água e navegação de drones e navios?
- Acesso a computação quântica como serviço para quem não pode comprar uma máquina.

## 9. Ressalvas

- É a área com mais exagero de marketing em tecnologia. Previsões de fornecedores (IBM, Q-CTRL, IonQ) são metas comerciais.
- A estimativa de qubits necessários cai com novos algoritmos, mas o hardware ainda está muito longe de 1 milhão de qubits.
- Para o case, a parte mais sólida é a **criptografia**: tem data, regulação e obrigação, e não depende de o computador chegar.
