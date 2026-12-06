# SPEC — Empresa de 2035 (Norte Compass)

**Status:** 0.3 · recomeço em 05/12 · ideia nova a escolher
**Prazo de entrega:** domingo, 06/12/2026 (horário a confirmar)
**Case completo:** [case/briefing.md](case/briefing.md) · **Análise:** [docs/analise-do-case.md](docs/analise-do-case.md)

Legenda: 🟢 fonte primária · 🟡 secundária confiável · 🔴 fraca ou a conferir · **(H)** hipótese · **(D)** decisão

---

## 0. A ideia, nas palavras do usuário (05/12)
- **Ramo (D):** implementação de IA em empresas.
- **Ideia-chave (D):** o maior potencial da IA será **gerenciar o contexto geral da empresa**. Com isso, todos os funcionários ficam **horizontalizados**, trabalhando sob o mesmo contexto. O trabalho pesado fica com a IA; o humano faz a parte criativa e estratégica.
- **Aposta econômica (D):** a IA de fronteira fica cada vez mais cara e a IA simples, cada vez mais barata.
- **Como a empresa transforma o mercado (D):** em vez de prender as empresas a modelos prontos, com seus riscos de segurança e outros, ela implementa **modelos específicos para cada caso**, adaptados ao padrão de cada cliente e seguindo a ideia-chave.

**Pesquisas (sessões paralelas, 05/12):**
- Mercado e viabilidade → [research/ia-empresas-mercado.md](research/ia-empresas-mercado.md) (pronto)
- IA nas empresas em 2035 → [research/ia-empresas-2035.md](research/ia-empresas-2035.md) (pronto)

## 1. Problema
_Rascunho de 05/12, a corrigir pelo usuário. Cenário de 2035 (H); os dados de 2026 são só sinais._

**Em 2035, trabalhar com IA deixou de ser vantagem e virou o jeito normal de trabalhar.** Ganha a empresa em que todos trabalham sobre o mesmo contexto: a IA faz o trabalho pesado e as pessoas cuidam do criativo e do estratégico. As grandes empresas chegam lá com equipes próprias, consultorias e plataformas caras. A média empresa brasileira fica no meio, presa entre três obstáculos:

1. **O contexto está espalhado.** Cada funcionário, planilha e sistema guarda um pedaço da empresa. Uma IA sem esse contexto erra e não aprende.
   - Sinal: a falta de memória e de contexto é a causa mais citada para a IA falhar nas empresas (MIT NANDA 🟡; Gartner 🟢). Ver [2035 §1.3](research/ia-empresas-2035.md).
2. **Usar modelos prontos é entregar o que a empresa tem de mais seu e pagar uma conta que só cresce.** Os dados da empresa saem para fora, num tema que fica cada vez mais sensível, e o custo dos modelos de ponta sobe todo ano.
   - Sinais: rodar a fronteira encarece de 3 a 18 vezes por ano 🟢 [arXiv](https://arxiv.org/abs/2511.23455); 89% das organizações cortaram ou refizeram planos de IA por custo 🟡 [ITPro](https://www.itpro.com/uk/technology/artificial-intelligence/ais-price-tag-is-starting-to-shape-its-path-through-the-enterprise-89-percent-of-enterprises-have-scaled-back-ai-deployments-over-token-costs-and-theyre-still-struggling-to-track-spending); 1 em cada 5 organizações sofreu ataque ligado a IA não aprovada 🟡 [VentureBeat](https://venturebeat.com/business/ibm-shadow-ai-breaches-cost-670k-more-97-of-firms-lack-controls).
3. **Ter IA própria exige uma equipe que a média empresa não tem.** Ajustar, instalar e manter modelos dentro de casa é trabalho de engenheiro especializado.
   - Sinais: 48% das empresas brasileiras citam a falta de profissionais de IA como barreira (AWS) 🟡; a Palantir faz isso em 1 a 5 dias, mas com engenheiros dela ao lado do cliente 🟢 ([palantir-bootcamp.md](research/palantir-bootcamp.md)).

**Em uma frase:** em 2035, a média empresa brasileira precisa de uma IA que conheça a empresa inteira, rode dentro de casa e custe pouco, e não tem como construí-la sozinha.

## 2. Por que 2035
_Rascunho de 05/12 (H)._

| O que precisa existir | Em 2026 (sinal) | Em 2035 (H) |
|---|---|---|
| **Modelos pequenos fazem o trabalho inteiro** | Só vencem em tarefas estreitas; os abertos estão ~4 meses atrás da fronteira 🟢 [Epoch](https://epoch.ai/data-insights/open-closed-eci-gap) | Modelos que cabem no servidor de uma média empresa fazem o que a fronteira fazia poucos anos antes |
| **O custo da mesma tarefa despenca** | O preço de um nível fixo de desempenho cai ~13 vezes por ano 🟢 [Epoch](https://epoch.ai/publications/the-plunging-price-of-thought) | Rodar a IA da empresa em casa custa menos que pagar por uso a um laboratório |
| **Hardware de IA comum nas empresas** | 33% dos PCs vendidos com chip de IA em 2025 → 79% em 2030 (previsão) 🟡 [Omdia](https://omdia.tech.informa.com/blogs/2026/oct/as-enterprise-ai-spend-continues-to-rise-the-pc-ecosystem-must-define-the-on-device-case-for-hybrid-ai) | Rodar modelos in-house é tão normal quanto ter um servidor |
| **IA que monta IA** | A Palantir ajusta modelos para o cliente em 1 a 5 dias, com engenheiros 🟢 | A fábrica lê o contexto, escolhe e ajusta os modelos com pouco auxílio humano |
| **Dados ficam em casa** | Previsão: 60% das empresas reguladas levam a IA para infraestrutura própria até 2028 🟢 [Gartner](https://www.gartner.com/en/newsroom/press-releases/2026-01-29-gartner-predicts-35-percent-of-countries-will-be-locked-into-region-specific-ai-platforms-by-2027) | Manter dados e modelos dentro da empresa vira padrão e, em setores regulados, regra |
| **Organização plana aceita** | 74% esperam times menores com IA 🟢 [Gartner](https://www.gartner.com/en/articles/ai-shaped-organization); a McKinsey fala em "organização agêntica" 🟢 | Trabalhar horizontalizado sobre um contexto único é o modelo de gestão esperado |

**Por que não hoje:** os modelos pequenos ainda não fazem o trabalho inteiro, montar IA própria exige engenheiros em cada cliente e quase nenhuma média empresa tem hardware para rodar modelos em casa.
**Por que não é mágica:** cada peça já existe em 2026, em teste ou nas grandes empresas. A fábrica junta as peças e as leva para milhares de médias empresas.

## 3. Cliente e persona
- **Cliente (D, 05/12):** **médias empresas brasileiras.**
- **Por quê, nas palavras do usuário:** em 2035, ao contrário de hoje, isso pode ser oferecido a muito mais empresas, com escala. Hoje, implantar IA sob medida com contexto e modelo próprio é coisa de grande empresa, feita por Palantir, consultorias e os braços de implantação da OpenAI e da Anthropic.
- **O que sabemos da média empresa brasileira hoje (só sinais):**
  - **Querem IA, mas não conseguem ir além do piloto.** 61% estão em estágio inicial ou emergente de adoção (Amcham + Humanizadas) e 52% dos executivos não têm resultado mensurável da IA 🟡 [Folha PE](https://www.folhape.com.br/economia/61-das-empresas-brasileiras-ainda-estao-nos-estagios-iniciais-de/524978/). Metade das empresas usa IA, mas só 15% em nível avançado (estudo da AWS) 🟡 [TI Inside](https://tiinside.com.br/19/03/2026/empresas-brasileiras-querem-ia-mas-ainda-esbarram-no-conhecimento-tecnico-mostra-pesquisa/). 80% usam IA, mas só 7% no centro do negócio 🟡 [Forbes Brasil](https://forbes.com.br/forbes-tech/2026/10/ia-chega-a-80-das-empresas-brasileiras-mas-so-7-usa-no-centro-do-negocio/).
  - **Falta gente e falta dinheiro.** Para 48% das empresas, a falta de profissionais de IA é uma das maiores barreiras (AWS) 🟡 [TI Inside](https://tiinside.com.br/19/03/2026/empresas-brasileiras-querem-ia-mas-ainda-esbarram-no-conhecimento-tecnico-mostra-pesquisa/). As grandes têm recursos e equipe especializada; as menores esbarram em custo e desconhecimento 🟡 [FGV IBRE](https://blogdoibre.fgv.br/posts/uso-de-ia-nos-negocios-no-brasil-0).
  - **Os grandes de fora também miram a média empresa, mas a americana.** É o caso da firma de implantação da Anthropic com Blackstone e Goldman 🟢 [Anthropic](https://www.anthropic.com/news/enterprise-ai-services-company).
  - **Quantas médias empresas existem:** _a levantar_ no Cempre/IBGE, filtrando por faixa de pessoal ocupado. O único número encontrado é antigo: 23.652 médias empresas em 2002 🔴. O Brasil tinha 10,6 milhões de empresas e organizações em 2024 🟢 [IBGE](https://agenciadenoticias.ibge.gov.br/pt/agencia-noticias/47285-cresce-o-numero-de-empresas-no-pais-em-2024-mas-salario-medio-fica-estavel.html?lang=pt-BR).
- **Consequência para o produto (H):** para atender milhares de médias empresas, a implantação não pode depender de engenheiros dentro de cada cliente, como fazem Palantir e DeployCo. Ela precisa ser quase toda automática, e esse é o ponto que só fica possível em 2035.
- **Setor de entrada (D, 05/12):** indústria, nas palavras do usuário: "Vamos focar em indústria inicialmente."
  - **Por que ajuda a fábrica (H):** muitos processos se repetem entre indústrias (produção, estoque, manutenção, compras), o que deixa a base única mais forte desde os primeiros clientes. O lucro também é mais fácil de medir, o que facilita o relatório de resultado.
  - **Sinal de 2026:** a construtora McCarthy ajustou um modelo aberto de 4 bilhões de parâmetros com os pedidos de informação das obras, e o modelo superou modelos maiores na tarefa 🟡 ([palantir-bootcamp](research/palantir-bootcamp.md)).
  - Depois da indústria, a base pode seguir para outros setores.
- **Persona (D, 05/12):** **o dono** da média indústria, escolhido pelo usuário.
  - **Por que ele (H):** numa empresa média, quem assina costuma ser o dono, e ele pensa em lucro.
  - **O que ele quer ouvir (H):** quanto vai ganhar, que os dados não saem da empresa e que não vai precisar montar um time de IA.
  - _Detalhar: um exemplo concreto de dono e empresa para a apresentação._

## 4. A empresa
- **Modelo (D, 05/12): uma fábrica de software, não uma consultoria.** Nas palavras do usuário:
  - **De onde vem a escala:** a maioria das empresas, apesar de diferentes entre si, tem semelhanças.
  - **O que a fábrica faz:** a partir do contexto da empresa, e com pouco auxílio humano, ela desenvolve o produto para aquela empresa.
  - **Como produz:** em massa, seguindo uma **base única**.
  - **Por que 2035:** isso é uma realidade exclusiva de 2035.
- **A base única (D, 05/12):** uma **base com diversos modelos**, cada um adaptado a contextos específicos. A fábrica escolhe e adapta os modelos que servem melhor a cada empresa, em vez de usar um modelo genérico para tudo. Segundo o usuário, isso **reduz o custo e facilita a implementação**.
  - Ligação com a aposta econômica (§0): cada tarefa vai para o modelo menor e mais barato que dá conta dela.
- **Tudo dentro da empresa (D, 05/12):** todos os modelos rodam **in-house**, dentro da empresa cliente. Nas palavras do usuário:
  - Dados são um tema sensível e vão ficar ainda mais. O que é da empresa deve ficar com ela.
  - Esse é um dos pontos contra usar modelos de fronteira.
- **Engenheiros com menos horas a cada instalação (D, 05/12, respostas aprovadas no Codex).** Substitui "pouco auxílio humano" e "sem engenheiros no local". A empresa ainda tem engenheiros, mas o software reaproveita modelos da biblioteca entre fábricas, e a equipe só trata o equipamento ou as regras que o software ainda não viu. Resposta à objeção "uma consultoria já faz isso": o problema é o segundo cliente; se outra equipe refaz quase tudo, o custo acompanha as horas de engenharia. **Métrica do negócio:** horas de engenharia por instalação, caindo de cliente em cliente. Na página, a "base única" aparece como "shared model library".
- **Implementação completa (D, 05/12), nas palavras do usuário:** "A nossa empresa fará tudo o que for necessário. [...] O diferencial da nossa empresa é justamente a implementação completa."
  - A empresa entrega do equipamento onde os modelos rodam até os modelos em operação. O cliente não compra nem configura nada.
- **Sem modelos de fronteira (D, 05/12):** a empresa não usa modelos de fronteira. Usa modelos que façam o trabalho **inteiro e com baixo custo**.
  - Isso substitui a ideia anterior de "guardar a fronteira para o que precisar".
  - **O que precisa ser verdade em 2035 (H):** modelos pequenos que rodam na empresa precisam fazer sozinhos o trabalho inteiro, inclusive as partes mais difíceis. Os sinais de hoje: modelos abertos estão cerca de 4 meses atrás da fronteira 🟢 [Epoch AI](https://epoch.ai/data-insights/open-closed-eci-gap), e modelos de uma única placa de vídeo alcançam a fronteira com 6 a 12 meses de atraso 🟡 [Epoch AI](https://epochai.substack.com/p/whats-the-best-model-you-can-run). Em 2026, os modelos pequenos ajustados só vencem em tarefas estreitas ([mercado §2.4](research/ia-empresas-mercado.md)). Esse é o ponto que precisa mudar até 2035.
  - **Recorte por área (D, 05/12), nas palavras do usuário:** "Vamos separar por área, contudo, cada cliente recebe um produto especificado sob uma base, logo, existe a possibilidade de tornar ele mais personalizável para cada uma das empresas parceiras."
    - A base tem modelos por **área da indústria** (por exemplo produção, estoque, manutenção, compras, vendas e financeiro). Como essas áreas existem em quase toda indústria, o mesmo modelo serve a muitos clientes.
    - **Cada cliente recebe um produto próprio:** a fábrica parte dos modelos de área da base e os especifica para aquela empresa, com os dados dela e dentro dela.
    - **Duas camadas (H):** a base comum dá escala e reduz custo; a personalização por cliente dá o encaixe. É o que separa a fábrica tanto do produto pronto quanto da consultoria.
- **Nome, frase de uma linha:** _a definir._

## 5. Produto
**A linha de produção, em rascunho (H, a validar com o usuário).** É assim que a ideia da fábrica pode funcionar:

| Etapa da linha | O que acontece | Quem faz |
|---|---|---|
| 1. Entrada | A fábrica lê o contexto da empresa: sistemas, documentos, conversas, processos, jeito de decidir | Máquina, com autorização do cliente |
| 2. Encaixe | Separa o que é igual a outras empresas (vem da base única) do que é só dela | Máquina |
| 3. Montagem | Gera o produto da empresa: modelos específicos ajustados, o contexto compartilhado e os fluxos de trabalho | Máquina |
| 4. Revisão | Pessoas da empresa confirmam o que importa: regras, limites, o que a IA pode decidir | Pouco auxílio humano |
| 5. Operação | O produto roda; todos os funcionários trabalham sobre o mesmo contexto | Máquina + funcionários |
| 6. Volta para a base | O que a fábrica aprende com cada empresa melhora a base única para as próximas, sem expor dados de um cliente para outro (ver abaixo) | Máquina + Revy (revisor) |

**Como a etapa 6 funciona (D, 05/12), nas palavras do usuário:**
- **O aprendizado sempre volta para a base, mas sem os dados da empresa.**
- **Melhoria dentro do cliente:** a fábrica instalada em cada empresa tem um sistema de melhoria embutido, que usa os dados da própria empresa. O produto melhora ali dentro, e os dados não saem.
- **Relatório para a base:** volta para nós só um relatório final, sem os dados, com o feedback do que funcionou e do que não funcionou.
- **Revisor externo:** esse feedback passa por outro revisor, externo, antes de entrar na base.
- **Por que isso importa (H):** resolve o conflito entre "tudo in-house" e "a base melhora a cada cliente". A base aprende com padrões e resultados, não com dados. O revisor (o Revy) dá ao cliente uma garantia de que nada da empresa vazou.
- **Sinal de que o caminho existe (só sinal):** o aprendizado federado treina modelos em muitos aparelhos sem juntar os dados num lugar só. O Google usa a técnica desde 2017 🟢 [Google Research](https://research.google/blog/federated-learning-collaborative-machine-learning-without-centralized-training-data/).
- **Quem é o revisor (D, 05/12), nas palavras do usuário:** "Uma IA independente de responsabilidade da nossa empresa. O nosso Harness."
  - **Nome trocado (D, 05/12):** o revisor passou a se chamar **Revy**, a pedido do usuário ("Mude o nome do revisor de Harness para Revy").
  - O revisor é uma IA separada dos modelos da fábrica, construída e mantida pela própria empresa: **o Revy**. Ele roda dentro do cliente, lê o relatório e só o libera para a base se não houver dados da empresa.
  - "Externo" quer dizer fora da fábrica que gerou o relatório, não fora da empresa.
  - **Ponto de atenção (H):** como o Revy é da própria empresa, o dono do cliente precisa confiar nele. Uma forma de dar essa garantia é o cliente poder ver tudo o que o Revy liberou (o relatório sai legível, sem dados).
- **A definir:** o que exatamente vai no relatório.

**Por que a etapa 6 importa (H):** ela transforma cada cliente novo em melhoria da fábrica. É o "ativo que acumula" que os dois relatórios apontaram como o que separa produto de consultoria ([mercado §5](research/ia-empresas-mercado.md), [2035 §5.3](research/ia-empresas-2035.md)).

**Sinais em 2026 de que a linha é possível (só sinais):**
- A NVIDIA propõe um método para converter agentes de modelos grandes para modelos pequenos 🟢 [arXiv](https://arxiv.org/abs/2506.02153).
- A Mistral criou o Forge para empresas montarem modelos próprios a partir do seu conhecimento 🟢 [Mistral](https://mistral.ai/news/forge).
- Nos bootcamps da Palantir, o cliente vai "do zero ao caso de uso" em 1 a 5 dias, ao lado de engenheiros da Palantir 🟢 [folheto da Palantir](research/fontes/palantir-aip-bootcamp.pdf). No Sovereignty Bootcamp de 21/10/2026, a construtora McCarthy mostrou um modelo aberto de 4 bilhões de parâmetros, ajustado com os próprios dados, que superou modelos maiores na sua tarefa a um custo bem menor 🟡 [CryptoBriefing](https://cryptobriefing.com/palantir-nvidia-4b-model-outperforms-larger/). Detalhes em [research/palantir-bootcamp.md](research/palantir-bootcamp.md). _(Corrigido em 05/12: a versão anterior falava em "48 h", número que nenhuma fonte confirma.)_
- O que falta em 2026 é repetir isso no cliente seguinte com muito menos horas de engenharia. Essa é a parte de 2035. _(Atualizado em 05/12: antes dizia "sem equipe de engenheiros"; ver §4.)_

## 6. Modelo de negócio
_Em aberto (05/12). Nas palavras do usuário: "Vamos retirar o modelo de cobrança do spec atual. Ainda irei repensar como fazer." A versão anterior, com as fontes e os pontos de atenção, está em [research/arquivo/modelo-de-cobranca-v1.md](research/arquivo/modelo-de-cobranca-v1.md)._

**Quem paga:** a média empresa cliente.

**Como a empresa cobra:** _a repensar._

**Por que tende a ter margem de software, e não de consultoria:**
- A produção segue uma base única, e cada cliente custa pouco trabalho humano: só a revisão (etapa 4); o revisor da etapa 6 é uma IA, o Revy.
- Cada cliente melhora a base para os próximos, sem expor dados. Quanto mais clientes, melhor e mais barata a fábrica fica.
- Contraste: a Glean, que vende produto, faz questão de separar a assinatura dos serviços 🟢 [Glean](https://glean.com/press/glean-surpasses-300m-arr-unrivaled-enterprise-context-fuels-ai-adoption); Mistral e Palantir ainda dependem de pessoas no cliente ([mercado §1](research/ia-empresas-mercado.md)).

**Tamanho de mercado:** a calcular depois que a cobrança for definida.
- **Falta:** o número de médias empresas no Cempre/IBGE (o único dado encontrado é de 2002: 23.652 🔴).

## 7. Riscos e efeitos de segunda ordem
_Rascunho de 05/12 (H)._

| Risco | Por que importa | Resposta possível |
|---|---|---|
| **A aposta técnica falha:** em 2035 os modelos pequenos ainda não fazem o trabalho inteiro | A decisão de não usar a fronteira fica cara: o cliente perde qualidade | Quebrar o trabalho em tarefas menores, cada uma com o modelo certo do catálogo. A base existe para isso |
| **Microsoft e Google** oferecem contexto da empresa com nuvem soberana | Já guardam os e-mails e os documentos das empresas ([mercado §5](research/ia-empresas-mercado.md)) | O diferencial é rodar tudo dentro da empresa, sem nuvem de terceiros, e a base feita para a média empresa brasileira |
| **Laboratórios lançam versões locais** (Mistral Forge; Cohere, que roda em 2 placas de vídeo) | Mesma proposta, com marca global | Eles vendem o modelo; a fábrica entrega a empresa funcionando sobre um contexto único, com pouco auxílio humano |
| **A Palantir desce para a média empresa** | É a concorrente mais próxima da ideia | O modelo dela depende de bootcamp e engenheiros, o que não escala para milhares de médias empresas |
| **"Pouco auxílio humano" não se confirma** | A empresa vira consultoria, com margem baixa | Medir o tempo humano por cliente e colocar uma meta de queda a cada geração da base |
| **Contexto único é alvo único** | Rodar in-house protege dos de fora, mas concentra tudo num lugar só dentro da empresa | Permissões por pessoa e por área, e registro de quem viu o quê |
| **O Revy falha ou vaza** | É o ponto de confiança de todo o modelo, e é da própria empresa | Revy separado dos modelos da fábrica; o relatório nunca leva dados e o cliente vê tudo o que foi liberado |
| **Regulação:** a empresa pode ser tratada como "fornecedora" de IA (AI Act, PL 2338) | Obrigações de documentação e avaliação de risco ([2035 §3.3](research/ia-empresas-2035.md)) | A base única facilita: documenta uma vez e vale para todos os clientes |
| **Hardware e manutenção** em empresas sem equipe de TI | Se o equipamento parar, a empresa para | Manutenção feita pela própria empresa, parte da implementação completa _(H)_ |

**Efeitos de segunda ordem (quem perde quando a ideia dá certo):**
- **A gestão média:** a horizontalização elimina camadas que só repassavam informação. A empresa precisa ajudar o cliente a redesenhar esses papéis.
- **Os jovens em início de carreira:** se a IA faz o trabalho pesado, onde os juniores aprendem? Em 2026, o emprego de jovens de 22 a 25 anos em ocupações expostas à IA já está ~19% abaixo do esperado nos EUA 🟢 [Stanford](https://digitaleconomy.stanford.edu/publication/canaries-in-the-coal-mine/). Quem forma os estrategistas de 2035?
- **Os fornecedores de modelos prontos:** perdem a média empresa como cliente de uso contínuo.

## 8. Formato da entrega
**Página interativa (D, 05/12), nas palavras do usuário:** "Página interativa será a entrega para o nosso cliente. A página deve mostrar cada um dos processos monitorados, modelos usados e o seu rendimento."
- A página é o que o dono da indústria vê em 2035: os processos que a fábrica monitora, os modelos que rodam em cada um e o rendimento de cada modelo.
- **Estrutura (D, 05/12, revista no mesmo dia):** abertura com a história e o acesso a "How we built this with AI", painel do dono e a operação: a rede de robôs, agentes de IA e pessoas sobre o mesmo contexto, com o workflow que organiza a fábrica. Empresa-exemplo: Condutta Comp., fornecedora de chicotes de alta tensão para carros elétricos em Camaçari (BA). Página em inglês, publicada na Vercel.
- Especificação própria em [docs/SPEC-pagina.md](docs/SPEC-pagina.md).

## 9. Uso de IA
Registro contínuo em [docs/registro-ia.md](docs/registro-ia.md).

## 10. Cronograma (prazo curto)
| Quando | Entrega |
|---|---|
| Sáb 05/12 | Ideia escolhida, SPEC seções 1–7 |
| Dom 06/12 | Construção da entrega, revisão e envio |

## 11. Decisões e perguntas em aberto
- [x] Prazo mudou para domingo, 06/12/2026
- [x] Ideias abandonadas, todas arquivadas em [research/arquivo/](research/arquivo/):
  - clima, computação quântica, criptografia pós-quântica, cripto exposta ao quântico, nota de prontidão quântica (27/11)
  - segurança de transações entre agentes (05/12), com o SPEC antigo em [research/arquivo/SPEC-seguranca-transacoes.md](research/arquivo/SPEC-seguranca-transacoes.md)
- [x] Nova ideia: implementação de IA que gerencia o contexto da empresa, com modelos específicos por cliente (§0)
- [x] Cliente: **médias empresas brasileiras**, com escala que só fica possível em 2035 (§3)
- [x] Setor de entrada: **indústria** (§3)
- [x] Persona: **o dono da média indústria** (§3)
- [x] O que a empresa entrega: **produto feito em massa por uma fábrica de software**, a partir de uma base única e do contexto de cada empresa, com pouco auxílio humano (§4, §5)
- [x] Base única: **diversos modelos, cada um adaptado a contextos específicos**; reduz custo e facilita a implementação (§4)
- [x] Seguir pela linha de produção em rascunho (§5): o usuário aprovou a direção em 05/12
- [x] Recorte dos contextos: **por área**, com produto personalizado para cada cliente sobre a base (§4)
- [x] Onde os modelos rodam: **tudo in-house, dentro da empresa cliente** (§4)
- [x] Modelos de fronteira: **não usar**; só modelos que façam o trabalho inteiro com baixo custo (§4)
- [x] Etapa 6: melhoria embutida em cada cliente com os próprios dados; para a base volta só um relatório sem dados, com feedback validado por um revisor externo (§5)
- [x] Revisor externo: **o Revy**, IA independente de responsabilidade da empresa (§5)
- [ ] O que vai no relatório que volta para a base
- [ ] Revisar os rascunhos das seções 1, 2 e 7 (05/12)
- [ ] Modelo de cobrança: **retirado em 05/12 para ser repensado** (§6). A versão 1 está em [research/arquivo/modelo-de-cobranca-v1.md](research/arquivo/modelo-de-cobranca-v1.md)
- [x] Implementação completa: **a empresa faz tudo, do equipamento aos modelos** (§4)
- [ ] Número de médias empresas (Cempre/IBGE) para o tamanho de mercado (depois da cobrança)
- [ ] Nome da empresa e frase de uma linha
- [x] Formato da entrega: **página interativa** para o cliente, com processos, modelos e rendimento (§8, [SPEC da página](docs/SPEC-pagina.md))
- [x] Idioma da entrega: **inglês**, conforme o case (ver [SPEC da página §3.7](docs/SPEC-pagina.md))
