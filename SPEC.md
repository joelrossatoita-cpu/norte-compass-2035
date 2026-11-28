# SPEC — Empresa de 2035 (Norte Compass)

**Status:** rascunho 0.2 · recorte escolhido, produto em definição
**Prazo de entrega:** sexta, 04/12/2026, 23:59 (Brasília)
**Case completo:** [case/briefing.md](case/briefing.md) · **Análise:** [docs/analise-do-case.md](docs/analise-do-case.md)
**Pesquisa de apoio:** [research/seguranca-agentes.md](research/seguranca-agentes.md) · [research/antivirus-agentes-brasil.md](research/antivirus-agentes-brasil.md)

Legenda: 🟢 fonte primária · 🟡 secundária confiável · 🔴 fraca ou a conferir · **(H)** = hipótese nossa, ainda não verificada · **(D)** = decisão tomada

---

## 0. As quatro decisões (27/11)
1. **(D)** O produto segue o modelo de antivírus: proteção por assinatura para quem usa agentes no dia a dia e não sabe se proteger.
2. **(D)** A empresa **previne** (protege o agente antes do erro) e **repara** (seguro que devolve o dinheiro quando algo passa).
3. **(D)** Foco no **Brasil**: mercado grande, sem produto especializado e com o problema em escala.
4. **(D)** Cenário de 2035: as pessoas usam **agentes próprios** em situações comuns, para comprar, vender e pagar com Pix.
5. ~~**(D)** A pessoa paga direto (B2C).~~ **Substituída pela decisão 8.**
6. **(D)** **Persona principal: quem vende.** A pessoa que deixa o agente atender, negociar e receber por Pix.
7. **(D, 27/11) Foco da startup: a segurança das transações feitas por agentes.** O alvo é o momento em que o dinheiro e o produto trocam de mão entre agentes, e não a proteção geral do agente (navegação, arquivos, dados). O modelo "antivírus + seguro" continua, aplicado à transação.
8. **(D, 27/11) No começo, a venda é para negócios (B2B).** Quem paga é o negócio que vende.
9. **(D, 27/11) A empresa controla as etapas iniciais da transação:**
   - **Etapa 1, checar quem é o agente do outro lado.** Defende o consumidor e tira do vendedor o risco do que o próprio agente dele faz e dos golpes.
   - **Etapa 2, confirmar que o pagamento é real.** Protege o vendedor diretamente contra fraude.
   - As etapas 3 (autorização), 4 (prova) e 5 (reembolso) ficam fora por enquanto. Concorrência e leitura em [research/transacoes-agentes.md](research/transacoes-agentes.md).
10. **(D, 27/11) Lente de trabalho: o cenário de 2035, não o mercado de hoje.** Premissa: a maior parte das transações é feita por agentes, sem humano olhando, e a segurança precisa ser inteligente (aprender com a rede, se adaptar sozinha, agir em milissegundos). Os dados de 2026 servem só como sinais. O cenário está em [research/cenario-2035-transacoes.md](research/cenario-2035-transacoes.md).
11. **(D, 27/11) O coração da inteligência é uma rede de reputação compartilhada.** Cada vendedor protegido é sensor e beneficiário. A reputação fica no que é caro de trocar (quem responde pelo agente, contas, roteiro de conversa, origem técnica, histórico bom), não no agente em si. Detalhes, ataques à rede e perguntas em aberto estão no cenário, §9.
12. **(D, 27/11) A rede é fechada.** A empresa é dona da rede, e só os clientes dela consultam. Motivo do usuário: uma rede aberta deixa à mostra como ela decide, e pessoas mal-intencionadas usariam isso para criar golpes novos que passem pelos filtros. Consequências registradas no cenário, §9.8.

## 1. Problema
Em 2035 o agente pessoal faz compras, responde vendedores, negocia e paga por Pix em nome da pessoa **(H, cenário da decisão 4)**. Ele pode ser enganado de jeitos que a pessoa não vê:
- **Sequestro de objetivo:** uma página, mensagem ou anúncio traz instruções escondidas e o agente passa a obedecer ao golpista. Em teste do NIST/CAISI, os 13 modelos de ponta avaliados foram sequestrados 🟢 (ver [seguranca-agentes.md](research/seguranca-agentes.md) §3). É o risco nº 1 da lista OWASP de aplicações com agentes (ASI01) 🟢.
- **Ferramenta envenenada:** o agente instala uma "habilidade" ou ferramenta (MCP) que rouba dados ou desvia pagamentos 🟢 (CVEs documentadas, §3).
- **Agente golpista do outro lado:** o agente da "loja" no WhatsApp é, na verdade, de um golpista, e convence o agente da pessoa a pagar **(H)**.
- **Pix irreversível:** o dinheiro sai na hora e quase nunca volta. A cada R$ 100 perdidos em golpe no Pix, as instituições devolvem R$ 8,90 🟡 [O Povo+](https://mais.opovo.com.br/reportagens-especiais/2026/07/24/a-cada-rs-100-em-golpes-no-pix-instituicoes-devolvem-apenas-rs-890.html). 9 em cada 10 pedidos de devolução foram negados no início de 2026 🟡 [SBT News](https://sbtnews.sbt.com.br/noticia/brasil/golpe-no-pix-9-em-cada-10-reembolsos-sao-negados).
- **Ninguém responde:** pelo STJ, o banco não paga quando a transação "combina com o perfil" do cliente 🟢 [STJ](https://www.stj.jus.br/sites/portalp/Paginas/Comunicacao/Noticias/2026/15072026-Sem-transacoes-incompativeis-com-perfil-de-cliente--banco-nao-responde-por-golpe-da-falsa-central.aspx). Um Pix feito pelo agente autorizado da própria pessoa tende a cair nesse caso **(H)**. O fornecedor do agente também não garante nada hoje **(H, a verificar nos termos de uso)**.

**Em uma frase:** o golpe muda de alvo, da pessoa para o agente dela, e a pessoa continua pagando a conta.

**Recorte pela decisão 7:** de tudo acima, o que importa é o que acontece na transação: com quem o agente está negociando, se o pagamento é real, se o agente tinha autorização para aquele valor e quem devolve o dinheiro se der errado. Para quem vende, o golpe clássico de hoje já é na transação: comprovante falso e Pix agendado e cancelado. 64% dos varejistas conheciam esse golpe em 2023 🟡 (Pesquisa Cielo, citada no [blog da Cielo](https://blog.cielo.com.br/produtos-e-servicos/golpe-pix-agendado/)).

## 2. Por que 2035
O que torna a empresa impossível em 2026 e possível em 2035:

| Condição | Em 2026 | Em 2035 (H) | Sinal |
|---|---|---|---|
| Agentes pessoais comuns | 10–20 mi de usuários semanais de agentes da OpenAI, ~2% do ChatGPT 🟡 | Maioria dos brasileiros conectados tem um agente que paga | Gartner: ≥15% das decisões diárias de trabalho por agentes em 2028 🟡 |
| Pix pago por agente | Primeiro MCP de pagamentos no Pix (Iniciador) 🟡 | Pix por agente é rotina, com regra do BC | Febraban Tech lista as lacunas: identificação, limites, consentimento, responsabilidade 🟡 |
| Venda por agente no WhatsApp | WhatsApp Business AI (fev/2026), Meta Business Agent (jun/2026) 🟡 | Conversa de venda agente-agente é comum | — |
| Identidade de agente (KYA) | Skyfire, Persona, Experian, Okta em estágio inicial 🟡 | Todo agente tem identidade verificável | AP2 e Verifiable Intent doados à FIDO Alliance 🟡 |
| Dados para precificar o risco | Nenhum histórico de sinistro de agente | 5–8 anos de dados de perda **(H)** | Seguro de IA já existe no B2B (Armilla, AIUC, Munich Re) 🟡 |
| Regra de responsabilidade | PL 2338/2023 parado; UE retirou a diretiva de IA 🟢 | Algum regime definido; a lacuna para o consumidor continua **(H)** | Nova diretiva de produto da UE cobre software a partir de 09/12/2026 🟢 |

**Por que não hoje:** quase ninguém usa agente para pagar, não há dados de perda para precificar o seguro e não há identidade de agente para checar o outro lado.
**Por que não é mágica:** cada peça já existe em teste em 2026; a empresa só junta essas peças para a pessoa comum.

## 3. Cliente e persona
- **Quem usa:** a pessoa comum que usa agente no celular para comprar, vender e pagar, sem conhecimento técnico. 65% dos brasileiros conectados usam só o celular 🟢 [TIC Domicílios 2025](https://www.cetic.br/media/docs/publicacoes/2/pt-br/20260511173151/tic_domicilios_2025_resumoexecutivo%20pt.pdf).
- **Quem paga:** **o negócio que vende (D, decisão 8).** _Pesquisa anterior, de quando a decisão era B2C:_ 51% dos brasileiros pretendem gastar mais com assinaturas nos próximos 5 anos 🟡 [Vindi + Opinion Box](https://monitordomercado.com.br/noticias/421610-brasileiros-pretendem-gastar-mais-com-assinaturas-nos-proximos-cinco-anos-diz-estudo/), mas antivírus de celular sempre foi gratuito no Brasil 🔴. Ver [pesquisa §10](research/antivirus-agentes-brasil.md).
- **Persona (rascunho, H):** _a definir com o usuário._ Ideias possíveis: uma vendedora autônoma que deixa o agente atender clientes e receber por Pix; um aposentado cujo agente paga contas e faz compras.

## 4. A empresa
- **Nome:** _a definir._
- **Frase de uma linha:** _a reescrever com o novo foco (decisão 7)._ A versão anterior era "O antivírus do seu agente, com seguro se algo passar."
- **Como funciona para o usuário:** _a reescrever._ Antes do novo foco, a ideia era: a pessoa conecta o agente ao serviço, que observa tudo o que o agente faz. Agora o serviço entra só nas transações.

## 5. Produto
_A definir em detalhe._ Com a decisão 7, os blocos abaixo passam a valer só dentro da transação. A linha "Prevenir" deixa de cobrir navegação e arquivos e fica restrita a checar a outra parte e o pagamento. Blocos que a pesquisa sugere (todos H):

| Bloco | O que faz | Análogo hoje |
|---|---|---|
| Prevenir | Checa páginas, mensagens, ferramentas e o agente do outro lado antes de o agente agir | Antivírus, Norton Agent Trust Hub 🟢 |
| Limitar | Regras de quanto, para quem e quando o agente pode pagar; confirmação humana fora do padrão | Limite de Pix noturno 🟢 (BC) |
| Provar | Registro do que o agente viu e fez, para contestar no banco, no MED ou na justiça | Nenhum produto ao consumidor encontrado |
| Reparar | Seguro que reembolsa a perda causada pelo agente | Norton LifeLock (até US$ 1 mi) 🟢, Nubank Pix Protegido (R$ 5 mil/ano) 🟡 |

O que é humano e o que é máquina: _a definir._

## 6. Modelo de negócio
_A definir._ Referências encontradas:
- **Assinatura de segurança ao consumidor:** Gen Digital, US$ 5,0 bi de receita, 79 mi de pagantes, margem de 61% no segmento 🟢 [Gen](https://newsroom.gendigital.com/2026-05-07-Gen-Crosses-5B-in-FY26-Revenue-with-Growth-Accelerating-to-Double-Digits).
- **Seguro dentro da assinatura:** a Norton empacota reembolso emitido por seguradora terceira 🟢 [Norton](https://us.norton.com/plans).
- **Preço de referência no Brasil:** Pix Protegido do Nubank, R$ 6,99/mês para até R$ 5 mil/ano 🟡 (conferir no app).
- **Estrutura de seguro:** a startup não carrega o risco sozinha. Precisa de seguradora parceira regulada pela SUSEP ou atuar como MGA (H). O modelo da AIUC é certificar primeiro e segurar depois 🟡.
- **Canal: venda direta à pessoa (D).** Consequências (H):
  - Modelo provável é freemium: proteção básica grátis, seguro e limites avançados no plano pago. A conversão típica de gratuito para pago em apps fica em 3–8% 🟡 [Crazy Egg](https://www.crazyegg.com/blog/free-to-paid-conversion-rate/).
  - Custo de aquisição de cliente é o maior desafio; o banco já tem o canal e vende seguro Pix no próprio app.
  - Caminho do seguro: começar com seguradora parceira e depois virar seguradora pelo sandbox da SUSEP, como Píer e 88i 🟡 [CQCS](https://cqcs.com.br/noticia/sandbox-regulatorio-da-susep-como-as-insurtechs-estao-redesenhando-o-mercado-de-seguros-no-brasil/), [Revista Apólice](https://revistaapolice.com.br/2026/03/susep-autoriza-88i-seguradora-a-operar-fora-do-sandbox/).
- TAM/SAM/SOM: _a calcular, com premissas explícitas._

## 7. Riscos e efeitos de segunda ordem
| Risco | Por que importa | Resposta possível (H) |
|---|---|---|
| Gen Digital/Norton chega ao Brasil | Já tem produto de agentes e seguro nos EUA 🟢 | Foco no que ela não cobre: celular, WhatsApp, Pix, português, golpes locais |
| Bancos embutem a proteção | Já vendem seguro Pix dentro do app 🟡 | Ser o parceiro dos bancos em vez de concorrente (decisão de canal) |
| Agente de 2035 vem de um só fornecedor que fecha o acesso | Se for fechado, não há onde se conectar **(H)** | Proteger pelo lado do pagamento (Pix, Open Finance), não pelo agente |
| Risco novo sem histórico | Difícil precificar o seguro | Começar com limite baixo, aprender com os dados da prevenção |
| Risco moral | Com seguro, a pessoa relaxa e libera mais o agente | Regras mínimas de uso para ter cobertura |
| Fraude contra o seguro | Pessoa forja um "golpe do agente" | O registro do bloco Provar serve de prova |

## 8. Formato da entrega
_A definir._ Hipótese inicial: site ao vivo datado de 2035 + modelo de negócio + história de fundação + página de processo com IA.

## 9. Uso de IA
Registro contínuo em [docs/registro-ia.md](docs/registro-ia.md).

## 10. Cronograma
| Dia | Entrega |
|---|---|
| Sex 27/11 | Análise do case, pesquisa, recorte escolhido, SPEC 0.2 |
| Sáb 28/11 | Decisões de produto (quem paga, canal, persona, nome), SPEC seções 1–5 fechadas |
| Dom 29/11 | SPEC completo (6–8), números com premissas |
| Seg 30/11 – Qua 02/12 | Construção da entrega |
| Qui 03/12 | Revisão, números, acabamento |
| Sex 04/12 | Folga para ajustes e envio (antes das 23:59) |

## 11. Decisões e perguntas em aberto
- [x] Território: **tecnologia aplicada**, focado em problemas que surgem *porque* IA e robôs deram certo. Candidatos em [research/tecnologia-territorios.md](research/tecnologia-territorios.md).
- [x] Pesquisa de sinais antes da tese: [research/sinais-2035.md](research/sinais-2035.md) (10 forças, 6 cruzamentos)
- [x] Temas abandonados em 27/11 (arquivados em [research/arquivo/](research/arquivo/)): clima, computação quântica, criptografia pós-quântica, cripto exposta ao quântico e nota de prontidão quântica.
- [x] Foco: segurança num mundo em que todos usam agentes. Dossiê em [research/seguranca-agentes.md](research/seguranca-agentes.md).
- [x] **Recorte:** antivírus + seguro para a pessoa comum que usa agente próprio no Brasil (compras, vendas, Pix). Pesquisa em [research/antivirus-agentes-brasil.md](research/antivirus-agentes-brasil.md).
- [x] ~~Quem paga: a pessoa, direto (B2C)~~ → **o negócio que vende (B2B)**
- [x] **Etapas controladas:** 1 (quem é o agente do outro lado) e 2 (o pagamento é real)
- [ ] O seguro (etapa 5) fica para depois, sai, ou entra como garantia por trás da nota de risco do pagamento (opção G do cenário)?
- [x] Coração da inteligência: **rede de reputação compartilhada**
- [x] Rede **fechada** (ativo da empresa)
- [ ] Como a rede fica útil para os primeiros vendedores (partida a frio)
- [ ] A empresa fica dentro do agente do vendedor ou entre os agentes
- [x] **Persona:** quem vende
- [x] **Foco:** segurança das transações feitas por agentes (não a proteção geral do agente)
- [x] Quais momentos da transação a empresa protege primeiro → etapas 1 e 2
- [ ] Gratuito vs. pago: o que entra em cada plano
- [ ] Persona principal
- [ ] Peso de cada bloco (prevenir, limitar, provar, reparar)
- [ ] Como se diferenciar da Gen Digital/Norton e dos seguros Pix dos bancos
- [ ] Nome da empresa
- [ ] Formato (hipótese: site ao vivo de 2035 + modelo de negócio)
- [ ] Idioma da entrega (hipótese: inglês, como o case)
- [ ] Tom (hipótese: imersivo por fora, rigoroso nos números por baixo)
