# O que falta fazer

Só o que ainda não foi feito ou decidido. Quando um item é concluído, ele sai daqui e passa a ser descrito em `docs/sobre o projeto.md`.

## Conteúdo da apostila

- **Nome e direitos:** confirmar com quem organiza a formação se o site pode usar o nome Consagra-te e publicar o material.
- **Direitos sobre o texto:** descobrir quem escreveu ou organizou a apostila e se o site pode publicá-la. O Tratado de Montfort está em domínio público, mas a tradução e a organização da apostila podem ter dono. Caminhos: pedir autorização, citar a fonte ou escrever o texto do site a partir das mesmas fontes.
- **As 34 lições e os 33 dias:** ver na apostila como as 34 lições se dividem nas etapas de Montfort (doze dias, depois três semanas), o que pode agrupar as lições no site.
- **Conferir dois títulos:** o da lição 1 (`Maria no desígnio de Deus`; a lista dizia `designo`) e o das lições 26 a 29 (`Motivos que nos devem abraçar a devoção`, que parece ter perdido uma palavra, como `fazer abraçar`). Corrigir em `licoes/licoesDados`, se for o caso.
- **Formato de cada lição:** conferir com a primeira lição digitada se a apostila tem outras partes (um propósito do dia, perguntas para refletir) e onde fica o quadro `Medite` na lição. Depois, trocar o texto de exemplo da lição 1 pelas lições reais.
- **Como digitar:** escolher o formato das lições (um arquivo de texto por lição, em Markdown, por exemplo, que o site lê) com a primeira lição.
- **Orações das lições:** pôr na tela Orações as que a apostila traz e o site ainda não tem.
- **Curiosidades:** decidir se ficam numa tela própria (`/curiosidades`), dentro das lições ou nos dois lugares, e publicá-las.
- **Telas baixadas quando abertas:** com as lições no site, carregar cada tela só quando ela é aberta, com a tela do endereço já carregada antes de o React assumir a página gerada no build.

## Andamento da consagração

- **Ritmo:** decidir entre uma lição por dia, com o início calculado a partir da data escolhida para a consagração (uma festa de Nossa Senhora, por exemplo), ou o ritmo livre de cada pessoa.
- **Guardar o andamento:** guardar no navegador as lições lidas e a data escolhida, sem conta.
- **O que senti em outro aparelho:** oferecer baixar ou imprimir as anotações.
- **Lembrete diário:** exigiria algo além do frontend (notificações do navegador ou e-mail).

## Evangelho do dia

- **Direitos do texto:** confirmar com a CNBB se citar a fonte com o link basta para mostrar o texto inteiro da liturgia.
- **Se a API sair do ar:** ter uma alternativa (uma função na Vercel com cache entre o site e a API, outra fonte das leituras ou o texto gravado num build diário).
- **A liturgia inteira:** mostrar também as antífonas e as orações da missa, que a API já traz.

## Quem somos

- Revisar o texto (`quemSomos/quemSomosDados`).
- Pôr a fonte e os créditos da apostila, depois de resolver os direitos sobre o texto.
- Decidir se a tela ganha mais seções (missão, valores e uma chamada no fim).

## Identidade visual

- A imagem da prévia ao compartilhar no WhatsApp (1200 × 630), com o endereço completo do site.
- Os ícones para o celular (`apple-touch-icon` e o manifesto), para instalar o site na tela inicial.

## Técnica

- Trocar o parser do Babel pelo `typescript-eslint` no ESLint quando ele aceitar o TypeScript 7.

## Ordem recomendada

1. A primeira lição digitada, para conferir o formato e trocar o exemplo pelas lições reais.
2. Os direitos sobre o texto da apostila, antes de publicar as lições.
3. O andamento da consagração.
4. A revisão do texto de Quem somos.
5. A prévia ao compartilhar.
