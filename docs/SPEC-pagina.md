# SPEC da página — o painel do cliente

**Status:** 0.19 · 05/12/2026 · perguntas 1 a 24 · matriz de rastreio feita (a 8 substituída pela 10) · Prazo: domingo 06/12/2026.
**Depende de:** [SPEC.md](../SPEC.md) (a empresa) e do [briefing do case](../case/briefing.md). Decisões marcadas com (D); hipóteses com (H).

## 1. O que é
**Decisão (D, 05/12), nas palavras do usuário:** "Página interativa será a entrega para o nosso cliente. A página deve mostrar cada um dos processos monitorados, modelos usados e o seu rendimento."

- A página é a plataforma que a **média indústria** usa em 2035, depois que a fábrica foi instalada na empresa.
- Ela serve também como a entrega do case: mostra, funcionando, para quem a empresa é, como resolve o problema e por que só é possível em 2035. O briefing pede essas três respostas e avalia originalidade, cuidado e uso de IA.

## 2. Para quem
- **Quem usa (D, 05/12):** o dono e as pessoas da empresa que têm acesso. Nas palavras do usuário: "Não necessariamente o dono, mas as pessoas da empresa que têm acesso avaliem todos os dias."
- **Dois perfis, duas visões (D, 05/12; no protótipo, substituído pelo escopo da §3).** Nas palavras do usuário: "Eu justamente queria que fosse separado a parte que o funcionário conseguisse acessar e a parte que aqueles, tipo, gerentes e donos que têm mais necessidade de ver os números a fundo e os lucros fossem acessar."
  - **Gestão (dono e gerentes):** os números a fundo e o lucro. É o painel de resultados (§3.2).
  - **Funcionário:** o contexto geral da empresa, pelo agente (§3.3).
- **Quem avalia o case:** a banca da Norte, que entra pela abertura (§3.1) e depois vê a plataforma como se fosse da empresa.

## 3. Estrutura da página (D, 05/12)
**Escopo do protótipo, revisto (D, 05/12).** Nas palavras do usuário: "Creio também que haja distinções demais. Deve ser algo mais unificado, sem tantas vertentes, como dito anteriormente, deve ser algo horizontal. Você está adicionando layers demais. Para um protótipo creio não ser tão necessário. Focaremos na parte do dono e na parte que citei anteriormente." E sobre a parte citada: "Deixar claro como essa conexão está sendo feita com a IA. Que Workflow estamos utilizando para organizar essa fábrica. Deve haver algo que explica a operação, como os Agents controlam cada informação."

O protótipo tem só três partes, numa página:
1. **A abertura** (§3.1).
2. **O painel do dono** (§3.2), com as métricas (§3.5), o caso comum e a ruptura vistos pelo dono.
3. **A operação:** como a rede funciona, o workflow que organiza a fábrica e como os agentes cuidam de cada informação (§3.6).

- **Fica fora do protótipo:** as visões separadas por perfil (supervisor, operador, técnico, PCP) e a escolha de perfil na entrada. Os papéis continuam existindo na história (§3.4), mas aparecem dentro da operação, não como telas próprias.
- A pergunta 19 (o que cada perfil vê) foi substituída por esta decisão.

Estrutura anterior, substituída pelo escopo acima: tudo numa página só, com a abertura, depois a escolha do perfil, depois a visão daquele perfil.

**No protótipo, as duas visões ficam no mesmo lugar (D, 05/12).** Nas palavras do usuário: "Para o protótipo inicial é interessante que seja no mesmo lugar, mas é necessário avisar o que você está fazendo, se você está entrando na opção do dono, entrando na opção do funcionário, para que a gente consiga estabelecer essa história de contexto geral."
- A página sempre deixa claro em qual perfil a pessoa está e o que muda ao trocar de perfil.
- No produto de 2035, as duas visões são acessos separados.

### 3.1 Abertura: a história
Nas palavras do usuário: "Na abertura da página tem que ter um storytelling, contar o porquê da página [...] antes de abrir o painel. [...] Dar um contexto inicial, falar qual que é o contexto da página, como que as coisas vão acontecer, quem é, o porquê da empresa, e aí depois mostrar o funcionamento."
- O que a abertura conta: o contexto da página, quem é a empresa-exemplo e quem a usa, por que a nossa empresa existe e como as coisas vão acontecer.
- **(H)** É o lugar natural para a tese da empresa (dados dentro de casa, sem equipe de IA, por que 2035), já que essa tese sai do painel (ver §4).

**Ordem da história (D, 05/12).** Nas palavras do usuário: "É mais interessante falar as mudanças até 2035, como isso afetou as fábricas e exemplificar com a Camaçari. A nossa empresa entra justamente dessa tese de mudança, de automatização e Agents na fábrica. Após isso existe a possibilidade de entrada." A proposta anterior, que começava pela Condutta em 2026, foi recusada.

| # | Tela | O que diz (conteúdo H, a detalhar) |
|---|---|---|
| 1 | **As mudanças até 2035** | Modelos pequenos fazem o trabalho inteiro a custo baixo, robôs ficam baratos, a IA passa a rodar dentro das empresas |
| 2 | **Como isso afetou as fábricas** | Automação e agentes chegam ao chão de fábrica. Robôs, IAs e pessoas passam a trabalhar sobre o mesmo contexto |
| 3 | **O exemplo: a Condutta, em Camaçari** | De cerca de 200 pessoas montando chicotes quase à mão em 2026 para 210 pessoas, 3 vezes mais produção, células robotizadas e agentes em 2035 |
| 4 | **A nossa empresa** | Nasce dessa tese de mudança: a fábrica de software que monta a automação e os agentes de cada indústria a partir de uma base única, tudo rodando dentro do cliente |
| 5 | **A entrada** | A escolha do perfil, com o aviso do que cada um vai ver |

**Uso de IA na apresentação (D, 05/12).** Nas palavras do usuário: "Eu gostaria da opção A logo na parte de apresentação. Deixa claro como foi utilizado e estruturado."
- A abertura tem, desde o começo, o acesso a "How we built this with AI": uma página curta, em inglês, que mostra como a IA foi usada e como o trabalho foi estruturado.
- **(H)** Fonte do conteúdo: `docs/registro-ia.md` e `docs/jornada.md`, traduzidos e resumidos (ferramentas, para que serviram, o que mudou por causa delas, as skills do pstack, a pesquisa com fontes e as decisões do usuário).
- Responde ao critério "how you used AI to develop the case" do briefing, que era o buraco da matriz de rastreio (§5b).

### 3.2 Visão da gestão: o painel de resultados
O que a IA está fazendo e quanto isso rende. Nas palavras do usuário: "A principal parte do site é ver o lucro, ver a IA tomando as ações e o que ele está ganhando em cima disso."

**Quando é usado (D, 05/12):**
- **Todos os dias**, pelas pessoas da empresa com acesso. Nas palavras do usuário: "Se tratando de um cenário de 2035, prova que as coisas evoluem de maneira muito mais rápida", e o feedback e o lucro precisam ser checados o tempo todo.
- **Uma revisão mensal maior**, entregue pela nossa empresa, por exemplo em forma de relatório.

**O que o painel responde (D, 05/12):**
1. **Quanto a IA está rendendo:** o lucro e o que a empresa ganha com as ações da IA.
2. **A IA agindo:** as ações que a IA está tomando.
3. **O trabalho poupado:** que trabalho a IA faz bem e como isso muda a rotina do dono. Nas palavras do usuário: "ver que tipo de trabalho que ele está sendo poupado de fazer".
4. **Onde a IA atua e onde pode atuar:** os processos que a IA já facilita e para quais outros ela pode ser levada.
5. **Até onde vai a autonomia:** até que ponto a IA pode decidir sozinha em cada processo.

**A decisão que o dono toma (D, 05/12):** levar a IA para mais processos e ajustar até onde vai a autonomia dela (opções b e c da rodada 1), com base no que a IA já facilita.

Continuam valendo do rascunho 0.1: os processos monitorados por área, os modelos usados em cada processo e o rendimento de cada modelo e processo.

### 3.3 Visão do funcionário: o contexto geral pelo agente
**Decisão (D, 05/12):** é o diferencial do projeto e um dos focos da entrega. Nas palavras do usuário:
- "Deveria ter tanto essa parte que mostra os resultados, como uma parte que faz essa conexão geral da empresa."
- "Com esses dados que a gente consegue das fábricas e da empresa mesmo, a gente tenha um chatbot, um agent que interage com as pessoas [...] e consiga passar esse contexto de maneira geral e horizontal."
- "A parte dos agents e a parte do contexto geral deve ser alguma coisa separada. No protótipo talvez ele possa estar junto."
- O objetivo é que "todas as pessoas tenham acesso a isso".
- **Primeiro passo (D):** fazer um protótipo.
- **"Separado" quer dizer separado por perfil (D, 05/12):** funcionário de um lado, gestão do outro (ver §2).
- **Como funciona por dentro (H, proposta de 05/12, não rejeitada):**
  - **O mapa da empresa:** tudo o que a fábrica leu na instalação, organizado e atualizado sozinho (pedidos, máquinas, estoque, fornecedores, clientes, pessoas, decisões e o motivo de cada uma).
  - **Os agentes que agem:** os modelos da base, por área, que executam (replanejar a produção, abrir pedido de compra, agendar manutenção). O resultado deles aparece na visão da gestão.
  - **O agente de contexto:** a porta de entrada de todos ao mapa. Responde com a fonte de cada informação, dentro do que cada pessoa pode ver, e avisa quando muda algo que afeta o trabalho dela.
  - Exemplo: um operador pergunta "por que a linha 2 vai parar na quinta?" e o agente responde que o modelo de manutenção viu desgaste no rolamento, que a peça chega na quarta, que o agente de compras fez o pedido e que a Ana aprovou.
- **A definir:** o que o funcionário vê e faz na visão dele. Suspenso em 05/12 pela mudança abaixo, porque ela muda quem está na fábrica.

### 3.4 O contexto geral como rede de robôs, IAs, máquinas e pessoas (D, 05/12)
**A mudança, nas palavras do usuário:** "Essa IA de contexto no geral, hoje ela já funciona, já existe com funcionários normais. Mas pensando num contexto de 2035, [...] poderia já existir uma automatização muito grande na indústria. Então essa IA ela poderia funcionar com a parte robótica, com a parte de IA mesmo, com robôs que já atuam na indústria." E: "A parte do dono e do gerente agora continuam, porém, acho que a parte de controle de contexto funciona muito mais nessa rede de IAs e de robôs e de workflow da indústria. Vamos focar na indústria mesmo."
- **Por que mudou:** em 2026 já existem agentes de contexto para funcionários (Tulip, Augmentir, Glean, Microsoft; ver [research/visao-funcionario.md](../research/visao-funcionario.md)). A versão de 2035 conecta também os robôs e as máquinas.
- As visões da gestão (§3.2) continuam iguais.

**Nível de automação da empresa-exemplo (D, 05/12): intermediário.** Nas palavras do usuário: "Casa com os padrões da empresa e é uma realidade plausível."
- Robôs colaborativos em várias células, veículos autônomos levando material entre as etapas, inspeção de qualidade por câmera e máquinas antigas com sensores, tudo na mesma rede.
- As pessoas cuidam das exceções e decidem até onde vai a autonomia.
- **Por que é plausível (H):** o Brasil parte de ~9 a 19 robôs por 10 mil trabalhadores, contra 152 no mundo, e só 4% das médias indústrias investem para automatizar, travadas por custo e falta de gente (CNI). A história da página é que a fábrica de software tirou essas duas barreiras, como fez com a IA. Fontes em [research/rede-industrial-2035.md](../research/rede-industrial-2035.md).
- **Descartados:** o nível conservador (pouco futurista) e o avançado, quase sem operadores (pouco crível para uma média indústria brasileira).

**Setor da empresa-exemplo (D, 05/12): automotivo, ligado a carros elétricos.** Nas palavras do usuário: "Vamos começar como exemplo uma empresa do setor Automobilístico, especialmente relacionada à carros elétricos. Mais robotizada e moderna, suscetível a diversas mudanças com IA aplicada."
- **Sinais de 2026:** os eletrificados chegaram a 21,8% das vendas de veículos leves em agosto de 2026 🟡 [Band](https://www.band.com.br/bandmotor/carros-eletrificados-chegam-a-1-milhao-no-brasil-participacao-supera-21); a BYD quer nacionalizar mais de 50% das peças em Camaçari (BA) e busca fornecedores locais 🟢 [BYD](https://www.byd.com/br/noticias-byd-brasil/byd-reforca-compromisso-com-a-producao-nacional-e-lanca-campanha.html) · 🟡 [Autodata](https://www.autodata.com.br/noticias/2026/10/30/byd-tem-meta-de-nacionalizar-50-da-producao-ate-janeiro/138955/). As datas e prazos variam entre as fontes.
- **(H)** Uma média empresa não é montadora. Ela é **fornecedora de componentes** para as montadoras de elétricos que nacionalizam a produção no Brasil.
- **(H)** "Mais robotizada e moderna" fica no topo do nível intermediário: mais células robotizadas e menos máquinas antigas que uma metalúrgica tradicional, mas ainda com pessoas cuidando das exceções.

**O que a empresa-exemplo fabrica (D, 05/12): chicotes e conectores de alta tensão** para carros elétricos (opção C).
- **Como é a fábrica em 2035 (H):** corte e crimpagem automatizados, células robotizadas e robôs colaborativos na montagem dos chicotes, teste elétrico de 100% das peças e inspeção por câmera.
- **Por que funciona para a página (H):** é um segmento tradicional de médias fornecedoras no Brasil. Hoje a montagem de chicotes é muito manual, então a mudança até 2035 fica visível.
- **Ruptura natural (H):** uma falha de isolamento descoberta no teste elétrico.

**Quem é a empresa-exemplo (D, 05/12): Condutta Comp.** Nome escolhido pelo usuário; ficha aprovada depois da conferência dos números.

| Item | Ficha |
|---|---|
| História | Fundada em 1998, fazia chicotes para carros a combustão. Entre 2027 e 2030, migrou para alta tensão, puxada pela nacionalização das montadoras de elétricos |
| Local | Polo Industrial de Camaçari (BA), perto da BYD |
| Pessoas | Cerca de 200 em 2026, quase todas na montagem manual. 210 em 2035, produzindo cerca de 3 vezes mais. Cresceu sem demitir: as pessoas passaram da montagem para a operação das células, a mecatrônica e o PCP |
| Faturamento | Cerca de R$ 180 mi por ano em 2035, em reais de 2026 (cerca de R$ 60 mi em 2026) |
| Clientes | Duas montadoras de elétricos no Brasil, com nomes fictícios |
| Dono (persona) | Filho ou filha do fundador; assumiu em 2028 e liderou a migração para alta tensão |

**Conferência dos números (05/12):**
- **Porte por pessoas:** 210 está na faixa de média indústria, de 100 a 499 empregados (critério usado por Sebrae e IBGE) 🟡 [DIEESE/Sebrae](https://www.dieese.org.br/anuario/2011/anuarioSebrae10-11/15.html).
- **Porte por faturamento:** R$ 180 mi está na faixa "Média Empresa II" do BNDES, de R$ 90 mi a R$ 300 mi 🟢 [BNDES](https://www.bndes.gov.br/wps/portal/site/home/financiamento/guia/porte-de-empresa).
- **Faturamento por pessoa:** a indústria de autopeças faturava cerca de R$ 276 bi em 2025 (projeção do Sindipeças) com cerca de 305 mil trabalhadores, perto de **R$ 900 mil por pessoa** 🟡 [AutoData](https://www.autodata.com.br/noticias/2025/10/20/sindipecas-estima-crescimento-de-3-para-o-ano-que-vem/95608/) · 🟡 [AutoData](https://www.autodata.com.br/noticias/2025/01/29/sindipecas-projeta-alta-de-4-no-faturamento-em-2025/83450/). A Condutta fica em cerca de R$ 300 mil por pessoa em 2026, abaixo da média porque a montagem de chicotes é manual, e em cerca de **R$ 860 mil em 2035**, na média atual do setor depois de automatizar. **A hipótese fecha.**
- **Limite:** não achei dados de faturamento específicos de fabricantes de chicotes no Brasil. O número por pessoa é do setor de autopeças inteiro. Fonte melhor, se der tempo: a PIA-Empresa do IBGE no SIDRA, classe CNAE 2945-0.
- **Nome:** a busca não achou empresa chamada "Condutta" no Brasil. Existe a "Conduto", de dutos de gás, em outro setor. Antes de publicar, vale uma consulta no INPI.

**Onde ficam as pessoas (D, 05/12, nomes trocados pelos usados na indústria com a skill `/reframe`):**

| Papel | O que faz | Como entra na rede |
|---|---|---|
| **Operador de célula robotizada** | Atende os chamados da rede quando algo sai das regras: peça fora do padrão, robôs em conflito | Recebe o chamado (andon) com o contexto inteiro, orienta e registra o motivo. Dá o conselho, não pilota o robô |
| **Técnico em mecatrônica** | Mantém o parque misturado de robôs e máquinas, novos e antigos | Recebe o aviso de desgaste com o histórico; a peça já foi pedida |
| **Supervisor de produção** | Define prioridades e ajusta os níveis de automação de cada célula | Muda as regras da rede, e robôs e agentes se replanejam |
| **Analista de PCP e comercial** | Planeja a produção e fala com clientes e fornecedores | Vê o estado da fábrica em tempo real, sem perguntar a ninguém |
| **Gestão (dono e gerentes)** | Vê o resultado e decide expansão e autonomia | Pelo painel (§3.2) |

- **O princípio (H):** robôs e agentes seguem o jidoka do Sistema Toyota: resolvem sozinhos e chamam uma pessoa quando algo sai das regras. Vocabulário e fontes em [research/vocabulario-rede.md](../research/vocabulario-rede.md).
- Substitui a pergunta 8, que tinha papéis pensados para a fábrica de 2026.

**O que a rede pode decidir sozinha (D, 05/12, aprovado pelo usuário):**

| Nível | Nome | Como funciona |
|---|---|---|
| 1 | Informa | A rede mostra a situação. A pessoa decide e executa |
| 2 | Propõe e espera | A rede propõe e acende o andon. A pessoa aprova ou recusa |
| 3 | Age e avisa | A rede age e avisa. A pessoa pode desfazer |
| 4 | Age dentro dos limites | A rede age sozinha e só chama alguém se sair dos limites combinados |

| Decisão na empresa-exemplo | Nível inicial | Quem pode mudar o nível |
|---|---|---|
| Reordenar a sequência de produção na célula | 4 | Supervisor de produção |
| Desviar uma peça fora do padrão para retrabalho | 3 | Supervisor de produção |
| Abrir pedido de compra de reposição até um valor combinado | 3 | Gestão |
| Agendar manutenção numa janela sem pedido urgente | 3 | Supervisor de produção |
| Mudar o prazo prometido a um cliente | 2 | Gestão |
| Mudar um parâmetro de qualidade ou de processo | 1 | Gestão |
| Parada de segurança de uma máquina | Fora da rede, sempre local | Ninguém pela rede (NR-12) |

- **O princípio:** o que é operacional e se desfaz fácil sobe de nível; o que mexe com cliente, qualidade ou dinheiro fica com uma pessoa.
- **Na página (H):** é a ferramenta "até onde vai a autonomia" do painel da gestão (§3.2) e do supervisor de produção.

**Cenário de ruptura (D, 05/12): "A terça-feira em que o isolamento falhou".** Aprovado pelo usuário: "Vamos manter ele dessa maneira." É o roteiro da demonstração.
1. **6h10, célula de teste elétrico.** O teste de alta tensão reprova 3 chicotes seguidos por falha de isolamento. A parada de segurança do testador é local e acontece sozinha, fora da rede.
2. **6h11, a rede liga os fatos.** Os 3 chicotes passaram pelo mesmo robô de crimpagem. O sensor dele mostra a altura de crimpagem saindo do padrão desde as 4h. O lote de fio em uso veio de um fornecedor novo, homologado na semana anterior.
3. **6h12, a rede age dentro dos limites.** Reordena a produção para outra célula de crimpagem (nível 4), separa para retrabalho as 41 peças feitas desde as 4h (nível 3) e abre o pedido de um aplicador de reposição (nível 3).
4. **6h15, andon.** O operador de célula robotizada recebe o chamado com o contexto inteiro, vê resíduo do fio novo no aplicador, orienta a limpeza e registra o motivo. A rede aprende que esse fio pede limpeza mais frequente.
5. **6h20, técnico em mecatrônica.** Recebe o histórico do robô e agenda a troca do aplicador para a janela do almoço (nível 3).
6. **7h00, analista de PCP e comercial.** A entrega de amanhã para a montadora pode atrasar 4 horas. A rede propõe entrega parcial no horário e o resto à tarde (nível 2) e espera a gestão.
7. **8h00, o dono abre o painel.** Vê o que aconteceu e quanto custaria sem a rede (lote refugado, entrega perdida), e aprova a entrega parcial.
8. **Fim do dia, etapa 6.** Vai para a base um relatório sem dados da empresa: "fio do tipo X pede limpeza do aplicador a cada N ciclos". O Revy confere e libera. As outras fábricas da base aprendem sem ver nada da Condutta.
- Os números (3 chicotes, 41 peças, 4 horas) são ilustrativos e serão calibrados com as métricas de rendimento.

**Caso comum (D, 05/12): prova de melhoria em casos simples resolvidos inteiramente pelo sistema.** Pedido do usuário: "um caso comum, uma prova de melhoria em casos simples que são resolvidos e tomados inteiramente pelo nosso sistema." Duas peças, aprovadas pelo usuário:
1. **Caso em destaque, "A sequência que se reorganiza sozinha":** cada tipo de terminal pede um aplicador diferente no robô de crimpagem, e cada troca para a célula. Toda noite, a rede reordena os pedidos do dia seguinte e agrupa os que usam o mesmo terminal, respeitando os prazos (nível 4). Prova: média de trocas por dia antes da instalação contra agora, com o mesmo tipo de pedido (ilustrativo: de 18 para 7 trocas, cerca de 2 horas a mais de produção por célula por dia).
2. **Resumo do dia, "o que a rede resolveu hoje":** as decisões que a rede tomou sozinha, só nas categorias da tabela de autonomia (reordenações, retrabalho, pedidos de reposição, manutenções agendadas), e quantos chamados foram para uma pessoa.
- **A mensagem:** a rede resolve sozinha a grande maioria dos casos; as pessoas entram nos poucos que saem das regras.
- Os números são ilustrativos e serão calibrados com as métricas de rendimento, com linha de base das semanas anteriores à instalação.

**Arquitetura em camadas (H, proposta de 05/12, segue o padrão ISA-95):**

| Camada | Tempo | O que acontece | A rede de contexto entra? |
|---|---|---|---|
| Controle e segurança da máquina | milissegundos | O robô se move, a máquina para se alguém entra na área (NR-12, ISO 10218) | **Não.** Fica local em cada máquina |
| Coordenação da produção | segundos a minutos | Robôs, veículos e agentes decidem o que fazer, em que ordem, e se replanejam juntos | **Sim.** É o centro da rede |
| Negócio | horas a dias | Pedidos, compras, vendas, financeiro, decisões do dono e dos gerentes | **Sim.** Liga a fábrica ao escritório |

- **O estado da fábrica:** um estado único e em tempo real, que todos leem e escrevem (o padrão chamado Unified Namespace, por MQTT ou OPC UA). As máquinas antigas entram por tradutores, sem serem trocadas.
- **O que a nossa empresa acrescenta (H):** o motivo de cada decisão, as permissões e quem pode decidir o quê, em cima desse estado. O próprio mercado de 2026 diz que o Unified Namespace resolve a conexão, mas não esse contexto.

### 3.5 Rendimento: as métricas (D, 05/12, aprovado pelo usuário)
Três andares, do dinheiro até o modelo. Cada número sobe até o lucro.

| Andar | Métrica | O que mede |
|---|---|---|
| Empresa | **Lucro adicional do mês** | Ganho atribuído à rede, contra a linha de base |
| Processo | **OEE da célula** | Do tempo planejado, quanto virou peça boa: disponibilidade × desempenho × qualidade (ex.: 87,5% × 90% × 98% ≈ 77%; 85% é a referência de classe mundial mais citada) |
| Processo | **PPM** | Peças defeituosas que chegam à montadora a cada um milhão entregues (ex.: 10 em 200 mil = 50 PPM) |
| Processo | **OTIF** | Entregas no prazo e completas (ex.: 56 de 60 = 93%) |
| Processo | **Paradas não planejadas** | Horas perdidas com quebra |
| Modelo | **Decisões tomadas sozinha** e **% desfeitas por uma pessoa** | Quanto a rede resolve e quanto erra. Base para subir o nível de autonomia |
| Modelo | **Acerto da previsão** | Ex.: falhas previstas que se confirmaram |
| Modelo | **Custo de operação por decisão** | Energia e equipamento, tudo dentro da empresa. Mostra a aposta econômica (SPEC §0) |

- **Na tela principal:** no máximo 4 ou 5 métricas (lucro adicional, OEE, PPM, OTIF, decisões sozinhas). O resto num segundo nível, ao clicar.
- **Por que OEE, PPM e OTIF:** são as métricas que uma fornecedora automotiva já reporta à montadora. A banca reconhece.

**Regra do lucro adicional (D, 05/12):**
- **Linha de base:** média das 8 semanas anteriores à instalação, com o mesmo tipo de pedido.
- **Descontos:** a variação de volume de pedidos e de preço do cobre e do alumínio, que não vêm da rede.
- **Transparência:** ao lado de cada número, de onde ele vem ("como calculamos").

### 3.6 A operação: o workflow e os agentes (D, 05/12, aprovado pelo usuário)
Pedido do usuário: "deixar claro como essa conexão está sendo feita com a IA. Que Workflow estamos utilizando para organizar essa fábrica [...] como os Agents controlam cada informação."

**Um ciclo de cinco passos, igual para tudo o que acontece na fábrica:**

| Passo | O que acontece | Na ruptura das 6h10 |
|---|---|---|
| 1. Perceber | Tudo vira um evento no estado da fábrica: robôs, sensores, testes, pedidos, compras | O teste reprova 3 chicotes |
| 2. Entender | O agente da área lê o evento junto com o contexto: pedido, prazo, histórico, motivo das decisões anteriores | O agente de qualidade liga os 3 chicotes ao mesmo robô e ao fio novo |
| 3. Decidir | Decide dentro do nível de autonomia; se sair do limite, acende o andon e chama uma pessoa | Reordenar (4), separar retrabalho (3), propor entrega parcial (2, chama o dono) |
| 4. Agir | A ordem vai para o robô, o sistema ou a pessoa | A célula muda a sequência; o pedido do aplicador é aberto |
| 5. Aprender | O resultado e o motivo voltam ao contexto; no fim do dia, um relatório sem dados passa pelo Revy e melhora a base | "Esse fio pede limpeza mais frequente" |

**Cinco agentes, um por área, cada um dono de um tipo de informação:**

| Agente | A informação que cuida |
|---|---|
| Produção | A sequência e o estado das células |
| Qualidade | Os testes, os defeitos e o retrabalho |
| Manutenção | A saúde dos robôs e das máquinas |
| Suprimentos | Os estoques e os pedidos de compra |
| Entregas | Os pedidos das montadoras e os prazos |

- **Horizontal:** os agentes não conversam em cadeia nem têm chefe entre eles. Todos leem e escrevem no mesmo contexto (na área de IA, arquitetura de quadro-negro, *blackboard*).
- **Ligação com o SPEC §4:** cada agente é um modelo pequeno da base, ajustado para a Condutta. São os "modelos usados" com o "rendimento" de cada um (§3.5).
- **Na página (H):** o ciclo com os cinco agentes em volta do contexto; a banca revê a ruptura das 6h10 passo a passo. A forma visual será escolhida por protótipos.

### 3.7 Idioma e tom (D, 05/12)
- **Idioma: inglês.** Nas palavras do usuário: "Está explicitado que o trabalho deve ser feito inteiramente em inglês."
- **Termos brasileiros:** aparecem com a explicação em inglês na primeira vez (por exemplo, "PCP (production planning and control)", "NR-12, Brazil's machine safety standard"). Valores em reais, com o equivalente em dólares na primeira vez (H).
- **Tom (H):** direto e concreto, como um produto real falando com o dono. Números com a fonte ao lado, sem jargão de IA e sem adjetivos de marketing.
- **(H)** Este SPEC e as pesquisas seguem em português como documentos de trabalho; o que for entregue sai em inglês.

### 3.8 Interações (D, 05/12, aprovado pelo usuário)
| Onde | Interação | O que prova |
|---|---|---|
| Painel do dono | Aprovar ou recusar a entrega parcial proposta pela rede | O dono decide o estratégico; a rede faz o resto |
| Painel do dono | Mudar o nível de autonomia de uma decisão e ver o que muda | "Até onde vai a autonomia" na prática |
| Painel do dono | "How we calculate" em cada número: linha de base e descontos | Os números não são mágicos |
| Operação | Rever a terça-feira, 6h10, passo a passo pelo ciclo de cinco passos | Agentes e pessoas sobre o mesmo contexto |
| Operação | Clicar num agente: a informação que cuida, o modelo usado e o rendimento | "Modelos usados e o seu rendimento" (pedido original) |

- **Fora:** filtros, buscas, configurações e simuladores livres.
- **Se o tempo apertar:** aprovar, mudar a autonomia e a ruptura passo a passo não podem faltar.

### 3.9 Publicação (D, 05/12)
- **Vercel**, publicada pelo usuário. Nas palavras do usuário: "Vou publicar pela Vercel."
- **(H)** A página é um único arquivo HTML estático, sem servidor nem banco de dados.

## 4. O que fica fora do painel (D, 05/12)
Nas palavras do usuário: "Não faz sentido essa ideia de não precisar montar um time de IA e se meus dados ficaram dentro da empresa [...] isso já é a tese central, isso não precisa ser mostrado a todo tempo."
- "Dados dentro da empresa" e "sem equipe de IA" ficam na tese da empresa, bem explicados, e não no painel.

## 5. Ligações com o SPEC da empresa (H)
- **Ideia-chave (SPEC §0):** a parte 3.3 é onde a ideia de contexto único e trabalho horizontal aparece. Sem ela, a página mostraria só vários modelos de IA medidos, o que não é o diferencial.
- **Contexto é alvo único (SPEC §7):** se todos falam com o agente, ele precisa respeitar as permissões de cada pessoa e de cada área.
- **Etapa 4, o que a IA pode decidir (SPEC §5):** o ajuste de autonomia no painel é a etapa 4 acontecendo de forma contínua, não só na instalação.
- **Etapa 6 e o Revy (SPEC §5):** o que voltou para a base, sem dados, e o que o Revy liberou.
- **Revisão mensal:** o relatório que a nossa empresa entrega. Retoma a ideia de relatório de resultado, que estava no modelo de cobrança arquivado.
- **Modelo de cobrança (SPEC §6):** retirado em 05/12 para ser repensado. Até lá, a página não mostra quanto o dono paga.

## 5b. Matriz de rastreio: o briefing contra a página (05/12)
Cada pedido e critério do [briefing](../case/briefing.md) aponta para um elemento da página.

| O briefing pede | Onde está na página | Situação |
|---|---|---|
| **Para quem é** | Abertura, tela 3 (Condutta, Camaçari) e o painel do dono | Coberto |
| **Como resolve** | Painel do dono, operação (ciclo e agentes), caso comum e ruptura | Coberto |
| **O que torna possível em 2035** | Abertura, telas 1 e 2 | **Parcial:** o conteúdo das telas ainda é hipótese. Falta mostrar os sinais de 2026 com fonte (custo dos modelos, robôs, Unified Namespace) |
| **Originalidade** | A rede horizontal que liga fábrica e escritório, tudo dentro da empresa, montada pela fábrica de software, e a etapa 6 com o Revy | **Parcial:** a página não diz em lugar nenhum o que a diferencia da Tulip e do Industrial Copilot da Siemens. Pode entrar numa frase na tela 4 |
| **Cuidado** | Números conferidos, "how we calculate", segurança fora da rede, a empresa que cresceu sem demitir | **Parcial:** os números da ruptura e do caso comum ainda são ilustrativos; os efeitos de segunda ordem (gestão média, jovens) e os riscos do SPEC §7 não aparecem |
| **Uso de IA** | "How we built this with AI", acessível desde a abertura (§3.1) | **Decidido em 05/12:** falta escrever o conteúdo em inglês a partir de `docs/registro-ia.md` |
| **Modelo de negócio** (exemplo de formato, não obrigatório) | Nenhum | Fora por decisão: a cobrança foi retirada para ser repensada |

## 6. Decisões em aberto
- [x] Quando a página é usada: todos os dias, com revisão mensal em relatório (§3.2)
- [x] A decisão que o dono toma: expandir a IA para mais processos e ajustar a autonomia (§3.2)
- [x] O que o painel responde (§3.2)
- [x] Estrutura da página: abertura, resultados, contexto geral (§3)
- [x] Como a banca entra: pela abertura com a história (§3.1)
- [x] Escopo do protótipo: abertura, painel do dono e a operação; sem visões por perfil (§3)
- [x] A operação: ciclo de cinco passos e cinco agentes por área (§3.6)
- [x] O contexto geral é a rede de robôs, IAs, máquinas e pessoas (§3.4)
- [x] Nível de automação da empresa-exemplo: intermediário (§3.4)
- [x] Onde ficam as pessoas na rede: cinco papéis com nomes da indústria (§3.4)
- [x] O que a rede pode decidir sozinha: escala de 4 níveis e tabela inicial (§3.4)
- [x] Cenário de ruptura: "A terça-feira em que o isolamento falhou" (§3.4)
- [x] Caso comum: a sequência que se reorganiza sozinha e o resumo do dia (§3.4)
- [x] Revisor da etapa 6 renomeado de Harness para Revy (SPEC §5)
- [ ] Forma visual da rede na página (protótipos)
- [x] Setor da empresa-exemplo: automotivo, carros elétricos, como fornecedora (§3.4)
- [x] O que fabrica: chicotes e conectores de alta tensão (§3.4)
- [x] Empresa-exemplo: Condutta Comp., ficha e números conferidos (§3.4)
- [x] Áreas e processos: as cinco áreas dos agentes (produção, qualidade, manutenção, suprimentos, entregas) (§3.6)
- [x] Rendimento: métricas em três andares e regra do lucro adicional (§3.5)
- [x] Interações: cinco, ligadas à história (§3.8)
- [x] Abertura e "por que 2035": mudanças até 2035, efeito nas fábricas, exemplo da Condutta, a nossa empresa, a entrada (§3.1)
- [x] Idioma e tom: inglês, direto e concreto (§3.7)
- [ ] Visual
- [x] Publicação: Vercel, pelo usuário (§3.9)
