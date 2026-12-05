# Referências para o modelo de negócio da Norte Compass

Pesquisa feita em 05/12/2026. Escrita em português simples. As decisões são do usuário; as recomendações abaixo são hipóteses (H).

**Legenda das fontes:** 🟢 primária · 🟡 secundária confiável · 🔴 fraca ou a conferir.
**Aviso:** muitas páginas só deram trechos pelas buscas. Onde não consegui ler o documento inteiro, está escrito. Onde não achei um número, está escrito "não encontrado".

---

## 1. Resumo (principais lições)

1. O modelo "parte do ganho" já existe há 40 anos nas ESCOs (eficiência energética). A versão pura (dividir a economia) quebrou nos EUA nos anos 1980 e foi trocada por contratos com **garantia de economia + medição padronizada** (IPMVP). A causa: risco de preço e de fatores que a ESCO não controla, e brigas sobre quanto foi economizado [F1, F2].
2. **Quem mede é o ponto mais frágil.** O próprio guia do IPMVP alerta que o risco de inflar resultado é maior quando quem mede é quem implantou. Na IA por resultado de 2025–2026 a crítica é a mesma: o fornecedor define o que é "resolvido" e também cobra [F3, F9, F10].
3. Quem cobra de verdade "por resultado" na indústria quase sempre **mede uma coisa pequena e fácil de isolar** (hora de voo, metro cúbico de ar, lux, uma máquina), não "o lucro da empresa". Lucro total tem fatores demais fora do controle de quem vende [F5, F6, F7, F11].
4. Quase todo modelo bem-sucedido tem **piso ou parte fixa** (volume-base mais excedente na Kaeser, taxa base mais resultado na recomendação da Zendesk, assinatura anual por máquina na Augury). Pagamento 100% variável só aparece onde o resultado é simples de contar [F6, F8, F12].
5. Em quem **é dono do equipamento** (Signify, Kaeser, Hilti), o contrato é de 3 a 5 anos e o fim do contrato está escrito: renovar, devolver ou recomprar. Isso responde a pergunta do hardware e do caixa [F6, F7, F13].
6. No Brasil o caixa do hardware tem caminhos reais (BNDES Finame, leasing, FIDC), mas a garantia do BNDES para eficiência (FGEnergia) é só para eficiência energética. A capacidade de dívida das ESCOs foi apontada como barreira [F15, F16, F18].
7. Pontos jurídicos e tributários do nosso desenho (participação em lucro de terceiro, tributação) **não foram encontrados em fonte confiável**. Precisa de advogado e contador antes de decidir.
8. "AI rollups" (Thrive, General Catalyst/Long Lake) mostram a alternativa: em vez de cobrar % do ganho, **comprar a empresa** e ficar com a margem. É outro negócio, mas é o concorrente natural da tese "ficar com parte do ganho" [F19, F20].

---

## 2. Tabela de referências

| Empresa / modelo | O que vende | Como cobra | Semelhança com o nosso | Fonte |
|---|---|---|---|---|
| ESCO shared savings (EUA, anos 1980) | Projeto de eficiência com financiamento da ESCO | ESCO fica com uma % da economia na conta de energia (exemplo citado: 85% ESCO / 15% cliente, maior parte no início, para pagar o investimento) | Quase igual ao nosso: investe antes, ganha % do resultado, mede pela conta | 🟡 F1, 🟡 F2 |
| ESCO guaranteed savings (EUA hoje) | Projeto de eficiência | ESCO **garante** um nível de economia; se não atingir, paga a diferença; cliente fica com o risco de preço da energia | É a evolução que resolveu as brigas; mostra o caminho de "garantir" em vez de só dividir | 🟡 F1, 🟡 F2, 🟡 F4 |
| Rolls-Royce TotalCare (Power by the Hour) | Manutenção de motor de avião | Valor fixo por hora de voo do motor; a RR assume custo de oficina e vida útil; só ganha quando o motor voa | Cobra por uso/resultado e fica com o risco técnico; a melhoria vira padrão para toda a frota | 🟢 F5, 🟡 F14 |
| Kaeser Sigma Air Utility | Ar comprimido como utilidade | Preço por m³ em contrato longo; a taxa base cobre equipamento e operação até um volume-base; acima disso há tarifa de excedente; Kaeser instala e opera | Hardware pago e operado pelo fornecedor, com piso (volume-base) e cobrança por medidor | 🟡 F6 (material do fornecedor) |
| Signify Light as a Service | Luz como serviço | Mensalidade por desempenho (nível de luz, disponibilidade, energia); Signify mantém a propriedade; prazo típico de 5 anos; no fim: renovar ou devolver | Equipamento do fornecedor, contrato com KPIs, fim de contrato definido | 🟡 F7 |
| Hilti Fleet Management | Frota de ferramentas | Mensalidade fixa que cobre reparo, manutenção e furto; contratos de 3 a 5 anos; preço por cliente após análise | Sem compra; mensalidade; fornecedor assume manutenção | 🟢 F13 |
| Palantir | Plataforma + engenheiros no cliente | Assinaturas de 1 a 5 anos; muitos contratos podem ser cancelados por conveniência; pilotos/bootcamps grátis ou baratos para conquistar o cliente. Preço exato: não encontrado | Implantação "em dias" com dados do cliente (como nossa fábrica); risco de piloto sem receita | 🟢 F11 |
| C3.ai | Plataforma de IA corporativa | Fase paga inicial de até ~6 meses; depois mensalidade + consumo (vCPU/vGPU hora) ou compromisso de 1 a 3 anos | Entrada paga + cobrança por uso; não é por resultado | 🟢 F8 (10-K, trechos) |
| Augury | Manutenção preditiva por máquina | Assinatura anual por máquina; garantia de diagnóstico de até US$ 100 mil por ocorrência, seguro HSB (Munich Re), sem custo extra no lançamento (2020) | Mostra como "garantir" resultado de IA industrial usando **seguro** | 🟡 F12 |
| Uptake, SparkCognition, Sight Machine | IA industrial / manutenção preditiva | Preço público: não encontrado. Fontes secundárias dizem assinatura por ativo ou por unidade, com cotação sob consulta | Concorrentes diretos do produto, mas sem cobrança por resultado confirmada | 🔴 F21 |
| Intercom Fin | Agente de IA de atendimento | US$ 0,99 por resolução (confirmada pelo cliente ou por saída sem pedir mais ajuda); escalonamento não é cobrado; uma cobrança por conversa | Cobra por resultado simples de contar; definição de "resolução" é o ponto de disputa | 🟢 F9 |
| Sierra | Agentes de IA de atendimento | Por resultado (caso resolvido, empréstimo originado, assinante retido); se passa para humano, não cobra; contrato misto (volume + resultado). Valores de contrato: não encontrado | Cobrança por resultado em grande escala | 🟡 F10 (blog do próprio fornecedor + imprensa) |
| Zendesk | Agentes de IA de atendimento | ~US$ 1,50 por resolução automática (compromisso) ou ~US$ 2,00 (pay-as-you-go); recomenda taxa base + resultado, com mínimos e tetos | Exemplo de modelo híbrido com piso e teto | 🟡 F3 |
| Thrive Holdings / General Catalyst (Long Lake) | Compra e opera empresas de serviços com IA | Não cobra: fica com a margem da empresa comprada. Long Lake cita 40 aquisições em ~2,5 anos | Alternativa à nossa tese: dono em vez de parceiro de ganho | 🟢 F19, 🟡 F20 |
| Recuperação de créditos tributários (Brasil) | Recuperar impostos pagos a mais | Honorário só se houver êxito; percentuais citados em decisões: 10% (caso TJSC) e 15% (exemplo ilustrativo). Faixa de mercado: não encontrada | Cobra % do valor recuperado, só no êxito; é "obrigação de resultado" na Justiça | 🟡 F22, 🔴 F23 |
| ESCOs no Brasil (ABESCO) | Eficiência energética por contrato de desempenho | Remuneração pela economia gerada; financiamento por capital do cliente, recursos de distribuidoras (PEE) ou banco | Mesmo modelo, mas com mercado pequeno e problemas de financiamento | 🟡 F15, 🟡 F16 |

---

## 3. Mecânica contratual da cobrança por resultado

**3.1 Linha de base**
- O IPMVP define economia como (consumo do período-base − consumo do período de relato) ± ajustes. A fórmula é de [F3b].
- Regras do período-base: deve cobrir um ciclo normal completo de operação, só incluir períodos em que os fatores que afetam o consumo são conhecidos e ficar logo antes da decisão de investir [F3b].
- A linha de base de lucro de uma indústria tem mais fatores do que energia (preço, demanda, câmbio, mix). O IPMVP não resolve isso, mas mostra o método: medir, modelar, ajustar e documentar. Nosso caso precisa de métrica própria (H1, H2).

**3.2 M&V e opções**
- O IPMVP tem 4 opções: A e B (medir só o equipamento afetado, com parâmetro-chave ou todos os parâmetros), C (medir a instalação inteira) e D (simulação calibrada) [F3b].
- Nos EUA o shared savings antigo usava, na prática, a opção C (conta de energia), que é a mais intuitiva, mas a mais exposta a mudanças fora do controle da ESCO [F1].
- Os princípios do IPMVP: preciso, completo, **conservador** (não superestimar), consistente, relevante e **transparente** (qualquer terceiro entende e reproduz). O custo da medição deve ser "pequeno" frente ao valor medido [F3b].

**3.3 Ajuste por fatores externos**
- Ajustes **de rotina** (clima, produção) e **fora de rotina** (ampliação, novo equipamento, mudança de uso) [F3b].
- O guia da EVO chama o ajuste fora de rotina de o mais abusado: depende de julgamento do engenheiro e pode inflar ou esconder resultado, mais ainda quando quem mede é quem implantou [F3c].
- Nos contratos federais dos EUA, a garantia, a linha de base e o método de ajuste ficam no mesmo documento, com procedimento anual de resolução de disputas [F4].

**3.4 Garantia, pisos e tetos**
- Na ESCO moderna, a ESCO garante a economia e paga a diferença se falhar; o cliente fica com o risco de preço [F2].
- No shared savings o ESCO tem fatia maior no começo para pagar o investimento e a fatia cai com o tempo; se a economia não cobre o custo, a ESCO perde [F2].
- Na Kaeser: base fixa até o volume combinado, excedente cobrado à parte [F6]. Zendesk sugere taxa de plataforma + resultado, com mínimos e tetos para reduzir a volatilidade [F3]. Intercom ofereceu garantia em dinheiro (pagaria US$ 1 milhão se não atingir 65% de resolução, segundo a imprensa, 🔴 não confirmado em fonte primária) [F24].

**3.5 Prazo**
- Signify: 5 anos típicos [F7]. Hilti: 3 a 5 anos [F13]. Palantir: 1 a 5 anos, com cancelamento por conveniência em muitos contratos [F11]. Rolls-Royce: o contrato pode durar o ciclo de vida do motor, ou prazo fixo [F14].

**3.6 Auditoria independente**
- O IPMVP recomenda que um terceiro faça ou revise a M&V [F3c]. Compradores de IA querem a medição no **sistema do cliente**, com linha de base fixada **antes** do início, porque "o fornecedor corrige a própria prova" [F10b: CIO.com].
- Quem define o resultado e cobra é a crítica central à IA por resultado: "vendida antes de existir um jeito acordado de medir" [F10c: TechTarget].

**3.7 Fim do contrato e o equipamento**
- ESCO (EUA): em muitos acordos a propriedade passa ao cliente no fim, tanto em shared quanto guaranteed [F2].
- Signify: cliente renova ou devolve; a Signify recupera para reuso, reforma ou reciclagem [F7].
- Rolls-Royce: depende do produto: troca por motor com vida restante, revisão total ou parcial [F14].
- Kaeser, Hilti: o equipamento continua do fornecedor durante o contrato; condições de saída por contrato: não encontrado [F6, F13].
- **Modelos e dados da IA no fim do contrato: nenhuma referência encontrada.** É lacuna do mercado, não só da pesquisa.

---

## 4. Brasil

**4.1 ESCOs e contratos de desempenho**
- A ABESCO e estudos do MMA descrevem o contrato de eficiência como aquele em que a remuneração vem exclusivamente da economia gerada; o MMA diferencia isso das PPPs, que misturam parte fixa com metas [F15]. Não consegui abrir o estudo jurídico completo (página exigiu autenticação).
- O mercado de ESCOs no Brasil é pequeno. Apontam como barreiras: capacidade limitada de endividamento das ESCOs para financiar projetos [F16] e pouca demanda/pipeline [F25]. Números atuais de mercado: **não encontrado**.

**4.2 Consultorias com êxito para médias empresas**
- Recuperação de créditos tributários: modelo de risco com honorário só no êxito é comum [F23]. Decisões do TJSC tratam o contrato como **obrigação de resultado**, em que o pagamento exige comprovar o êxito [F22]. Há alerta de que a promessa agressiva ("caça-créditos") vira passivo para a empresa [F23].
- Consultoria de redução de custos com % da economia no Brasil: **não encontrado** em fonte confiável. Um dado útil: estudo da Bain (2013, Brasil, Argentina, Chile e Peru) apontou que só 19% das empresas que cortaram custos mantiveram mais de 75% do ganho após dois anos [F26] (🟡, citado por busca; conferir o documento). Isso afeta quem cobra "enquanto durar".

**4.3 Aspectos legais e tributários (a conferir com profissional)**
- Cláusula leonina: o art. 1.008 do Código Civil proíbe excluir sócio dos lucros ou das perdas. As fontes que li tratam isso para sociedades; não achei fonte dizendo que vale para prestação de serviço com % do ganho, e dizem que desequilíbrio excessivo é que invalida [F27] (🔴).
- Se o pagamento é "% do lucro adicional do cliente", há risco de ser confundido com sociedade (por exemplo, sociedade em conta de participação). **Não encontrei fonte sobre isso**; é pergunta para advogado.
- Tributação (ISS, PIS/Cofins, locação vs serviço, equipamento cedido): **não encontrado**. A Kaeser diz que o modelo converte custo fixo em custo variável com vantagem fiscal, mas é afirmação de fornecedor [F6].

**4.4 Financiamento do hardware**
- **BNDES Finame:** financia máquinas e equipamentos novos, nacionais e credenciados. A linha Máquinas 4.0 cobre equipamentos com manufatura avançada e IoT, até 100%, prazo de até 10 anos e carência de até 2 (dado da busca; conferir condições vigentes) [F17]. Para micro, pequenas e médias o acesso é por banco credenciado [F17]. Empresas que alugam equipamento podem ser financiadas se o bem não for sublocado e não forem arrendadoras [F17].
- **BNDES FGEnergia:** garantia de crédito para eficiência energética de micro, pequenas e médias empresas; já houve cobertura de 80% do financiamento, com o restante por aval (dado de 2021–2022, valores atuais a conferir). A norma foi reeditada em 10/2025 [F18]. Só vale para projetos de eficiência energética, não para IA em geral.
- **Leasing:** a Resolução CMN 4.977/2021 substituiu a 2.309/1996 e rege o arrendamento com o tratamento tributário da Lei 6.099/1974. Não confirmei os critérios atuais de leasing operacional [F28].
- **FIDC:** fundo que compra recebíveis. Não achei fonte que confirme FIDC financiando contratos de equipamento como o nosso. Em 10/2026, notícia de escritório de advocacia cita novas regras de FIDCs sob crítica [F29] (🔴; não li o conteúdo inteiro).

---

## 5. Riscos e fracassos

| Caso | O que deu errado | Lição | Fonte |
|---|---|---|---|
| Shared savings dos EUA (anos 1980) | Preço da energia caiu, as economias ficaram abaixo do esperado, o crédito das ESCOs sofreu; disputas e processos sobre quem mudou o quê (mais área, mais produção, má operação); uma grande empresa do setor faliu em escândalo de créditos fiscais (nome não encontrado) | Dividir um número que o cliente também influencia gera briga. Garantia + M&V formal + regras de ajuste resolvem parte | 🟡 F1 (LBNL), 🟡 F2 |
| Perda de interesse no shared savings | Quando o cliente paga % da economia, ele tem incentivo para contestar a economia medida | O cliente precisa de acesso aos dados e a uma medição que ele aceite | 🟡 F2 |
| ESCO que "garante" mas se protege | A geração seguinte de contratos garantiu a economia, mas quase isolou a ESCO dos riscos (medição única na aceitação, valor fixado no resto do prazo), e o atrativo original se perdeu | Garantia sem medição contínua vira promessa vazia; medição contínua exige confiança | 🟡 F1 |
| Contrato de desempenho com troca de equipamento não orçada | Um artigo cita acordo de 20 anos em que a ESCO ficou com economias e manutenção, mas sem orçamento para repor equipamentos | Definir quem paga reposição e manutenção durante o contrato | 🔴 F4b (não consegui abrir o artigo; conferir) |
| IA por resultado em atendimento | Dúvida sobre o que é "resolvido"; cliente que desistiu parece satisfeito; Zendesk conta 72 h de silêncio como resolução; handoffs sem consenso sobre cobrança; previsibilidade de orçamento ruim | Definir resultado por escrito e testar casos reais antes de assinar | 🟡 F10c, 🟡 F10b |
| Adoção real ainda pequena | Bain: só cerca de 10% dos fornecedores de SaaS/IA com preço híbrido usam medidor por resultado; atendimento é o único setor onde decolou | Nossa cobrança é novidade para a indústria; a venda será educativa | 🟡 F10b |
| Redução de custos que não dura | Só 19% mantêm mais de 75% do ganho após 2 anos (estudo Bain, 2013) | Ganho pode evaporar sem processo; a gente deve medir persistência | 🟡 F26 |
| Uptake (manutenção preditiva) | Demissões e, segundo notícia de 03/2026, venda planejada para a Bosch; **não achei análise de causas** | Não tirar lição sem fonte | 🔴 F21 |
| Garantia do Augury | Falhas por desgaste normal provavelmente não cobertas (opinião de analista); cobertura inicial só para bombas e compressores | Garantia de IA precisa de escopo limitado e seguro | 🟡 F12 |
| Dados de realização | Em projetos federais dos EUA, a economia realizada foi 102% da proposta em ESPC contra 67% em projetos sem contrato de desempenho. O próprio artigo diz que são dados preliminares, com ressalvas | Garantia + M&V parecem melhorar o resultado, mas a evidência é preliminar | 🟡 F1b (LBNL, 2014) |

---

## 6. Recomendações para moldar o nosso modelo (hipóteses)

Todas são H (hipótese). A decisão é sua.

**H1. Medir por módulo, não pelo lucro da empresa inteira.** A lição do IPMVP e do shared savings antigo é que medir a "conta final" expõe o contrato a tudo que muda no cliente. Hipótese: cobrar sobre ganhos isolados por área (ex.: horas de máquina parada evitadas, estoque parado reduzido, refugo), cada um com sua linha de base, e só depois somar. Fontes: F1, F3b, F5, F6.

**H2. Linha de base congelada antes do início, no sistema do cliente, com ciclo completo.** Período-base que cubra um ciclo normal de produção, assinado pelas duas partes antes de ligar. Fontes: F3b, F10b.

**H3. Regras de ajuste escritas no contrato, com limite.** Lista de ajustes de rotina (volume produzido, preço de insumo, câmbio) e de fora de rotina (nova linha, parada longa, fusão), com limites e quem decide. Cláusula de ajuste por mercado cobre o item "lucro caiu por fator externo". Fontes: F3b, F3c, F4.

**H4. M&V auditável por terceiro, com acesso do cliente aos dados.** Como a própria empresa mede e recebe, hipótese: contrato dá ao cliente direito de auditoria por terceiro (pago por nós em caso de diferença relevante) e dashboard com os mesmos dados. O Harness (IA da empresa) pode revisar o método, mas **não substitui** a auditoria do cliente. Fontes: F3c, F10b, F10c.

**H5. Parte fixa pequena (piso) além dos 20%.** Quase todo modelo que sobreviveu tem base fixa: Kaeser (volume-base), Zendesk (taxa base), Augury (assinatura), C3.ai (mensalidade). Hipótese: uma mensalidade mínima de manutenção/atualização cobrindo o custo de operar, e os ~20% sobre o ganho acima da linha de base. Isso também ajuda o caixa. Fontes: F3, F6, F8, F12. Valor: não encontrado, a definir.

**H6. Teto e escalonamento dos 20%.** Teto anual (por exemplo, % da taxa de instalação ou do ganho total) e percentual que cai conforme o hardware é pago, como no shared savings (ESCO recebe fatia maior no começo e menor depois). Fontes: F2, F3.

**H7. Prazo de 3 a 5 anos, com fim definido.** Alinhado a Signify, Hilti e ao ciclo de vida típico do hardware. No fim: (a) renovar, (b) cliente compra o hardware pelo valor residual, ou (c) devolve; e deixar escrito o que acontece com modelos e dados (lacuna do mercado: não achei referência). Fontes: F7, F13, F14, F2.

**H8. Financiar o hardware fora do balanço da empresa.** Opções a validar: Finame Máquinas 4.0 em nome do cliente (se o equipamento for nacional e credenciado), leasing do hardware com cessão dos recebíveis, e, em escala, FIDC. A taxa de instalação "inclui o hardware" pode ser cobrada em parte como entrada e o restante dentro da parcela fixa (H5). Fontes: F17, F28, F16, F18. Não achei fonte que prove que FIDC serve para esse caso.

**H9. Seguro ou garantia limitada em vez de promessa aberta.** Augury usa seguro para garantir diagnóstico. Hipótese: garantia de funcionamento do módulo com seguro para falhas do modelo, escopo limitado. Fonte: F12.

**H10. Começar por um piloto pago pequeno, não grátis.** Palantir dá bootcamps grátis ou baratos e o 10-K reconhece que podem gerar pouca ou nenhuma receita; C3.ai trocou o piloto por uma fase de produção paga. Hipótese: etapa paga e curta que já mede a linha de base. Fontes: F8, F11.

**H11. Consulta jurídica e tributária antes de fechar a cláusula dos 20%.** Pontos: natureza do contrato (prestação de serviço, locação de equipamento, algo parecido com sociedade), cláusula leonina, tributação (ISS, PIS/Cofins, locação) e aceitação do contrato como "obrigação de resultado". Fontes: F22, F27. Resposta: não encontrada.

**H12. Preparar-se para a comparação com "comprar a empresa".** O modelo de Thrive/General Catalyst compete pela mesma ideia (ganhar com a IA em vez de vender a IA). Diferença a destacar: dono da média indústria mantém o controle. Fontes: F19, F20.

---

## 7. Lista de fontes

**ESCO, M&V e contratos de desempenho**
- F1 🟡 Coleman, Earni, Slattery, Walker. *M&V in ESPC: The U.S. Federal Experience and Implications for Developing ESPC Markets* (LBNL, Energise 2020). https://escholarship.org/uc/item/6mk068nw (li o PDF)
- F1b 🟡 Coleman, Earni, Williams. *Could what that ESCO sales rep said really be true? Savings realization rates in ESPC versus bid-to-spec projects* (LBNL, 2014). https://www.osti.gov/servlets/purl/1172647 (li o PDF)
- F2 🟡 Hawaii State Energy Office. *Pros and Cons of Guaranteed vs. Shared Energy Savings* (fev. 2013). https://energy.hawaii.gov/wp-content/uploads/2012/06/Pros-and-Cons-of-guaranteed-vs.-shared-energy-savings-2013.pdf (li o PDF)
- F3b 🟢 EVO. *IPMVP Generally Accepted M&V Principles* (out. 2018). https://evo-world.org/images/corporate_documents/IPMVP-Generally-Accepted-Principles_Final_26OCT2018.pdf (li o PDF)
- F3c 🟢 EVO. *Stopping M&V adjustment abuse* (M&V Focus, jun. 2018). https://www.evo-world.org/en/news-media/m-v-focus/858-magazine-issue-2/1094-stopping-m-v-adjustment-abuse
- F4 🟢 DOE/FEMP. *Understanding Your ESPC Savings Guarantee*. https://www.energy.gov/sites/prod/files/2019/02/f59/understanding-espc-savings-guarantee.pdf (visto só em trecho de busca)
- F4b 🔴 Buildings.com. *Beware the Fine Print in Performance Contracts*. https://www.buildings.com/articles/29014/beware-fine-print-performance-contracts (não consegui abrir; baseado em trecho de busca)

**Hardware e uso como serviço**
- F5 🟢 Rolls-Royce. TotalCare. https://www.rolls-royce.com/products-and-services/civil-aerospace/services/totalcare
- F14 🟡 Morgan Lewis. *A Practical Guide to Aircraft Engine RPFH Agreements* (jan. 2024). https://www.morganlewis.com/pubs/2024/01/a-practical-guide-to-aircraft-engine-rpfh-agreements
- F6 🟡 Kaeser, material de fornecedor e imprensa técnica. https://www.controldesign.com/management/financials/article/11415239/hands-off-utilities-guaranteed e https://www.processonline.com.au/content/pneumatics-hydraulics/news/buying-compressed-air-like-all-other-utilities-72358256
- F7 🟡 Signify (brochura LaaS) e Ellen MacArthur Foundation. https://www.assets.signify.com/is/content/Signify/Assets/signify/global/20250319-LaaS-Campaign-Brochure.pdf e https://www.ellenmacarthurfoundation.org/case-studies/selling-light-as-a-service
- F13 🟢 Hilti. Fleet Management. https://www.hilti.co.uk/content/hilti/E1/GB/en/business/business/equipment/fleet-management.html

**IA industrial e plataformas**
- F11 🟢 Palantir. Form 10-K FY2024 (trechos: riscos, pilotos e bootcamps, prazo). https://www.sec.gov/Archives/edgar/data/1321655/000132165525000022/pltr-20241231.htm (li só os primeiros 100 mil caracteres; a parte de MD&A sobre preços não foi lida)
- F8 🟢 C3.ai. Form 10-K FY2024 e FY2025 (via resultado de busca). https://www.sec.gov/Archives/edgar/data/1577526/000162828024028786/ai-20240430.htm
- F12 🟡 TechTarget (jun. 2020), Augury Guaranteed Diagnostics. https://www.techtarget.com/searchenterpriseai/news/252484554/Predictive-maintenance-vendor-launches-AI-warranty e ABI Research sobre a garantia de perda de produção (dez. 2023). https://abiresearch.com/market-research/insight/7783576-augury-updates-its-iot-based-guaranteed-di
- F21 🔴 Uptake/SparkCognition/Sight Machine: sem preço público. https://en.wikipedia.org/wiki/Uptake_(business), https://sparkcognition.com/products/industrial-ai-suite/, https://www.industryweek.com/leadership/corporate-finance/article/55388906/industrial-ai-will-fail-without-a-new-pricing-model (opinião; não consegui abrir)

**IA por resultado**
- F9 🟢 Intercom, Central de Ajuda, *Fin resolutions*. https://www.intercom.com/help/en/articles/8205718-fin-resolutions-how-are-they-measured
- F10 🟡 Sierra, *outcomemaxxing* (blog do fornecedor). https://sierra.ai/uk/blog/outcomemaxxing
- F3 🟡 Zendesk, *Understanding outcome-based pricing* (marketing do fornecedor). https://www.zendesk.com/blog/outcome-based-pricing/
- F10b 🟡 CIO.com, *IT leaders aren't sold on outcome-based software pricing*. https://cio.com/article/4249850/it-leaders-arent-sold-on-outcome-based-software-pricing.html
- F10c 🟡 TechTarget, *Outcome-based AI pricing hits a measurement problem*. https://www.techtarget.com/enterprise-software/feature/Outcome-based-AI-pricing-hits-a-measurement-problem
- F24 🔴 Garantia do Intercom (US$ 1 milhão): só em resultado de busca, fonte original não verificada. https://dev.to/thesythesis/the-outcome-tax-3161

**AI rollups**
- F19 🟢 General Catalyst, *Manufacturing Outliers: Long Lake*. https://www.generalcatalyst.com/stories/manufacturing-outliers-long-lake
- F20 🟡 The Next Web, Thrive Holdings. https://thenextweb.com/news/thrive-holdings-2bn-12bn-valuation-softbank-ai-rollup (só trecho de busca)

**Brasil**
- F15 🟢 MMA, *Estudo jurídico: contratos de desempenho* (não consegui abrir o PDF; baseado em trecho de busca). https://www.gov.br/mma/pt-br/assuntos/mudanca-do-clima/mitigacao/repositorio/projeto-3e/publicacoes/estudo-juridico-pee-v01.pdf
- F16 🟢 MMA, *O estado da arte dos contratos de desempenho no Brasil* (2013). https://www.gov.br/mma/pt-br/assuntos/mudanca-do-clima/mitigacao/repositorio/projeto-3e/publicacoes/o-estado-da-arte-dos-contratos-de-desempenho-no-brasil-2013-seminario-eficiencia-energetica-e-mudanca-do-clima
- F17 🟢 BNDES Finame. https://www.bndes.gov.br/wps/portal/site/home/financiamento/finame e https://www.bndes.gov.br/wps/portal/site/home/financiamento/produto/bndes-finame-maquinas-40
- F18 🟢 BNDES FGEnergia. https://www.bndes.gov.br/wps/portal/site/home/financiamento/garantias/bndes-fgenergia e FAQ https://www.bndes.gov.br/wps/portal/site/home/financiamento/garantias/bndes-fgenergia/faq-instituicoes-tomadores-do-emprestimo
- F25 🟡 Carbon Trust, *TI4E* (2017). https://www.carbontrust.com/resources/reports/advice/ti4e-transformative-investments/
- F22 🟡 TJSC, acórdãos sobre honorários de êxito em recuperação tributária (via busca). https://www.legjur.com/jurisprudencia/eme/511.6926.5357.5588
- F23 🔴 Migalhas e Jornal Contábil sobre recuperação de créditos e risco. https://www.migalhas.com.br/depeso/461779/ressarcimento-de-pis-e-cofins e https://jornalcontabil.com.br/noticia/recuperacao-de-creditos-controversos-e-procedimentos-equivocados-geram-graves-danos-as-empresas/
- F26 🟡 Bain & Company, *Controle de custos* (2013). https://www.bain.com/contentassets/dda171cb07e24d0783881b744daf81e1/controle-custos_por.pdf (dado vindo de resumo de busca)
- F27 🔴 Âmbito Jurídico, cláusula leonina. https://ambitojuridico.com.br/clausula-leonina/
- F28 🟢 Banco Central, Resolução CMN 2.309/1996 (revogada) e CMN 4.977/2021. https://normativos.bcb.gov.br/Lists/Normativos/Attachments/45787/Res_2309_v7_P.pdf e https://www.legisweb.com.br/legislacao/?id=424712
- F29 🔴 Mayer Brown, novas regras de FIDC (10/2026). https://www.mayerbrown.com/pt/news/2026/10/especialistas-criticam-novas-regras-para-fidcs-e-alertam-que-fonte-de-recursos-de-35-bilhoes-de-reais-sera-bloqueada

---

## 8. Lacunas

- Percentuais de mercado de success fee em consultoria de custos e tributária: não encontrados.
- Preço exato de Palantir, Uptake, SparkCognition e Sight Machine: não encontrado.
- Tratamento jurídico e tributário de "% do lucro adicional de terceiro" no Brasil: não encontrado.
- FIDC para contratos de equipamento: não encontrado.
- Fim de contrato para modelos de IA e dados: nenhuma referência.
- Condições atuais do BNDES (taxa, prazo, % financiado): conferir direto no banco credenciado.
