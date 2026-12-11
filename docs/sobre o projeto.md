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
- [Tela de cada lição](#tela-de-cada-lição)
- [Tela Orações](#tela-orações)
- [Tela Evangelho do dia](#tela-evangelho-do-dia)
- [Tela Quem somos](#tela-quem-somos)
- [Página não encontrada](#página-não-encontrada)
- [Rotas e páginas](#rotas-e-páginas)
- [Publicação](#publicação)
- [Execução local](#execução-local)
- [Validação](#validação)
- [Testes](#testes)

## Visão geral

Consagra-te é o nome de uma formação de consagração a Nossa Senhora, que o usuário está fazendo e não criou. Este é o site dela: leva para a internet a apostila da formação: as 34 lições, as orações e as curiosidades, abertas a qualquer pessoa, sem cadastro.

O projeto começou em 09/12/2026. A apostila é física e será digitada aos poucos pelo usuário; por isso, o site já tem a página inicial, a tela Orações (com as orações básicas), a tela Evangelho do dia (que traz sozinha, a cada dia, as leituras e o Evangelho da liturgia) e as telas das lições, com os títulos e os subtítulos das 34 lições da apostila e, na lição 1, um texto de exemplo, só para ver o formato (ver `Conteúdo da apostila` em `docs/ideias.md`).

O repositório segue o modelo do Divulga (que por sua vez segue o SC Censo Diário): monorepositório com `frontend/`, `docs/` e `scripts/` na raiz, as mesmas convenções de código e o mesmo formato de documentação. Diferente do Divulga, não há backend: o site é só frontend, publicado na Vercel. O visual (cores e fontes) é inspirado no bible.com, e a página inicial segue a mecânica da apresentação do Divulga.

## Contexto do problema

O processo de consagração é feito com uma apostila impressa. Para começar, a pessoa precisa conseguir a apostila, e, para seguir, precisa tê-la à mão todos os dias. Isso limita quantas pessoas chegam a fazer a consagração e dificulta acompanhar em que lição se está.

## Objetivo principal

Objetivos iniciais, a refinar conforme as telas forem criadas:

- publicar as 34 lições, as orações e as curiosidades da apostila, de forma pública;
- facilitar o acesso pelo celular, onde a pessoa estiver;
- ajudar a pessoa a seguir o processo lição por lição;
- levar a consagração a mais pessoas, com links fáceis de compartilhar.

Hoje existem a página inicial, a tela Orações, com 10 orações, a tela Lições, com a grade das 34 lições e os nomes delas, a tela de cada lição (por enquanto, com um texto de exemplo na lição 1, escrito só para ver o formato, e só o título, o subtítulo e o `O que senti` nas outras), a tela Evangelho do dia, com as leituras e o Evangelho de hoje buscados na Liturgia Diária da CNBB, e a tela Quem somos (versão inicial), aberta pelo rodapé.

## Tecnologias

- React 19
- TypeScript 7, em modo estrito (`tsc --noEmit` para checagem de tipos)
- Vite 8 com `@vitejs/plugin-react`
- `react-router-dom` 7 para as rotas
- `lucide-react` para os ícones
- `lenis` 1.3 para a rolagem suave da página inicial
- fontes servidas pelo próprio site: `Playfair Display` variável (títulos), `Inter` variável (texto) e `Source Serif 4` variável (leitura), pelos pacotes do Fontsource
- ESLint 10 com `eslint-plugin-react-hooks` e `eslint-plugin-react-refresh`, lendo o TypeScript pelo parser do Babel (ver `ESLint nos arquivos TypeScript` em `docs/decisoes.md`)
- Vitest 5, com Testing Library e jsdom para as telas
- CSS separado por tela e componente, com variáveis de tema em `estilos/global.css`
- Vercel para a publicação

## Estrutura atual

```text
Consagra-te/
├── docs/
├── frontend/
│   ├── assets/                 imagens do README da raiz (capturas das telas)
│   ├── public/                 favicon.svg (o M num círculo vermelho) e sem-javascript.css (só sem JavaScript)
│   ├── src/
│   │   ├── componentes/
│   │   │   ├── apresentacao/   dados, seções e o aparecer em sequência da página inicial
│   │   │   ├── licoes/         dados das lições, a grade, a caixa de troca, o texto, o quadro Medite, a oração da lição, o O que senti e a anterior e a próxima
│   │   │   ├── oracoes/        textos das orações e a lista que abre e fecha
│   │   │   ├── evangelho/      a busca das leituras do dia na API, a leitura da resposta e os textos
│   │   │   ├── quemSomos/      textos de Quem somos, as seções e o cartão de quem faz
│   │   │   └── compartilhado/  layout, menu, nome do site, letras que rolam, rodapé, contatos, ícone do Instagram, topo das telas, pular para o conteúdo e hooks de rolagem
│   │   ├── estilos/            tema e regras globais
│   │   ├── telas/              inicio, licoes, licao, oracoes, evangelho, quemSomos e naoEncontrada
│   │   ├── App.tsx             rotas do site
│   │   ├── configuracaoTestes.ts
│   │   ├── entradaServidor.tsx a tela de cada endereço em HTML, no build (vite build --ssr)
│   │   ├── main.tsx            fontes, CSS global e o App (assume a página gerada no build)
│   │   ├── paginas.ts          as páginas geradas: título, descrição, arquivo, sitemap, robots.txt e llms.txt
│   │   └── rotas.ts            caminhos das rotas
│   ├── eslint.config.js
│   ├── gerarPaginas.mjs        grava em dist as páginas geradas, depois do build
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   ├── vercel.json
│   └── vite.config.js
├── scripts/                    o acerto do computador, o npm run dev e o gerador da arte (npm run arte)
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
- Os conteúdos (as orações, as lições e os textos da página inicial e de Quem somos) ficam como dados tipados em TypeScript, nos módulos `*Dados` de cada área.
- Os caminhos das rotas ficam em `src/rotas.ts`, e os itens do menu, em `compartilhado/marcacaoMenu`, usados também pelo rodapé.
- Os testes ficam ao lado do código: `index.test.ts` para funções puras (rodam no Node) e `index.test.tsx` para telas e componentes (pedem o jsdom no topo do arquivo). `describe`, `it` e `expect` são globais.
- O título da aba vem de `useTituloPagina`, no formato `Título · Consagra-te`; o título de cada tela fica em `TITULOS_DAS_TELAS` (e `tituloDaLicao`), no mesmo módulo, porque as páginas geradas no build usam os mesmos.
- Cada tela é desenhada também no Node, no build (ver `Publicação`), e o React assume esse HTML no navegador: o primeiro desenho tem de sair igual nos dois. O que só existe no navegador (`window`, `localStorage`, `IntersectionObserver`) não muda o primeiro desenho: é lido num efeito ou começa com o mesmo valor do HTML gerado. Um teste (`entradaServidor.test.tsx`) confere as telas.
- O CSS global é importado no `main.tsx` depois das fontes e antes do `App`, para o CSS de cada componente poder sobrescrevê-lo.
- Todo movimento respeita o `menos movimento` do sistema (`prefers-reduced-motion`): sem ele, tudo aparece parado.

## Tema visual

Inspirado no bible.com (ver `Visual inspirado no bible.com` em `docs/decisoes.md`), com as cores tiradas do CSS do próprio site:

- **a paleta é só preto, branco, cinza e vermelho**, sem outras cores;
- **tema escuro como padrão** (o único tema), no estilo do quadro da chamada: fundo `#121212`, texto branco, texto secundário `#bfbdbd`, bordas `#353333` e uma superfície um pouco mais clara (`#1c1a1a`) nos cartões das orações e das lições, no quadro da chamada e no rodapé;
- uma superfície mais forte (`#232121`) na faixa da citação e no fundo da arte da abertura;
- o vermelho da marca no escuro (`#f04c59`) na palavra em itálico dos títulos grandes, no `-te` do nome do site (menu e rodapé), no círculo da arte e no destaque dos cartões;
- os cartões da página inicial iguais: o fundo é a superfície tingida com 14% de cinza, e o número ou o círculo do ícone fica em vermelho, com o ícone escuro; os das orações e das lições ficam na superfície `#1c1a1a`, com o destaque também em vermelho;
- botões em pílula de 48px, em negrito: o principal branco com o texto escuro, o secundário com contorno;
- títulos grandes em `Playfair Display` seminegrito (44px no celular, até 80px na abertura), com uma palavra em itálico vermelho; o nome do site, os números dos cartões e a citação na mesma serifa; títulos de seção em `Inter` negrito, grandes (36px no celular, 56px no computador); o texto das orações em `Source Serif 4`, grande e com linhas folgadas.

As variáveis estão em `frontend/src/estilos/global.css` e no `dicionário de dados.md`.

## Menu e rodapé

- **Menu:** fixo no topo, quase opaco e com o conteúdo passando desfocado por baixo. O nome `Consagra-te`, escrito em serifa itálica (como a palavra em itálico dos títulos grandes), com o `-te` em vermelho, à esquerda, leva ao início; os quatro itens (`Início`, `Evangelho`, `Orações` e `Lições`) ficam no centro da barra, em pílulas; o da tela aberta fica branco (e também nas subpáginas, como `/licoes/1`). O símbolo (o `M` branco num círculo vermelho, o mesmo da arte da página inicial) fica só no ícone da aba. Não há gaveta no celular: até 640px, o nome fica à esquerda e os itens à direita, mais justos; até 480px, onde os quatro itens não cabem ao lado do nome, o nome fica em cima e os itens embaixo, centralizados (até 360px, um pouco mais juntos).
- **Rodapé:** organizado como o do Divulga, na superfície um pouco mais clara. À esquerda, o nome `Consagra-te` em serifa itálica, com o `-te` em vermelho, como no menu, uma linha sobre o site e os contatos: o Instagram (`luisnanddo`, abre em outra aba) e o e-mail (`77luisnando@gmail.com`), com o ícone de cada um. À direita, os grupos `Explorar` (`Início`, `Evangelho`, `Orações` e `Lições`) e `Saiba mais` (`Quem somos`). Embaixo, `© ano Consagra-te`. No hover, o sublinhado dos links sobe aos poucos, e o contato desliza um pouco para a direita.
- **Pular para o conteúdo:** o primeiro item do Tab, escondido até receber o foco, leva o foco direto à tela.

## Página inicial

Longa, de apresentação, no formato da do Divulga. Rolagem suave com a roda do mouse (Lenis, desligada em telas de toque e com menos movimento), e os textos de cada seção (título, frase e botões) sobem um depois do outro quando a seção entra na tela; na abertura, também chegam desfocados. As seções:

1. **Abertura:** o título `A Jesus, por Maria.` (com `por Maria.` em itálico vermelho), a frase sobre o site e os botões `Ver as lições` (branco) e `Rezar as orações` (contorno), com as letras que rolam no hover, como nos do topo do Divulga: cada letra sobe e uma cópia dela entra por baixo, uma depois da outra. À direita, a arte, um SVG animado (Ap 12,1: "[...] e, sobre a cabeça, uma coroa de doze estrelas"): o monograma `M` num círculo vermelho com reflexo de luz, uma aura vermelha que respira em volta dele, faíscas que piscam e as doze estrelas brancas, que acendem uma depois da outra ao abrir; depois, uma onda de brilho dá a volta na coroa. Com menos movimento pedido no sistema, entra a versão parada. Até 860px, tudo centralizado, com a arte embaixo.
2. **O caminho** (`#caminho`): `Um caminho de preparação, passo a passo.`, o que é a consagração e os três passos da preparação (`Ler`, `Meditar` e `Rezar`), em cartões iguais, no fundo cinza e com o ícone num círculo vermelho, que sobem um depois do outro. O título fica a uma distância fixa do ícone e os três textos têm o mesmo tamanho (três linhas no computador), para os títulos e os textos ficarem alinhados.
3. **No site** (`#no-site`): `Tudo da consagração, num só lugar.`, com dois cartões grandes lado a lado, no fundo cinza e com o número em vermelho: `34 Lições` e `10 Orações`, que levam à tela e sobem um pouco no hover. Os números vêm dos próprios dados e ficam em algarismos alinhados. Sem setas nem etiquetas.
4. **Citação:** faixa na superfície mais forte, de borda a borda, com `“Fazei tudo o que ele vos disser.”` em serifa itálica grande e a fonte (`Maria, nas bodas de Caná · João 2,5`).
5. **Chamada** (`#comece`): o quadro que é o modelo do tema escuro, na superfície um pouco mais clara e com borda, que entra pela esquerda ao rolar até ele: `Comece hoje, pela oração.` (com `pela oração.` em itálico vermelho), o convite para rezar enquanto as lições chegam e o botão branco `Ir para as orações`.

## Tela Lições

O topo (`Uma lição de cada vez.` e a frase, em cinza-claro com a linha vermelha ao lado, no mesmo estilo do subtítulo das lições) e a grade das 34 lições, na ordem da apostila: quatro por linha no computador e duas no celular. Cada lição é um cartão na mesma cor dos cartões das orações, com o número grande em vermelho (serifa, algarismos alinhados) e o título, sem o subtítulo, que fica dentro da lição; todos levam à lição, com ou sem o texto, e no hover ganham borda e sobem um pouco.

## Tela de cada lição

Em `/licoes/1` até `/licoes/34`, numa coluna de leitura estreita (720px):

- **Barra do topo:** `Todas as lições` (volta para a grade) à esquerda e, à direita, a caixa para pular para outra lição (`Lição 1 · Maria no desígnio de Deus`), em pílula, com a seta vermelha. É a caixa nativa do navegador. A caixa mostra o número e o título, sem o subtítulo, tem largura fixa (o título longo some num degradê antes da seta), e todas as 34 lições podem ser escolhidas. No celular, a caixa ocupa a largura toda, embaixo do link.
- **Lista da caixa:** abre fixa no centro da tela, também no celular, por cima da página escurecida: um quadro na cor dos cartões das orações, com cantos de `24px`, até 560px de largura e 600px de altura, com rolagem. Cada lição fica numa linha que quebra quando o título é longo; o hover e o foco clareiam a linha, e a lição aberta fica em branco, com uma bolinha vermelha (8px) no fim. A seta da caixa vira para cima enquanto a lista está aberta, e um clique fora só fecha a lista, sem seguir o link que estiver embaixo. É a lista personalizável do navegador (`appearance: base-select`), que o Chrome, o Edge e o Safari 27 aceitam. Nos outros (o Firefox, por enquanto), continua a lista nativa do sistema, e o título longo na caixa termina em reticências.
- **Topo da lição:** `Lição 1 de 34` em vermelho, pequeno e em maiúsculas, o título em serifa (menor que o das outras telas, porque os títulos da apostila são longos) e, quando há, o subtítulo, em cinza-claro com a linha vermelha ao lado, no mesmo estilo da frase do topo das telas Lições e Orações.
- **Texto:** em `Source Serif 4`, como o das orações. No meio dele podem vir citações (da Bíblia ou de um santo: serifa itálica grande, com a linha vermelha ao lado e a fonte embaixo) e orações para rezar ali mesmo, num quadro com borda, o rótulo `Reze` em vermelho, o nome e o texto em itálico. A oração do meio pode ser escrita na própria lição (ex.: uma jaculatória) ou ser uma das da tela Orações, pelo id.
- **Medite:** um quadro igual em todas as lições, depois do texto (e, na lição que ainda não tem o texto, logo depois do título), no mesmo estilo do quadro `Reze`: o rótulo `Medite`, o nome da oração (`Ave-Maria`, sem o texto dela) e as três saudações, uma por linha, em branco e com uma barra vermelha no começo, cada uma seguida de `Ave Maria…` em vermelho e itálico (ex.: `Salve Virgem Maria em honra a Deus Pai que nos criou: Ave Maria…`).
- **Oração da lição:** depois do quadro `Medite`, num quadro grande na cor dos cartões das orações, com o rótulo `Oração da lição` em vermelho, o nome em serifa e o texto. Também pode ser escrita na lição ou vir da tela Orações.
- **O que senti:** o espaço para escrever o que sentiu, como na apostila: o título, a pergunta e uma caixa de texto com 5 linhas pautadas, em serifa. As linhas acompanham o texto ao rolar e, quando a pessoa aumenta a caixa (puxando o canto), a pauta vai até o fim dela. O texto fica guardado só no navegador da pessoa, separado por lição, e volta quando ela abre a lição de novo.
- **Lição anterior e próxima:** dois cartões no fim, na cor dos cartões das orações, lado a lado (um embaixo do outro no celular), com o número e o título, sem o subtítulo. A próxima fica sempre à direita, mesmo na primeira lição.

Uma lição que ainda não tem o texto no site tem a mesma tela, só sem o texto e a oração da lição: a caixa, o título, o subtítulo, o `O que senti` e os cartões. Um número fora de 1 a 34 cai na página não encontrada.

## Tela Orações

O topo (`Orações para cada dia.` e a frase, no mesmo estilo da tela Lições) e a lista das orações, numa coluna de leitura. Cada oração é um cartão na superfície um pouco mais clara, com o nome e uma frase; o toque no cartão abre o texto inteiro, em `Source Serif 4`, e o cartão passa para o fundo da página, com borda e a seta girada. Várias podem ficar abertas ao mesmo tempo. O texto fechado fica fora do Tab e do leitor de tela, e a altura abre e fecha com animação.

A âncora do endereço abre a oração dela e rola até ela, abaixo do menu (ex.: `/oracoes#ave-maria`), para as lições poderem apontar para uma oração.

As orações ficam em ordem alfabética: Ave-Maria, Creio, Glória ao Pai, Lembrai-vos, Ó meu Jesus, Ó Senhora minha, Pai-Nosso, Salve-Rainha, Santo Anjo e Sinal da Cruz.

## Tela Evangelho do dia

O topo (`Evangelho do dia.` e a frase, no mesmo estilo da tela Lições) e as leituras da missa de hoje, numa coluna de leitura da largura da lição. Os textos não ficam no site: ao abrir a tela, o navegador os busca na API Liturgia Diária (`https://liturgia.up.railway.app/v2/`), que traz a liturgia da CNBB de cada dia; assim a tela muda sozinha todo dia, sem atualizar o site (ver `Evangelho do dia pela API Liturgia Diária` em `docs/decisoes.md`).

- **Enquanto busca:** `Buscando as leituras de hoje…`, num quadro na cor dos cartões. É também o que fica no HTML gerado no build.
- **O dia:** no alto, com o ícone de calendário em vermelho, o dia por extenso e o dia na liturgia (ex.: `10 de dezembro de 2026 · 5ª feira da 2ª Semana do Advento`).
- **As leituras, na ordem da missa:** a primeira leitura, o salmo responsorial, a segunda leitura (só nos domingos e nas solenidades; nos outros dias a API não traz) e o Evangelho, uma embaixo da outra e bem separadas. As leituras e o Evangelho ficam direto na página, sem quadro; só o salmo fica num quadro grande na cor dos cartões, como a oração da lição. Em cada uma: o nome (`Primeira leitura`, `Salmo responsorial`, `Segunda leitura` ou `Evangelho`) em vermelho e a referência (ex.: `· Mt 11,11-15`) em cinza, pequenos e em maiúsculas; o título (ex.: `Leitura do livro do profeta Isaías`) em serifa, do tamanho do título da tela de cada lição (36px no celular a 52px no computador); o texto em `Source Serif 4`, em parágrafos quando a API os separa, com o número de cada versículo pequeno, em vermelho e acima da linha; e a aclamação em serifa itálica (`Palavra do Senhor.` nas leituras e `Palavra da Salvação.` no Evangelho).
- **O salmo:** no lugar do título, o refrão em serifa itálica, menor que o título das leituras, depois de um `R.` em vermelho (ex.: `R. Misericórdia e piedade é o Senhor!`); as estrofes, uma por parágrafo, sem o travessão do começo, mais separadas e com uma linha cinza ao lado; e sem aclamação no fim.
- **A fonte:** embaixo das leituras, depois de uma linha, `Textos da Liturgia Diária da CNBB.`, com o link da CNBB.
- **Se a API não responder** (em até 15 segundos, porque o servidor dela dorme quando ninguém usa) ou responder sem o Evangelho: o aviso `Não foi possível trazer as leituras de hoje agora.`, o link da Liturgia Diária da CNBB e o botão `Tentar de novo`. Sem a primeira leitura, o salmo ou a segunda leitura, a tela mostra só o que veio.

O dia é o de hoje no horário de Brasília, e não no fuso do aparelho. As leituras buscadas ficam guardadas enquanto o site está aberto: ao voltar para a tela, elas aparecem na hora.

## Tela Quem somos

Versão inicial, aberta pelo `Quem somos` do rodapé (`/quem-somos`), no formato do `Quem somos` do Divulga, numa coluna de leitura:

- o topo: `Quem somos.` e a frase (o site da formação Consagra-te, feito por quem também está fazendo a consagração);
- `Nossa história`: a origem da consagração no Tratado da Verdadeira Devoção, de São Luís Maria Grignion de Montfort (o manuscrito escondido e redescoberto, a consagração como caminho para Jesus e renovação das promessas do Batismo, a preparação de 33 dias e o Totus Tuus de São João Paulo II); depois, o Consagra-te como uma formação de consagração que segue o caminho de Montfort, o site que nasceu durante ela para levar a apostila de papel para a internet, sem criar a formação nem mudar o conteúdo dela, as lições que chegam aos poucos e o fecho `Tudo aqui é gratuito e aberto a todos, sem cadastro. A Jesus, por Maria.`, em serifa itálica, com uma linha vermelha ao lado;
- `De onde vem o conteúdo`: as lições e as curiosidades vêm da apostila da formação, que segue o Tratado de Montfort (a fonte e os créditos ainda vão entrar), as orações são as tradicionais da Igreja, e o convite para mandar correções pelos contatos;
- `Quem faz`: um cartão com as iniciais `LF` num círculo vermelho, o nome do autor, `Fez o site do Consagra-te`, uma frase (está fazendo a formação e transformou a apostila em site) e os contatos (Instagram e e-mail) em pílulas de contorno, que ficam brancas no hover.

Os textos ficam em `quemSomos/quemSomosDados`, para o autor revisar.

## Página não encontrada

Para qualquer endereço que não existe: o aviso `Página não encontrada.` e o link `Voltar para o início`, com o menu e o rodapé.

## Rotas e páginas

| Rota | Tela |
|---|---|
| `/` | Página inicial |
| `/licoes` | Lições |
| `/licoes/1` até `/licoes/34` | Cada lição |
| `/oracoes` | Orações (com `#id` para abrir uma) |
| `/evangelho` | Evangelho do dia |
| `/quem-somos` | Quem somos (aberta pelo rodapé) |
| qualquer outra | Página não encontrada |

Todas as telas são públicas (ver `Site público, sem conta` em `docs/decisoes.md`) e usam o mesmo layout (`compartilhado/layoutPrincipal`). A cada navegação, a página vai para o topo ou para a âncora; ao voltar pelo navegador, ele mesmo devolve a posição.

## Publicação

O site está no ar em `https://consagrate.vercel.app`, na Vercel, com a pasta `frontend/` como raiz do projeto. Ele aparece nas buscas e pode ser lido por IAs (ver `Site aberto a buscadores e IAs` em `docs/decisoes.md`).

O `npm run build` gera, em `frontend/dist`, um HTML por endereço, já com o conteúdo da tela:

1. `vite build`: o site (o JavaScript, o CSS e o `index.html`, que é o modelo das páginas);
2. `vite build --ssr src/entradaServidor.tsx`: as telas desenhadas no Node, em `frontend/dist-ssr` (fora do git);
3. `node gerarPaginas.mjs`: grava `index.html` (o início), `licoes.html`, `licoes/1.html` até `licoes/34.html`, `oracoes.html`, `evangelho.html`, `quem-somos.html` e `404.html`, cada um com o título, a descrição, o endereço (`canonical` e `og:url`) e o texto da tela, e também o `sitemap.xml` (as 39 páginas), o `robots.txt` (tudo liberado, com o endereço do sitemap) e o `llms.txt` (o guia do site para IAs, com o link de cada página, lição e oração).

No navegador, o `main.tsx` assume o HTML pronto quando ele é do endereço aberto (`data-rota` no `#root`); na 404 e com âncora (`/oracoes#ave-maria`), desenha a tela de novo. Sem JavaScript, o texto aparece inteiro (o `sem-javascript.css` mostra o que espera as animações).

O `frontend/vercel.json` fixa o comando do build, serve cada página sem o `.html` no endereço (`cleanUrls`) e sem a barra no fim (`trailingSlash`), deixa a Vercel servir a `404.html` (com o status 404) para o que não existe e põe os cabeçalhos de segurança (política de conteúdo, sem abrir em moldura e sem câmera, microfone ou localização). As fontes e os ícones vêm do próprio site; a política de conteúdo só abre um endereço de fora, o da API das leituras do dia (`https://liturgia.up.railway.app`, em `connect-src`), para o navegador buscar os textos.

## Execução local

Requer Node.js 24.15 ou mais novo e npm.

```bash
# Acerta este computador (aviso do git, versão do Node e dependências) e sobe o site em
# http://localhost:5190
npm run dev

# Só o acerto, sem subir nada
npm run preparar

# Gera de novo a arte (a coroa da página inicial e o ícone da aba), depois de mudar o gerador
npm run arte

# O site como vai para a Vercel, com as páginas geradas, em frontend/dist; e ele aberto em
# http://localhost:4173
npm run build
npm --prefix frontend run preview
```

O `npm run dev` não gera as páginas: o React desenha cada tela no navegador, como antes.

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
- Frontend: o título da aba, os itens do menu (na ordem) e a marcação do item da tela aberta, os dados das orações (ids únicos e que servem de âncora, em ordem alfabética, todas terminando em `Amém.`), a lista das orações (fechadas no começo, abrir e fechar uma sem mexer nas outras, a da âncora já aberta), os dados das lições (os 34 títulos de 1 a 34, em ordem e sem título repetido, um texto por lição, as orações pelo id existem, o número do endereço e as vizinhas), a grade das lições (as 34 com link e o título, sem o subtítulo), a tela de cada lição (o texto, o subtítulo só no topo, as orações, a troca pela caixa e pelos cartões para qualquer lição, o que a pessoa escreveu guardado por lição, a lição ainda sem texto com o título, o subtítulo e o `O que senti` e o número fora das 34), as leituras do dia (o dia no horário de Brasília, o endereço da API, a leitura da resposta com as duas leituras e o salmo, o salmo sem o refrão e o que vem sem texto, a do dia de semana sem a segunda e a que vem sem o Evangelho, a data por extenso, os parágrafos, as estrofes sem o travessão, os números dos versículos separados do texto, também no começo, e os outros números não; na tela, o aviso enquanto busca, a primeira leitura, o salmo com o `R.` e as estrofes e o Evangelho, com as aclamações e a fonte, a segunda leitura entre o salmo e o Evangelho no domingo, o aviso de erro com o link da CNBB e o `Tentar de novo`, e as leituras já buscadas sem buscar de novo), a tela Quem somos (as seções, o autor e os contatos), as letras que rolam (o leitor de tela ouve a frase inteira), o rodapé (os links do Explorar, com o Evangelho, e do Saiba mais, o Instagram em outra aba e o e-mail) e a página não encontrada.
- Páginas geradas no build: a lista das páginas (as 39, sem endereço repetido, com título e descrição próprios), o arquivo de cada uma, o HTML montado (título, descrição, endereço e conteúdo, com aspas escapadas; a 404 fora das buscas; o build para se o `index.html` mudar), o sitemap, o `robots.txt` e o `llms.txt` (o link de cada lição e oração); o HTML de cada tela traz o texto dela (inclusive o das orações fechadas; no Evangelho do dia, o aviso de que está buscando as leituras); e, para o início, a grade, duas lições, as orações, o Evangelho e Quem somos, o React assume o HTML gerado sem nenhuma diferença, também com um `O que senti` guardado.
- Scripts: a comparação da versão do Node, a quebra de linha do `package-lock`, o aviso do git e a arte (os SVGs no repositório são os que o gerador produz, e a coroa animada tem as doze estrelas, sem `<style>` nem script).
- A página inicial (rolagem suave, animações e a arte) é conferida no navegador.
