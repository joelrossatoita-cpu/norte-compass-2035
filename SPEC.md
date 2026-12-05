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
_A definir._ Qual problema importa em 2035, para quem, e por que ele não existe (ou não é resolvível) hoje.

## 2. Por que 2035
_A definir._ A mudança que destrava a empresa. Os sinais de 2026 entram só como prova de que o caminho existe.

## 3. Cliente e persona
- **Cliente (D, 05/12):** **médias empresas brasileiras.**
- **Por quê, nas palavras do usuário:** em 2035, ao contrário de hoje, isso pode ser oferecido a muito mais empresas, com escala. Hoje, implantar IA sob medida com contexto e modelo próprio é coisa de grande empresa, feita por Palantir, consultorias e os braços de implantação da OpenAI e da Anthropic.
- **O que sabemos da média empresa brasileira hoje (só sinais):**
  - **Querem IA, mas não conseguem ir além do piloto.** 61% estão em estágio inicial ou emergente de adoção (Amcham + Humanizadas) e 52% dos executivos não têm resultado mensurável da IA 🟡 [Folha PE](https://www.folhape.com.br/economia/61-das-empresas-brasileiras-ainda-estao-nos-estagios-iniciais-de/524978/). Metade das empresas usa IA, mas só 15% em nível avançado (estudo da AWS) 🟡 [TI Inside](https://tiinside.com.br/19/03/2026/empresas-brasileiras-querem-ia-mas-ainda-esbarram-no-conhecimento-tecnico-mostra-pesquisa/). 80% usam IA, mas só 7% no centro do negócio 🟡 [Forbes Brasil](https://forbes.com.br/forbes-tech/2026/10/ia-chega-a-80-das-empresas-brasileiras-mas-so-7-usa-no-centro-do-negocio/).
  - **Falta gente e falta dinheiro.** Para 48% das empresas, a falta de profissionais de IA é uma das maiores barreiras (AWS) 🟡 [TI Inside](https://tiinside.com.br/19/03/2026/empresas-brasileiras-querem-ia-mas-ainda-esbarram-no-conhecimento-tecnico-mostra-pesquisa/). As grandes têm recursos e equipe especializada; as menores esbarram em custo e desconhecimento 🟡 [FGV IBRE](https://blogdoibre.fgv.br/posts/uso-de-ia-nos-negocios-no-brasil-0).
  - **Os grandes de fora também miram a média empresa, mas a americana.** É o caso da firma de implantação da Anthropic com Blackstone e Goldman 🟢 [Anthropic](https://www.anthropic.com/news/enterprise-ai-services-company).
  - **Quantas médias empresas existem:** _a levantar_ no Cempre/IBGE, filtrando por faixa de pessoal ocupado. O único número encontrado é antigo: 23.652 médias empresas em 2002 🔴. O Brasil tinha 10,6 milhões de empresas e organizações em 2024 🟢 [IBGE](https://agenciadenoticias.ibge.gov.br/pt/agencia-noticias/47285-cresce-o-numero-de-empresas-no-pais-em-2024-mas-salario-medio-fica-estavel.html?lang=pt-BR).
- **Consequência para o produto (H):** para atender milhares de médias empresas, a implantação não pode depender de engenheiros dentro de cada cliente, como fazem Palantir e DeployCo. Ela precisa ser quase toda automática, e esse é o ponto que só fica possível em 2035.
- **Persona:** _a definir._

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
- **Sem modelos de fronteira (D, 05/12):** a empresa não usa modelos de fronteira. Usa modelos que façam o trabalho **inteiro e com baixo custo**.
  - Isso substitui a ideia anterior de "guardar a fronteira para o que precisar".
  - **O que precisa ser verdade em 2035 (H):** modelos pequenos que rodam na empresa precisam fazer sozinhos o trabalho inteiro, inclusive as partes mais difíceis. Os sinais de hoje: modelos abertos estão cerca de 4 meses atrás da fronteira 🟢 [Epoch AI](https://epoch.ai/data-insights/open-closed-eci-gap), e modelos de uma única placa de vídeo alcançam a fronteira com 6 a 12 meses de atraso 🟡 [Epoch AI](https://epochai.substack.com/p/whats-the-best-model-you-can-run). Em 2026, os modelos pequenos ajustados só vencem em tarefas estreitas ([mercado §2.4](research/ia-empresas-mercado.md)). Esse é o ponto que precisa mudar até 2035.
  - Os contextos podem ser recortados por área da empresa (financeiro, RH, vendas), por setor (alimentos, saúde, logística) ou pelos dois. _A detalhar._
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
| 6. Volta para a base | O que a fábrica aprende com cada empresa melhora a base única para as próximas, sem expor dados de um cliente para outro (ver abaixo) | Máquina + revisor externo |

**Como a etapa 6 funciona (D, 05/12), nas palavras do usuário:**
- **O aprendizado sempre volta para a base, mas sem os dados da empresa.**
- **Melhoria dentro do cliente:** a fábrica instalada em cada empresa tem um sistema de melhoria embutido, que usa os dados da própria empresa. O produto melhora ali dentro, e os dados não saem.
- **Relatório para a base:** volta para nós só um relatório final, sem os dados, com o feedback do que funcionou e do que não funcionou.
- **Revisor externo:** esse feedback passa por outro revisor, externo, antes de entrar na base.
- **Por que isso importa (H):** resolve o conflito entre "tudo in-house" e "a base melhora a cada cliente". A base aprende com padrões e resultados, não com dados. O revisor externo dá ao cliente uma garantia de que nada da empresa vazou.
- **Sinal de que o caminho existe (só sinal):** o aprendizado federado treina modelos em muitos aparelhos sem juntar os dados num lugar só. O Google usa a técnica desde 2017 🟢 [Google Research](https://research.google/blog/federated-learning-collaborative-machine-learning-without-centralized-training-data/).
- **A definir:** quem é o revisor externo (uma auditoria independente, outra IA ou um órgão certificador) e o que exatamente vai no relatório.

**Por que a etapa 6 importa (H):** ela transforma cada cliente novo em melhoria da fábrica. É o "ativo que acumula" que os dois relatórios apontaram como o que separa produto de consultoria ([mercado §5](research/ia-empresas-mercado.md), [2035 §5.3](research/ia-empresas-2035.md)).

**Sinais em 2026 de que a linha é possível (só sinais):**
- A NVIDIA propõe um método para converter agentes de modelos grandes para modelos pequenos 🟢 [arXiv](https://arxiv.org/abs/2506.02153).
- A Mistral criou o Forge para empresas montarem modelos próprios a partir do seu conhecimento 🟢 [Mistral](https://mistral.ai/news/forge).
- Nos bootcamps da Palantir, o cliente vai "do zero ao caso de uso" em 1 a 5 dias, ao lado de engenheiros da Palantir 🟢 [folheto da Palantir](research/fontes/palantir-aip-bootcamp.pdf). No Sovereignty Bootcamp de 21/10/2026, a construtora McCarthy mostrou um modelo aberto de 4 bilhões de parâmetros, ajustado com os próprios dados, que superou modelos maiores na sua tarefa a um custo bem menor 🟡 [CryptoBriefing](https://cryptobriefing.com/palantir-nvidia-4b-model-outperforms-larger/). Detalhes em [research/palantir-bootcamp.md](research/palantir-bootcamp.md). _(Corrigido em 05/12: a versão anterior falava em "48 h", número que nenhuma fonte confirma.)_
- O que falta em 2026 é fazer isso **sem** equipe de engenheiros em cada cliente. Essa é a parte de 2035.

## 6. Modelo de negócio
_A definir._

## 7. Riscos e efeitos de segunda ordem
_A definir._

## 8. Formato da entrega
_A definir._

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
- [ ] Setor de entrada (indústria, varejo, saúde, serviços...) ou todos
- [ ] Persona
- [x] O que a empresa entrega: **produto feito em massa por uma fábrica de software**, a partir de uma base única e do contexto de cada empresa, com pouco auxílio humano (§4, §5)
- [x] Base única: **diversos modelos, cada um adaptado a contextos específicos**; reduz custo e facilita a implementação (§4)
- [x] Seguir pela linha de produção em rascunho (§5): o usuário aprovou a direção em 05/12
- [ ] Recorte dos contextos: por área, por setor ou os dois
- [x] Onde os modelos rodam: **tudo in-house, dentro da empresa cliente** (§4)
- [x] Modelos de fronteira: **não usar**; só modelos que façam o trabalho inteiro com baixo custo (§4)
- [x] Etapa 6: melhoria embutida em cada cliente com os próprios dados; para a base volta só um relatório sem dados, com feedback validado por um revisor externo (§5)
- [ ] Quem é o revisor externo e o que vai no relatório
- [ ] Formato, idioma e tom da entrega
