# Medição de resultados: quem mede o ganho e como dar confiança

Pesquisa feita em 05/12/2026, em português simples. Complementa `modelo-de-negocio-referencias.md` (IPMVP, LBNL e casos de IA por resultado não foram repetidos aqui; só citados quando necessário). Recomendações são hipóteses (H); a decisão é do usuário.

**Legenda:** 🟢 primária · 🟡 secundária confiável · 🔴 fraca ou a conferir. Quando não achei, escrevi "não encontrado".
**Aviso:** vários links só foram vistos em trechos de busca; isso está marcado.

---

## 1. Resumo

1. Quase nunca existe um único modelo puro. O que aparece nos programas sérios é **misto**: quem implanta mede (ou propõe a medição), alguém de fora **valida ou testemunha**, e há um caminho para contestar.
2. Nos contratos federais de eficiência dos EUA, a ESCO faz a M&V e o governo **testemunha e revisa**; a norma consultada não exige terceiro independente, mas permite contratar um [F1]. No PEE da ANEEL (Brasil), a M&V é obrigatória desde 2005, segue o IPMVP, e a ANEEL valida por documentos e auditoria em campo por **sorteio** [F2].
3. Onde o dinheiro depende de um número contestável, o padrão é **terceiro independente com método definido antes**: social impact bonds (avaliador independente com grupo de comparação) e earn-outs em M&A (contador independente decidindo como "perito, não árbitro") [F3, F4, F5].
4. Na IA por resultado de atendimento, **o fornecedor define e conta o "resolvido"**. A crítica é que ele corrige a própria prova; as respostas do mercado são definição escrita, medição no sistema do cliente e verificação (a Zendesk passou a separar resolução "contida" de "verificada", inclusive por outro modelo de IA) [F6, F7, F8].
5. Estudos pagos pelo fornecedor (Forrester TEI) são rotulados como "commissioned" e o fornecedor não compra a conclusão, mas é o fornecedor quem encomenda e entrega as histórias de clientes. Servem como argumento de venda, não como prova de medição [F9].
6. Custo de verificar: referências de M&V ficam em torno de 3 a 5% do capital do projeto, ou até 10% da economia projetada; **custo de verificação independente: não encontrado** (depende de cotação) [F10].
7. Para a Norte Compass, a hipótese central é um modelo misto em camadas: a empresa mede com método congelado, o Harness confere o método, o cliente tem acesso aos dados brutos e direito de auditoria por terceiro sob amostragem, com perito para disputas (H1 a H7 abaixo).

---

## 2. Tabela: quem mede × onde é usado × riscos × fonte

| Quem mede | Onde é usado | Vantagens | Riscos | Custo da verificação | Fonte |
|---|---|---|---|---|---|
| (a) Fornecedor mede sozinho | IA de atendimento (Intercom, Sierra, Zendesk): o fornecedor define e conta a resolução | Barato, rápido, dados já estão com ele | Corrige a própria prova; "silêncio" vira resolução; disputa de atribuição | Zero para o fornecedor; custo escondido de desconfiança | 🟡 F6, 🟡 F7, 🟢 F11 |
| (b) Cliente mede | Consultoria de redução de custos: economia aprovada por compras e financeiro do cliente antes de faturar (prática descrita em fontes de consultoria) | Aceitação alta; usa o número que vai ao resultado | Cliente tem incentivo de contestar para pagar menos (visto em shared savings) | Custo interno do cliente; não encontrado | 🔴 F12, 🟡 F13 |
| (c) Terceiro independente | Social impact bonds (avaliador independente, grupo de comparação); earn-outs (contador independente); programas com revisor independente exigido (ex.: Texas PACE, Victoria na Austrália) | Alta credibilidade; define o caso de disputa | Mais lento e caro; terceiro precisa de acesso aos dados e de método | Não encontrado; M&V em geral 3 a 5% do capital | 🟡 F3, 🟢 F4, 🟡 F5, 🟡 F14, 🟡 F10 |
| (d) Misto: fornecedor mede, terceiro valida por amostra, cliente contesta | PEE da ANEEL (distribuidora executa; ANEEL valida por documentos e auditoria em campo sorteada); ESPC federal EUA (ESCO mede; governo testemunha e pode contratar apoio) | Custo menor que auditar tudo; mantém pressão sobre quem mede | Amostra pode deixar passar; depende de a norma estar clara | Não encontrado | 🟢 F2, 🟢 F1 |
| (e) Estudo pago pelo fornecedor, feito por terceiro | Forrester TEI | Dá narrativa e método de cálculo | Fornecedor encomenda e o cliente entrevistado é indicado pelo fornecedor (a verificar) | Cobrado do fornecedor; valor: não encontrado | 🟢 F9 |

---

## 3. Exemplos concretos por área

### 3.1 ESCOs, IPMVP e programas públicos
- **IPMVP:** o guia da EVO alerta que o abuso de ajustes é maior quando o agente de M&V é também o implantador, e recomenda terceiro para fazer ou revisar a M&V [F15]. Os princípios exigem que tudo seja documentado de modo que um revisor externo entenda e reproduza [F16]. (Detalhes do IPMVP estão no relatório anterior.)
- **FEMP / ESPC (EUA):** M&V é exigida nas fases 3, 4 e 5; o grau de M&V deve ser proporcional ao risco e à economia esperada [F1]. Orientação da FEMP (out. 2026): o governo designa uma testemunha para acompanhar a ESCO nas atividades anuais de M&V, confere se as linhas de base e parâmetros fixos propostos pela ESCO são sólidos, e pode contratar terceiro quando falta tempo ou conhecimento interno [F17] (trecho de busca; **não confirmei se o contrato exige terceiro independente**).
- **Exigência de terceiro independente em programas:** no Texas PACE, a AEE diz que os credenciados CEM, CMVP e CEA são aceitos como revisores independentes (ITPR); em Victoria (Austrália), o avaliador independente de projetos de M&V precisa estar registrado como profissional aprovado pela Essential Services Commission [F14] (trecho de busca).
- **Realização e persistência:** estudos do LBNL já citados no relatório anterior indicam que contrato de desempenho com M&V teve realização maior que projetos comuns, mas com ressalvas.

### 3.2 IA e software cobrados por resultado
- **Intercom Fin:** US$ 0,99 por resolução; resolução "dura" (cliente confirma) ou "suave" (cliente sai sem pedir mais ajuda); escalonamento não é cobrado; uma cobrança por conversa [F11]. Quem conta é a Intercom.
- **Zendesk:** a unidade de cobrança é a "resolução automática". Páginas novas separam "contida" e "verificada"; conversas marcadas como resolvidas são verificadas também por um modelo de linguagem; níveis de resolução introduzidos em 18/05/2026 [F8]. **Não encontrei** regra de 72 horas em fonte primária (só em TechTarget) nem processo de contestação pelo cliente.
- **Sierra:** cobra por resultado (caso resolvido, empréstimo originado, assinante retido); se passa a humano, não cobra; contrato misto de volume e resultado. Definição contratual de "resolvido" e processo de disputa: **não encontrado** [F18].
- **Salesforce Agentforce:** não cobra por "resolvido", mas por **ação** executada (US$ 0,10 por ação; 20 Flex Credits) ou US$ 2 por conversa; créditos não usados não passam para o contrato seguinte [F19]. Mostra a alternativa: cobrar por algo que o próprio sistema mede com precisão, sem juízo de resultado.
- **Críticas e proteções sugeridas por compradores:** medir no sistema de registro do cliente, com linha de base acordada antes do go-live; "o fornecedor corrige a própria prova" [F7]. Recomendações de contrato: definir resultado por escrito (incluindo silêncio e escalonamento), testar 4 casos reais, checar mínimos e taxa de plataforma, perguntar como dados validam a cobrança e como as disputas são tratadas [F6].

### 3.3 Consultorias com success fee
- Fontes de consultoria descrevem uma prática comum: a linha de base de gasto é fixada por escrito antes do trabalho, a economia é a diferença entre a linha de base e o contrato executado, e o cálculo é aprovado por compras e financeiro do cliente antes da fatura; há direito de auditoria do comprador e, se necessário, garantia por terceiro; evitar contar economias já iniciadas, e fixar um teto [F12, F13]. São páginas comerciais (🔴/🟡), então valem como prática descrita, não como norma.
- Críticas: pode premiar corte de preço em vez de boa compra, a economia pode não chegar ao resultado, e o cliente pode dever a taxa sobre economia que não se concretizou se volume ou tarifa mudam [F12].
- **Recuperação de tributos (Brasil):** como a empresa atesta o êxito: **não encontrado**. O que há é que decisões do TJSC tratam o contrato como obrigação de resultado, exigindo prova do êxito para o pagamento [F20, ver relatório anterior].

### 3.4 Social impact bonds
- O avaliador é independente e a tarefa central é dizer se os pagamentos aos investidores são devidos; deve-se medir um contrafactual (o que teria acontecido sem a intervenção) e o esforço de avaliação deve ser proporcional ao risco e ao tamanho do contrato [F3].
- Peterborough: QinetiQ com as Universidades de Greenwich e Leicester atuaram como avaliadores independentes, usando grupo de comparação por pareamento (propensity score) e pagamento condicionado a uma redução de 7,5% na frequência de reincidências contra o grupo de comparação [F4]. Em reavaliação posterior, a equipe não conseguiu replicar o resultado do coorte 1 (aviso do próprio material), o que mostra que mesmo avaliação independente pode ser contestada [F4].
- Há crítica acadêmica de que a promessa de avaliação rigorosa nem sempre foi cumprida na prática [F3].

### 3.5 Earn-outs em M&A
- A disputa de earn-out e de ajuste de preço costuma ir a um **contador independente** que atua como **perito (expert), não árbitro**; o contrato precisa dizer isso expressamente [F5]. A decisão costuma ser final salvo erro manifesto [F21].
- O escopo é a questão mais litigada: limitar o perito a cálculos, princípios contábeis e fatos ligados; deixar com o juiz o que exige prova e remédio judicial [F5].
- Direito de informação: o comprador pode ser obrigado a manter registros e a avisar mudanças relevantes; o perito pode aplicar consequências se faltarem registros [F5].
- Prazos reais: a mesma fonte cita mediana de 3,2 anos do fechamento a uma sentença em disputas de ajuste de preço e 2,1 anos do demonstrativo de earn-out a uma sentença; mais um motivo para fechar o caminho do tribunal (dados de 2026 da Mayer Brown, trecho de leitura) [F5].
- Custo do perito: não encontrado.

### 3.6 Relatórios Forrester TEI
- Forrester rotula todo TEI como "commissioned", diz que o fornecedor não pode comprar conclusão favorável e que ela mantém a decisão editorial final; o método usa quatro componentes: custo, benefício, flexibilidade e risco [F9].
- Limites: o estudo é encomendado e pago pelo fornecedor; as regras de uso dizem para não sugerir que o leitor terá o mesmo resultado; não achei detalhe de como os clientes entrevistados são escolhidos nem como o ajuste de risco é feito [F9, F22]. A Augury usou um TEI que ela mesma encomendou (julho de 2025) como material de venda (relatório anterior).
- Conclusão: independente na conta, não independente na amostra. Serve como argumento de venda, não como medição de um cliente específico.

---

## 4. Mecanismos que dão confiança quando o fornecedor mede

| Mecanismo | Como funciona | Exemplo ou fonte |
|---|---|---|
| Linha de base congelada | Período-base, método e variáveis fixados e assinados antes do início | IPMVP [F16]; compradores de IA [F7]; consultoria [F12] |
| Regras no contrato | Definição de resultado, ajustes, tetos, cadência de faturamento e tratamento de disputas | Zendesk e TechTarget [F6, F8] |
| Acesso aos dados brutos | Cliente consegue reproduzir o cálculo; medida no sistema de registro do cliente | IPMVP "transparente" [F16]; CIO.com [F7] |
| Plano de M&V e relatório padronizados | Planilhas e relatórios padrão por tipo de ação, que reduzem custo e facilitam a fiscalização | Guia de M&V da ANEEL (2014) [F23] |
| Auditoria por amostragem | Terceiro audita parte dos projetos, sorteados | ANEEL no PEE [F23] |
| Testemunha do cliente | Pessoa do cliente acompanha as medições anuais | FEMP [F17] |
| Perito para disputas | Contador ou engenheiro independente decide o cálculo, como perito e não árbitro, decisão final salvo erro manifesto | Earn-outs [F5, F21] |
| Verificação cruzada automática | Segundo sistema confere o resultado (ex.: modelo de linguagem para marcar resoluções "verificadas") | Zendesk [F8] |
| Certificação de pessoas | Profissionais com certificação reconhecida para revisar M&V | EVO PMVA/PMVE; AEE CMVP [F14, F24] |
| Escrow de dados | Dados e método guardados com terceiro para auditoria futura | **Não encontrado** nesta pesquisa; não pesquisei casos de escrow em contratos de resultado |

**Sobre certificação:** a EVO deixou de reconhecer o CMVP da AEE desde 01/03/2022 e passou a emitir as suas próprias credenciais, PMVA (analista) e PMVE (perito) [F24]; a AEE continua oferecendo o CMVP e o aceita para programas como o Texas PACE [F14]. As duas entidades discordam sobre o CMVP; para um contrato, vale escolher a credencial pelo que o programa ou o contrato aceita.

---

## 5. Brasil

- **PEE da ANEEL:** a Resolução Normativa 920/2021 aprova o PROPEE; a avaliação final exige relatório final, **relatório de medição e verificação** e **relatório de auditoria contábil e financeira** (trecho de busca) [F25]. Desde a RN 176/2005 todos os projetos aprovados devem fazer M&V e seguir o PIMVP [F23, F25].
- **Quem faz a M&V no PEE:** o fluxo do Módulo 8 do PROPEE, reproduzido no guia da ANEEL (2014), mostra a estratégia e o plano de M&V, medições do período de referência e da economia, relatório de M&V, **validação pela ANEEL** (documentos mais auditoria em campo em projetos sorteados por amostragem) e avaliações de longo prazo fora do escopo de cada projeto [F23]. O guia é de 2014 (revisão 0); o PROPEE vigente é de 2021, que não li inteiro. Se a execução da M&V deve ser feita por terceiro independente da distribuidora: **não encontrado**.
- **Contratos de desempenho privados:** não achei norma nacional que dite quem mede; a prática é contratual. Não encontrei modelo de contrato da ABESCO nem relatório da ABESCO sobre M&V.
- **Profissão e certificação:** não existe, até onde achei, profissão regulamentada de "verificador de M&V" no Brasil. A EVO credenciou o SENAI como organização de treinamento e certificação IPMVP no Brasil (ago. 2023), com certificação PMVA para especialistas qualificados; o programa de 90 horas do SENAI tem cerca de 20 horas de M&V. A PBJ Tech Hub também aparece como parceira de treinamento [F26]. O Inmetro cita 9 organismos de certificação de pessoas no país, mas o material não diz se algum atua em M&V [F27].
- **Empresas que oferecem M&V ou auditoria de resultado no Brasil:** não encontrado (a busca devolveu só publicações acadêmicas e guias). Se for decisão importante, vale pesquisar auditorias e ESCOs por nome.

---

## 6. Custo aproximado da verificação

- M&V costuma custar cerca de 3 a 5% do custo de capital do projeto e mexe pouco na taxa de retorno; em retrofits, cerca de 5% do custo total ou menos [F10].
- Regra prática: M&V raramente deve passar de 10% da economia projetada [F10]. Custos operacionais contínuos de M&V ficam, em média, abaixo de 10% da economia de retrofit [F10].
- As bases são diferentes (capital, economia) e não são intercambiáveis. Custo de verificador independente: **não encontrado**, só cotação por projeto.
- O IPMVP diz que o custo de M&V deve ser "pequeno" frente ao valor medido e proporcional ao risco [F16].

---

## 7. Conclusão e hipóteses para a Norte Compass

Contexto: fábrica instalada in-house, Harness (IA da própria empresa) como revisor, dono da média indústria como cliente, 20% do lucro adicional, e a empresa mede hoje.

O que as fontes sugerem: não há exemplo em que quem recebe a parte do ganho é também o único árbitro do número. Os casos de IA por resultado vivem com isso, mas em transações pequenas e repetidas (US$ 1 a 2 por resolução). Em contratos grandes e longos com um número que o cliente enxerga no balanço, o padrão é medição auditável e perito para disputa.

**H1. Modelo misto em camadas (d).** A empresa mede e entrega o relatório; o cliente tem acesso aos dados brutos e ao método; um terceiro audita por amostragem e decide disputas. Fontes: F2, F1, F5, F23.

**H2. Método congelado no contrato.** Linha de base, variáveis, ajustes e fórmula do "lucro adicional" assinados antes do início, em anexo, com mudança só por acordo. Fontes: F16, F7, F12.

**H3. O Harness não vale como verificador independente.** O Harness é revisor interno da empresa; ajuda a conferir método e consistência, mas o cliente precisa de alguém de fora da empresa. Hipótese: o Harness serve como camada 1 (controle de qualidade), e o terceiro como camada 2. Isso responde ao conflito "quem mede e recebe". Fontes: F15 (risco quando o agente de M&V é o implantador), F7.

**H4. Medir o que o cliente já enxerga.** Usar números que o cliente já produz no próprio sistema de registro (ERP, contabilidade, apontamento), em vez de números só do nosso sistema. Isso reduz a discussão sobre a origem do dado. Fonte: F7.

**H5. Perito nomeado de antemão para disputas.** Contador ou engenheiro independente indicado no contrato (ou por regra de escolha), agindo como perito e não árbitro, com escopo limitado a cálculo, decisão final salvo erro manifesto e prazo curto. Também prever o que o perito faz se faltarem registros. Fontes: F5, F21.

**H6. Auditoria por amostragem como regra padrão.** Em vez de auditar todo cliente, um % sorteado por ano; auditoria extra se o cliente pedir e a diferença passar de um limite (quem paga muda conforme o resultado). Isso copia a ANEEL. Fonte: F23. Limite e custo: a definir.

**H7. Escalonar o rigor conforme o valor.** Rigor proporcional ao risco e ao tamanho do contrato, como no IPMVP e nos social impact bonds. Contratos pequenos usam M&V simples; grandes exigem terceiro. Fontes: F16, F3, F1.

**H8. Usar credencial reconhecida para o auditor.** Se o contrato citar IPMVP, indicar a certificação aceita (EVO PMVA/PMVE ou CMVP da AEE) e, no Brasil, profissionais ligados ao SENAI/EVO. Como a EVO e a AEE discordam sobre o CMVP, escolher uma e dizer qual. Fontes: F24, F26.

**H9. Não vender TEI ou estudos pagos como prova.** Se produzir estudo de caso para vendas, rotular como encomendado, com a metodologia aberta; usar o relatório auditado do próprio cliente como prova principal. Fonte: F9.

**H10. Documentar o escrow de dados e método.** Não achei prática de mercado; é lacuna. Hipótese a avaliar com advogado: guardar a versão do modelo, os dados e o código de cálculo de cada período, para o perito reproduzir mesmo depois do fim do contrato. Fonte: nenhuma, só raciocínio (H).

---

## 8. Lista de fontes

- F1 🟢 DOE/FEMP, *Measurement and Verification for Federal ESPCs*. https://www.energy.gov/femp/measurement-and-verification-federal-energy-savings-performance-contracts (li a página)
- F2 🟢 ANEEL, Programa de Eficiência Energética / PROPEE. https://www.gov.br/aneel/pt-br/acesso-a-informacao/acoes-e-programas/eficiencia-energetica (só resultado de busca)
- F3 🟡 Social Finance/CIFF e Oxford GO Lab, guias de avaliação de impact bonds. https://golab.bsg.ox.ac.uk/guidance/technical-guides/introduction-evaluation/ e https://e-space.mmu.ac.uk/622374/3/SIB%20-%20PbR%20Evaluation%20Paper%2016-01-19.pdf (só trechos de busca)
- F4 🟢 UK Ministry of Justice, relatórios do Peterborough SIB. https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/341684/peterborough-social-impact-bond-report.pdf e https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/633246/peterborough-social-impact-bond-learnings-report.pdf (só trechos de busca)
- F5 🟡 Mayer Brown, *When true-ups take years* (nov. 2026). https://www.mayerbrown.com/en/insights/publications/2026/11/when-true-ups-take-years-how-to-keep-ma-purchase-price-and-earnout-disputes-on-the-fast-track-and-out-of-court (li o resumo da página)
- F6 🟡 TechTarget, *Outcome-based AI pricing hits a measurement problem*. https://www.techtarget.com/enterprise-software/feature/Outcome-based-AI-pricing-hits-a-measurement-problem
- F7 🟡 CIO.com, *IT leaders aren't sold on outcome-based software pricing*. https://cio.com/article/4249850/it-leaders-arent-sold-on-outcome-based-software-pricing.html
- F8 🟢 Zendesk, central de ajuda sobre resoluções automáticas e níveis. https://support.zendesk.com/hc/en-us/articles/9570369117338-About-automated-resolution-tiers (trecho de busca)
- F9 🟢 Forrester, *Total Economic Impact Methodology*. http://www.forrester.com/policies/tei/ (li a página); política de integridade https://www.forrester.com/policies/integrity-policy (trecho de busca)
- F10 🟡 EVO e DOE sobre custo de M&V. https://evo-world.org/en/news-media/evo-blog/site-specific-measurement-and-verification-neither-complex-nor-expensive e https://www.energy.gov/sites/prod/files/2019/02/f59/business-case-mv-espc_0.pdf (só trechos de busca)
- F11 🟢 Intercom, ajuda: *Fin resolutions*. https://www.intercom.com/help/en/articles/8205718-fin-resolutions-how-are-they-measured
- F12 🔴 Umbrex/Management Consulted, gainshare em consultoria. https://umbrex.com/resources/frameworks/pricing-frameworks/gainshare-risk-share-pricing/ e https://managementconsulted.com/gain-share-consulting/ (páginas comerciais; só trechos de busca)
- F13 🔴 Umbrex, *Savings Tracking and Validation*. https://umbrex.com/resources/source-to-pay-procurement-system-playbook/savings-tracking-and-validation/
- F14 🟡 AEE, *Who are Certified M&V Professionals*. https://www.aeecenter.org/certified-measurement-verification-professional/ (trecho de busca; sobre Victoria, não confirmei a fonte original)
- F15 🟢 EVO, *Stopping M&V adjustment abuse*. https://www.evo-world.org/en/news-media/m-v-focus/858-magazine-issue-2/1094-stopping-m-v-adjustment-abuse
- F16 🟢 EVO, *IPMVP Generally Accepted M&V Principles* (2018). https://evo-world.org/images/corporate_documents/IPMVP-Generally-Accepted-Principles_Final_26OCT2018.pdf
- F17 🟢 DOE/FEMP, *Guide to Government Witnessing M&V* (out. 2026). https://www.energy.gov/sites/default/files/2026-11/femp-guide-to-government-witnessing-m-v-oct2026.pdf (só trecho de busca)
- F18 🟡 Sierra, *outcomemaxxing* (blog do fornecedor). https://sierra.ai/uk/blog/outcomemaxxing
- F19 🟢 Salesforce, Agentforce pricing e Flex Credits. https://www.salesforce.com/agentforce/pricing/ e https://www.salesforce.com/blog/flex-credits/ (trechos de busca; regiões divergem)
- F20 🟡 TJSC via Legjur. https://www.legjur.com/jurisprudencia/eme/511.6926.5357.5588
- F21 🟡 Columbia CLS Blue Sky Blog, decisão do Delaware sobre perito vs árbitro em earn-out (ago. 2026). https://clsbluesky.law.columbia.edu/2026/08/10/wachtell-lipton-discusses-delaware-decision-drawing-line-between-expert-and-arbitrator-in-earnout-disputes/ (trecho de busca)
- F22 🟢 Forrester, política de TEI e uso: https://tei.forrester.com/go/forrester/TEI//docs/TEIofTEI.pdf (só aparece na busca; não li)
- F23 🟢 ANEEL, *Guia de M&V para o PEE* (rev. 0, 2014). https://grupocpfl.com.br/sites/default/files/2021-12/Guia%20de%20Medi%C3%A7%C3%A3o%20e%20Verifica%C3%A7%C3%A3o%20para%20o%20Programa%20de%20Efici%C3%AAncia%20Energ%C3%A9tica%20Regulado%20pela%20ANEEL.pdf (li o PDF)
- F24 🟢 EVO, certificações PMVA e PMVE; fim do reconhecimento do CMVP em 2022. https://evo-world.org/en/products-services-mainmenu-en/ipmvp-certifications/performance-measurement-verification-expert (trecho de busca)
- F25 🟢 ANEEL, PROPEE (RN 920/2021). https://portal.cemig.com.br/wp-content/uploads/2025/05/PROPEE-RESOLUCAO-NORMATIVA-ANEEL-No-920-2021.pdf (link não abriu; baseado em trecho de busca)
- F26 🟢 EVO, acordo com o SENAI. https://evo-world.org/br/news-media/evo-news/1390-evo-and-senai-announce-a-training-and-personnel-certification-agreement (trecho de busca)
- F27 🟡 Inmetro, certificação de pessoas. https://www.gov.br/inmetro/pt-br/centrais-de-conteudo/eventos/copy2_of_4.Alexandre.MercadodeCarbonoPainelSetorialotimizado_v2.pdf (só trecho)

---

## 9. Lacunas

- Custo de verificação independente (valor ou %): não encontrado.
- Se o contrato federal ESPC (IDIQ) exige terceiro independente: não confirmado.
- Quem executa a M&V no PEE vigente (RN 920/2021) e se precisa ser independente da distribuidora: não confirmado.
- Contratos de desempenho privados no Brasil, modelos da ABESCO, empresas de auditoria de M&V: não encontrado.
- Recuperação de tributos: como se atesta o êxito: não encontrado.
- Escrow de dados em contratos de resultado: não encontrado.
- Regra de 72 horas da Zendesk e processo de contestação de resoluções: não encontrado em fonte primária.
