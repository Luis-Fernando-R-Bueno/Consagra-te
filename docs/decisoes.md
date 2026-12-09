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

- **Decisão:** um menu "extremamente básico", fixo no topo: o nome `Consagra-te`, só escrito, à esquerda, e três itens (`Início`, `Lições` e `Orações`) no centro, o da tela aberta em branco. O símbolo do site (a estrela no quadrado vermelho) fica só no ícone da aba.
- **Por quê:** pedido do usuário ("um menu extremamente básico com a tela inicial, lições e orações"; "Centralize as opções de tela no menu"; "Remova o logo tipo, deixe apenas na guia"; "Eu pedi para tirar a logo, mas era para manter a parte escrita Consagra-te").
- **Descartado:**
  - o símbolo com o nome à esquerda e os itens à direita, a primeira versão: o usuário pediu os itens no centro e o símbolo só na aba;
  - o menu só com os itens, sem o nome: o pedido era tirar só o símbolo, e não o nome escrito.
- **Escolhas da implementação:**
  - os itens ficam no centro da barra inteira, e não no centro do espaço ao lado do nome;
  - sem gaveta no celular, como a do Divulga: até 640px, o nome fica à esquerda e os itens à direita, mais justos; até 380px, onde as duas coisas não cabem numa linha, o nome fica em cima e os itens embaixo.
- **Data:** 09/12/2026.

### Rodapé como o do Divulga

- **Decisão:** o rodapé segue o do Divulga: à esquerda, o nome do site, uma linha sobre ele e as formas de contato (Instagram e e-mail); à direita, os grupos `Explorar` (as três telas) e `Saiba mais` (`Quem somos`); embaixo, `© ano Consagra-te`.
- **Por quê:** pedido do usuário ("Organize o rodapé igual do Divulga, com explorar, quem somos e as formas de contato (email e instagram)").
- **Escolhas da implementação:**
  - no lugar do logotipo do Divulga entra o nome `Consagra-te` escrito, o mesmo do menu;
  - os contatos são o Instagram `luisnanddo` (abre em outra aba) e o e-mail `77luisnando@gmail.com`; o `lucide-react` não tem ícones de marcas, então o do Instagram é desenhado no mesmo traço dos outros ícones (`compartilhado/iconeInstagram`);
  - a página `Quem somos` ainda não existe: o item aparece com a etiqueta `em breve`, sem link, em vez de levar a uma página vazia;
  - o grupo `Suporte` do Divulga ficou de fora: o pedido citou só explorar, quem somos e os contatos.
- **Em aberto:** o texto e a página `Quem somos` (ver `Telas que faltam` em `docs/ideias.md`).
- **Data:** 09/12/2026.

### Página inicial no formato do Divulga

- **Decisão:** a página inicial é longa e de apresentação, com a mesma mecânica da do Divulga: o menu fixo com desfoque, os textos de cada seção subindo em sequência (desfocados na abertura), os cartões que sobem ao rolar, o quadro escuro que entra pela esquerda, a rolagem suave com a roda do mouse (Lenis), as letras que rolam nos botões do topo (ver `Letras que rolam nos botões`) e o botão com a seta no hover nos outros. As seções: a abertura, `O caminho`, `No site`, a citação e a chamada (ver `Página inicial` em `docs/sobre o projeto.md`).
- **Por quê:** pedido do usuário ("uma página inicial de apresentação como a do Divulga (menu, seções e mecânica de css)"; "A tela inicial é longa e de apresentação").
- **Escolhas da implementação:**
  - a arte da abertura, no lugar das ilustrações do bible.com, é feita só com CSS: o monograma `M` num círculo vermelho e a coroa de doze estrelas brancas (Ap 12,1), que acendem uma a uma ao abrir. Não depende de imagem, que o projeto ainda não tem;
  - os textos são escritos sobre a consagração em geral, sem citar o conteúdo da apostila, que ainda não foi digitado;
  - a citação do meio é `Fazei tudo o que ele vos disser.` (Jo 2,5), a frase de Maria em Caná;
  - todo movimento para com o `menos movimento` do sistema, e a rolagem suave fica desligada em telas de toque, como no Divulga.
- **Data:** 09/12/2026.

### Letras que rolam nos botões

- **Decisão:** nos dois botões do topo da página inicial (`Ver as lições` e `Rezar as orações`), as letras "rolam" no hover e no foco pelo teclado, como nos botões do topo do Divulga: cada letra sobe uma linha, e uma cópia dela entra por baixo, uma letra depois da outra, da esquerda para a direita.
- **Por quê:** pedido do usuário ("Mude o css dos botões ... para o efeito de rolagem de texto igual tem no Divulga").
- **Descartado:** a seta que aparecia no hover do `Ver as lições`: o efeito das letras entrou no lugar dela.
- **Escolhas da implementação:**
  - o mesmo componente do Divulga, `compartilhado/textoQueRola`, com os mesmos tempos (`0,9s` por letra e `15ms` de espera entre uma e a seguinte);
  - o leitor de tela ouve a frase inteira, e não letra por letra;
  - só com mouse (no toque, o hover ficaria preso depois do toque) e desligado para quem pede menos movimento;
  - os outros botões (`Ir para as orações`, na chamada e na tela Lições) continuam com a seta no hover: o pedido foi para os dois do topo.
- **Data:** 09/12/2026.

### Títulos sem selo

- **Decisão:** os títulos não têm o selo (a etiqueta pequena com o ponto vermelho) acima deles: saíram o `Consagração a Nossa Senhora` da abertura, o `34 lições` da tela Lições e o `8 orações` da tela Orações.
- **Por quê:** pedido do usuário ("Remova 'Consagração a Nossa Senhora', '34 lições' e '8 orações'").
- **Escolhas da implementação:** eram os únicos selos do site, então o estilo deles saiu também. Os números dos cartões da seção `No site` (`34` e `8`) continuam.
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

- **Decisão:** as cores e as fontes seguem o bible.com, no tema escuro dele (ver `Tema escuro como padrão`) e só com os cinzas, o branco e o vermelho da marca dele (ver `Paleta em preto, branco, cinza e vermelho`); títulos grandes em serifa encorpada com uma palavra em itálico, títulos de seção em sans negrito, o texto de leitura em `Source Serif 4` e botões em pílula.
- **Por quê:** pedido do usuário ("Quero fazer as páginas baseado nesse site https://www.bible.com/pt (paleta de cores e fontes)").
- **Escolhas da implementação:**
  - as cores são as do CSS do próprio bible.com (lido em 09/12/2026), com os mesmos tons, e não aproximações;
  - o bible.com usa fontes pagas da Adobe (a `IvyPresto Headline` nos títulos e a `Aktiv Grotesk` no texto). No lugar delas entram fontes livres parecidas: a `Playfair Display`, uma serifa de títulos de alto contraste, com itálico e todos os pesos, e a `Inter`, uma sans do mesmo estilo. A `Source Serif 4`, que o bible.com usa no texto bíblico, é livre e é a mesma. As três são servidas pelo próprio site (Fontsource), sem acessar o Google;
  - os títulos grandes ficam em seminegrito (`600`), para ficarem mais encorpados;
  - o vermelho da marca fica no itálico dos títulos grandes, na arte da abertura e nos cartões vermelhos, nunca em texto corrido nem em botões, que são brancos ou de contorno, como os principais do bible.com no escuro;
  - só as cores e as fontes vêm do bible.com: o nome, o logo, as ilustrações e os textos dele não são usados;
  - o símbolo do site é provisório: uma estrela branca num quadrado vermelho, só no ícone da aba (`favicon.svg`).
- **Descartado:** a `Instrument Serif` nos títulos, a primeira versão: só tem o peso normal, e os títulos ficavam finos. O usuário pediu os títulos "mais volumosos".
- **Em aberto:** o símbolo definitivo e a imagem da prévia ao compartilhar (ver `Identidade visual` em `docs/ideias.md`).
- **Data:** 09/12/2026.

### Tema escuro como padrão

- **Decisão:** o site tem só o tema escuro, no estilo do quadro da chamada da página inicial (`Comece hoje, pela oração.`): fundo `#121212`, texto branco, texto secundário cinza-claro, o itálico vermelho nos títulos e o botão branco em pílula.
- **Por quê:** pedido do usuário ("Deixe em tema escuro padrão"), que apontou o quadro da chamada como "o estilo perfeito".
- **Descartado:**
  - o tema claro do bible.com (fundo branco, com o quadro da chamada preto), a primeira versão: trocado pelo escuro a pedido do usuário;
- **Escolhas da implementação:**
  - os valores são os do modo escuro do CSS do bible.com (as versões `dm`): `#121212` no fundo, `#1c1a1a` na superfície, `#232121` na superfície mais forte, `#bfbdbd` no texto secundário e o vermelho `#f04c59`, que tem 5:1 de contraste com o fundo;
  - o quadro da chamada, que já era escuro, ganhou a superfície um pouco mais clara e uma borda, para continuar se destacando do fundo.
- **Data:** 09/12/2026.

### Paleta em preto, branco, cinza e vermelho

- **Decisão:** a paleta do site é só preto, branco, cinza e vermelho. Os cartões ficam em três tons, cinza, branco e vermelho, e a arte da abertura tem o círculo vermelho e as estrelas brancas.
- **Por quê:** pedido do usuário ("procure deixar entre cores de branco, preto, cinza e vermelho (essa deve ser a paleta de cores do site)").
- **Descartado:**
  - a paleta "expressiva" do bible.com (azul, amarelo, roxo e magenta) nos cartões e na arte, a primeira versão: trocada pela paleta do site;
  - o neutro quente `#373231` do bible.com na faixa da citação: puxa para o marrom, fora da paleta pedida, e entrou um cinza (`#232121`).
- **Escolhas da implementação:**
  - a cor de cada cartão fica no número e no círculo do ícone, com o ícone escuro por cima, e o fundo é a superfície escura misturada com 14% dela (`color-mix`);
  - a ordem dos cartões vai do mais neutro ao vermelho: em `O caminho`, `Ler` em cinza, `Rezar` em branco e `Consagrar-se`, o ponto alto, em vermelho; em `No site`, `Lições` em branco, `Orações` em vermelho e `Curiosidades` (ainda em breve) em cinza; o aviso da tela Lições fica no branco, como o cartão das lições;
  - o cinza dos cartões é o mesmo do contorno do botão secundário (`#828080`).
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
