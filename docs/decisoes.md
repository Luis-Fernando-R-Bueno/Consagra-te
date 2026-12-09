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
- [Técnica e organização](#técnica-e-organização)

## Produto

### A apostila da consagração como site

- **Decisão:** transformar a apostila usada na consagração a Nossa Senhora (34 lições, além de orações e curiosidades) num site.
- **Por quê:** facilitar o acesso à apostila e levar a consagração a mais pessoas (pedido do usuário, que está fazendo o processo com ela).
- **Em aberto:** de onde vem o texto, quem tem os direitos sobre ele e como cada lição é organizada (ver `Conteúdo da apostila` em `docs/ideias.md`).
- **Data:** 09/12/2026.

### Site público, sem conta

- **Decisão:** todo o conteúdo é aberto, sem login nem cadastro.
- **Por quê:** decisão do usuário ("fazendo tudo de maneira pública"): qualquer pessoa com o link pode fazer a consagração.
- **Em aberto:** se o site guarda no navegador o andamento de cada pessoa (ver `Andamento da consagração` em `docs/ideias.md`).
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
  - nenhuma biblioteca além das necessárias (React, React Router e as ferramentas de desenvolvimento). Ícones, fontes e outras entram quando uma tela pedir.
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
