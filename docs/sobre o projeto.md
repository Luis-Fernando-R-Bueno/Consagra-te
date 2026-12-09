# Sobre o Projeto - Consagra-te

## Índice

- [Visão geral](#visão-geral)
- [Contexto do problema](#contexto-do-problema)
- [Objetivo principal](#objetivo-principal)
- [Tecnologias](#tecnologias)
- [Estrutura atual](#estrutura-atual)
- [Convenções do frontend](#convenções-do-frontend)
- [Tema visual](#tema-visual)
- [Menu e rodapé](#menu-e-rodapé)
- [Página inicial](#página-inicial)
- [Tela Lições](#tela-lições)
- [Tela Orações](#tela-orações)
- [Página não encontrada](#página-não-encontrada)
- [Rotas e páginas](#rotas-e-páginas)
- [Publicação](#publicação)
- [Execução local](#execução-local)
- [Validação](#validação)
- [Testes](#testes)

## Visão geral

O Consagra-te é um site para acompanhar a consagração a Nossa Senhora. Ele leva para a internet a apostila usada no processo de consagração: as 34 lições, as orações e as curiosidades, abertas a qualquer pessoa, sem cadastro.

O projeto começou em 09/12/2026. A apostila é física e será digitada aos poucos pelo usuário; por isso, o site já tem a página inicial, a tela Orações (com as orações básicas) e a tela Lições, ainda vazia (ver `Conteúdo da apostila` em `docs/ideias.md`).

O repositório segue o modelo do Divulga (que por sua vez segue o SC Censo Diário): monorepositório com `frontend/`, `docs/` e `scripts/` na raiz, as mesmas convenções de código e o mesmo formato de documentação. Diferente do Divulga, não há backend: o site é só frontend, publicado na Vercel. O visual (cores e fontes) é inspirado no bible.com, e a página inicial segue a mecânica da apresentação do Divulga.

## Contexto do problema

O processo de consagração é feito com uma apostila impressa. Para começar, a pessoa precisa conseguir a apostila, e, para seguir, precisa tê-la à mão todos os dias. Isso limita quantas pessoas chegam a fazer a consagração e dificulta acompanhar em que lição se está.

## Objetivo principal

Objetivos iniciais, a refinar conforme as telas forem criadas:

- publicar as 34 lições, as orações e as curiosidades da apostila, de forma pública;
- facilitar o acesso pelo celular, onde a pessoa estiver;
- ajudar a pessoa a seguir o processo lição por lição;
- levar a consagração a mais pessoas, com links fáceis de compartilhar.

Hoje existem a página inicial, a tela Orações, com 8 orações, e a tela Lições, com o aviso de que as lições estão a caminho.

## Tecnologias

- React 19
- TypeScript 7, em modo estrito (`tsc --noEmit` para checagem de tipos)
- Vite 8 com `@vitejs/plugin-react`
- `react-router-dom` 7 para as rotas
- `lucide-react` para os ícones
- `lenis` 1.3 para a rolagem suave da página inicial
- fontes servidas pelo próprio site: `Instrument Serif` (títulos), `Inter` variável (texto) e `Source Serif 4` variável (leitura), pelos pacotes do Fontsource
- ESLint 10 com `eslint-plugin-react-hooks` e `eslint-plugin-react-refresh`, lendo o TypeScript pelo parser do Babel (ver `ESLint nos arquivos TypeScript` em `docs/decisoes.md`)
- Vitest 5, com Testing Library e jsdom para as telas
- CSS separado por tela e componente, com variáveis de tema em `estilos/global.css`
- Vercel para a publicação

## Estrutura atual

```text
Consagra-te/
├── docs/
├── frontend/
│   ├── public/                 favicon.svg e robots.txt
│   ├── src/
│   │   ├── componentes/
│   │   │   ├── apresentacao/   dados, seções e o aparecer em sequência da página inicial
│   │   │   ├── licoes/         total de lições e o aviso de lições vazias
│   │   │   ├── oracoes/        textos das orações e a lista que abre e fecha
│   │   │   └── compartilhado/  layout, menu, marca, rodapé, topo das telas, pular para o conteúdo e hooks de rolagem
│   │   ├── estilos/            tema e regras globais
│   │   ├── telas/              inicio, licoes, oracoes e naoEncontrada
│   │   ├── App.tsx             rotas do site
│   │   ├── configuracaoTestes.ts
│   │   ├── main.tsx            fontes, CSS global e o App
│   │   └── rotas.ts            caminhos das rotas
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   ├── vercel.json
│   └── vite.config.js
├── scripts/                    o acerto do computador e o npm run dev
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
- Os conteúdos (orações, e depois as lições) ficam como dados tipados em TypeScript, nos módulos `*Dados` de cada área.
- Os caminhos das rotas ficam em `src/rotas.ts`, e os itens do menu, em `compartilhado/marcacaoMenu`, usados também pelo rodapé.
- Os testes ficam ao lado do código: `index.test.ts` para funções puras (rodam no Node) e `index.test.tsx` para telas e componentes (pedem o jsdom no topo do arquivo). `describe`, `it` e `expect` são globais.
- O título da aba vem de `useTituloPagina`, no formato `Título · Consagra-te`.
- O CSS global é importado no `main.tsx` depois das fontes e antes do `App`, para o CSS de cada componente poder sobrescrevê-lo.
- Todo movimento respeita o `menos movimento` do sistema (`prefers-reduced-motion`): sem ele, tudo aparece parado.

## Tema visual

Inspirado no bible.com (ver `Visual inspirado no bible.com` em `docs/decisoes.md`), com as cores tiradas do CSS do próprio site:

- fundo branco, texto `#121212`, texto secundário `#636161`, bordas `#edebeb` e blocos no cinza quente `#f6f4f4`;
- o neutro rosado `#f6efee` na faixa da citação e no fundo da arte da abertura;
- o vermelho da marca `#ff3d4d` só em detalhes: o símbolo da marca, o ponto dos selos e a palavra em itálico dos títulos grandes (texto grande, onde o contraste de 3,3:1 basta);
- a paleta expressiva (azul, amarelo, roxo e magenta, nos tons claro e médio) nos cartões;
- botões em pílula de 48px, em negrito: o principal preto, o secundário com contorno;
- títulos grandes em `Instrument Serif` (48px no celular, até 88px na abertura), com uma palavra em itálico vermelho; títulos de seção em `Inter` negrito; o texto das orações em `Source Serif 4`, grande e com linhas folgadas.

As variáveis estão em `frontend/src/estilos/global.css` e no `dicionário de dados.md`.

## Menu e rodapé

- **Menu:** fixo no topo, quase opaco e com o conteúdo passando desfocado por baixo. A marca (`Consagra-te`, com uma estrela branca num quadrado vermelho) à esquerda leva ao início, e os três itens (`Início`, `Lições` e `Orações`) ficam à direita, em pílulas; o da tela aberta fica preto (e também nas subpáginas, como as futuras `/licoes/1`). Até 520px, a marca mostra só o símbolo, e os itens ficam mais justos; não há gaveta.
- **Rodapé:** a marca com a frase `A Jesus, por Maria.`, os mesmos três links do menu e `© ano Consagra-te`.
- **Pular para o conteúdo:** o primeiro item do Tab, escondido até receber o foco, leva o foco direto à tela.

## Página inicial

Longa, de apresentação, no formato da do Divulga. Rolagem suave com a roda do mouse (Lenis, desligada em telas de toque e com menos movimento), e os textos de cada seção (selo, título, frase e botões) sobem um depois do outro quando a seção entra na tela; na abertura, também chegam desfocados. As seções:

1. **Abertura:** o selo `Consagração a Nossa Senhora`, o título `A Jesus, por Maria.` (com `por Maria.` em itálico vermelho), a frase sobre o site e os botões `Ver as lições` (preto, com a seta no hover) e `Rezar as orações` (contorno). À direita, a arte: o monograma `M` num círculo azul e a coroa de doze estrelas em volta (Ap 12,1), que acendem uma depois da outra ao abrir. Até 860px, tudo centralizado, com a arte embaixo.
2. **O caminho** (`#caminho`): `Um caminho de preparação, passo a passo.`, o que é a consagração e os três passos (`Ler`, `Rezar` e `Consagrar-se`), em cartões coloridos que sobem um depois do outro.
3. **No site** (`#no-site`): `Tudo o que a apostila traz, num só lugar.`, com três cartões grandes: `34 Lições` (leva à tela, com a etiqueta `Chegando aos poucos`), `8 Orações` (leva à tela) e `Curiosidades` (`Em breve`, sem link). Os números vêm dos próprios dados.
4. **Citação:** faixa rosada de borda a borda com `“Fazei tudo o que ele vos disser.”` em serifa itálica grande e a fonte (`Maria, nas bodas de Caná · João 2,5`).
5. **Chamada** (`#comece`): quadro preto que entra pela esquerda ao rolar até ele, com `Comece hoje, pela oração.`, o convite para rezar enquanto as lições chegam e o botão branco `Ir para as orações`.

## Tela Lições

O topo (`34 lições`, `Uma lição de cada vez.` e a frase) e, enquanto nenhuma lição está no site, o aviso num quadro azul: `As lições estão a caminho.`, que as 34 lições estão sendo digitadas e o botão `Ir para as orações`.

## Tela Orações

O topo (`8 orações`, `Orações para cada dia.` e a frase) e a lista das orações, numa coluna de leitura. Cada oração é um cartão cinza com o nome e uma frase; o toque no cartão abre o texto inteiro, em `Source Serif 4`, e o cartão fica branco, com a seta girada. Várias podem ficar abertas ao mesmo tempo. O texto fechado fica fora do Tab e do leitor de tela, e a altura abre e fecha com animação.

A ancora do endereço abre a oração dela e rola até ela, abaixo do menu (ex.: `/oracoes#ave-maria`), para as lições poderem apontar para uma oração.

As orações, na ordem: Sinal da Cruz, Pai-Nosso, Ave-Maria, Glória ao Pai, Creio, Salve-Rainha, Lembrai-vos e Ó Senhora minha.

## Página não encontrada

Para qualquer endereço que não existe: o aviso `Página não encontrada.` e o link `Voltar para o início`, com o menu e o rodapé.

## Rotas e páginas

| Rota | Tela |
|---|---|
| `/` | Página inicial |
| `/licoes` | Lições |
| `/oracoes` | Orações (com `#id` para abrir uma) |
| qualquer outra | Página não encontrada |

Todas as telas são públicas (ver `Site público, sem conta` em `docs/decisoes.md`) e usam o mesmo layout (`compartilhado/layoutPrincipal`). A cada navegação, a página vai para o topo ou para a âncora; ao voltar pelo navegador, ele mesmo devolve a posição.

## Publicação

O site vai para a Vercel com a pasta `frontend/` como raiz do projeto. O `frontend/vercel.json` manda todos os endereços para o `index.html` (as rotas são do React) e põe os cabeçalhos de segurança (política de conteúdo, sem abrir em moldura e sem câmera, microfone ou localização). As fontes e os ícones vêm do próprio site, então a política de conteúdo não abre nenhum endereço de fora. O projeto na Vercel ainda não foi criado (ver `Publicação na Vercel` em `docs/ideias.md`).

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
- Frontend: o título da aba, a marcação do item do menu, os dados das orações (ids únicos e que servem de âncora, todas terminando em `Amém.`), a lista das orações (fechadas no começo, abrir e fechar uma sem mexer nas outras, a da âncora já aberta), a tela Lições vazia e a página não encontrada.
- Scripts: a comparação da versão do Node, a quebra de linha do `package-lock` e o aviso do git.
- A página inicial (rolagem suave, animações e a arte) é conferida no navegador.
