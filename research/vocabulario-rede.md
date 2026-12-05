# Vocabulário da rede: termos reais da indústria (05/12/2026)

Feito com a skill `/reframe` para trocar nomes inventados por termos usados na indústria. Apoio à §3.4 do [SPEC da página](../docs/SPEC-pagina.md). Todos os links foram abertos e conferidos em 05/12, exceto onde está marcado.

## Termos, do que mais muda o que construímos ao que menos muda

| # | Termo | O que é | O que nomeia na nossa ideia | Fonte conferida |
|---|---|---|---|---|
| 1 | **Jidoka (autonomação)** | Do Sistema Toyota: a máquina detecta a anomalia e para sozinha, e a pessoa resolve. "Automação com toque humano" | Robôs e agentes resolvem sozinhos e chamam uma pessoa quando algo sai das regras | [Toyota](https://global.toyota/en/company/vision-and-philosophy/production-system/) |
| 2 | **Andon** | Painel ou sinal que acende quando há anomalia, para chamar o responsável | O chamado que a rede faz a uma pessoa | [Toyota](https://global.toyota/en/company/vision-and-philosophy/production-system/) |
| 3 | **Assistência remota ("conselho, não controle")** | Na Waymo, pessoas respondem perguntas do carro autônomo, mas não dirigem. O carro pode aceitar ou recusar o conselho | O papel de quem atende a rede: orienta, não pilota o robô. Mantém a segurança local | [Waymo, fev/2026](https://waymo.com/blog/shorts/advice-not-control-the-role-of-remote-assistance/) |
| 4 | **Níveis de automação** | Escala de quanto uma máquina decide sozinha, do manual ao automático, separada por etapa (perceber, analisar, decidir, agir) | "Até onde vai a autonomia" no painel do dono | Parasuraman, Sheridan e Wickens, *A model for types and levels of human interaction with automation*, IEEE, 2000. **Link não conferido** (dblp e IEEE bloquearam o acesso automático) |
| 5 | **ISA-95 e MOM/MES (nível 3)** | Padrão que divide a fábrica em níveis. O nível 3 é a gestão das operações de manufatura (MOM), onde fica o MES | A camada de coordenação, onde a rede vive | [Siemens](https://www.siemens.com/en-us/technology/isa-95-framework-layers/) |
| 6 | **Unified Namespace** | Uma visão única, estruturada e por eventos de toda a operação | O estado da fábrica que todos leem e escrevem | [HiveMQ, jul/2026](https://www.hivemq.com/blog/the-business-case-for-an-agent-ready-unified-namespace-in-industrial-ai/) |
| 7 | **Célula robotizada** | Sistema de automação com um ou mais robôs industriais | A unidade da fábrica intermediária | [Universal Robots](https://www.universal-robots.com/br/blog/celula-robotizada-o-que-e-e-beneficios-do-seu-uso-no-processo-industrial/) |
| 8 | **PCP (Planejamento e Controle da Produção)** | O setor que planeja, programa e controla a produção. Cargo: analista de PCP | Quem liga o escritório ao chão de fábrica | [Vagas.com, cargo "Analista de PCP"](https://www.vagas.com.br/mapa-de-carreiras/cargos/analista-de-pcp) (a página usa o cargo, mas não escreve o nome por extenso) |
| 9 | **Técnico em mecatrônica** | Projeta, constrói e repara equipamentos automatizados, incluindo sistemas robóticos | Quem mantém o parque misturado de robôs e máquinas | [Portal da Indústria](https://noticias.portaldaindustria.com.br/noticias/educacao/vagas-em-automacao-e-mecatronica-vao-crescer-quase-50-nos-proximos-4-anos/) |
| 10 | **Indústria 5.0** | Proposta da Comissão Europeia: indústria centrada no ser humano, sustentável e resiliente, com IA que apoia o trabalhador | O nome do movimento em que a ideia se encaixa | [Comissão Europeia](https://research-and-innovation.ec.europa.eu/research-area/industrial-research-and-innovation/industry-50_en) |

## Áreas vizinhas que resolveram o mesmo problema

**Sistema Toyota de Produção (lean)**
- **O que vem junto:** máquina que para sozinha, chamado por andon, a pessoa resolve a causa e não só o sintoma.
- **Onde a analogia quebra:** na Toyota, o andon é local, na linha. Na rede, o chamado chega à pessoa certa com o contexto inteiro (o pedido, o motivo, o que os outros robôs já fizeram), e a resposta dela volta para a rede.
- **Termos que voltam:** jidoka, andon, causa raiz.

**Carros autônomos (Waymo)**
- **O que vem junto:** o robô resolve a maioria dos casos sozinho e pede conselho a uma pessoa só nos ambíguos. Na Waymo, cerca de 70 pessoas atendem mais de 3.000 carros (dado atribuído à empresa em resultados de busca de 2026, **a conferir**).
- **Onde a analogia quebra:** cada carro age sozinho. Os robôs de uma fábrica dependem uns dos outros, então uma resposta muda o plano de vários ao mesmo tempo.
- **Termos que voltam:** assistência remota, "conselho, não controle".

## O que não foi mencionado e importa
- **Responsabilidade:** quando a rede decide e algo dá errado, quem responde? A NR-12 cobra o empregador pela segurança das máquinas.
- **Formação:** quem vira operador de célula robotizada precisa ser formado. O Mapa do Trabalho Industrial 2025-2027 estima cerca de 14 milhões de trabalhadores a formar ou qualificar (citado em artigo de opinião, **a conferir**). Isso conversa com o efeito sobre os jovens (SPEC §7).
- **Proporção de pessoas por robô:** a Waymo dá uma referência de escala. A página pode mostrar quantas pessoas atendem quantos robôs.

## A descrição, reescrita com os termos
Em 2035, a média indústria trabalha com **células robotizadas**, veículos autônomos e máquinas antigas com sensores, todos ligados a um **Unified Namespace**. A nossa rede fica no **nível 3 do ISA-95**, onde fica a gestão das operações (MOM). Em cima do estado da fábrica, ela acrescenta o motivo de cada decisão e quem pode decidir o quê. Robôs e agentes funcionam pelo princípio do **jidoka**: resolvem sozinhos e, quando algo sai das regras, acendem um **andon** na rede. A pessoa certa recebe o chamado com o contexto inteiro e responde como na **assistência remota**: dá o conselho, não pilota. O **supervisor de produção** e o dono ajustam os **níveis de automação** de cada célula. O **analista de PCP** e o comercial veem o chão de fábrica em tempo real. É a **Indústria 5.0** levada para a média indústria brasileira.
