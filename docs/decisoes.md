# Debates e decisões - Consagra-te

Este arquivo guarda os debates já fechados: o que foi decidido, **por quê** e o que foi descartado. O objetivo é que, no futuro, dê para entender o motivo de cada escolha sem precisar lembrar da conversa.

## Regras deste arquivo

- **Este arquivo não é um histórico de registros.** Cada decisão descreve o que vale **hoje**. Quando uma decisão muda, ela é reescrita no lugar: o texto passa a dizer o que vale agora, e a versão anterior entra em **Descartado**, com o motivo da troca. Não se acumulam linhas de "revista em", e uma mudança feita e desfeita no mesmo dia só fica registrada se o motivo de desfazer ajuda a entender a decisão atual.
- Cada decisão tem **Decisão** e **Por quê** e, quando houver:
  - **Descartado:** as alternativas que perderam, inclusive as versões anteriores, e o motivo;
  - **Escolhas da implementação:** o que foi decidido ao implementar, sem debate com o usuário;
  - **Em aberto:** só o que continua aberto. Cada item também está em `docs/ideias.md`; quando ele é resolvido, a linha sai daqui e de lá.
- **Data:** quando a decisão foi tomada e, se ela mudou depois, a data da versão atual.
- Quando o motivo não foi dito na época, a decisão diz `motivo não registrado`, em vez de inventar um.
- Os debates **abertos** ficam em `docs/ideias.md`. Quando um deles fecha, sai de lá e entra aqui, com o motivo.
- O que foi feito no código, arquivo por arquivo, não entra aqui: isso fica no git (commits). A descrição do estado atual fica em `docs/sobre o projeto.md` e em `docs/dicionário de dados.md`.

## Índice

- [Produto](#produto)
- [Telas](#telas)
- [Visual](#visual)
- [Técnica e organização](#técnica-e-organização)

## Produto

### A apostila da consagração como site

- **Decisão:** transformar a apostila usada na consagração a Nossa Senhora (34 lições, além de orações e curiosidades) num site. A apostila é física: o usuário vai digitar as lições aos poucos, e o site vai ao ar antes, com a página inicial e as orações.
- **Por quê:** facilitar o acesso à apostila e levar a consagração a mais pessoas (pedido do usuário, que está fazendo o processo com ela). Sobre o texto: "A apostila é física e provavelmente eu vou digitalizar com o tempo as lições".
- **Em aberto:** quem tem os direitos sobre o texto e como cada lição é organizada (ver `Conteúdo da apostila` em `docs/ideias.md`).
- **Data:** 09/12/2026.

### Site público, sem conta

- **Decisão:** todo o conteúdo é aberto, sem login nem cadastro.
- **Por quê:** decisão do usuário ("fazendo tudo de maneira pública"): qualquer pessoa com o link pode fazer a consagração.
- **Em aberto:** se o site guarda no navegador o andamento de cada pessoa (ver `Andamento da consagração` em `docs/ideias.md`).
- **Data:** 09/12/2026.

## Telas

### Menu com Início, Lições e Orações

- **Decisão:** um menu "extremamente básico", fixo no topo: a marca e três itens (`Início`, `Lições` e `Orações`), o da tela aberta em preto. O rodapé repete os três.
- **Por quê:** pedido do usuário ("um menu extremamente básico com a tela inicial, lições e orações").
- **Escolhas da implementação:** sem gaveta no celular, como a do Divulga: com três itens curtos, eles cabem na barra até 320px, com a marca mostrando só o símbolo até 520px.
- **Data:** 09/12/2026.

### Página inicial no formato do Divulga

- **Decisão:** a página inicial é longa e de apresentação, com a mesma mecânica da do Divulga: o menu fixo com desfoque, os textos de cada seção subindo em sequência (desfocados na abertura), os cartões que sobem ao rolar, o quadro escuro que entra pela esquerda, a rolagem suave com a roda do mouse (Lenis) e o botão com a seta no hover. As seções: a abertura, `O caminho`, `No site`, a citação e a chamada (ver `Página inicial` em `docs/sobre o projeto.md`).
- **Por quê:** pedido do usuário ("uma página inicial de apresentação como a do Divulga (menu, seções e mecânica de css)"; "A tela inicial é longa e de apresentação").
- **Escolhas da implementação:**
  - a arte da abertura, no lugar das ilustrações do bible.com, é feita só com CSS: o monograma `M` num círculo azul e a coroa de doze estrelas (Ap 12,1), que acendem uma a uma ao abrir. Não depende de imagem, que o projeto ainda não tem;
  - os textos são escritos sobre a consagração em geral, sem citar o conteúdo da apostila, que ainda não foi digitado;
  - a citação do meio é `Fazei tudo o que ele vos disser.` (Jo 2,5), a frase de Maria em Caná;
  - todo movimento para com o `menos movimento` do sistema, e a rolagem suave fica desligada em telas de toque, como no Divulga.
- **Data:** 09/12/2026.

### Orações que abrem e fecham

- **Decisão:** a tela Orações lista as orações em cartões que abrem e fecham (acordeão), começando com oito orações básicas: Sinal da Cruz, Pai-Nosso, Ave-Maria, Glória ao Pai, Creio, Salve-Rainha, Lembrai-vos e Ó Senhora minha.
- **Por quê:** pedido do usuário ("a de orações seriam comprimíveis (coloque algumas bem básicas)").
- **Escolhas da implementação:**
  - as quatro primeiras são as orações de todo dia, e as outras quatro, as de Nossa Senhora, por ser uma consagração a ela; o `Ó Senhora minha` é uma consagração breve, para rezar todos os dias;
  - os textos são os usados no Brasil; o Pai-Nosso segue a 3ª edição do Missal Romano, em vigor desde 2023 (`e não nos deixeis cair em tentação`);
  - várias orações podem ficar abertas ao mesmo tempo, e a âncora do endereço (`/oracoes#ave-maria`) abre e mostra a oração dela, para as lições poderem apontar para uma oração;
  - o acordeão segue o padrão da WAI-ARIA (um botão com `aria-expanded` dentro do título), e o texto fechado fica inerte (fora do Tab e do leitor de tela).
- **Data:** 09/12/2026.

### Tela Lições vazia até a digitação

- **Decisão:** a tela Lições existe e fica vazia, com o aviso de que as 34 lições estão a caminho e o caminho para as orações.
- **Por quê:** pedido do usuário ("a tela de lições pode deixar vazia"), enquanto a apostila é digitada.
- **Em aberto:** o formato de cada lição e as páginas delas (ver `Conteúdo da apostila` em `docs/ideias.md`).
- **Data:** 09/12/2026.

## Visual

### Visual inspirado no bible.com

- **Decisão:** as cores e as fontes seguem o bible.com: fundo branco, texto quase preto (`#121212`), cinzas quentes, o vermelho da marca (`#ff3d4d`) e a paleta "expressiva" (azul, amarelo, roxo e magenta) nos cartões; títulos grandes em serifa com uma palavra em itálico, títulos de seção em sans negrito, o texto de leitura em `Source Serif 4` e botões em pílula.
- **Por quê:** pedido do usuário ("Quero fazer as páginas baseado nesse site https://www.bible.com/pt (paleta de cores e fontes)").
- **Escolhas da implementação:**
  - as cores são as do CSS do próprio bible.com (lido em 09/12/2026), com os mesmos tons, e não aproximações;
  - o bible.com usa fontes pagas da Adobe (a `IvyPresto Headline` nos títulos e a `Aktiv Grotesk` no texto). No lugar delas entram fontes livres parecidas: a `Instrument Serif`, uma serifa de títulos com itálico, e a `Inter`, uma sans do mesmo estilo. A `Source Serif 4`, que o bible.com usa no texto bíblico, é livre e é a mesma. As três são servidas pelo próprio site (Fontsource), sem acessar o Google;
  - o vermelho da marca tem contraste de 3,3:1 com o branco: fica só em detalhes e em texto grande (o itálico dos títulos), nunca em texto corrido nem em botões, que são pretos ou de contorno, como os principais do bible.com;
  - só as cores e as fontes vêm do bible.com: o nome, o logo, as ilustrações e os textos dele não são usados;
  - a marca do site é provisória: uma estrela branca num quadrado vermelho, também usada como ícone da aba (`favicon.svg`).
- **Em aberto:** o logo definitivo e a imagem da prévia ao compartilhar (ver `Identidade visual` em `docs/ideias.md`).
- **Data:** 09/12/2026.

## Técnica e organização

### O modelo do Divulga

- **Decisão:** a estrutura, as convenções de código e a documentação seguem o repositório Divulga (que segue o SC Censo Diário): pastas `frontend/`, `docs/` e `scripts/` na raiz, tudo em português, telas como camada de composição, testes ao lado do código, o `npm run dev` que acerta o computador e os documentos `sobre o projeto.md`, `dicionário de dados.md`, `decisoes.md` e `ideias.md`, com as mesmas regras.
- **Por quê:** pedido do usuário ("Com base nesse modelo do divulga, vamos criar esse novo repositório"). É o formato que ele já conhece e mantém.
- **Escolhas da implementação:** o `.gitattributes` (texto sempre em LF), as configurações do ESLint e do TypeScript e o `preparar.mjs` foram trazidos do Divulga, sem as partes do backend (o `.env`, o banco e as portas da API).
- **Data:** 09/12/2026.

### Só frontend, na Vercel

- **Decisão:** o site é só frontend (React, TypeScript e Vite), publicado na Vercel, com a pasta `frontend/` como raiz do projeto.
- **Por quê:** decisão do usuário ("como o site é apenas frontend, vou usar o mesmo modelo. Vercel, typescript…"). Público e sem conta, o site não tem o que guardar num servidor.
- **Escolhas da implementação:**
  - a pasta `frontend/` fica separada da raiz, como no Divulga, para um backend poder entrar depois sem reorganizar o projeto;
  - o `frontend/vercel.json` manda todos os endereços para o `index.html` (as rotas são do React) e põe os cabeçalhos de segurança do Divulga, sem os endereços do mapa e do CEP, que aqui não são usados;
  - só as bibliotecas que uma tela pede: React, React Router, `lucide-react` (os ícones, os mesmos do Divulga), `lenis` (a rolagem suave da página inicial) e as fontes do Fontsource;
  - com poucas telas, todas vão no mesmo arquivo do site; quando as lições entrarem, cada tela passa a ser baixada só quando aberta, como no Divulga;
  - a rolagem a cada navegação é uma versão curta da do Divulga: topo ou âncora ao navegar, e a posição devolvida pelo próprio navegador ao voltar.
- **Em aberto:** criar o projeto na Vercel (ver `Publicação na Vercel` em `docs/ideias.md`).
- **Data:** 09/12/2026.

### TypeScript estrito

- **Decisão:** `strict: true` no `tsconfig.json`, com `noUnusedLocals` e `noUnusedParameters`.
- **Por quê:** herdado do Divulga; o projeto começa em TypeScript, sem migração de JavaScript.
- **Data:** 09/12/2026.

### Telas como camada de composição

- **Decisão:** o `index.tsx` de cada tela só compõe componentes. Estado, efeitos, regras, formatadores e dados ficam em hooks e módulos em `src/componentes`. O que é usado por mais de uma área vai para `componentes/compartilhado`.
- **Por quê:** convenção herdada do Divulga e do SC, para a lógica não se misturar com o JSX.
- **Data:** 09/12/2026.

### ESLint nos arquivos TypeScript

- **Decisão:** o ESLint lê os `.ts` e `.tsx` pelo parser do Babel, que só tira os tipos, com as mesmas regras do JavaScript (inclusive as do React Hooks). Os tipos e o que não é usado ficam com o `tsc` (`npm run typecheck`).
- **Por quê:** herdado do Divulga: o `typescript-eslint` ainda não aceita o TypeScript 7.
- **Em aberto:** trocar pelo `typescript-eslint` quando ele aceitar o TypeScript 7 (ver `ESLint e o typescript-eslint` em `docs/ideias.md`).
- **Data:** 09/12/2026.

### Porta própria no `npm run dev`

- **Decisão:** o site abre em `http://localhost:5190`, e o Vite para com um aviso se a porta estiver ocupada.
- **Por quê:** escolha da implementação, como no Divulga: a porta não bate com a do Divulga (`5180`) nem com a do SC Censo Diário (`5173`, a padrão do Vite), para os projetos poderem ficar abertos juntos no mesmo computador.
- **Data:** 09/12/2026.

### `npm run dev` acerta o computador

- **Decisão:** antes de subir o site, o `npm run dev` (e o `npm run preparar`, sozinho) avisa quando este computador está atrás, à frente ou separado do GitHub, avisa quando o Node é anterior ao do projeto e instala as dependências de novo quando o `package-lock.json` mudou.
- **Por quê:** herdado do Divulga, que é feito em dois computadores: o que não vai pelo git (as dependências instaladas) é acertado sozinho, e o aviso do git evita mexer num computador desatualizado.
- **Escolhas da implementação:** a instalação guarda um resumo do `package-lock.json` em `frontend/node_modules/.consagra-te-package-lock`; se o npm só troca as quebras de linha do arquivo, ele volta como estava.
- **Data:** 09/12/2026.

### Fora das buscas até as lições estarem no site

- **Decisão:** o `index.html` tem `noindex`, e o `robots.txt` deixa os buscadores abrirem as páginas para lerem isso.
- **Por quê:** escolha da implementação, como no Divulga: um site sem o conteúdo não deve aparecer nas buscas.
- **Em aberto:** tirar o `noindex` quando as lições estiverem no site (ver `Conteúdo da apostila` em `docs/ideias.md`).
- **Data:** 09/12/2026.

### Documentação sem histórico

- **Decisão:** os documentos de `docs/` descrevem o estado atual e os debates. O que mudou, arquivo por arquivo, fica nos commits do git. Uma decisão que muda é reescrita no lugar, e a versão anterior vai para `Descartado`, com o motivo (ver `Regras deste arquivo`).
- **Por quê:** herdado do Divulga, onde os registros de mudança e as linhas "revista em" deixaram os documentos longos e desatualizados.
- **Data:** 09/12/2026.

### README só quando pedido

- **Decisão:** o `README.md` da raiz só é atualizado quando o usuário pedir.
- **Por quê:** regra do usuário no Divulga, trazida com o modelo.
- **Data:** 09/12/2026.
