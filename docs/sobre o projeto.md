# Sobre o Projeto - Consagra-te

## Índice

- [Visão geral](#visão-geral)
- [Problema e objetivo](#problema-e-objetivo)
- [Tecnologias](#tecnologias)
- [Estrutura](#estrutura)
- [Convenções do frontend](#convenções-do-frontend)
- [Tema visual](#tema-visual)
- [Menu e rodapé](#menu-e-rodapé)
- [Página inicial](#página-inicial)
- [Tela A consagração](#tela-a-consagração)
- [Tela Lições](#tela-lições)
- [Tela de cada lição](#tela-de-cada-lição)
- [Tela Orações](#tela-orações)
- [Tela Santo Terço](#tela-santo-terço)
- [Tela Evangelho do dia](#tela-evangelho-do-dia)
- [Tela Sobre](#tela-sobre)
- [Página não encontrada](#página-não-encontrada)
- [Rotas](#rotas)
- [Publicação](#publicação)
- [Execução local](#execução-local)
- [Validação](#validação)
- [Testes](#testes)

## Visão geral

Consagra-te é uma formação de consagração a Nossa Senhora, no caminho de São Luís Maria Grignion de Montfort. Este é o site dela: leva para a internet a apostila de papel da formação (as 34 lições e as orações), aberta a qualquer pessoa, sem cadastro. O autor do site fez a formação e se consagrou em 13 de dezembro de 2026, mas não a criou.

O site é só frontend, sem backend nem conta, publicado na Vercel em `https://consagrate.vercel.app`. Tem duas partes, as duas abertas e sem login:

- **Apresentação:** a página inicial, a tela A consagração (a história, o sentido e a preparação) e a tela Sobre.
- **Parte de dentro**, para ler e rezar: a tela Evangelho do dia (as leituras da missa de hoje, buscadas sozinhas a cada dia), a tela Orações (10 orações e o cartão do Santo Terço), a tela Santo Terço, a tela Lições (as 34 lições, com os títulos e os subtítulos da apostila) e a tela de cada lição.

As lições entram no site conforme a apostila é digitada. Hoje só a lição 1 tem texto, e ele é um exemplo, escrito só para mostrar o formato; as outras têm o título, o subtítulo, o quadro `Medite` (menos a 8 e a 21, que não o têm na apostila), o quadro `Oração` e o `Diário espiritual`.

## Problema e objetivo

A consagração é feita com uma apostila impressa: para começar, a pessoa precisa conseguir a apostila e, para seguir, tê-la à mão todos os dias. Isso limita quantas pessoas chegam a fazer a consagração.

O site existe para:

- publicar as 34 lições e as orações da apostila, de forma pública;
- facilitar o acesso pelo celular, onde a pessoa estiver;
- ajudar a pessoa a seguir o processo lição por lição;
- levar a consagração a mais pessoas, com links fáceis de compartilhar.

## Tecnologias

- React 19
- TypeScript 7, em modo estrito (`tsc --noEmit` para checagem de tipos)
- Vite 8 com `@vitejs/plugin-react`
- `react-router-dom` 7 para as rotas
- `lucide-react` para os ícones
- `lenis` para a rolagem suave das telas da apresentação
- fontes servidas pelo próprio site (Fontsource): `Playfair Display` (títulos), `Inter` (texto) e `Source Serif 4` (leitura)
- ESLint 10 com `eslint-plugin-react-hooks` e `eslint-plugin-react-refresh`, lendo o TypeScript pelo parser do Babel
- Vitest 5, com Testing Library e jsdom para as telas
- CSS separado por tela e componente, com variáveis de tema em `estilos/global.css`
- Vercel para a publicação
- API Liturgia Diária para as leituras do dia

## Estrutura

```text
Consagra-te/
├── .github/workflows/          a validação automática no GitHub
├── docs/                       sobre o projeto, ideias e os títulos de Nossa Senhora (tri maria.md)
├── frontend/
│   ├── assets/                 imagens do README da raiz (capturas das telas)
│   ├── public/                 favicon.svg, os ícones do celular, o manifesto, a imagem da prévia de link e sem-javascript.css (só sem JavaScript)
│   ├── src/
│   │   ├── componentes/
│   │   │   ├── apresentacao/   dados e seções da página inicial
│   │   │   ├── consagracao/    textos da tela A consagração
│   │   │   ├── licoes/         dados das lições, o aviso da Mater Populi fidelis, a grade, a caixa de troca, o texto, o quadro Medite, a oração da lição, o Diário espiritual e a anterior e a próxima
│   │   │   ├── oracoes/        textos das orações, o cartão do terço e a lista que abre e fecha
│   │   │   ├── terco/          textos dos passos e dos mistérios do terço, o desenho e os passos
│   │   │   ├── evangelho/      a busca das leituras do dia na API, a leitura da resposta e os textos
│   │   │   ├── sobre/          textos da tela Sobre e o cartão de quem faz
│   │   │   ├── naoEncontrada/  o aviso da página não encontrada
│   │   │   └── compartilhado/  layout, menu, nome do site, letras que rolam, rodapé, contatos, a coroa de estrelas, topo das telas, cartão da oração que abre e fecha, faixa da citação, link de voltar, seções de leitura, pular para o conteúdo, a data de hoje em Brasília e hooks de rolagem (a suave e o aparecer em sequência)
│   │   ├── estilos/            tema e regras globais
│   │   ├── telas/              inicio, consagracao, licoes, licao, oracoes, terco, evangelho, sobre e naoEncontrada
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
- Os conteúdos (as orações, as lições e os textos da página inicial, de A consagração e da tela Sobre) ficam como dados tipados em TypeScript, nos módulos `*Dados` de cada área.
- Os caminhos das rotas ficam em `src/rotas.ts`, e os itens do menu, em `compartilhado/marcacaoMenu`, usados também pelo rodapé.
- Os testes ficam ao lado do código: `index.test.ts` para funções puras (rodam no Node) e `index.test.tsx` para telas e componentes (pedem o jsdom no topo do arquivo). `describe`, `it` e `expect` são globais.
- O título da aba vem de `useTituloPagina`, no formato `Título · Consagra-te`; o título de cada tela fica em `TITULOS_DAS_TELAS` (e `tituloDaLicao`), porque as páginas geradas no build usam os mesmos.
- Cada tela é desenhada também no Node, no build (ver `Publicação`), e o React assume esse HTML no navegador: o primeiro desenho tem de sair igual nos dois. O que só existe no navegador (`window`, `localStorage`, `IntersectionObserver`) é lido num efeito ou começa com o mesmo valor do HTML gerado. Um teste (`entradaServidor.test.tsx`) confere as telas.
- O CSS global é importado no `main.tsx` depois das fontes e antes do `App`, para o CSS de cada componente poder sobrescrevê-lo.
- Todo movimento respeita o `menos movimento` do sistema (`prefers-reduced-motion`): com ele, tudo aparece parado.
- O site segue o WCAG 2.1 AA:
  - **Teclado:** tudo funciona pelo teclado. O que recebe o foco ganha o contorno branco de 3 px (`:focus-visible`, em `estilos/global.css`), também o quadro do `Diário espiritual`, que ainda fica com a borda branca.
  - **Leitor de tela:** o nome de cada link e botão sai do texto que aparece na tela. Quando falta uma palavra, ela entra escondida da vista, como o `Lição` dos cartões da grade das lições.
  - **Abas:** as pílulas dos mistérios do terço trocam também pelas setas, pelo `Home` e pelo `End`.
  - **Lupa do terço:** funciona só com o mouse e o toque. O desenho tem uma descrição completa para o leitor de tela, e a lista ao lado traz os mesmos passos.
  - **Contraste:** o texto tem contraste de pelo menos 4,5:1, também em cima das ondas vermelhas.

## Tema visual

Tema escuro, único, inspirado no bible.com, com a paleta só em preto, branco, cinza e vermelho. O vermelho marca os destaques (a palavra em itálico dos títulos grandes, os rótulos e os números). `Playfair Display` fica nos títulos, `Inter` no texto da interface e `Source Serif 4` nos textos de leitura (lições, orações e leituras do dia). As variáveis estão em `frontend/src/estilos/global.css`.

## Menu e rodapé

- **Menu:** fixo no topo, com o nome do site, que leva ao início. Cada parte do site tem os próprios itens:
  - na apresentação, `Início`, `A consagração`, `Sobre` e o botão `Começar`, que leva à parte de dentro, no Evangelho do dia;
  - na parte de dentro, `Evangelho`, `Orações` e `Lições` e o ícone de uma casa, que volta ao início.

  O item da tela aberta fica marcado, também nas subpáginas (como `/licoes/1`). No celular, o menu continua na barra, sem gaveta.
- **Rodapé:** o nome do site, uma frase sobre ele, os contatos (Instagram e e-mail) e os grupos de links `Explorar` (`Evangelho`, `Orações` e `Lições`) e `Saiba mais` (`Início`, `A consagração` e `Sobre`).
- **Pular para o conteúdo:** o primeiro item do Tab, escondido até receber o foco, leva o foco direto à tela.

## Página inicial

Longa, de apresentação, com rolagem suave (desligada em telas de toque e com menos movimento) e os textos de cada seção aparecendo em sequência. As seções:

1. **Abertura:** o título `A Jesus, por Maria.`, a frase sobre o site, os botões `Começar` (a parte de dentro) e `Conhecer a consagração` e a arte animada da coroa de doze estrelas (Ap 12,1).
2. **O caminho** (`#caminho`): o que é a consagração e os três passos da preparação (`Ler`, `Meditar` e `Rezar`).
3. **No site** (`#no-site`): os cartões do Evangelho do dia (`Hoje`), das 10 orações e das 34 lições, que levam às telas. Os números vêm dos próprios dados.
4. **Citação:** `“Fazei tudo o que ele vos disser.”` (Maria, nas bodas de Caná, João 2,5).
5. **Chamada** (`#comece`): `Comece hoje, pela oração.`, com o convite para rezar enquanto as lições chegam e o botão `Ir para as orações`.

## Tela A consagração

Na apresentação, aberta pelo menu (`/a-consagracao`), com a rolagem suave e os textos aparecendo em sequência, como na página inicial:

- `A história`: a origem da consagração no Tratado da Verdadeira Devoção, de Montfort, e o lema de São João Paulo II;
- `Por que por Maria`: o sentido de ir a Jesus pelas mãos de Maria;
- `A preparação`: os 33 dias propostos pelo Tratado e a formação Consagra-te, que segue esse caminho.

Os textos ficam em `consagracao/consagracaoDados`.

## Tela Lições

No topo, logo abaixo do menu, uma faixa fina vermelha de ponta a ponta, com o texto escuro: `Os conteúdos atuais estão desatualizados em relação à nota doutrinal Mater Populi fidelis, da Santa Sé.` O link `Saiba mais…` leva ao quadro que explica a nota na tela Sobre (`/sobre#mater-populi-fidelis`), já aberta nele (ver `docs/tri maria.md`). A faixa fica em `licoes/avisoMaterPopuli` e aparece também no topo de cada lição.

Depois vem a grade das 34 lições, na ordem da apostila, cada uma com o número e o título (o leitor de tela ouve `Lição 1: Maria no desígnio de Deus`). Todas levam à lição, com ou sem o texto. O subtítulo fica só dentro da lição.

## Tela de cada lição

Em `/licoes/1` até `/licoes/34`, numa coluna de leitura:

- **Faixa do aviso:** a mesma da tela Lições, logo abaixo do menu, sobre a nota *Mater Populi fidelis*, com o `Saiba mais…`.
- **Barra do topo:** o link `Todas as lições` e a caixa para pular para qualquer uma das 34 lições. A lista da caixa abre no centro da tela nos navegadores que aceitam a lista personalizável (`appearance: base-select`: Chrome, Edge e Safari 27); nos outros, abre a lista nativa do sistema.
- **Topo da lição:** `Lição N de 34`, o título e, quando há, o subtítulo.
- **Texto:** parágrafos, citações (da Bíblia ou de um santo, com a fonte) e orações para rezar ali mesmo, no quadro `Reze`. A oração do meio pode ser escrita na própria lição ou ser uma das da tela Orações, pelo id.
- **Medite:** um quadro depois do texto: o nome da oração (`Ave-Maria`) e as três saudações da lição, cada uma seguida de `Ave Maria…` (ex., na lição 1: `Salve, Virgem Maria, Santuário da Santíssima Trindade: Ave Maria…`). As saudações mudam de lição para lição e ficam em `MEDITES_DAS_LICOES` (`licoes/licoesDados`), escritas como na apostila, com a pontuação da norma. Quase todas começam com `Salve, Virgem Maria,` (o segundo quadro da lição 17, com `Salve, Maria,`); o primeiro quadro da lição 5, o das lições 12, 19 e 20 e o segundo das lições 23 e 27 trazem os versos do Ângelus. Cada lição tem a lista dos quadros dela, na ordem da apostila: um na maioria, mais de um nas que os trazem, iguais (a 3) ou diferentes (a 4), e nenhum nas que não têm o quadro (a 8 e a 21). Enquanto o texto da lição não está no site, os quadros ficam um depois do outro; o leitor de tela ouve `Medite, 1 de 2` e `Medite, 2 de 2`. A lição que ainda não tem os dela mostra um quadro com as três saudações padrão (`Salve Virgem Maria em honra a Deus Pai que nos criou`, `… em honra a Deus Filho que nos remiu` e `… em honra ao Espírito Santo que nos santifica`).
- **Oração:** um quadro em toda lição, depois do Medite, com o rótulo `Oração`, o nome da oração e o texto dela. A oração de cada lição fica em `ORACOES_DAS_LICOES` (`licoes/licoesDados`), escrita ali ou vinda da tela Orações, pelo id, e entra aos poucos. A lição que ainda não tem a dela mostra o `Vinde, Espírito Santo`.
- **Diário espiritual:** uma caixa de texto pautada, com a legenda `Escreva um pequeno relato sobre seu momento de oração.`, como na apostila. O texto fica guardado só no navegador da pessoa (`localStorage`, na chave `consagra-te:anotacao:<número>`), separado por lição, e volta quando ela abre a lição de novo. Uma aba avisa as outras abertas quando o texto muda. Nada sai do aparelho.
- **Lição anterior e próxima:** dois cartões no fim, com o número e o título.

Uma lição que ainda não tem o texto no site tem a mesma tela, sem o texto. Um número fora de 1 a 34 cai na página não encontrada.

## Tela Orações

No topo, antes da lista, um cartão em destaque, com as ondas vermelhas do botão `Começar`, leva à tela Santo Terço.

A lista das 10 orações, em ordem alfabética: Ave-Maria, Creio, Glória ao Pai, Lembrai-vos, Ó meu Jesus, Ó Senhora minha, Pai-Nosso, Salve-Rainha, Santo Anjo e Sinal da Cruz. Cada oração é um cartão com o nome e uma frase, que abre o texto inteiro; várias podem ficar abertas ao mesmo tempo, e o texto fechado fica fora do Tab e do leitor de tela.

A âncora do endereço abre a oração dela e rola até ela (ex.: `/oracoes#ave-maria`), para as lições poderem apontar para uma oração.

## Tela Santo Terço

Para ensinar a rezar o terço (`/oracoes/terco`), aberta pelo cartão em destaque da tela Orações, que continua marcada no menu. De cima para baixo:

- **A volta:** o link `Todas as orações`, que leva à tela Orações, igual ao das lições.
- **Citação:** `“Rezem o terço todos os dias.”` (Nossa Senhora, em Fátima, 1917), na mesma faixa da citação da página inicial.
- **O caminho do terço:** o desenho de um terço com o número de cada passo no lugar dele e, ao lado, a lista dos passos, que leva a cada um (`/oracoes/terco#passo-3`). Ao passar o mouse no desenho, uma lupa redonda amplia a parte embaixo dele e os números saem da legenda e vão para a conta onde cada passo é rezado. Os passos daquela parte do terço acendem em vermelho na lista. No celular e no tablet, a lupa abre com um toque e fecha com um toque fora do desenho, e o nome do passo aparece também embaixo dele, no lugar da dica.
- **Os nove passos:** o oferecimento, o sinal da cruz, o Creio, o Pai-Nosso, as três Ave-Marias, o Glória ao Pai e o Ó meu Jesus, as cinco dezenas, o agradecimento e a Salve-Rainha. Cada um diz onde a mão está no terço e o que fazer, com a oração num cartão que abre e fecha, como na tela Orações (começam todas fechadas). As orações da tela Orações vêm de lá, pelo id.
- **Os mistérios:** no passo das dezenas, os gozosos, os dolorosos, os gloriosos e os luminosos, em quatro pílulas com o nome e os dias da semana. A pílula escolhida mostra os cinco mistérios dela num cartão, e a tela abre já nos do dia (no horário de Brasília, como o Evangelho).

A ordem e os textos do oferecimento e do agradecimento seguem o roteiro "Terço em família" da Arquidiocese de Fortaleza, e os mistérios e os dias, os do Santuário de Fátima. Os textos ficam em `terco/tercoDados`.

## Tela Evangelho do dia

As leituras da missa de hoje. Os textos não ficam no site: ao abrir a tela, o navegador os busca na API Liturgia Diária (`https://liturgia.up.railway.app/v2/`), que traz a liturgia da CNBB de cada dia. Assim a tela muda sozinha todo dia, sem atualizar o site.

- **O dia:** o dia por extenso e o dia na liturgia (ex.: `10 de dezembro de 2026 · 5ª feira da 2ª Semana do Advento`), no horário de Brasília, e não no fuso do aparelho.
- **As leituras, na ordem da missa:** a primeira leitura, o salmo responsorial, a segunda leitura (só nos domingos e nas solenidades) e o Evangelho. Cada uma tem o nome, a referência, o título, o texto com os números dos versículos e a aclamação (`Palavra do Senhor.` nas leituras e `Palavra da Salvação.` no Evangelho).
- **O salmo:** o refrão (depois de um `R.`) e as estrofes, uma por parágrafo.
- **A fonte:** `Textos da Liturgia Diária da CNBB.`, com o link.
- **Enquanto busca:** `Buscando as leituras de hoje…`. É também o que fica no HTML gerado no build.
- **Se a API não responder** em até 15 segundos, ou responder sem o Evangelho: o aviso `Não foi possível trazer as leituras de hoje agora.`, o link da Liturgia Diária da CNBB e o botão `Tentar de novo`. Sem a primeira leitura, o salmo ou a segunda leitura, a tela mostra só o que veio.

As leituras buscadas ficam guardadas enquanto o site está aberto: ao voltar para a tela, elas aparecem na hora.

### A resposta da API

Os campos usados são `data`, `liturgia` e `leituras` (`primeiraLeitura`, `salmo`, `segundaLeitura` e `evangelho`, cada um uma lista). Uma leitura tem `referencia`, `titulo` e `texto`; o salmo tem `referencia`, `refrao` e `texto`, com as estrofes separadas por quebra de linha e começando por um travessão, que a tela tira. Nos dias de semana, `segundaLeitura` vem vazia. Os números dos versículos vêm colados na palavra seguinte, e a tela os separa. A leitura da resposta fica em `evangelho/leiturasDados`, e a busca, em `evangelho/useLeiturasDoDia`.

## Tela Sobre

Na apresentação, aberta pelo menu (`/sobre`), com o mesmo efeito de rolagem da página inicial:

- `O que é`: o que o site faz, levar a apostila da formação para a internet, de graça e sem cadastro;
- `De onde vem o conteúdo`: as lições vêm da apostila da formação, as orações são as tradicionais da Igreja, as leituras do dia vêm da Liturgia Diária da CNBB, e o convite para mandar correções pelos contatos. Logo depois da apostila, o quadro `Uma palavra sobre os títulos de Nossa Senhora` explica, com delicadeza, que a apostila usa títulos como “Corredentora”, que a nota doutrinal *Mater Populi fidelis* (Santa Sé, novembro de 2025) considera inoportunos ou pede prudência com eles, e que esses pontos estão sendo analisados; termina com o link para a nota no site do Vaticano. É para ele que leva o `Saiba mais…` da faixa das lições (âncora `#mater-populi-fidelis`);
- `Quem faz`: o cartão do autor do site, com os contatos.

Os textos ficam em `sobre/sobreDados`.

## Página não encontrada

Para qualquer endereço que não existe e para as lições fora de 1 a 34, com o menu e o rodapé: o `404` com a coroa de doze estrelas no lugar do zero, o aviso `Página não encontrada.`, uma frase que lembra o Menino Jesus perdido e encontrado no Templo (Lucas 2,41-50) e os botões `Voltar para o início` e `Ver as lições`.

## Rotas

| Rota | Tela |
|---|---|
| `/` | Página inicial |
| `/a-consagracao` | A consagração |
| `/licoes` | Lições |
| `/licoes/1` até `/licoes/34` | Cada lição |
| `/oracoes` | Orações (com `#id` para abrir uma) |
| `/oracoes/terco` | Santo Terço |
| `/evangelho` | Evangelho do dia |
| `/sobre` | Sobre (o endereço antigo, `/quem-somos`, leva a ela) |
| qualquer outra | Página não encontrada |

Todas as telas são públicas e usam o mesmo layout (`compartilhado/layoutPrincipal`); o menu muda conforme a parte do site (`compartilhado/marcacaoMenu`). A cada navegação, a página vai para o topo ou para a âncora (vinda de outra tela, a página já abre nela; na mesma tela, desliza até ela); ao voltar pelo navegador, ele mesmo devolve a posição.

## Publicação

O site está na Vercel, com a pasta `frontend/` como raiz do projeto. Ele aparece nas buscas e pode ser lido por IAs.

O `npm run build` gera, em `frontend/dist`, um HTML por endereço, já com o conteúdo da tela:

1. `vite build`: o site (o JavaScript, o CSS e o `index.html`, que é o modelo das páginas);
2. `vite build --ssr src/entradaServidor.tsx`: as telas desenhadas no Node, em `frontend/dist-ssr` (fora do git);
3. `node gerarPaginas.mjs`: grava as 41 páginas (o início, A consagração, a grade, as 34 lições, as orações, o terço, o Evangelho e a tela Sobre) e a `404.html`, cada uma com o título, a descrição, o endereço e o texto da tela, além do `sitemap.xml`, do `robots.txt` (tudo liberado) e do `llms.txt` (o guia do site para IAs).

No navegador, o `main.tsx` assume o HTML pronto quando ele é do endereço aberto (`data-rota` no `#root`); na 404 e com âncora (`/oracoes#ave-maria`), desenha a tela de novo. Sem JavaScript, o texto aparece inteiro.

Ao compartilhar um link, a prévia mostra o título e a descrição da página e a imagem `previa.png`, igual em todas. No celular, o site pode ser salvo na tela inicial, com o ícone do `M`, e abre em tela própria, sem a barra do navegador (`manifest.webmanifest` e `apple-touch-icon`). As imagens saem do `npm run arte`.

O `frontend/vercel.json` fixa o comando do build, serve cada página sem o `.html` e sem a barra no fim, leva o endereço antigo `/quem-somos` a `/sobre`, deixa a Vercel servir a `404.html` para o que não existe e põe os cabeçalhos de segurança (política de conteúdo, sem abrir em moldura e sem câmera, microfone ou localização). As fontes e os ícones vêm do próprio site; o único endereço de fora liberado é o da API das leituras do dia (`https://liturgia.up.railway.app`, em `connect-src`).

## Execução local

Requer Node.js 24.15 ou mais novo e npm.

```bash
# Acerta este computador (aviso do git, versão do Node e dependências) e sobe o site em
# http://localhost:5190
npm run dev

# Só o acerto, sem subir nada
npm run preparar

# Gera de novo a arte (a coroa da página inicial, os ícones e a prévia de link), depois de mudar o
# gerador
npm run arte

# O site como vai para a Vercel, com as páginas geradas, em frontend/dist; e ele aberto em
# http://localhost:4173
npm run build
npm --prefix frontend run preview
```

O `npm run dev` não gera as páginas: o React desenha cada tela no navegador.

O `npm run dev` instala as dependências de novo quando o `package-lock.json` mudou e avisa quando este computador está atrás, à frente ou separado do GitHub. A porta `5190` é só do Consagra-te; se estiver ocupada, o Vite para e avisa.

## Validação

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

## Testes

`npm run test`, na raiz, roda os testes do frontend (Vitest) e os dos scripts (`node --test scripts/*.test.mjs`).

A cada envio para a `main` e em cada pull request, o GitHub Actions (`.github/workflows/validar.yml`) roda o lint, a checagem de tipos, os testes e o build. O resultado aparece na aba `Actions` e ao lado do commit.

- **Frontend:** o menu de cada parte do site, o título da aba e a rolagem ao trocar de tela; os dados das orações e das lições (ids, ordem, títulos e as orações apontadas pelo id); a lista das orações e a âncora; o cartão do terço, que abre a tela dele, os nove passos, os mistérios de cada dia da semana (a tela abre nos do dia), as contas do desenho e a lupa; a grade e a tela de cada lição (o texto, o quadro `Medite`, a troca de lição e o `Diário espiritual` guardado por lição); as leituras do dia (a data em Brasília, a leitura da resposta da API, os versículos e as estrofes, o aviso enquanto busca, o erro com o `Tentar de novo` e as leituras já buscadas); a tela Sobre, o rodapé e a página não encontrada.
- **Páginas geradas no build:** a lista das 41 páginas, o HTML montado de cada uma, o sitemap, o `robots.txt` e o `llms.txt`, e o React assumindo o HTML gerado sem nenhuma diferença.
- **Scripts:** a versão do Node, a quebra de linha do `package-lock`, o aviso do git e a arte (os arquivos iguais aos do gerador e o tamanho dos ícones e da prévia).
- A rolagem suave e as animações da apresentação e a arte são conferidas no navegador.
