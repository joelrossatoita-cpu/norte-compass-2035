# Cenário 2035: transações feitas por agentes

**Data:** 27/11/2026 · **Premissa assumida (decisão do usuário):** em 2035, a maior parte das transações é feita por agentes de forma automática. A empresa garante a segurança dessas transações de forma inteligente, começando pelas etapas 1 (quem está do outro lado) e 2 (o pagamento é real).

Este documento parte do futuro, não de hoje. Tudo aqui é cenário **(H)**. Os dados de 2026 só aparecem no fim, como sinais de que o caminho existe.

---

## 1. Como é o mundo em 2035

- **As pessoas e os negócios dão objetivos, não cliques.** "Repõe o estoque de farinha quando baixar de 20 kg, até R$ 4/kg." "Vende os bolos de hoje até as 18h, sem desconto acima de 10%." O agente cuida do resto.
- **A maioria das transações é de agente para agente.** O agente da padaria negocia com o agente do moinho; o agente da cliente compra do agente da padaria. Nenhum humano lê a conversa.
- **Tudo acontece em velocidade de máquina.** Um pequeno vendedor tem um agente aberto 24 horas, que atende centenas de agentes compradores ao mesmo tempo e fecha uma venda em segundos.
- **O dinheiro é instantâneo.** Pix (ou o que ele virar) é o trilho padrão, e o agente paga e recebe sozinho dentro dos limites que o dono deu.
- **Criar um agente custa quase nada.** Qualquer pessoa, empresa ou golpista sobe mil agentes em minutos.

## 2. Uma transação em 2035, passo a passo

> 14h03. O agente de um comprador chega ao agente da **Doceria da Ana** (MEI, Belém) e pede 40 brigadeiros para amanhã.
> 14h03min01s. Os dois agentes negociam preço, entrega e pagamento.
> 14h03min04s. O comprador paga por Pix.
> 14h03min05s. O agente da Ana confirma o pedido e reserva a produção.
> Ana fica sabendo no fim do dia, pelo resumo.

Em cinco segundos, o agente da Ana tomou duas decisões que hoje uma pessoa tomaria olhando: **"posso confiar em quem está pedindo?"** (etapa 1) e **"esse dinheiro é bom?"** (etapa 2). Não há tempo nem humano para conferir.

## 3. O que quebra quando ninguém está olhando

| O que muda | Por que é perigoso |
|---|---|
| **Nenhum humano no meio** | O golpe de hoje depende de enganar uma pessoa. Em 2035 basta enganar um programa, e programas não desconfiam por intuição. |
| **Golpe em escala** | Um golpista não tenta uma vítima por vez. Ele sobe 10 mil agentes compradores e testa cada truque em 10 mil vendedores ao mesmo tempo. O que funciona, ele repete na hora. |
| **Identidade é barata** | Ter uma identidade de agente válida não prova nada se criar uma nova custa centavos. Agente bloqueado vira agente novo em um segundo. |
| **Agente convence agente** | O agente comprador pode usar persuasão ou instruções escondidas para fazer o agente vendedor dar desconto, liberar o produto antes do pagamento ou revelar dados. |
| **Agente sequestrado** | Um agente legítimo, de uma pessoa real, pode estar sob controle de um golpista naquele momento. A identidade é verdadeira; a intenção não é. |
| **Dinheiro que não fica** | O pagamento cai, mas era dinheiro de golpe em outro lugar. Dias depois, o mecanismo de devolução tira o dinheiro da conta do vendedor, que já entregou o produto. O vendedor vira o elo onde o golpe "lava" o dinheiro. |
| **Velocidade do ataque** | Um tipo novo de golpe se espalha pela rede inteira em minutos, mais rápido do que qualquer regra escrita por humanos. |

## 4. Etapa 1 em 2035: "quem está do outro lado?"

Em 2035, a pergunta não é só "qual é o nome desse agente". São quatro perguntas, respondidas em milissegundos:

1. **Quem responde por ele?** Por trás do agente há uma pessoa ou empresa real, que pode ser cobrada se der errado?
2. **Qual é o histórico dele?** Como esse agente (e quem está por trás) se comportou em todas as transações anteriores, com todos os vendedores?
3. **Ele está agindo como ele mesmo agora?** O comportamento desta conversa combina com o padrão dele, ou parece sequestrado?
4. **O que ele está tentando fazer?** A conversa tem sinais de manipulação, de instrução escondida, de teste de limites?

**Formas inteligentes de responder (opções, não decisão):**
- **A. Rede de reputação compartilhada.** Cada vendedor protegido alimenta e consulta a mesma memória. Um agente que aplicou golpe na Doceria da Ana às 14h é barrado na feira de Manaus às 14h01. Quanto mais vendedores, mais inteligente fica a rede.
- **B. Leitura do comportamento na conversa.** Um modelo lê a negociação em tempo real e reconhece padrões de manipulação, mesmo os que nunca viu, como um antivírus que reconhece comportamento e não só assinatura.
- **C. Identidade com garantia.** O agente só é aceito como "confiável" se alguém responde por ele: uma pessoa verificada, uma empresa ou uma garantia em dinheiro. Criar agente fica barato; criar agente confiável, não.
- **D. Desafio no meio da conversa.** Quando o risco sobe, o agente vendedor pede uma prova extra, como confirmação do dono do agente comprador, sem travar as vendas normais.

## 5. Etapa 2 em 2035: "esse dinheiro vai ficar comigo?"

Em 2035, saber que o Pix caiu é trivial. A pergunta que protege o vendedor é outra: **"esse dinheiro é limpo e não vai ser tirado de mim depois?"**

**O que precisa ser respondido antes de entregar:**
1. **De onde vem o dinheiro?** A conta que pagou recebeu, minutos antes, dinheiro de um golpe em outro lugar?
2. **Qual a chance de esse pagamento ser revertido?**
3. **O pagamento bate com o combinado?** Valor, pedido, prazo, sem instrução escondida junto.
4. **Vale a pena entregar agora?** Ou é melhor segurar a entrega por alguns minutos, pedir outro meio ou cancelar?

**Formas inteligentes de responder (opções, não decisão):**
- **E. Nota de risco de cada pagamento.** Para cada Pix recebido, uma nota em milissegundos de "quanto esse dinheiro tende a ficar". O agente do vendedor decide entregar, esperar ou recusar.
- **F. Entrega condicionada ao risco.** Pagamento de baixo risco é entregue na hora; o de risco médio espera uns minutos até a nota se firmar; o de alto risco é recusado com educação.
- **G. Garantia do recebimento.** Se a empresa diz "esse dinheiro fica" e erra, ela paga ao vendedor. A nota de risco vira uma garantia. **É aqui que o seguro pode voltar**, não como produto separado, mas como a promessa por trás da nota.

## 6. O que "inteligente" quer dizer aqui

- **Aprende com a rede inteira.** Cada transação protegida ensina o sistema. Um golpe visto uma vez em um vendedor protege todos os outros.
- **Se adapta sozinho.** Golpes novos surgem em minutos; regras escritas por humanos não acompanham. O sistema reconhece padrões novos sem esperar alguém programar.
- **Age na velocidade do agente.** A decisão sai em milissegundos, dentro da conversa entre os agentes, sem travar as vendas boas.
- **Explica o que fez.** O vendedor (ou a justiça) consegue ver por que uma venda foi barrada.
- **Chama o humano só quando precisa.** A Ana não quer aprovar 300 vendas por dia; quer ser chamada nas três que importam.

## 7. Por que isso só existe em 2035

- Antes disso, não há transações automáticas suficientes para golpistas mirarem os agentes, nem dados para a rede aprender.
- Antes disso, o vendedor ainda confere com o olho, e a segurança "boa o bastante" é a do banco e do provedor.
- Em 2035, a escala e a velocidade tornam impossível qualquer segurança que dependa de um humano olhando.

**Sinais em 2026 (só como prova de que o caminho existe):** agentes já fazem compras com cartão no Brasil (Visa, mar/2026 🟡); Pix por agente começa (Iniciador 🟡); agentes de venda chegam ao WhatsApp (Meta, 2026 🟡); 75% dos MEIs vendem pelo WhatsApp e 52% dos empreendedores usam IA (Sebrae 🟡); todos os 13 modelos de ponta testados pelo NIST/CAISI foram sequestrados 🟢; 9 em cada 10 pedidos de devolução de golpe no Pix foram negados no início de 2026 🟡. Fontes em [seguranca-agentes.md](seguranca-agentes.md), [antivirus-agentes-brasil.md](antivirus-agentes-brasil.md) e [transacoes-agentes.md](transacoes-agentes.md).

## 8. Perguntas em aberto para decidir
1. Qual é o coração da inteligência: a rede de reputação (A), a leitura da conversa (B), a nota de risco do pagamento (E), ou uma combinação?
2. A garantia do recebimento (G) entra? Ela é a ponte natural para o seguro da decisão 2.
3. A empresa fica **dentro** do agente do vendedor (um módulo que ele instala) ou **entre** os agentes (uma camada por onde as transações passam)?

---

## 9. Decisão de 27/11: o coração é a rede de reputação

Tudo nesta seção é cenário de 2035 **(H)**.

### 9.1 A ideia em uma frase
Cada vendedor protegido é ao mesmo tempo um **sensor** e um **beneficiário**: o que o agente dele vê em cada transação alimenta uma memória comum, e cada nova transação consulta essa memória antes de seguir.

### 9.2 Do que a rede se lembra
A reputação não é de "um agente", porque agente é descartável. A rede guarda reputação de tudo que é caro de trocar:

| O que | Por que é difícil de trocar | Exemplo de sinal |
|---|---|---|
| **Quem responde pelo agente** (pessoa ou empresa) | Exige documento, conta, histórico real | "Os 40 agentes desta pessoa deram 3 golpes em 2 dias" |
| **Contas que pagam e recebem** | Conta bancária tem dono e custo | "Esta conta recebeu dinheiro de golpe há 4 minutos" (liga a rede à etapa 2) |
| **Jeito de conversar e negociar** | O golpista troca o agente, mas reaproveita o roteiro | "Este roteiro de manipulação já apareceu em 1.200 conversas" |
| **Infraestrutura do agente** | Modelo, servidor, ferramentas usadas | "Agentes vindos desta origem têm 30 vezes mais fraude" |
| **Histórico bom** | Leva tempo para construir | "Este agente comprou 2 mil vezes, de 300 vendedores, sem problema" |

A reputação boa importa tanto quanto a ruim: o agente comprador confiável passa direto, sem fricção. O consumidor honesto também ganha (a etapa 1 "defende o consumidor").

### 9.3 Como uma consulta acontece (dentro dos 5 segundos da venda)
1. O agente comprador chega ao agente da Ana.
2. Em milissegundos, a rede responde: **confiável**, **desconhecido** ou **suspeito**, com o motivo.
3. Confiável: a venda segue normal. Desconhecido: o agente da Ana pede uma garantia a mais (pagamento antes, limite menor). Suspeito: a venda é recusada com educação.
4. Depois da venda, o resultado (entregue, pago, contestado, golpe) volta para a rede e muda a reputação de todos os envolvidos.

### 9.4 Por que fica mais forte com o tempo (efeito de rede)
- Mais vendedores → mais transações vistas → golpes detectados mais cedo → menos perda → mais vendedores querem entrar.
- Um golpe novo testado em 10 mil vendedores ao mesmo tempo é exatamente o que uma rede compartilhada vê e um vendedor sozinho não vê.
- Isso é o que os golpistas exploram em 2035 (escala) virado contra eles.

### 9.5 Como os golpistas vão atacar a rede, e a resposta
| Ataque | Resposta possível |
|---|---|
| **Fazenda de reputação:** criar agentes que compram certinho por meses e depois dão um golpe grande | A reputação pesa o valor: confiança construída com compras de R$ 10 não libera uma de R$ 5 mil |
| **Exército de agentes falsos** dando nota boa uns aos outros | A reputação vem de transações com dinheiro real e de quem responde pelo agente, não de avaliações |
| **Vendedor desonesto** marcando clientes bons como golpistas (concorrência, vingança) | O peso de cada relato depende da reputação de quem relata; contestação com prova |
| **Envenenar o modelo** com dados falsos para ele aprender errado | Dados vêm de resultados verificáveis (o dinheiro ficou ou não), não de opinião |

### 9.6 Perguntas que o cenário abre
- **Quem vê o quê?** Os vendedores consultam a rede, mas não podem ver os dados uns dos outros. A rede responde "confiável/suspeito e por quê", sem expor clientes (privacidade e LGPD).
- **Quem pode errar a reputação de alguém?** Uma pessoa honesta marcada como suspeita perde vendas no Brasil inteiro. É preciso ter recurso e correção rápida. É também o maior risco de segunda ordem da empresa.
- **Começo sem dados (partida a frio).** A rede só vale com muitos vendedores. Como ela fica útil para os primeiros?
- **A rede é da empresa ou é um padrão aberto?** Uma rede fechada é um ativo forte; um padrão aberto se espalha mais rápido.

### 9.7 Analogia (sinal de que o modelo existe)
Redes de reputação compartilhada já sustentam setores inteiros: o bureau de crédito (Serasa) para pessoas, a rede antifraude das bandeiras de cartão e as listas compartilhadas de spam do e-mail. A diferença em 2035 é a escala, a velocidade e o fato de o "cliente" ser um agente.

### 9.8 Decisão de 27/11: a rede é fechada
**Motivo (usuário):** se a rede fosse aberta, qualquer um veria como ela decide. Pessoas mal-intencionadas usariam isso para desenhar golpes novos que passam pelos filtros.

**O que isso implica (H):**
- **A favor:** a memória de transações vira o principal ativo da empresa e a barreira contra concorrentes. Quanto mais vendedores, mais difícil copiar.
- **Fica para resolver:**
  - **Crescimento:** cada vendedor precisa virar cliente. Isso torna a partida a frio (§9.6) ainda mais importante.
  - **Poder concentrado:** uma empresa só decide quem é suspeito no Brasil inteiro. Ela precisa de contestação rápida e transparência para quem é barrado, sem abrir as regras. É o mesmo equilíbrio do Serasa.
  - **Regulação:** uma rede fechada com esse alcance tende a ser vista como infraestrutura crítica (Banco Central, LGPD).
- **Modelo análogo:** bureau de crédito e rede antifraude das bandeiras. As regras de decisão são segredo; o direito de contestar é público.
