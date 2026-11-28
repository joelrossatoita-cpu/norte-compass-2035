# Segurança das transações entre agentes: etapas 1 e 2

**Data:** 27/11/2026 · **Decisões do usuário:** vender para negócios (quem vende) no começo, e controlar as etapas iniciais da transação.

Legenda: 🟢 primária · 🟡 secundária confiável · 🔴 fraca ou a conferir · ⚠️ conferir antes da entrega · **(H)** hipótese nossa

## As cinco etapas de uma transação entre agentes
| # | Etapa | Escopo |
|---|---|---|
| 1 | Checar quem é o agente do outro lado | **Dentro** (decisão) |
| 2 | Confirmar que o pagamento é real | **Dentro** (decisão) |
| 3 | Conferir se o agente tinha autorização para aquele valor | Fora por enquanto |
| 4 | Guardar a prova do que foi combinado | Fora por enquanto |
| 5 | Devolver o dinheiro quando der errado (seguro) | Fora por enquanto, a confirmar |

**O que cada etapa faz, nas palavras do usuário:**
- **Etapa 1:** defende o consumidor. Também tira do vendedor o risco do que o próprio agente dele faz e dos golpes.
- **Etapa 2:** protege diretamente o vendedor contra fraude.

## Etapa 1: quem já faz a verificação de agentes

| Quem | O que faz | Para quem | Fonte |
|---|---|---|---|
| Visa Trusted Agent Protocol (com Cloudflare) | O agente assina cada pedido com uma chave; a loja confere se o agente é conhecido e se está navegando ou comprando | Lojas grandes, cartão | 🟢 [Visa](https://corporate.visa.com/en/sites/visa-perspectives/press-releases/visa-unveils-trusted-agent-protocol-for-ai-commerce.html), [Cloudflare](https://blog.cloudflare.com/secure-agentic-commerce/) (out/2025) |
| Mastercard Agent Pay e American Express | Usam a mesma base (Web Bot Auth) | Cartão | 🟢 [Cloudflare](https://blog.cloudflare.com/secure-agentic-commerce/) |
| Worldpay | Adota o protocolo da Visa para os lojistas dela | Lojistas da Worldpay | 🟢 [Worldpay](https://www.worldpay.com/en/news/worldpay-collaborates-visa-and-cloudflare-advance-trusted-agent) |
| Nuvei | Oferece KYA ("conheça seu agente") dentro dos pagamentos por agentes, também no Brasil | Lojistas da Nuvei | 🟢 [Nuvei](https://www.nuvei.com/br/postagens/know-your-agent-kya-agentic-commerce) |
| Beltic | Startup de fundador brasileiro no Vale do Silício; identidade e risco para a economia de agentes; levantou rodada | Global | 🟡 [Brazil Journal](https://braziljournal.com/know-your-agent-uma-startup-para-verificar-a-identidade-dos-bots) ⚠️ valor e data não confirmados |
| Skyfire, Persona, Experian, Okta | KYA em estágio inicial | EUA, empresas | 🟡 ver [seguranca-agentes.md](seguranca-agentes.md) |

**No Brasil:**
- A Visa fez as primeiras compras feitas só por agentes no país, em mar/2026, com cartões do Banco do Brasil e do Santander. 🟡 [IstoÉ Dinheiro](https://istoedinheiro.com.br/agentes-de-ia-ja-fazem-compras-no-brasil-e-aceleram-corrida-tecnologica-das-bandeiras)
- O piloto da Mastercard está previsto para o fim de 2026. 🟡 [Finsiders](https://finsidersbrasil.com.br/noticias-sobre-fintechs/pagamentos-agenticos-avancam-no-brasil-e-atraem-bancos-bandeiras-e-fintechs/)
- O Brasil não tem regra de responsabilidade para transações feitas por IA. 🟡 mesma fonte

**Leitura:** a verificação de agentes está sendo construída por bandeiras e adquirentes **para cartão e para lojas grandes**. Ninguém encontrado faz isso para **Pix** e para o **pequeno vendedor no WhatsApp** (H). O risco é que a Meta ou o próprio Pix (BC) embutam a identidade do agente na plataforma.

## Etapa 2: quem já confirma o pagamento

| Quem | O que faz | Fonte |
|---|---|---|
| API de Pagamentos do WhatsApp (Meta) | Cobrança Pix dentro da conversa, com o status do pagamento enviado ao negócio automaticamente | 🟢 [Meta for Developers](https://developers.facebook.com/documentation/business-messaging/whatsapp/payments/payments-br/overview) |
| Provedores de pagamento (Mercado Pago, Asaas, Stone, Cielo) | Confirmam o Pix direto na conta, sem depender do print | 🟡 [Mercado Pago](https://www.mercadopago.com.br/blog/ia-atendimento-whatsapp-automatize-pedidos), [Stone](https://conteudo.stone.com.br/pix-falso/) |
| ValidaPix (startup do Pará) | Solução contra golpe do Pix no varejo | 🟡 [Startups.com.br](https://startups.com.br/alem-da-faria-lima/validapix-startup-do-para-cria-solucao-para-evitar-golpes-com-pix-no-varejo/) ⚠️ ler detalhes |
| SocialHub e similares | Conferem o pagamento automaticamente no atendimento pelo WhatsApp | 🔴 conteúdo comercial ([SocialHub](https://www.socialhub.pro/blog/conciliacao-automatica-pagamento-whatsapp/)) |

**Leitura:**
- Para quem já recebe por um provedor integrado, "o Pix caiu?" está resolvido hoje. A confirmação vem da conta, não do comprovante.
- O golpe do comprovante falso sobrevive onde o vendedor recebe na chave Pix pessoal e confere no olho. É o caso de boa parte dos MEIs (H, a medir).
- Em 2035, com agentes dos dois lados, a fraude de pagamento muda de forma (H): agente comprador que paga com dinheiro de golpe (que depois volta pelo MED e tira o dinheiro do vendedor), agente que manipula o agente vendedor para liberar o produto antes do pagamento, e "pagamento" feito com instrução escondida.
- Ou seja, a etapa 2 de 2035 não é "o Pix caiu?", e sim **"esse dinheiro vai ficar comigo?"** (H).

## Pontos de atenção para o SPEC
1. **O seguro saiu do escopo inicial?** "Reparar" é a etapa 5. Se a empresa controla só 1 e 2, a decisão 2 ("previne e fornece seguro") precisa ser revista ou mantida como fase seguinte.
2. **A decisão 5 mudou.** Antes era "a pessoa paga direto". Agora o cliente pagante é o negócio que vende (B2B; no começo, pequenos negócios e MEIs).
3. **Os concorrentes da etapa 1 são grandes** (Visa, Mastercard, Cloudflare). O espaço em aberto é Pix e WhatsApp.
4. **A etapa 2 de hoje está quase resolvida** para quem tem integração. O valor está na versão de 2035 da etapa 2.
