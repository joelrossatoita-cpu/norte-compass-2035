# Criptografia pós-quântica: onde estão as possibilidades

**Data:** 27/11/2026 · Continuação de [computacao-quantica.md](computacao-quantica.md). ⚠️ = a conferir na fonte original.

---

## Primeiro, o que "atrasado" quer dizer

O case pede a empresa **como ela existe em 2035**, não fundada em 2035. Ela pode ter nascido em 2028 e chegar a 2035 já grande. O ponto é outro: em 2035, **a migração comum (trocar RSA por algoritmos novos em bancos, nuvem e navegadores) já foi feita pelos grandes**: os fornecedores de nuvem, as fabricantes de chips, as certificadoras (DigiCert, Entrust, Thales), IBM e consultorias. Já existem até ferramentas de inventário de criptografia (CBOM), da IBM e de várias startups. [PostQuantum](https://postquantum.com/post-quantum/cryptographic-inventory-vendors/) · [Dark Reading](https://darkreading.com/cybersecurity-operations/getting-past-post-quantum-cryptography-discovery)

Então a pergunta útil não é "quem ajuda a migrar?". É: **o que a migração deixa para trás, e o que acontece quando o dia Q chegar?**

Linha do tempo para pensar:

```
2026 ──── 2030 ──────────── 2035 ──────────── 203X?
 │         │                  │                  │
 hoje   NIST desaconselha   NIST proíbe        dia Q (computador
         RSA/curvas          RSA/curvas         quântico quebra
                                                RSA de verdade)
 ◄──── migração ────►  ◄── o que sobrou ──►  ◄── o que quebrou ──►
```

---

## As possibilidades, por momento

### A. A cauda longa que ninguém migra
**Antes de 2035 · originalidade média**

- **O problema:** os grandes migram. Prefeituras, hospitais, cooperativas de crédito, cartórios, escolas, pequenos provedores de internet e empresas médias não têm equipe nem dinheiro. No Brasil isso são dezenas de milhares de organizações.
- **O que a empresa faria:** migração "como serviço" para quem não tem equipe: descobre onde há criptografia antiga, troca o que dá, isola o que não dá e emite um atestado.
- **Quem paga:** a própria organização, ou o regulador/associação que obriga (Banco Central para cooperativas, CNJ para cartórios, Ministério da Saúde para hospitais).
- **Por que 2035:** é o prazo. Quem não migrar perde conformidade, seguro e capacidade de conversar com bancos e com o governo.
- **Risco:** cara de "consultoria de TI", pouco inovadora; tende a virar produto de quem já vende segurança.

### B. O que não dá para atualizar
**Antes e depois de 2035 · originalidade alta**

- **O problema:** medidores de energia, equipamentos industriais, aparelhos médicos, semáforos, sensores de barragem e carros têm criptografia gravada no chip, que **não pode ser trocada em campo**. Alguns nunca vão ser atualizados. [TechRadar](https://www.techradar.com/pro/the-post-quantum-smart-meter-challenge-that-could-cut-off-households) · [Bank Info Security](https://www.bankinfosecurity.com/post-quantum-deadlines-collide-ot-reality-a-32524) · [CISA](https://cisa.gov/sites/default/files/2024-10/Post-Quantum%20Considerations%20for%20Operational%20Technology%20%28508%29.pdf)
- Os algoritmos novos são mais pesados e "não são troca direta" em aparelhos fracos. [GSMA](https://www.gsma.com/solutions-and-impact/technologies/security/wp-content/uploads/2025/02/Post-Quantum-Cryptography-in-IoT-Ecosystem-1.pdf)
- **O que a empresa faria (opções):**
  - uma "casca" pós-quântica: um pequeno aparelho ou gateway que envolve o equipamento antigo e fala com o mundo em criptografia nova;
  - mapear e dar nota ao risco de cada equipamento, para decidir entre envolver, trocar ou aceitar;
  - financiar a troca dos equipamentos (substituição como serviço).
- **Quem paga:** distribuidoras de energia, saneamento, hospitais, indústria, mineradoras.
- **Por que 2035:** a regra proíbe, e os equipamentos instalados nos anos 2020 ainda estarão em campo.

### C. O passado assinado
**Precisa acontecer antes do dia Q · originalidade alta · muito brasileira**

- **O problema:** o Brasil assina tudo digitalmente com a ICP-Brasil: escrituras, procurações, contratos, diplomas, notas fiscais, receitas médicas, processos judiciais. Só o e-Notariado já tem **de 9 a 10 milhões de atos online** desde 2020 (cerca de 2,9 milhões são escrituras e procurações). [CNB/SP](https://cnbsp.org.br/2026/03/03/exame-brasil-supera-9-milhoes-de-atos-notariais-online-com-uso-de-blockchain/) · [e-Notariado](https://www.notariado.org.br/e-notariado-completa-seis-anos-e-consolida-ecossistema-de-atos-digitais-com-reconhecimento-internacional/)
- Quando o RSA puder ser quebrado, **qualquer um poderá forjar uma assinatura antiga**. Uma escritura de 2024 deixa de provar sozinha que é autêntica.
- **A técnica para salvar já existe, mas ninguém opera em escala:** "re-carimbar" periodicamente o documento com um carimbo do tempo mais forte (PAdES-LTA), antes de o algoritmo antigo cair. Os especialistas chamam a troca de algoritmo de "a parte menos resolvida" da assinatura pós-quântica, e **um carimbo que não é renovado a tempo não pode ser consertado depois**. [Encryption Consulting](https://www.encryptionconsulting.com/post-quantum-document-signing-long-term-validation/) · [Entrust](https://www.entrust.com/it/resources/learn/what-is-long-term-validation)
- **O que a empresa faria:** guarda e re-ancoragem contínua da prova de autenticidade de arquivos assinados (cartórios, tribunais, universidades, bancos, hospitais), com selo pós-quântico e validade jurídica.
- **Quem paga:** cartórios, tribunais, universidades, bancos, empresas com arquivo legal obrigatório.
- **Por que 2035:** a janela fecha. Depois do dia Q, o que não foi re-ancorado vira palavra contra palavra.
- **Ligação com outras ideias:** conversa com o "cartório da realidade" de [tecnologia-territorios.md](tecnologia-territorios.md).

### D. O que já foi roubado
**Depois do dia Q · originalidade alta**

- **O problema:** "colha agora, decifre depois". Dados cifrados roubados hoje (vazamentos, tráfego interceptado) passam a ser legíveis quando o dia Q chegar. Vazamentos "antigos e inofensivos" viram vazamentos reais 10 anos depois. [CSA](https://labs.cloudsecurityalliance.org/research/csa-research-note-pqc-harvest-now-decrypt-later-enterprise-2/) · [CSIS](https://www.csis.org/analysis/us-banking-system-ready-post-quantum-future)
- **O que a empresa faria (opções):**
  - inteligência de exposição: descobrir quais dados de uma empresa foram colhidos e quais se tornam legíveis;
  - seguro "quântico" de vazamento retroativo;
  - resposta a incidente pela LGPD: avisar titulares e trocar senhas, chaves e biometrias.
- **Quem paga:** empresas sujeitas à LGPD, seguradoras.
- **Risco:** depende de o dia Q chegar perto de 2035 (entre 1 em 6 e 1 em 2 de chance). Funciona melhor como "empresa que se prepara para o dia Q".

### E. O dinheiro digital exposto
**Antes e depois do dia Q · originalidade média-alta · arriscada**

- **O problema:** cerca de 30% do bitcoin está em endereços vulneráveis, incluindo cerca de 1,1 milhão de BTC de Satoshi e de 3 a 4 milhões de BTC perdidos que nunca vão migrar. [Glassnode](https://insights.glassnode.com/measuring-bitcoins-quantum-exposed-supply/) · [Crypto Briefing](https://cryptobriefing.com/bitcoin-quantum-computing-risk-470-billion/)
- **O que a empresa faria (opções):** custódia pós-quântica, migração assistida de carteiras, ou arbitragem de quem é dono de moedas "achadas" depois do dia Q.
- **Risco:** mundo cripto, regulação incerta, pode não combinar com a tese da Norte.

### F. A nota de risco quântico
**Antes de 2035 · originalidade alta · cara de VC**

- **O problema:** seguradoras, reguladores, compradores de empresas (fusões e aquisições) e investidores precisam saber quão exposta uma empresa está, sem auditar tudo por dentro.
- **O que a empresa faria:** uma "agência de rating" de prontidão quântica, que mede de fora e por dentro e dá uma nota usada para precificar seguro, crédito e due diligence.
- **Quem paga:** seguradoras, fundos (inclusive VCs), bancos, reguladores.
- **Por que 2035:** a regra do NIST e o risco do dia Q tornam a exposição quântica uma linha obrigatória de risco, como hoje é o risco cibernético.

---

## Comparação

| | Originalidade | Ligação com o Brasil | Força do "por que 2035" | Concorrência provável | Fácil de mostrar funcionando |
|---|---|---|---|---|---|
| A. Cauda longa | Média | Alta | Alta | Alta (TI e segurança) | Média |
| B. O que não atualiza | Alta | Média-alta | Alta | Média | Alta (aparelho + painel) |
| C. Passado assinado | Alta | **Muito alta** (ICP-Brasil, cartório) | **Muito alta** (janela que fecha) | Baixa-média | Alta (documento "salvo" vs. "forjável") |
| D. O que já foi roubado | Alta | Média | Média (depende do dia Q) | Baixa | Média |
| E. Dinheiro digital | Média-alta | Baixa | Média | Média | Média |
| F. Nota de risco | Alta | Média | Alta | Baixa-média | Alta (relatório e nota) |

## Perguntas para escolher

1. Você prefere uma empresa que vive **antes** do dia Q (prevenção, com prazo certo) ou **depois** (crise, mais dramático e mais incerto)?
2. O cliente é **governo e instituições** (cartórios, tribunais, prefeituras), **empresas** (energia, indústria, seguros) ou **pessoas**?
3. Quer algo **físico** (aparelho, como em B) ou **só software e serviço** (C, D, F)?

## A verificar
- Prazo de guarda legal de documentos no Brasil (prontuário médico, documentos fiscais, acervo acadêmico).
- Número de certificados ICP-Brasil emitidos e de documentos assinados por ano.
- O que a IN ITI 35/2026 exige de fato.
- Quantidade de medidores inteligentes e equipamentos industriais conectados no Brasil.
