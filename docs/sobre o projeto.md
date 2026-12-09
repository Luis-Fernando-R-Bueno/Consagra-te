# Sobre o Projeto - Consagra-te

## Índice

- [Visão geral](#visão-geral)
- [Contexto do problema](#contexto-do-problema)
- [Objetivo principal](#objetivo-principal)
- [Tecnologias](#tecnologias)
- [Estrutura atual](#estrutura-atual)
- [Convenções do frontend](#convenções-do-frontend)
- [Tema visual](#tema-visual)
- [Telas](#telas)
- [Rotas e páginas](#rotas-e-páginas)
- [Publicação](#publicação)
- [Execução local](#execução-local)
- [Validação](#validação)
- [Testes](#testes)

## Visão geral

O Consagra-te é um site para acompanhar a consagração a Nossa Senhora. Ele leva para a internet a apostila usada no processo de consagração: as 34 lições, as orações e as curiosidades, abertas a qualquer pessoa, sem cadastro.

O projeto começou em 09/12/2026 e está no esqueleto: a estrutura, as ferramentas e a documentação estão prontas, e o conteúdo da apostila ainda não entrou (ver `Conteúdo da apostila` em `docs/ideias.md`).

O repositório segue o modelo do Divulga (que por sua vez segue o SC Censo Diário): monorepositório com `frontend/`, `docs/` e `scripts/` na raiz, as mesmas convenções de código e o mesmo formato de documentação. Diferente do Divulga, não há backend: o site é só frontend, publicado na Vercel.

## Contexto do problema

O processo de consagração é feito com uma apostila impressa ou em arquivo. Para começar, a pessoa precisa conseguir a apostila, e, para seguir, precisa tê-la à mão todos os dias. Isso limita quantas pessoas chegam a fazer a consagração e dificulta acompanhar em que lição se está.

## Objetivo principal

Objetivos iniciais, a refinar conforme as telas forem criadas:

- publicar as 34 lições, as orações e as curiosidades da apostila, de forma pública;
- facilitar o acesso pelo celular, onde a pessoa estiver;
- ajudar a pessoa a seguir o processo lição por lição;
- levar a consagração a mais pessoas, com links fáceis de compartilhar.

Nenhum desses objetivos está implementado ainda. Existem a página inicial provisória e a página não encontrada.

## Tecnologias

- React 19
- TypeScript 7, em modo estrito (`tsc --noEmit` para checagem de tipos)
- Vite 8 com `@vitejs/plugin-react`
- `react-router-dom` 7 para as rotas
- ESLint 10 com `eslint-plugin-react-hooks` e `eslint-plugin-react-refresh`, lendo o TypeScript pelo parser do Babel (ver `ESLint nos arquivos TypeScript` em `docs/decisoes.md`)
- Vitest 5, com Testing Library e jsdom para as telas
- CSS separado por tela e componente, com variáveis de tema em `estilos/global.css`
- Vercel para a publicação

## Estrutura atual

```text
Consagra-te/
├── docs/
│   ├── README.md
│   ├── decisoes.md
│   ├── dicionário de dados.md
│   ├── ideias.md
│   └── sobre o projeto.md
├── frontend/
│   ├── public/
│   │   └── robots.txt
│   ├── src/
│   │   ├── componentes/
│   │   │   └── compartilhado/
│   │   │       ├── layoutPrincipal/
│   │   │       └── useTituloPagina/
│   │   ├── estilos/
│   │   │   └── global.css
│   │   ├── telas/
│   │   │   ├── inicio/
│   │   │   └── naoEncontrada/
│   │   ├── App.tsx
│   │   ├── configuracaoTestes.ts
│   │   ├── main.tsx
│   │   └── rotas.ts
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   ├── vercel.json
│   └── vite.config.js
├── scripts/
│   ├── dev.mjs
│   ├── preparar.mjs
│   └── preparar.test.mjs
├── .gitattributes
├── .gitignore
├── LICENSE
├── README.md
└── package.json
```

## Convenções do frontend

- Tudo em português: pastas, arquivos, componentes, funções, variáveis e comentários.
- Cada tela fica em `src/telas/<tela>/`, com `index.tsx` e `styles.css`. O `index.tsx` da tela só compõe componentes.
- Estado, efeitos, regras, formatadores e dados ficam em hooks e módulos em `src/componentes/<área>/<nome>/` (`index.tsx` ou `index.ts`, `styles.css` quando tem visual). O que é usado por mais de uma área vai para `componentes/compartilhado`.
- Os caminhos das rotas ficam em `src/rotas.ts`, e não no `App.tsx`, porque o App, o menu e as telas importam os mesmos caminhos.
- Os testes ficam ao lado do código: `index.test.ts` para funções puras (rodam no Node) e `index.test.tsx` para telas e hooks (pedem o jsdom no topo do arquivo). `describe`, `it` e `expect` são globais.
- O título da aba vem de `useTituloPagina`, no formato `Título · Consagra-te`.
- O CSS global é importado no `main.tsx` antes do `App`, para o CSS de cada componente poder sobrescrevê-lo.

## Tema visual

Provisório: base clara e neutra, com o texto quase preto e um azul só no contorno do foco, até a identidade visual ser decidida (ver `Identidade visual` em `docs/ideias.md`). As variáveis estão em `frontend/src/estilos/global.css` e no `dicionário de dados.md`.

## Telas

### Página inicial

O nome do site e uma frase avisando que as lições, as orações e as curiosidades chegam em breve.

### Página não encontrada

Para qualquer endereço que não existe: o aviso `Página não encontrada.` e o link `Voltar para o início`.

## Rotas e páginas

| Rota | Tela |
|---|---|
| `/` | Página inicial |
| qualquer outra | Página não encontrada |

Todas as telas são públicas (ver `Site público, sem conta` em `docs/decisoes.md`) e usam o mesmo layout (`compartilhado/layoutPrincipal`).

## Publicação

O site vai para a Vercel com a pasta `frontend/` como raiz do projeto. O `frontend/vercel.json` manda todos os endereços para o `index.html` (as rotas são do React) e põe os cabeçalhos de segurança (política de conteúdo, sem abrir em moldura e sem câmera, microfone ou localização). O projeto na Vercel ainda não foi criado (ver `Publicação na Vercel` em `docs/ideias.md`).

Enquanto as lições não estão no site, ele fica fora das buscas (`noindex` no `index.html`).

## Execução local

Requer Node.js 24.15 ou mais novo e npm.

```bash
# Acerta este computador (aviso do git, versão do Node e dependências) e sobe o site em
# http://localhost:5190
npm run dev

# Só o acerto, sem subir nada
npm run preparar
```

O `npm run dev` instala as dependências de novo quando o `package-lock.json` mudou (por exemplo, depois de um `git pull` com mudanças feitas no outro computador) e avisa quando este computador está atrás, à frente ou separado do GitHub. A porta `5190` é só do Consagra-te; se estiver ocupada, o Vite para e avisa.

## Validação

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

No PowerShell, se a política de execução bloquear o `npm`, use `npm.cmd` (ex.: `npm.cmd run build`).

## Testes

- `npm run test`, na raiz, roda os testes do frontend (Vitest) e os dos scripts (`node --test scripts/*.test.mjs`).
- Frontend: o título da aba (`compartilhado/useTituloPagina`) e a página não encontrada.
- Scripts: a comparação da versão do Node, a quebra de linha do `package-lock` e o aviso do git.
