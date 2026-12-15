# O que falta fazer

Só o que ainda não foi feito ou decidido. Quando um item é concluído, ele sai daqui e passa a ser descrito em `docs/sobre o projeto.md`.

## Conteúdo da apostila

- **Nome e direitos:** confirmar com quem organiza a formação se o site pode usar o nome Consagra-te e publicar o material.
- **Direitos sobre o texto:** descobrir quem escreveu ou organizou a apostila e se o site pode publicá-la. O Tratado de Montfort está em domínio público, mas a tradução e a organização da apostila podem ter dono. Caminhos: pedir autorização, citar a fonte ou escrever o texto do site a partir das mesmas fontes.
- **Conferir dois títulos:** o da lição 1 (`Maria no desígnio de Deus`; a lista dizia `designo`) e o das lições 26 a 29 (`Motivos que nos devem abraçar a devoção`, que parece ter perdido uma palavra, como `fazer abraçar`). Corrigir em `licoes/licoesDados`, se for o caso.
- **Formato de cada lição:** conferir com a primeira lição digitada se a apostila tem outras partes (um propósito do dia, perguntas para refletir) e onde fica o quadro `Medite` na lição. Depois, trocar o texto de exemplo da lição 1 pelas lições reais.
- **Como digitar:** escolher o formato das lições (um arquivo de texto por lição, em Markdown, por exemplo, que o site lê) com a primeira lição.
- **Orações das lições:** pôr na tela Orações as que a apostila traz e o site ainda não tem.
- **Telas baixadas quando abertas:** com as lições no site, carregar cada tela só quando ela é aberta, com a tela do endereço já carregada antes de o React assumir a página gerada no build.

## Lições

- **Tri Maria de cada lição:** "Tri Maria" é só o nome que usamos na conversa para o quadro `Medite`, e não vai para o site. As três frases antes de cada `Ave Maria…` mudam de lição para lição; a lição cuja Tri Maria ainda não chegou mostra as três saudações padrão. As frases chegam aos poucos, uma lição de cada vez, e entram em `MEDITES_DAS_LICOES` (`licoes/licoesDados`). Recebidas: lições 1 a 10 (a 3 tem dois quadros iguais; a 4, a 5, a 7 e a 9, dois diferentes; e a 8 não tem quadro). Faltam: 11 a 34. Quando o texto das lições 3, 4, 5, 7 e 9 for digitado, decidir onde fica o segundo quadro no meio do texto.
- **Oração de cada lição:** o quadro `Oração` aparece em toda lição. A oração de cada uma entra em `ORACOES_DAS_LICOES` (`licoes/licoesDados`) quando chegar; até lá, a lição mostra o `Vinde, Espírito Santo`. Recebidas: nenhuma. Faltam: 1 a 34.
- **Corredentora e Mediadora:** conferir, com o que está em `docs/tri maria.md`, o título `Corredentora` (lição 7) e as frases sobre as graças (lições 1, 4 e 7), diante da nota *Mater Populi fidelis*. Por enquanto, ficam como na apostila.
- **Marcador da última lição:** mostrar em que lição a pessoa parou, guardado no navegador, sem conta. Fica para depois. O site não controla atraso nem marca lições como feitas.

## Santo Terço

- **Conferir os textos:** comparar com a apostila o oferecimento, o agradecimento e as três Ave-Marias do começo, que mudam um pouco de um lugar para outro.

## Evangelho do dia

- **Direitos do texto:** confirmar com a CNBB se citar a fonte com o link basta para mostrar o texto inteiro da liturgia.
- **Alternativa à API:** ter outra fonte das leituras para quando a API sair do ar. Fica para um futuro distante: o site segue com a API atual.

## A consagração

- A tela tem, por enquanto, só a história, o sentido e a preparação. Decidir o que mais entra nela.

## Sobre

- Pôr a fonte e os créditos da apostila, depois de resolver os direitos sobre o texto.
- Decidir se a tela ganha mais seções (missão, valores e uma chamada no fim).

## Técnica

- Trocar o parser do Babel pelo `typescript-eslint` no ESLint quando ele aceitar o TypeScript 7.

## Ordem recomendada

1. A primeira lição digitada, para conferir o formato e trocar o exemplo pelas lições reais.
2. Os direitos sobre o texto da apostila, antes de publicar as lições.


