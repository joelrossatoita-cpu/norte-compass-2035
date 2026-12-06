# Workflow de preparação do vídeo Norte Compass

O vídeo acompanha Joel desde a primeira conversa com o Claude até a escolha de como apresentar o case. O fio da história é a mudança no jeito de investigar uma ideia para 2035. A banca pede que ele explique o que tentou, o que deu errado e como usou IA. A gravação pode ser em português e deve durar até três minutos.

| Etapa | Quem faz | Entrega para a próxima pessoa |
|---|---|---|
| 1. Reconstruir o projeto | Agente de apuração | Percorre o repositório e os históricos de Claude e Codex ligados ao case. Para cada episódio que pode entrar no vídeo, identifica o que Joel pediu, o que a IA fez, o que mudou e onde conferir. Registra eventuais lacunas. |
| 2. Escrever para a câmera | Agente roteirista | Usa os episódios apurados para escrever a fala em primeira pessoa. Abre com uma decisão de Joel e acompanha o que ele tentou, quais ideias descartou e como usou o que descobriu na entrega final. Indica em separado quando vale mostrar o protótipo. |
| 3. Revisar para a banca | Agente revisor | Confere a autoria das decisões, confere cada virada com os registros da época e verifica se alguém que nunca abriu o site consegue acompanhar a história. Ajusta a fala e estima a duração com pausas. |
| 4. Ensaiar e entregar | Joel | Lê o roteiro em voz alta com cronômetro, ajusta as palavras à própria voz e grava. Confere a duração do arquivo final e testa o link em uma janela anônima até o vídeo começar a tocar sem login. |

**Para gravar.** Comece falando para a câmera. Se quiser ilustrar uma virada, deixe à mão o trecho da conversa ou o rascunho em que ela aconteceu. No ensaio, mire em 2min40s a 2min50s para acomodar pausas e a troca de tela. Se uma frase sobre a sua experiência soar estranha na sua voz, conte o que você pensou naquele momento com suas próprias palavras.

[Roteiro de gravação](roteiro-video.md)

## De onde vieram os episódios

A apuração inventariou 129 arquivos rastreados e 41 commits. Nos históricos locais vinculados à pasta do projeto, percorreu 10 sessões principais ou paralelas e 14 de subagentes no Claude, além de 16 principais e 29 de subagentes no Codex. Sete das sessões principais do Codex eram importações, por isso há sobreposição entre os históricos. O registro de jornada cobre a fase inicial. Para a construção da página, a revisão conferiu também o protótipo final.

| Episódio escolhido | Onde conferir |
|---|---|
| Joel pediu para pesquisar primeiro e escolher pessoalmente as ideias que desenvolveria | [Decisões da jornada, D2 e D3](jornada.md) |
| Joel desistiu da nota quântica depois de procurar concorrentes | [Decisões da jornada, D4](jornada.md) e [pesquisa de concorrência](../research/arquivo/nota-prontidao-quantica.md) |
| As duas pesquisas levantaram a objeção de que a empresa viraria consultoria | [Pesquisa de mercado](../research/ia-empresas-mercado.md), [cenário de 2035](../research/ia-empresas-2035.md) e [decisões sobre a empresa](../SPEC.md) |
| Joel reviu a apresentação para que o avaliador pudesse acompanhar um turno e tomar decisões na fábrica | [Especificação da página e da experiência](SPEC-pagina.md) |
| Agentes do Codex dividiram a construção e os testes da abertura | [Relato de construção no capítulo sobre IA](../prototypes/aura/trajectory-copy.js) |
| Joel pediu que o cenário de 2035 orientasse a pesquisa e depois abandonou a ideia de segurança de transações | [Linha do tempo e correção de rumo](jornada.md) |
