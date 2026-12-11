# Pendências e ideias do projeto

Atualizado em 10/12/2026.

## Regra deste arquivo

Este arquivo deve conter somente pendências, decisões abertas e ideias ainda não implementadas.

Quando uma prioridade for concluída:

- remover o item deste arquivo;
- descrever o estado novo no documento adequado (`docs/sobre o projeto.md` ou `docs/dicionário de dados.md`);
- não manter seção de "itens resolvidos" aqui.

Quando um debate aberto for decidido, ele sai daqui e entra em `docs/decisoes.md`, com o motivo e as alternativas descartadas. Assim, o porquê da decisão não se perde.

O objetivo é que `docs/ideias.md` funcione como lista viva de trabalho futuro e de debates abertos, não como histórico do projeto.

## Conteúdo da apostila

A apostila é física, e o usuário vai digitar as lições aos poucos (ver `A apostila da consagração como site` em `docs/decisoes.md`). Falta decidir:

- **Nome e direitos:** o site usa o nome da formação, Consagra-te. Vale confirmar com quem organiza a formação se o site pode usar o nome e publicar o material.
- **Direitos sobre o texto:** quem escreveu ou organizou a apostila (uma comunidade, uma paróquia, um autor ou uma editora) e se o site pode publicá-la. A base é o Tratado de São Luís Maria Grignion de Montfort, um texto antigo em domínio público, mas a tradução e a organização da apostila ainda podem ter dono. Caminhos: pedir autorização, citar a fonte, ou escrever o site com texto próprio, a partir das mesmas fontes.
- **As 34 lições e os 33 dias:** a formação segue o Tratado de Montfort, que tem 33 dias de preparação em quatro etapas (doze dias, depois três semanas). Falta ver na apostila como as 34 lições se dividem nessas etapas, o que pode agrupar as lições no site.
- **Conferir dois títulos:** o da lição 1 entrou como `Maria no desígnio de Deus` (a lista dizia `designo`), e o das lições 26 a 29, `Motivos que nos devem abraçar a devoção`, parece ter perdido uma palavra (por exemplo, `fazer abraçar`). Conferir na apostila e, se for o caso, corrigir em `licoes/licoesDados` (ver `Títulos e subtítulos das lições, da apostila` em `docs/decisoes.md`).
- **Formato de cada lição:** o modelo da tela já existe, com o texto de exemplo da lição 1 (texto, citações, orações no meio, oração da lição e `O que senti`; ver `Telas das lições com lições de exemplo` em `docs/decisoes.md`). Falta conferir com a primeira lição digitada se a apostila tem outras partes (por exemplo, um propósito do dia ou perguntas para refletir) e, então, trocar o exemplo pelas lições reais.
- **Como digitar:** um arquivo de texto por lição (Markdown, por exemplo), que o site lê, deixa a digitação mais fácil que escrever direto em TypeScript; a escolha vem com a primeira lição.
- **Orações das lições:** as que a apostila traz e ainda não estão no site entram em `Orações`; as lições podem apontar para elas pela âncora (`/oracoes#id`).
- **Curiosidades:** se ficam numa tela própria (`/curiosidades`; hoje, as curiosidades não aparecem no site, nem na página inicial), dentro das lições ou nos dois lugares.
- Com as lições no site, as telas podem passar a ser baixadas só quando abertas; a tela do endereço precisa estar carregada antes de o React assumir a página gerada no build (ver `Site aberto a buscadores e IAs` em `docs/decisoes.md`).

## Andamento da consagração

- **Ritmo:** uma lição por dia, com a data de início calculada a partir da data escolhida para a consagração (por exemplo, uma festa de Nossa Senhora), ou livre, no ritmo de cada pessoa.
- **Guardar o andamento:** sem conta (ver `Site público, sem conta` em `docs/decisoes.md`), o site pode guardar no próprio navegador as lições lidas e a data escolhida, como já guarda o que a pessoa escreve em `O que senti`. Isso não vai a lugar nenhum, mas some se a pessoa trocar de celular ou limpar o navegador.
- **O que senti em outro aparelho:** hoje o texto fica só no navegador. Se a pessoa quiser levar para outro celular ou guardar, dá para oferecer baixar ou imprimir as anotações, ainda sem conta.
- **Lembrete diário:** só seria possível com algo além do frontend (notificações do navegador ou e-mail); ficar só no frontend descarta isso por enquanto.

## Telas que faltam

Já existem `/` (página inicial), `/licoes` (a grade), `/licoes/:numero` (as 34 lições: a primeira com um texto de exemplo, as outras só com o título, o subtítulo, o quadro `Medite` e o `O que senti`), `/oracoes`, `/evangelho` e `/quem-somos` (versão inicial). Falta, a confirmar com o usuário:

- `/curiosidades`;

## Evangelho do dia

A tela busca as leituras e o Evangelho na API Liturgia Diária, que traz o texto da CNBB (ver `Evangelho do dia pela API Liturgia Diária` em `docs/decisoes.md`). Falta:

- **Direitos do texto:** a tradução da liturgia é da CNBB. O site cita a fonte com o link, mas vale confirmar se isso basta para mostrar o texto inteiro, ou se a CNBB pede autorização.
- **Se a API sair do ar:** ela é um projeto pessoal, num servidor gratuito. Se ficar fora por muito tempo, os caminhos são uma função na Vercel com cache entre o site e a API (a opção B), outra fonte das leituras, ou o texto gravado no build, com um build por dia (a opção C).
- **As orações do dia:** a API também traz as antífonas e as orações da missa, se um dia a tela quiser mostrar a liturgia inteira.

## Quem somos

A tela tem uma versão inicial (ver `Tela Quem somos` em `docs/decisoes.md`). Faltam:

- a revisão do texto pelo autor (`quemSomos/quemSomosDados`), que foi escrito a partir do que ele contou do projeto;
- a fonte e os créditos da apostila, quando os direitos sobre o texto estiverem resolvidos (ver `Conteúdo da apostila`);
- se a tela ganha mais seções, como as do `Quem somos` do Divulga (missão, valores e uma chamada no fim).

## Identidade visual

As cores, as fontes e o símbolo (o `M` num círculo vermelho) estão decididos (ver `Visual inspirado no bible.com` em `docs/decisoes.md`). Faltam:

- a imagem da prévia ao compartilhar no WhatsApp (1200 × 630), com o endereço completo do site (`https://consagrate.vercel.app`);
- os ícones para o celular (`apple-touch-icon` e o manifesto), se o site for instalado na tela inicial.

## ESLint e o typescript-eslint

- Trocar o parser do Babel pelo `typescript-eslint` quando ele aceitar o TypeScript 7 (ver `ESLint nos arquivos TypeScript` em `docs/decisoes.md`).

## Ordem geral recomendada

1. A primeira lição digitada, para conferir o modelo da tela e trocar as lições de exemplo pelas reais.
2. Os direitos sobre o texto da apostila, antes de publicar as lições.
3. O andamento da consagração, se for decidido.
4. A revisão do texto de Quem somos.
5. A prévia ao compartilhar.
