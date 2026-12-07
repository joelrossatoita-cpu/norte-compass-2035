# Ceres: IA que controla uma fábrica inteira (2035)

> Case da segunda etapa do processo seletivo **Norte Compass**: *"Invent a company for 2035. Show us how it would work."*

🔗 **Ver a entrega:** [norte-compass-2035.vercel.app](https://norte-compass-2035.vercel.app)

![Capa da página: Ceres, AI controlling an entire factory](docs/img/capa.png)

## A ideia

Em 2035, a IA de fronteira continua cara e a IA pequena fica muito barata. Grandes empresas montam IA própria com consultorias e engenheiros ao lado do cliente, como a Palantir faz hoje. **A média indústria brasileira fica de fora.**

A **Ceres** é uma fábrica de software que muda isso:

- **Base única de modelos pequenos**, um por área da indústria (produção, qualidade, manutenção, suprimentos, entregas).
- **Cada cliente recebe um produto próprio**: a Ceres adapta os modelos da base ao contexto daquela fábrica, com poucas horas de engenharia por instalação.
- **Tudo roda dentro da empresa** (in-house), do equipamento aos modelos. Os dados nunca saem.
- **A base aprende sem ver dados**: cada fábrica melhora o produto localmente e devolve só um relatório sem dados, conferido por uma IA revisora independente (o *Revy*).
- **Os funcionários trabalham horizontalizados**, sobre o mesmo contexto: a IA faz o trabalho pesado e as pessoas, o criativo e o estratégico.

## A entrega: uma página interativa

A página tem duas partes:

1. **A história do case**, em rolagem: o problema, por que só é possível em 2035 e como a Ceres funciona.
2. **A plataforma do cliente-exemplo**, a *Condutta*, fornecedora de chicotes de alta tensão para carros elétricos em Camaçari (BA). Um dia de operação é simulado ao vivo, começando às 08:00 de 6 de novembro de 2035.

| Tela | O que mostra |
|---|---|
| **Plant network** | Planta em 3D com o workflow de cada área e máquina |
| **Agents** | Os cinco modelos instalados, o que cada um faz e o log ao vivo |
| **Actions** | As poucas decisões que pedem uma pessoa |
| **Data** | O lucro adicional e de onde vem cada ganho |

A janela **"How we built this with AI"** explica, a partir de qualquer tela, como a IA foi usada no processo.

![Plataforma da Condutta: agentes instalados](docs/img/plataforma.png)

## Como a IA foi usada

O case pedia para usar IA sem limites, e o uso faz parte da avaliação. O processo foi registrado enquanto acontecia:

- **[docs/registro-ia.md](docs/registro-ia.md)**: cada uso da IA, para quê e o que mudou por causa dele.
- **[docs/jornada.md](docs/jornada.md)**: linha do tempo das decisões, separando o que eu decidi do que a IA propôs. Ela é gerada por um agente revisor externo ([.claude/agents/revisor-externo.md](.claude/agents/revisor-externo.md)) a partir das conversas (extraídas por [scripts/extrair-conversas.py](scripts/extrair-conversas.py)).
- **Pesquisa com fontes classificadas** (🟢 primária, 🟡 secundária, 🔴 fraca) em [research/](research/). Mais de 160 buscas na web.
- **Sessões paralelas** do Claude Code e do Codex para pesquisa, protótipos de design e revisão.

Ferramentas: Claude Code (Opus 5.5), Codex, WebSearch, subagentes de leitura e uma skill de design para os protótipos.

## Como cheguei à ideia

Foram oito dias e sete territórios abandonados antes da ideia final: clima, computação quântica, criptografia pós-quântica, cripto exposta ao quântico, nota de prontidão quântica, antivírus de agentes e segurança de transações entre agentes. Todos estão arquivados, com a pesquisa, em [research/arquivo/](research/arquivo/). O critério para descartar foi sempre o mesmo: **por que isso só existe em 2035, e quem ainda não está fazendo?**

## Estrutura do repositório

```
case/briefing.md        enunciado original do case
SPEC.md                 a empresa: problema, por que 2035, cliente, produto, riscos
docs/
  SPEC-pagina.md        especificação da página entregue
  analise-do-case.md    leitura do enunciado e critérios de avaliação
  registro-ia.md        registro do uso de IA
  jornada.md            linha do tempo das decisões (revisor externo)
research/               pesquisas com fontes; ideias abandonadas em arquivo/
prototypes/
  aura/                 a página final (publicada na Vercel)
  ...                   protótipos de estudo (paineis, roadmap, a-sheet, b-terminal, c-ledger)
scripts/                extração das conversas e build de versões antigas
```

## Como rodar localmente

A página é HTML, CSS e JavaScript puros, sem build.

```bash
git clone https://github.com/joelrossatoita-cpu/norte-compass-2035
cd norte-compass-2035/prototypes/aura
python -m http.server 8000
# abrir http://localhost:8000
```

O deploy na Vercel serve `prototypes/aura/` na raiz (ver [vercel.json](vercel.json)).

## O que eu aprendi

- **Pesquisar antes de propor tese.** As primeiras ideias vieram rápido e eram fracas; as boas vieram depois de mapear as forças de 2035 com fontes.
- **Corrigir o rumo da IA.** Várias decisões da [jornada](docs/jornada.md) são correções minhas: parar de olhar o mercado de hoje e pensar em 2035, cortar camadas da interface, não aceitar teses prontas.
- **Medir o que separa produto de consultoria.** A métrica central da Ceres virou *horas de engenharia por instalação*: se ela não cair, a empresa vira consultoria.

---

Feito por Joel Rossato (ITA) · dezembro de 2026
