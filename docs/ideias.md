# Pendências e ideias do projeto

Atualizado em 09/12/2026.

## Regra deste arquivo

Este arquivo deve conter somente pendências, decisões abertas e ideias ainda não implementadas.

Quando uma prioridade for concluída:

- remover o item deste arquivo;
- descrever o estado novo no documento adequado (`docs/sobre o projeto.md` ou `docs/dicionário de dados.md`);
- não manter seção de "itens resolvidos" aqui.

Quando um debate aberto for decidido, ele sai daqui e entra em `docs/decisoes.md`, com o motivo e as alternativas descartadas. Assim, o porquê da decisão não se perde.

O objetivo é que `docs/ideias.md` funcione como lista viva de trabalho futuro e de debates abertos, não como histórico do projeto.

## Conteúdo da apostila

Decisões só do usuário, que seguram todas as telas:

- **De onde vem o texto:** o arquivo da apostila (PDF, Word, fotos) para passar as 34 lições, as orações e as curiosidades para o site.
- **Direitos sobre o texto:** quem escreveu ou organizou a apostila (uma comunidade, uma paróquia, um autor ou uma editora) e se o site pode publicá-la. Se a base for um texto antigo em domínio público (como o de São Luís Maria Grignion de Montfort), a tradução e a organização da apostila ainda podem ter dono. Caminhos: pedir autorização, citar a fonte, ou escrever o site com texto próprio, a partir das mesmas fontes.
- **Formato de cada lição:** o que toda lição tem (por exemplo, título, leitura, reflexão, oração do dia e propósito) e se as lições se agrupam em etapas.
- **Orações e curiosidades:** se ficam em páginas próprias, dentro das lições ou nos dois lugares.
- Com o formato decidido, os conteúdos entram como dados tipados em TypeScript (um arquivo por lição ou um catálogo), descritos no `dicionário de dados.md`, e o `noindex` sai do `index.html` (ver `Fora das buscas até as lições estarem no site` em `docs/decisoes.md`).

## Andamento da consagração

- **Ritmo:** uma lição por dia, com a data de início calculada a partir da data escolhida para a consagração (por exemplo, uma festa de Nossa Senhora), ou livre, no ritmo de cada pessoa.
- **Guardar o andamento:** sem conta (ver `Site público, sem conta` em `docs/decisoes.md`), o site pode guardar no próprio navegador as lições lidas e a data escolhida. Isso não vai a lugar nenhum, mas some se a pessoa trocar de celular ou limpar o navegador.
- **Lembrete diário:** só seria possível com algo além do frontend (notificações do navegador ou e-mail); ficar só no frontend descarta isso por enquanto.

## Telas previstas

A partir do conteúdo, a primeira proposta (a confirmar com o usuário):

- `/` (início): o que é a consagração, como funciona o site e o caminho para começar ou continuar;
- `/licoes` (todas as lições, com as já lidas marcadas);
- `/licoes/:numero` (cada lição, com a anterior e a seguinte);
- `/oracoes` e `/curiosidades`;
- `/sobre` (de onde vem o conteúdo, a fonte da apostila e o autor do site).

## Identidade visual

- Cores, fonte, logo, ícone da aba (favicon) e imagem da prévia ao compartilhar no WhatsApp.
- Hoje o tema é provisório e neutro (ver `Tema visual` em `docs/sobre o projeto.md`).
- Leitura longa no celular pede atenção a tamanho de letra, contraste e largura das linhas.

## Publicação na Vercel

- Criar o projeto na Vercel (conta do usuário), ligado ao repositório do GitHub, com a pasta `frontend/` como raiz.
- Escolher o endereço (`consagra-te.vercel.app`, se estiver livre, ou um domínio próprio).

## README da raiz

- A apresentação pública do projeto, a estrutura e os comandos, quando o usuário pedir (ver `README só quando pedido` em `docs/decisoes.md`).

## ESLint e o typescript-eslint

- Trocar o parser do Babel pelo `typescript-eslint` quando ele aceitar o TypeScript 7 (ver `ESLint nos arquivos TypeScript` em `docs/decisoes.md`).

## Ordem geral recomendada

1. O conteúdo da apostila: o arquivo, os direitos e o formato de cada lição.
2. A identidade visual e as telas das lições.
3. O andamento da consagração, se for decidido.
4. A publicação na Vercel e, depois, tirar o `noindex`.
