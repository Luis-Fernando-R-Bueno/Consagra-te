# O que falta fazer

Só o que ainda não foi feito ou decidido. Quando um item é concluído, ele sai daqui e passa a ser descrito em `docs/sobre o projeto.md`.

## Conteúdo da apostila

- **Autorização da dona da apostila:** pedir a ela o uso do nome Consagra-te e a publicação do texto da apostila. O Tratado de Montfort está em domínio público, mas a tradução e a organização da apostila são dela. Se ela não autorizar, os caminhos são citar a fonte ou escrever o texto do site a partir das mesmas fontes.
- **Conferir dois títulos:** o da lição 1 (`Maria no desígnio de Deus`; a lista dizia `designo`) e o das lições 26 a 29 (`Motivos que nos devem abraçar a devoção`, que parece ter perdido uma palavra, como `fazer abraçar`). Corrigir em `licoes/licoesDados`, se for o caso.
- **Formato de cada lição:** conferir com a primeira lição digitada se a apostila tem outras partes além do texto, do `Medite`, da `Oração` e do `Diário espiritual` (um propósito do dia, perguntas para refletir). Depois, trocar o texto de exemplo da lição 1 pelas lições reais.
- **Como digitar:** escolher o formato das lições (um arquivo de texto por lição, em Markdown, por exemplo, que o site lê) com a primeira lição.
- **Orações das lições:** pôr na tela Orações as que a apostila traz e o site ainda não tem.
- **Telas baixadas quando abertas:** com as lições no site, carregar cada tela só quando ela é aberta, com a tela do endereço já carregada antes de o React assumir a página gerada no build.

## Lições

- **Tri Maria de cada lição:** "Tri Maria" é só o nome que usamos na conversa para o quadro `Medite`, e não vai para o site. As três frases antes de cada `Ave Maria…` mudam de lição para lição; a lição cuja Tri Maria ainda não chegou mostra as três saudações padrão. As frases chegam aos poucos, uma lição de cada vez, e entram em `MEDITES_DAS_LICOES` (`licoes/licoesDados`). Recebidas: lições 1 a 30 (a 3 tem dois quadros iguais; a 4, a 5, a 7, a 9, a 11, a 13, a 17, a 22, a 23, a 24, a 25, a 26, a 27, a 28, a 29 e a 30, dois diferentes; e a 8 e a 21 não têm quadro). Faltam: 31 a 34. Quando o texto das lições 3, 4, 5, 7, 9, 11, 13, 17, 22, 23, 24, 25, 26, 27, 28, 29 e 30 for digitado, decidir onde fica o segundo quadro no meio do texto.
- **Conferir com a apostila:** na lição 11, se é `Fonte preciosa de amor dos mais sedentos` ou `para os mais sedentos`; na 17, se o segundo quadro começa mesmo com `Salve, Maria`, sem o `Virgem`; na 24, se é mesmo `Sala dos Sacramentos Divinos`; na 29, se é `Arca da Aliança que leva a Salvação` ou `à Salvação`; e se as maiúsculas da apostila são de propósito, por reverência: `Ela`, `Serva`, `Palavra` e `Carne` (lições 12, 19, 20, 23 e 27), `Salvação` (14 e 29), `Amor` (15), `Sol` (17), `Sacramentos Divinos` (24), `Terra` e `Encarnado` (25), `Ela` (26) e `Mestres` (27). No site, essas palavras estão com minúscula, como pede a norma.
- **Oração de cada lição:** o quadro `Oração` aparece em toda lição. A oração de cada uma entra em `ORACOES_DAS_LICOES` (`licoes/licoesDados`) quando chegar; até lá, a lição mostra o `Vinde, Espírito Santo`. Recebidas: nenhuma. Faltam: 1 a 34.
- **Corredentora, Mediadora e outras frases:** conferir, com o que está em `docs/tri maria.md`, o título `Corredentora` (lição 7), as frases sobre as graças (lições 1, 4, 7, 11, 16 e 22), diante da nota *Mater Populi fidelis*, e as outras três frases que dizem mais do que a Igreja ensina: `Reparadora` (lição 5), `necessidade de Deus` (lição 7) e `garantias de vitória` (lição 10). Antes de decidir, ler no texto oficial em português os números da nota citados lá e ver se ela fala da devoção particular e de materiais de formação, como a apostila. Por enquanto, as frases ficam como na apostila.
- **Títulos das lições 7 e 15:** quando o texto delas for digitado, conferir se ele explica o título, como está em `docs/tri maria.md`: na 7, que a devoção necessária é a devoção a Maria em geral, e não a consagração; na 15, que Cristo continua o único Mediador.
- **Revisão de um padre:** decidir se um padre ou a diocese revisa o texto das lições antes de publicá-las, para conferir a doutrina.
- **Marcador da última lição:** mostrar em que lição a pessoa parou, guardado no navegador, sem conta. Fica para depois. O site não controla atraso nem marca lições como feitas.

## Santo Terço

- **Conferir os textos:** comparar com a apostila o oferecimento, o agradecimento e as três Ave-Marias do começo, que mudam um pouco de um lugar para outro.

## Evangelho do dia

- **Resposta da CNBB:** o pedido para mostrar o texto inteiro das leituras, citando a fonte, já foi enviado pelo Fale Conosco. Quando a resposta chegar, ajustar o crédito como pedirem ou, se não autorizarem, mostrar só as referências do dia, com o link para a Liturgia Diária da CNBB.
- **Alternativa à API:** ter outra fonte das leituras para quando a API sair do ar. Fica para um futuro distante: o site segue com a API atual.

## A consagração

- A tela tem, por enquanto, só a história, o sentido e a preparação. Decidir o que mais entra nela.

## Sobre

- Pôr a fonte e os créditos da apostila, depois da autorização da dona da apostila.
- Decidir se a tela ganha mais seções (missão, valores e uma chamada no fim).

## Técnica

- Trocar o parser do Babel pelo `typescript-eslint` no ESLint quando ele aceitar o TypeScript 7.

## Ordem recomendada

1. A primeira lição digitada, para conferir o formato e trocar o exemplo pelas lições reais.
2. A autorização da dona da apostila, antes de publicar as lições.


