# Pesquisa: a visão do funcionário (05/12/2026)

Apoio à §3.3 do [SPEC da página](../docs/SPEC-pagina.md). Legenda: 🟢 fonte primária · 🟡 secundária confiável · 🔴 fraca ou a conferir.

## 1. O que já existe em 2026

A ideia de "contexto da empresa" para quem trabalha na fábrica **já existe em 2026**. Os concorrentes estão divididos em dois lados: os que atendem o chão de fábrica e os que atendem o escritório.

| Produto | Lado | O que faz em 2026 | Fonte |
|---|---|---|---|
| **Tulip** | Chão de fábrica | Plataforma de operações da linha de frente com agentes de IA configuráveis que agem na fábrica. Liga dados de máquina, contexto do operador, fluxos de trabalho e registro de auditoria. Levantou US$ 120 mi (série D, jan/2026). Mais de 1.000 fábricas em 45 países (2025). | 🟢 [Tulip, agentes](https://tulip.co/press/tulip-unveils-composable-ai-agents-at-operations-calling/) · 🟡 [ARC](https://www.arcweb.com/node/164321) · 🟢 [Tulip, série D](https://tulip.co/press/tulip-secures-120m-series-d/) |
| **Augmentir** | Chão de fábrica | Assistente Augie com um "sistema de contexto" a partir dos dados do trabalho em execução, instruções de trabalho personalizadas e agentes autônomos. Líder no radar de *connected worker* da Frost & Sullivan (jan/2026). | 🟡 [Verdantix](https://research.verdantix.com/insights/report/augmentir-transforms-frontline-operations-with-ai-native-connected-worker-solution) · 🟢 [Augmentir](https://www.augmentir.com/news) |
| **Glean** | Escritório | Grafo de conhecimento da empresa (pessoas, projetos, documentos) com permissões embutidas, que alimenta agentes. Receita recorrente de US$ 200 mi. | 🟢 [Glean](https://www.glean.com/product/enterprise-graph) · 🟡 [Futurum](https://futurumgroup.com/insights/glean-doubles-arr-to-200m-can-its-knowledge-graph-beat-copilot/) |
| **Microsoft (Frontline Agent, Copilot)** | Escritório, chegando ao chão | Assistente para a linha de frente: resumo para quem chega no turno, itens pendentes e rascunho da passagem de turno a partir das conversas no Teams. | 🟢 [Microsoft Tech Community](https://techcommunity.microsoft.com/t5/microsoft-teams-blog/frontline-agent-an-out-of-the-box-ai-assistant-for-every/ba-p/4492837) · 🟢 [Microsoft, cenário de fábrica](https://adoption.microsoft.com/en-us/scenario-library/manufacturing/simplify-tasks-for-plant-employees/) |

**Consequência para a página (H):** "um agente que conhece o contexto da empresa e conversa com o funcionário" não basta como diferencial. A banca pode conhecer a Tulip ou o Copilot. O diferencial tem que vir do que esses produtos não fazem:
1. **Juntar os dois lados.** O mesmo contexto liga o chão de fábrica a compras, vendas e financeiro. A Tulip e a Augmentir ficam no chão; a Glean e a Microsoft ficam no escritório.
2. **Rodar tudo dentro da empresa**, com modelos pequenos da base (SPEC §4). Todos os produtos acima rodam na nuvem do fornecedor.
3. **Ser montado pela fábrica, sem equipe** (SPEC §4 e §5). Tulip e Augmentir são plataformas que o cliente configura.
4. **Fazer o contexto ir nos dois sentidos, com o motivo de cada decisão.** O funcionário recebe, mas também contesta e registra. Isso volta para a melhoria dentro do cliente (etapa 6).
5. **Atender a média indústria brasileira**, em português e com os processos dela.

## 2. A passagem de turno: onde o contexto se perde hoje

- O estado dos equipamentos muitas vezes não chega ao turno seguinte, e a qualidade da passagem depende de quem a faz 🔴 [Tractian, blog de fornecedor](https://tractian.com/blog/cmms-troca-de-turnos-na-industria).
- Muitas fábricas acham que têm passagem de turno só porque os supervisores conversam 🔴 [SG Systems, fornecedor](https://sgsystemsglobal.com/pt/?p=131897).
- O tempo da passagem de serviço aparece como fator crítico para desvios operacionais em unidades industriais 🟡 [SEGeT, 2005](https://www.aedb.br/seget/arquivos/artigos05/374_Artigo%20para%20o%20II%20SEGET.pdf).
- A Microsoft já ataca esse momento com resumo de turno gerado das conversas do Teams 🟢 (acima). Ou seja, a passagem de turno é um momento real e reconhecido, mas sozinha não é original.

## 3. Papéis (CBO)

- Não consegui conferir as descrições no portal oficial da CBO (MTE). Os sites encontrados são de terceiros 🔴. Exemplo: a família 7842, alimentadores de linha de produção, tem como tarefas conferir a ordem de trabalho, colocar matéria-prima na máquina, iniciar a produção e fazer testes operacionais 🔴 [VRI Consulting](https://www.vriconsulting.com.br/trabalhista/ocupacao.php?cbo=784205).
- **A fazer, se der tempo:** conferir no portal da CBO os códigos dos papéis escolhidos.
