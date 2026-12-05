# SPEC da página — o painel do cliente

**Status:** 0.1 · rascunho de 05/12/2026 · Prazo: domingo 06/12/2026.
**Depende de:** [SPEC.md](../SPEC.md) (a empresa). Decisões marcadas com (D); hipóteses com (H).

## 1. O que é
**Decisão (D, 05/12), nas palavras do usuário:** "Página interativa será a entrega para o nosso cliente. A página deve mostrar cada um dos processos monitorados, modelos usados e o seu rendimento."

- A página é o painel que o **dono da média indústria** (a persona) vê em 2035, depois que a fábrica foi instalada na empresa dele.
- Ela serve também como a entrega do case: mostra, funcionando, para quem a empresa é, como resolve o problema e por que só é possível em 2035.

## 2. Para quem
- **Usuário da página:** o dono da indústria (D).
- **Quem avalia o case:** a banca da Norte, que vê a página como se fosse o dono.

## 3. O que a página mostra (D, 05/12)
1. **Os processos monitorados**, organizados por área da indústria (a base é organizada por área; ver SPEC §4).
2. **Os modelos usados** em cada processo: qual modelo da base, como foi ajustado para a empresa, onde roda (dentro da empresa).
3. **O rendimento** de cada modelo e de cada processo.

## 4. Ligações com o SPEC da empresa (H)
- **Relatório de resultado (SPEC §6):** a empresa mede as métricas e entrega ao cliente. A página pode ser esse relatório, em forma de painel.
- **Lucro adicional e a parte de 20% (SPEC §6):** o dono quer ver quanto ganhou e quanto pagou.
- **Etapa 6 e o Harness (SPEC §5):** o que voltou para a base, sem dados, e o que o Harness liberou.
- **Tudo in-house (SPEC §4):** a página roda dentro da empresa, sem dados saindo.

## 5. Decisões em aberto
- [ ] A empresa-exemplo: qual indústria fictícia aparece no painel (tipo, tamanho, nome)
- [ ] Quais áreas e processos aparecem
- [ ] O que é "rendimento": quais métricas por modelo e por processo
- [ ] O que entra além dos processos (lucro adicional, parte paga, Harness, linha de base)
- [ ] Interações: o que o dono pode clicar, filtrar ou simular
- [ ] Como o "por que 2035" aparece na página
- [ ] Visual, idioma e tom
- [ ] Como a página é publicada e enviada
