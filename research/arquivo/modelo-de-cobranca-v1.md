# Modelo de cobrança, versão 1 (arquivado em 05/12/2026)

Retirado do [SPEC.md](../../SPEC.md) §6 a pedido do usuário: "Vamos retirar o modelo de cobrança do spec atual. Ainda irei repensar como fazer."

O texto abaixo é a §6 como estava, sem mudanças, para servir de referência quando a cobrança for repensada. Outros trechos do SPEC que dependiam dela estão no fim.

---

## 6. Modelo de negócio
_Rascunho de 05/12 (H). As opções abaixo precisam da decisão do usuário._

**Quem paga:** a média empresa cliente.

**Como a empresa cobra (D, 05/12), nas palavras do usuário:**
1. **Instalação:** um custo inicial para instalar a fábrica na empresa do cliente, calculado pelo tamanho da operação.
2. **Depois disso, nada de aluguel ou assinatura.** A empresa recebe uma parte da diferença que fez no cliente.
   - Exemplo: se a mudança aumentou o lucro do cliente em 10%, a empresa recebe **cerca de 20% desse lucro adicional**, além do que já foi pago na instalação.

**Quem mede o resultado (D, 05/12), nas palavras do usuário:** "A verificação de métricas com base no nosso produto deve ser feita por nós, é entregue para a empresa em uma espécie de relatório."
- A própria empresa mede as métricas do produto e entrega ao cliente um **relatório de resultado**.
- **Ponto de atenção (H):** quem mede também é quem recebe pela medição. Nas ESCOs, a verificação costuma ser independente justamente por isso 🟢 [MMA, 2013](https://www.gov.br/mma/pt-br/assuntos/mudanca-do-clima/mitigacao/repositorio/projeto-3e/publicacoes/o-estado-da-arte-dos-contratos-de-desempenho-no-brasil-2013-seminario-eficiencia-energetica-e-mudanca-do-clima). Formas de manter a confiança sem tirar a medição da empresa: a linha de base e a regra de cálculo fixadas em contrato antes da instalação, e o cliente com direito de conferir os números do relatório.

**Por que faz sentido com o resto da ideia (H):**
- **Combina com a fábrica.** A instalação paga o custo de montar; a parte do lucro paga a melhoria contínua, que é a etapa 6.
- **Alinha os incentivos.** A empresa só ganha se o cliente ganhar, o que responde à maior dúvida da média empresa: 52% dos executivos brasileiros não veem resultado mensurável da IA 🟡 [Folha PE](https://www.folhape.com.br/economia/61-das-empresas-brasileiras-ainda-estao-nos-estagios-iniciais-de/524978/).
- **Tem precedentes:**
  - **Contratos de desempenho em eficiência energética (ESCOs):** a empresa contratada é paga exclusivamente pela economia que gera para o cliente. É o modelo previsto no Programa de Eficiência Energética do Brasil 🟢 [MMA, estudo jurídico](https://www.gov.br/mma/pt-br/assuntos/mudanca-do-clima/mitigacao/repositorio/projeto-3e/publicacoes/estudo-juridico-pee-v01.pdf) · 🟢 [EPA](https://archive.epa.gov/international/jius/web/html/esco_model.html).
  - **Cobrança por resultado em IA (2026):** a Fin (Intercom) cobra US$ 0,99 por atendimento resolvido 🟡 [Chargebee](https://www.chargebee.com/blog/how-intercom-built-its-outcome-based-pricing-model-for-ai/); a Sierra cobra por conversa resolvida desde o lançamento e tinha mais de US$ 150 mi de receita recorrente anual em fev/2026 🔴 [Sacra](https://sacra.com/chat/h/b671f19e-623a-479f-a438-3bf4cc0fa01f/); 27% dos compradores preferem cobrança por resultado 🟡 [Futurum](https://futurumgroup.com/?p=89753).
  - **A diferença:** esses casos cobram por tarefa resolvida ou por economia. A ideia aqui cobra uma **parte do lucro adicional da empresa inteira**, o que é mais ambicioso e mais difícil de medir.

**O que precisa ser resolvido (H):**
- **Medir a diferença.** Como separar o lucro que veio da fábrica do que veio do mercado, da sazonalidade ou de outra decisão? É preciso uma linha de base antes da instalação e uma regra combinada em contrato. As ESCOs têm o mesmo problema e usam medição e verificação independentes 🟢 [MMA, 2013](https://www.gov.br/mma/pt-br/assuntos/mudanca-do-clima/mitigacao/repositorio/projeto-3e/publicacoes/o-estado-da-arte-dos-contratos-de-desempenho-no-brasil-2013-seminario-eficiencia-energetica-e-mudanca-do-clima). **Decidido: a medição é feita pela própria empresa e entregue em relatório (ver acima).** Falta definir a linha de base e a regra de cálculo.
- **Acesso ao resultado do cliente.** A empresa precisa ver o lucro sem ver os dados, o que conversa com o relatório sem dados da etapa 6.
- **Caixa da empresa.** A receita só chega depois que o lucro aparece, então os primeiros anos dependem da instalação e de capital.
- **Lucro cai por fora da IA.** Se o lucro cair por causa do mercado, a empresa não recebe nada naquele período, mesmo que a fábrica esteja funcionando bem.
- ~~Por quanto tempo a empresa recebe a parte do lucro~~ → decidido abaixo.

**Por quanto tempo (D, 05/12), nas palavras do usuário:** "Enquanto a empresa estiver recebendo o serviço, ou seja, enquanto durar o contrato."
- A parte do lucro é paga enquanto o cliente usa a fábrica, que segue se melhorando (etapa 6). Se o cliente encerra o contrato, o pagamento para.
- **Ponto de atenção (H):** como o pagamento não tem fim previsto, o cliente precisa continuar vendo valor. O relatório de resultado é o que sustenta a renovação.
- ~~Hardware~~ → decidido abaixo.

**Hardware (D, 05/12), nas palavras do usuário:** "A nossa empresa fará tudo o que for necessário. Entra na instalação. O diferencial da nossa empresa é justamente a implementação completa."
- O equipamento onde os modelos rodam entra no custo de instalação. O cliente não compra nem configura nada.
- **Diferencial:** implementação completa, do equipamento aos modelos em operação.
- **Ponto de atenção (H):** a instalação fica mais cara e a empresa gasta mais antes de receber a parte do lucro, o que aumenta a necessidade de capital no início (ver "Caixa da empresa").

**Por que tende a ter margem de software, e não de consultoria:**
- A produção segue uma base única, e cada cliente custa pouco trabalho humano: só a revisão (etapa 4); o revisor da etapa 6 é uma IA, o Harness.
- Cada cliente melhora a base para os próximos, sem expor dados. Quanto mais clientes, melhor e mais barata a fábrica fica.
- Contraste: a Glean, que vende produto, faz questão de separar a assinatura dos serviços 🟢 [Glean](https://glean.com/press/glean-surpasses-300m-arr-unrivaled-enterprise-context-fuels-ai-adoption); Mistral e Palantir ainda dependem de pessoas no cliente ([mercado §1](research/ia-empresas-mercado.md)).

**Tamanho de mercado (fórmula; os valores ainda faltam):**
- Mercado total = nº de médias empresas no Brasil × (instalação + 20% do lucro adicional médio por cliente ao ano).
- **Falta:** o número de médias empresas no Cempre/IBGE (o único dado encontrado é de 2002: 23.652 🔴) , o valor típico da instalação e o lucro adicional médio que a fábrica gera.
- Com esses três números, o cálculo é refeito com premissas explícitas.

---

## Trechos de outras seções que dependiam da cobrança

- **§3, persona:** "Por que ele (H): numa empresa média, quem assina costuma ser o dono, e ele pensa em lucro. Cobrar uma parte do lucro adicional fala diretamente com ele: ele só paga se ganhar mais."
- **§7, riscos:** resposta ao risco de hardware e manutenção: "Manutenção incluída enquanto a empresa recebe a parte do lucro (incentivo para manter tudo rodando) (H)".
- **§11, decisões:** "Cobrança: instalação pelo tamanho da operação + ~20% do lucro adicional gerado, sem aluguel nem assinatura"; "Linha de base e regra de cálculo do lucro adicional"; "Prazo da parte do lucro: enquanto durar o contrato"; "Hardware: entra na instalação; o diferencial é a implementação completa".
- **SPEC da página §4:** "Lucro adicional e a parte de 20% (SPEC §6): o dono quer ver quanto ganhou e quanto pagou."
