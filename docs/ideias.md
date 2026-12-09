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

A apostila é física, e o usuário vai digitar as lições aos poucos (ver `A apostila da consagração como site` em `docs/decisoes.md`). Falta decidir:

- **Direitos sobre o texto:** quem escreveu ou organizou a apostila (uma comunidade, uma paróquia, um autor ou uma editora) e se o site pode publicá-la. Se a base for um texto antigo em domínio público (como o de São Luís Maria Grignion de Montfort), a tradução e a organização da apostila ainda podem ter dono. Caminhos: pedir autorização, citar a fonte, ou escrever o site com texto próprio, a partir das mesmas fontes.
- **Formato de cada lição:** o que toda lição tem (por exemplo, título, leitura, reflexão, oração do dia e propósito) e se as lições se agrupam em etapas. A primeira lição digitada define o formato; daí, as lições entram como dados tipados em TypeScript, como as orações.
- **Como digitar:** um arquivo de texto por lição (Markdown, por exemplo), que o site lê, deixa a digitação mais fácil que escrever direto em TypeScript; a escolha vem com a primeira lição.
- **Orações das lições:** as que a apostila traz e ainda não estão no site entram em `Orações`; as lições podem apontar para elas pela âncora (`/oracoes#id`).
- **Curiosidades:** se ficam numa tela própria (`/curiosidades`, hoje um cartão `Em breve` na página inicial), dentro das lições ou nos dois lugares.
- Com as lições no site, sai o `noindex` do `index.html` (ver `Fora das buscas até as lições estarem no site` em `docs/decisoes.md`), e as telas passam a ser baixadas só quando abertas.

## Andamento da consagração

- **Ritmo:** uma lição por dia, com a data de início calculada a partir da data escolhida para a consagração (por exemplo, uma festa de Nossa Senhora), ou livre, no ritmo de cada pessoa.
- **Guardar o andamento:** sem conta (ver `Site público, sem conta` em `docs/decisoes.md`), o site pode guardar no próprio navegador as lições lidas e a data escolhida. Isso não vai a lugar nenhum, mas some se a pessoa trocar de celular ou limpar o navegador.
- **Lembrete diário:** só seria possível com algo além do frontend (notificações do navegador ou e-mail); ficar só no frontend descarta isso por enquanto.

## Telas que faltam

Já existem `/` (página inicial), `/licoes` (vazia) e `/oracoes`. Faltam, a confirmar com o usuário:

- `/licoes/:numero` (cada lição, com a anterior e a seguinte), e a lista em `/licoes`;
- `/curiosidades`;
- `/quem-somos` (quem faz o site, de onde vem o conteúdo e a fonte da apostila): o rodapé já mostra `Quem somos` com a etiqueta `em breve` (ver `Rodapé como o do Divulga` em `docs/decisoes.md`).

## Identidade visual

As cores e as fontes estão decididas (ver `Visual inspirado no bible.com` em `docs/decisoes.md`). Faltam:

- o símbolo definitivo do ícone da aba (hoje, uma estrela branca num quadrado vermelho, provisória); o menu e o rodapé mostram só o nome escrito (ver `Menu com Início, Lições e Orações` em `docs/decisoes.md`);
- a imagem da prévia ao compartilhar no WhatsApp (1200 × 630), com o endereço completo do site publicado;
- os ícones para o celular (`apple-touch-icon` e o manifesto), se o site for instalado na tela inicial.

## Publicação na Vercel

- Criar o projeto na Vercel (conta do usuário), ligado ao repositório do GitHub, com a pasta `frontend/` como raiz.
- Escolher o endereço (`consagra-te.vercel.app`, se estiver livre, ou um domínio próprio).

## README da raiz

- A apresentação pública do projeto, a estrutura e os comandos, quando o usuário pedir (ver `README só quando pedido` em `docs/decisoes.md`).

## ESLint e o typescript-eslint

- Trocar o parser do Babel pelo `typescript-eslint` quando ele aceitar o TypeScript 7 (ver `ESLint nos arquivos TypeScript` em `docs/decisoes.md`).

## Ordem geral recomendada

1. A publicação na Vercel, para o site já servir com as orações.
2. A primeira lição digitada, que define o formato das lições, a tela de cada uma e a lista.
3. Os direitos sobre o texto da apostila, antes de publicar as lições.
4. O andamento da consagração, se for decidido.
5. A página Quem somos.
6. O símbolo da aba, a prévia ao compartilhar e, com as lições no site, tirar o `noindex`.
