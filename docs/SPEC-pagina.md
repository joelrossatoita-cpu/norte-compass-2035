# SPEC da página — o painel do cliente

**Status:** 0.20 · 05/12/2026 · atualizado com as sessões do Codex (20h às 23h35) e a página `prototypes/aura/`. A ruptura saiu. Prazo: domingo 06/12/2026.
**Depende de:** [SPEC.md](../SPEC.md) (a empresa) e do [briefing do case](../case/briefing.md). Decisões marcadas com (D); hipóteses com (H).

**Onde está cada coisa (D, 05/12):**
- **A página:** [prototypes/aura/index.html](../prototypes/aura/index.html), com os arquivos `shell`, `operation`, `plant-model` e `plant-motion` (CSS e JS) e as fontes locais em `assets/fonts/`.
- **O texto da abertura:** escrito em [prototypes/industrial-origin/trajetoria.html](../prototypes/industrial-origin/trajetoria.html) (objetos `layerCopy` e `storyChapters`). Ainda não foi levado para a página: a `aura` mostra a versão anterior (`D.storyA`).
- **Superados:** `prototypes/final/` e `scripts/build-final.mjs` (montavam a abertura antiga); `story-lab/`, `roadmap/` e a variante `industrial-origin/turno` ficam como protótipos de teste.

## 1. O que é
**Decisão (D, 05/12), nas palavras do usuário:** "Página interativa será a entrega para o nosso cliente. A página deve mostrar cada um dos processos monitorados, modelos usados e o seu rendimento."

- A página é a plataforma que a **média indústria** usa em 2035, depois que a nossa empresa instalou a rede na fábrica.
- Ela serve também como a entrega do case: conta como o Joel chegou à empresa, mostra para quem ela é, como resolve o problema e por que só é possível em 2035. O briefing avalia originalidade, cuidado e uso de IA.

## 2. Para quem
- **Quem usa (D, 05/12):** o dono e as pessoas da empresa que têm acesso, todos os dias. Nas palavras do usuário: "Não necessariamente o dono, mas as pessoas da empresa que têm acesso avaliem todos os dias."
- **Sem visões por perfil no protótipo (D, 05/12).** Nas palavras do usuário: "Deve ser algo mais unificado, sem tantas vertentes [...] deve ser algo horizontal. Você está adicionando layers demais." Os papéis existem dentro da operação, não como telas próprias.
- **Quem avalia o case:** a banca da Norte, que entra pela abertura e depois vê a plataforma como se fosse da Condutta.

## 3. Estrutura da página (D, 05/12)
Uma página, em duas partes:
1. **A abertura (§3.1):** o storytelling do case, por rolagem.
2. **A plataforma da Condutta**, com quatro telas:

| Tela | Rota | O que mostra |
|---|---|---|
| **Actions** | `#actions` | O que precisa da aprovação da Marina hoje (§3.2) |
| **Data** | `#data` | O lucro adicional e de onde vem cada ganho (§3.3) |
| **Agents** | `#operation` | Os cinco agentes, o que cada um faz e o log ao vivo de cada um (§3.4) |
| **Plant network** | `#network` | A planta 3D, com o workflow de cada área e máquina e os pontos de atenção (§3.4) |

- **"How we built this with AI"** abre em uma janela a partir de qualquer tela (D, 05/12). Nas palavras do usuário: "Deixa claro como foi utilizado e estruturado."
- **Sensação "ao vivo" (D, 05/12).** Nas palavras do usuário: "O dono deve ver as ações acontecendo e o seu lucro, assim como entender como está ganhando com isso. Preze pela simplicidade da UI, sem muitas opções mas sim aquelas que importam." Um dia simulado começa às 08:00 de terça, 6 de novembro de 2035, e corre enquanto a página está aberta. Ao recarregar, a simulação recomeça.
- **Um dia comum, sem ruptura (D, 05/12).** O cenário "A terça-feira em que o isolamento falhou" saiu. A página mostra decisões comuns acontecendo e as poucas que pedem uma pessoa.

### 3.1 Abertura: o storytelling do case
**O que a abertura conta (D, 05/12), nas palavras do usuário:**
- É a história do case e da empresa do Joel, não da Condutta: "O projeto não é da Condutta. É da minha empresa." "Eu estou falando sobre o Storytelling do meu case [...] do processo do case como um todo."
- Explica de onde veio a ideia: "Os avaliadores não irão comprar a empresa, eles devem entender como eu pensei, de onde saíram as ideias, por que escolher o contexto."
- A visão de 2035 vem antes da empresa: "Eu imagino que em 2035 a maioria das fábricas estará na tendência de ser automatizada e, no Brasil, apesar de estar um pouco para trás, esse processo também estará chegando. Fábricas automatizadas serão realidade e o objetivo da minha empresa é justamente os agentes tomando o controle e conseguindo guiar a maior parte das operações da empresa."
- 2035 é tratado como realidade: "Após ressaltar que essa ideia foi tomada como minha visão de futuro, você deve tomar ela como correta." O texto diz uma vez que é a visão do Joel e depois narra a partir dela.
- A Condutta entra só depois que o avaliador tem a ideia completa da empresa.

**Forma (D, 05/12):**
- Leitura por rolagem, sem precisar apertar botões, com abas para pular de capítulo.
- Cada capítulo tem um desenho técnico em camadas, no mesmo design do resto do site.
- Texto em primeira pessoa ("I"), escrito com a skill technical-writing e revisado com a skill unslop. Nas palavras do usuário: "Não escreva tão pouco, os avaliadores precisam entender o que foi o projeto por completo."
- Versão escolhida: **Trajetória**, entre as variantes A a C do `story-lab` e A e B de `industrial-origin`.

**Os capítulos (D, 05/12):**

| # | Aba | Título | O que conta |
|---|---|---|---|
| 1 | The search | How I chose the question | As ideias abandonadas (clima, quântica, seguro e pagamentos entre agentes) e o recomeço de 5 de dezembro |
| 2 | My view of 2035 | Why factories automate one line at a time | A automação avança uma tarefa por vez, quando a máquina se paga. Em 2035, boa parte das fábricas tem várias etapas automatizadas. No Brasil, mais devagar, por custo e falta de especialistas. Fontes: BMW, Siemens, CNI |
| 3 | The shift | How agents coordinate a shift | Quando as máquinas já fazem boa parte da produção, quem coordena o turno? Um robô avisa desgaste, os agentes reorganizam o trabalho, e o contexto compartilhado aparece quando vendas já prometeu o mesmo horário a outro cliente: o dono decide |
| 4 | Why 2035 | **Why 2035** (D, 05/12: o título é este) | O que precisa ser verdade em 2035 (modelos pequenos no equipamento da fábrica e software que adapta os modelos a cada cliente) e a tabela "sinal em 2026 → 2035" com fontes |
| 5 | Our company | How we install the models | A instalação: a equipe revisa os registros com o pessoal da fábrica, o software adapta modelos da biblioteca, a fábrica define limites. Nós entregamos equipamento, instalação e manutenção |
| 6 | How it learns | What one factory can share | A lição do fio e da ferramenta de crimpagem sai como relatório sem dados, passa pelo Revy e chega à biblioteca de modelos |
| 7 | One client | Testing the idea at Condutta | A Condutta em Camaçari, os números de 2026 e 2035 e as conferências |
| 8 | The process | How I checked the case | As duas pesquisas paralelas, a correção das "48 h" da Palantir e a construção com IA |
| 9 | Enter | Explore the simulated shift | O dia simulado começa; portas para as telas da plataforma |

**Respostas do Joel que sustentam o texto (D, 05/12, aprovadas no Codex: "Estão boas"):**
1. **A virada de ideia:** a ideia de contexto surgiu de forma independente, e a ligação com a segurança de pagamentos entre agentes só ficou visível depois. O recomeço é contado como parte legítima do processo.
2. **O que é "horizontal":** o contexto compartilhado permite delegar decisões rotineiras a pessoas e agentes, dentro de limites definidos pela empresa. O dono recebe só as trocas que exigem autorização, com as duas opções.
3. **Resposta à objeção "uma consultoria já faz isso":** uma consultoria monta o sistema para um cliente. O problema é o segundo cliente: se outra equipe refaz quase tudo, o custo acompanha as horas de engenharia. A aposta para 2035 depende de duas mudanças: modelos pequenos na fábrica fazendo tarefas industriais maiores, e software assumindo parte da adaptação a cada cliente (ver §5, o novo modelo de engenheiros).

### 3.2 Actions: o que precisa da dona hoje
O que a IA está fazendo e o que sobe para a Marina. Nas palavras do usuário: "A principal parte do site é ver o lucro, ver a IA tomando as ações e o que ele está ganhando em cima disso."

As três decisões do dia (ilustrativas):

| Decisão | Por que sobe para a dona | Escolha |
|---|---|---|
| Comprar 12 km de cabo de alta tensão, R$ 46.800 | Passa do limite de R$ 20 mil que o agente de Supply pode gastar sozinho. A Aurora Motors aumentou o pedido de dezembro em 18% | Aprovar ou recusar até as 14h |
| Deixar a manutenção agendar sozinha (nível 3 → 4) | Mudar a autonomia é decisão da gestão. 925 de 928 agendamentos certos em 90 dias; o Diego concorda | Subir para 4 ou manter em 3 |
| Levar a rede para o pagamento de fornecedores | Expandir para um novo processo. O modelo já existe na biblioteca e roda em 3 fábricas; precisa de 6 semanas de dados | Pedir um plano ou deixar para depois |

- Também mostra o que foi feito hoje, com a opção de desfazer, e a linha ao vivo de decisões e ganho desde 00:00.
- **A decisão que o dono toma (D, 05/12):** levar a IA para mais processos e ajustar até onde vai a autonomia.

### 3.3 Data: o lucro e de onde ele vem
**Pedido do usuário (D, 05/12):** lucro em destaque, layout centralizado e "a possibilidade de pegar detalhes para cada um dos ganhos ao clicar, quando clica explica exatamente de onde vem cada coisa".

- **Outubro fechado:** R$ 842 mil de lucro adicional, depois de R$ 189 mil de descontos (mais volume de pedidos que na linha de base; preço do cobre e do alumínio). R$ 3,7 mi desde a instalação, em maio.
- **De onde vem:** menos trocas de ferramenta (R$ 368 mil, Production), refugo e retrabalho evitados (R$ 214 mil, Quality), paradas evitadas (R$ 187 mil, Maintenance) e estoque menor (R$ 73 mil, Supply).
- **O que a Condutta reporta às montadoras:** OEE, PPM e OTIF, contra as 8 semanas antes da instalação (§3.6).
- **Novembro até agora**, dia a dia, e o ganho de hoje somando ao vivo.

### 3.4 Agents e Plant network: a operação
**Pedido do usuário (D, 05/12):** "Deixar claro como essa conexão está sendo feita com a IA. Que Workflow estamos utilizando para organizar essa fábrica." E, no Codex: a Plant network e a operação "dialogam juntos", com "um mapa da planta, com possibilidade de interagir com cada um dos itens", "cada máquina deve ter seu workflow e onde cada um dos agentes entra nisso" e "um log ao vivo em cada um dos agents que seja acessível pelo cliente".

**Plant network (D, 05/12):**
- **Planta 3D em corte axonométrico**, refeita do zero no estilo das referências da Tractian. Mostra o caminho do chicote: recebimento, crimpagem, montagem, inspeção, expedição, e o escritório de planejamento e compras.
- **Seis áreas e 60 equipamentos selecionáveis:** 4 robôs de crimpagem, 41 células de montagem, 6 bancadas de teste de alta tensão e 9 câmeras, o almoxarifado, a expedição e o escritório.
- **Clique:** o primeiro clique no balão de uma área aproxima a câmera; o segundo abre a página da área com o workflow e os agentes envolvidos. Numa máquina, aparecem as etapas, o agente de cada etapa e o log desse agente filtrado pela máquina.
- **Pontos de atenção (D, 05/12):** um ponto âmbar marca onde há uma intervenção humana pendente. Nas palavras do usuário: "colocar um ponto de atenção em máquinas ou partes do processo que precisam de intervenção humana." A pessoa decide ali ou em Actions; quando a pendência é resolvida, o ponto some e o registro fica no log.

**Agents:** os cinco agentes, cada um com o modelo, a informação que cuida, o rendimento e o log ao vivo completo.

**Os cinco exemplos do dia, cada um nos cinco passos do ciclo (§3.7):**

| Hora | Exemplo | Agente | Nível | Quem é avisado |
|---|---|---|---|---|
| 22:00 da véspera | Pedidos reordenados à noite: 7 trocas de aplicador em vez de 18 | Production | 4 | Ninguém |
| 09:15 | Chicote H-48251 enviado para retrabalho (manga 6 mm fora do lugar) | Quality | 3 | Joana, que pode desfazer |
| 09:40 | Troca do aplicador do robô C-4 marcada para as 12h (92% da vida útil) | Maintenance | 3 | Rafael recebe o trabalho |
| 10:20 | 2.000 terminais pedidos por R$ 5,6 mil, abaixo do limite | Supply | 3 | Lúcia, que pode cancelar |
| 11:05 | A Vento EV quer antecipar 800 chicotes: 640 na quinta, 160 na sexta | Delivery | 2 | Marina aprova |

### 3.5 A rede: robôs, IAs, máquinas e pessoas (D, 05/12)
**A mudança, nas palavras do usuário:** "Pensando num contexto de 2035, [...] poderia já existir uma automatização muito grande na indústria. Então essa IA ela poderia funcionar com a parte robótica, com a parte de IA mesmo, com robôs que já atuam na indústria."
- **Por que mudou:** em 2026 já existem agentes de contexto para funcionários (Tulip, Augmentir, Glean, Microsoft; ver [research/visao-funcionario.md](../research/visao-funcionario.md)). A versão de 2035 conecta também os robôs e as máquinas.

**Nível de automação da empresa-exemplo (D): intermediário.** Nas palavras do usuário: "Casa com os padrões da empresa e é uma realidade plausível."
- Robôs colaborativos em várias células, veículos autônomos levando material, inspeção por câmera e máquinas antigas com sensores, tudo na mesma rede. As pessoas cuidam das exceções e decidem até onde vai a autonomia.
- **Por que é plausível (H):** o Brasil parte de ~9 a 19 robôs por 10 mil trabalhadores, contra 152 no mundo, e só 4% das médias indústrias investem para automatizar, travadas por custo e falta de gente (CNI). Fontes em [research/rede-industrial-2035.md](../research/rede-industrial-2035.md).

**Setor (D): automotivo, ligado a carros elétricos**, como **fornecedora de componentes**. Nas palavras do usuário: "Mais robotizada e moderna, suscetível a diversas mudanças com IA aplicada."
- **Sinais de 2026:** os eletrificados chegaram a 21,8% das vendas de veículos leves em agosto de 2026 🟡 [Band](https://www.band.com.br/bandmotor/carros-eletrificados-chegam-a-1-milhao-no-brasil-participacao-supera-21); a BYD quer nacionalizar mais de 50% das peças em Camaçari (BA) 🟢 [BYD](https://www.byd.com/br/noticias-byd-brasil/byd-reforca-compromisso-com-a-producao-nacional-e-lanca-campanha.html) · 🟡 [Autodata](https://www.autodata.com.br/noticias/2026/10/30/byd-tem-meta-de-nacionalizar-50-da-producao-ate-janeiro/138955/).

**O que fabrica (D): chicotes e conectores de alta tensão** para carros elétricos. Corte e crimpagem automatizados, células robotizadas, teste elétrico de 100% das peças e inspeção por câmera.

**Quem é (D): Condutta Comp.**

| Item | Ficha |
|---|---|
| História | Fundada em 1998, fazia chicotes para carros a combustão. Entre 2027 e 2030 migrou para alta tensão |
| Local | Polo Industrial de Camaçari (BA), perto da BYD |
| Pessoas | Cerca de 200 em 2026, quase todas na montagem manual. 210 em 2035, produzindo cerca de 3 vezes mais. Cresceu sem demitir |
| Faturamento | Cerca de R$ 180 mi por ano em 2035, em reais de 2026 (cerca de R$ 60 mi em 2026) |
| Clientes | Aurora Motors e Vento EV (fictícias) |
| Fornecedor citado | Cabos do Recôncavo (fictício) |
| Dona | Marina Costa, filha do fundador; assumiu em 2028 e liderou a migração |

**Conferência dos números (05/12):** 210 pessoas está na faixa de média indústria (100 a 499) 🟡 [DIEESE/Sebrae](https://www.dieese.org.br/anuario/2011/anuarioSebrae10-11/15.html); R$ 180 mi está na faixa "Média Empresa II" do BNDES 🟢 [BNDES](https://www.bndes.gov.br/wps/portal/site/home/financiamento/guia/porte-de-empresa); cerca de R$ 860 mil por pessoa em 2035, perto da média das autopeças em 2025 (cerca de R$ 900 mil) 🟡 [AutoData](https://www.autodata.com.br/noticias/2025/10/20/sindipecas-estima-crescimento-de-3-para-o-ano-que-vem/95608/). **Limites:** o número por pessoa é do setor inteiro, não de chicotes; antes de publicar, consultar o nome "Condutta" no INPI.

**As pessoas na rede (D, 05/12):**

| Pessoa | Papel | Como entra na rede |
|---|---|---|
| **Marina Costa** | Dona | Aprova o que sai dos limites e decide expansão e autonomia, por Actions |
| **Diego** | Supervisor de produção (H) | Ajusta níveis de automação e pode desfazer agendamentos |
| **Joana** | Operadora de célula robotizada (célula 19) | É avisada do retrabalho e pode desfazer |
| **Rafael** | Técnico em mecatrônica | Recebe o trabalho com o histórico da máquina |
| **Lúcia** | PCP e compras | Fecha o plano do dia seguinte e é avisada das compras e das datas |

- **O princípio (H):** robôs e agentes seguem o jidoka do Sistema Toyota: resolvem sozinhos e chamam uma pessoa (andon) quando algo sai das regras. Vocabulário em [research/vocabulario-rede.md](../research/vocabulario-rede.md).

**O que a rede pode decidir sozinha (D, 05/12):**

| Nível | Nome | Como funciona |
|---|---|---|
| 1 | Informs | A rede mostra a situação. A pessoa decide e executa |
| 2 | Proposes and waits | A rede propõe e acende o andon. A pessoa aprova ou recusa |
| 3 | Acts and tells | A rede age e avisa. A pessoa pode desfazer |
| 4 | Acts within limits | A rede age sozinha e só chama alguém se sair dos limites |

| Decisão na Condutta | Agente | Nível inicial | Por mês |
|---|---|---|---|
| Reordenar a sequência numa célula | Production | 4 | 5.300 |
| Mandar uma peça para retrabalho | Quality | 3 | 830 |
| Comprar estoque até R$ 20 mil | Supply | 3 | 420 |
| Agendar manutenção numa janela livre | Maintenance | 3 | 310 |
| Mudar uma data prometida a uma montadora | Delivery | 2 | 22 |
| Mudar um parâmetro de qualidade ou de processo | Quality | 1 | 6 |
| Parada de segurança de uma máquina | — | Fora da rede, sempre local (NR-12) | — |

- **O princípio:** o que é operacional e se desfaz fácil sobe de nível; o que mexe com cliente, qualidade ou dinheiro fica com uma pessoa.

**Arquitetura em camadas (H, segue o padrão ISA-95):**

| Camada | Tempo | O que acontece | A rede entra? |
|---|---|---|---|
| Controle e segurança da máquina | milissegundos | O robô se move, a máquina para se alguém entra na área (NR-12, ISO 10218) | **Não.** Fica local |
| Coordenação da produção | segundos a minutos | Robôs, veículos e agentes decidem a ordem e se replanejam | **Sim.** É o centro |
| Negócio | horas a dias | Pedidos, compras, financeiro, decisões da dona | **Sim.** Liga fábrica e escritório |

- **O estado da fábrica:** um estado único e em tempo real (Unified Namespace, por MQTT ou OPC UA). As máquinas antigas entram por tradutores.
- **O que a nossa empresa acrescenta (H):** o motivo de cada decisão, as permissões e quem pode decidir o quê, em cima desse estado.

### 3.6 Rendimento: as métricas (D, 05/12)
| Andar | Métrica | Na página (outubro, ilustrativo) |
|---|---|---|
| Empresa | **Lucro adicional do mês** | R$ 842 mil |
| Processo | **OEE da célula** | 77,2% (era 64,0%); 85% é a referência de classe mundial |
| Processo | **PPM** na montadora | 50 (era 180) |
| Processo | **OTIF** | 93% (era 81%) |
| Processo | **Paradas não planejadas** | 6,5 h por mês (eram 31 h) |
| Modelo | **Decisões sozinha** e **% desfeitas** | 6.860 decisões, 25 desfeitas |
| Modelo | **Rendimento de cada agente** | Ex.: trocas por célula por dia, de 18 para 7 |

**Os modelos (ilustrativos), um por agente, todos da "Base v14" ajustada para a Condutta e rodando na fábrica:** Sequencer 3B (Production), Inspect 7B (Quality), Wear 4B (Maintenance), Stock 3B (Supply), Promise 8B (Delivery).

**Regra do lucro adicional (D, 05/12):**
- **Linha de base:** média das 8 semanas anteriores à instalação, com o mesmo tipo de pedido.
- **Descontos:** a variação de volume de pedidos e de preço do cobre e do alumínio.
- **Transparência:** ao lado de cada número, de onde ele vem ("how we calculate").

### 3.7 O workflow: o ciclo de cinco passos (D, 05/12)
| Passo | O que acontece | Na troca do aplicador do C-4 |
|---|---|---|
| 1. Perceber | Tudo vira um evento no estado da fábrica | 09:40, o sensor de força mostra o aplicador a 92% da vida útil |
| 2. Entender | O agente dono daquela informação lê o evento com o contexto | Maintenance vê a janela do almoço livre e um aplicador em estoque |
| 3. Decidir | Decide dentro do nível; se sair do limite, chama uma pessoa | Nível 3: marca a troca para as 12h |
| 4. Agir | A ordem vai para o robô, o sistema ou a pessoa | Rafael recebe o trabalho; Production fecha o lote às 11:55 |
| 5. Aprender | O resultado volta ao contexto; às 23h, um relatório sem dados passa pelo Revy | Troca feita em 14 min; a lição chega à biblioteca de modelos |

- **Horizontal:** os agentes não conversam em cadeia nem têm chefe. Todos leem e escrevem no mesmo contexto (arquitetura de quadro-negro, *blackboard*).
- **Cinco agentes, cada um dono de um tipo de informação:** Production (sequência e células), Quality (testes e retrabalho), Maintenance (saúde das máquinas), Supply (estoque e compras), Delivery (pedidos e prazos).

### 3.8 Idioma e tom (D, 05/12)
- **Idioma: inglês.** Nas palavras do usuário: "Está explicitado que o trabalho deve ser feito inteiramente em inglês."
- **Termos brasileiros** com a explicação em inglês na primeira vez. Valores em reais, com o equivalente em dólares na primeira vez (H).
- **Tom:** direto e concreto. Abertura em primeira pessoa; a plataforma fala como um produto real falando com a dona. Sem jargão de IA, sem adjetivos de marketing, sem trejeitos de IA (revisão com unslop).
- Este SPEC e as pesquisas seguem em português; o que for entregue sai em inglês.

### 3.9 Interações (D, 05/12)
| Onde | Interação | O que prova |
|---|---|---|
| Actions | Aprovar ou recusar a compra de cabo, a mudança de autonomia e a expansão; desfazer | A dona decide o que importa; a rede faz o resto |
| Data | Clicar num ganho e ver de onde ele vem, com linha de base e descontos | Os números não são mágicos |
| Plant network | Aproximar uma área, abrir o workflow de uma área ou máquina, resolver um ponto de atenção | Onde cada agente entra e onde uma pessoa ainda é necessária |
| Agents | Abrir o log ao vivo de um agente, completo ou filtrado por máquina | "Modelos usados e o seu rendimento" (pedido original) e o controle da fábrica |
| Agents | Rever um dos cinco exemplos passo a passo pelo ciclo | Agentes e pessoas sobre o mesmo contexto |

- **Fora:** filtros, buscas, configurações e simuladores livres.

### 3.10 Publicação (D, 05/12)
- **Vercel, pelo usuário.** Nas palavras do usuário: "Vou publicar pela Vercel." **Ainda não publicada** (05/12).
- A página é estática, sem servidor nem banco de dados. É uma pasta com vários arquivos (`prototypes/aura/`), não um arquivo único; as fontes ficam na pasta, então funciona sem internet.

## 4. O que fica fora (D, 05/12)
- **"Dados dentro da empresa" e "sem equipe de IA"** ficam na abertura, não no painel. Nas palavras do usuário: "Isso já é a tese central, isso não precisa ser mostrado a todo tempo."
- **A ruptura** ("A terça-feira em que o isolamento falhou") saiu. A página mostra um dia comum.
- **O modelo de cobrança (SPEC §6):** retirado para ser repensado. A página não mostra quanto a dona paga.
- **As visões por perfil** (supervisor, operador, técnico, PCP).

## 5. Ligações com o SPEC da empresa
- **O novo modelo de engenheiros (D, 05/12, nas respostas aprovadas no Codex):** a empresa ainda usa engenheiros, mas o software reaproveita modelos da biblioteca entre fábricas, e a equipe só trata o que o software ainda não viu. A métrica do negócio é **horas de engenharia por instalação**, caindo de cliente em cliente. Isso substitui "sem engenheiros no local" e "pouco auxílio humano" do [SPEC.md](../SPEC.md) §4 e §5.
- **"Base única" passa a ser "shared model library"** no texto da página.
- **Etapa 4, o que a IA pode decidir (SPEC §5):** a tabela de autonomia e a ação "level 3 → 4" em Actions são essa etapa acontecendo de forma contínua.
- **Etapa 6 e o Revy (SPEC §5):** em cada exemplo, a lição sai às 23h, sem dados da Condutta, passa pelo Revy e chega à biblioteca. A dona pode ler tudo o que o Revy liberou.
- **Expandir para mais processos:** a ação "pagamento de fornecedores" usa um modelo que já roda em 3 fábricas, o que mostra a biblioteca crescendo.

## 5b. Matriz de rastreio: o briefing contra a página (05/12)
| O briefing pede | Onde está na página | Situação |
|---|---|---|
| **Para quem é** | Abertura (caps. 2, 3 e 7) e a plataforma da Condutta | Coberto |
| **Como resolve** | Actions, Data, Agents e Plant network | Coberto |
| **O que torna possível em 2035** | Abertura, caps. 2 e 4, com a tabela de sinais | Coberto no texto da Trajetória; falta levar para a `aura` |
| **Originalidade** | A rede horizontal que liga fábrica e escritório, dentro da fábrica, com a biblioteca de modelos e o Revy | **Parcial:** a página não diz o que a diferencia da Tulip, da Tractian e do Industrial Copilot da Siemens |
| **Cuidado** | Números conferidos, "how we calculate", segurança fora da rede, cresceu sem demitir, cap. 8 (como conferi o case) | **Parcial:** os números do dia são ilustrativos; os efeitos de segunda ordem (gestão média, jovens) e os riscos do SPEC §7 não aparecem |
| **Uso de IA** | Janela "How we built this with AI" e cap. 8 | Coberto; conferir se a janela cita o Codex, as skills e as sessões paralelas |
| **Modelo de negócio** (não obrigatório) | Nenhum | Fora por decisão |

## 6. Decisões em aberto e pendências
- [x] Estrutura: abertura por rolagem + Actions, Data, Agents e Plant network (§3)
- [x] Storytelling: Trajetória, em primeira pessoa, sobre o case e a empresa do Joel (§3.1)
- [x] Título do capítulo 4: "Why 2035" (§3.1)
- [x] Sem ruptura: um dia comum (§3, §4)
- [x] Planta 3D com áreas, máquinas, workflow, logs ao vivo e pontos de atenção (§3.4)
- [x] Novo modelo: horas de engenharia por instalação (§5)
- [x] Publicação: Vercel, pelo usuário (§3.10)
- [ ] **Levar o texto e o layout da Trajetória para a `aura`** (hoje ela mostra `D.storyA`)
- [ ] **Portas do capítulo Enter:** hoje são Actions, Data e "Operation"; a tela se chama Agents e falta a Plant network
- [ ] Conferir se o design system novo (referências pedidas no Codex) está aplicado em todas as telas
- [ ] Uma frase sobre o que diferencia a empresa de Tulip, Tractian e Siemens
- [ ] Riscos e efeitos de segunda ordem na abertura (SPEC §7)
- [ ] Publicar na Vercel
