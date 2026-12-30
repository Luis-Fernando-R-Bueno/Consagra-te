<p align="center">
  <img src="./frontend/public/favicon.svg" width="110" alt="Logo do Consagra-te: um M branco em serifa num círculo vermelho">
</p>

<h1 align="center">🌹 Consagra-te</h1>

<p align="center">
  <strong>A Jesus, por Maria.</strong>
</p>

<p align="center">
  A apostila da formação Consagra-te, de consagração a Nossa Senhora segundo São Luís Maria Grignion de Montfort, levada para a internet.<br>
  As lições, as orações e o Evangelho do dia, de graça, sem cadastro e no celular.
</p>

<p align="center">
  <a href="https://consagrate.vercel.app/">
    <img src="https://img.shields.io/badge/Acessar%20o%20site-f04c59?style=for-the-badge&logo=vercel&logoColor=white" alt="Acessar o site">
  </a>
  <a href="#-como-executar">
    <img src="https://img.shields.io/badge/Executar%20localmente-121212?style=for-the-badge&logo=vite&logoColor=f04c59" alt="Executar localmente">
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-1c1a1a?style=for-the-badge&logo=react&logoColor=white&labelColor=1c1a1a" alt="React 19">
  <img src="https://img.shields.io/badge/TypeScript-7-121212?style=for-the-badge&logo=typescript&logoColor=white&labelColor=121212" alt="TypeScript 7">
  <img src="https://img.shields.io/badge/Vite-8-1c1a1a?style=for-the-badge&logo=vite&logoColor=white&labelColor=1c1a1a" alt="Vite 8">
  <img src="https://img.shields.io/badge/Node.js-24-121212?style=for-the-badge&logo=nodedotjs&logoColor=white&labelColor=121212" alt="Node.js 24">
</p>

---

<p align="center">
  <img src="./frontend/assets/tela-inicio.png" width="100%" alt="Página inicial do Consagra-te no tema escuro, com o título A Jesus, por Maria., os botões Começar e Conhecer a consagração e a arte do M num círculo vermelho, com a aura vermelha e a coroa de doze estrelas">
</p>

---

## 💡 Por que existe

A formação Consagra-te prepara para a consagração a Nossa Senhora pelo **Tratado da Verdadeira Devoção à Santíssima Virgem**, de Montfort, com uma apostila de **34 lições** e orações. A apostila é de papel; o site leva o mesmo material para a tela, sem mudar o conteúdo, para que qualquer pessoa possa se preparar pelo celular.

---

## 📸 Telas

| | Tela | O que faz |
|:---:|---|---|
| 🏠 | **Início** | Apresenta a consagração, os três passos e o que o site reúne. |
| 👑 | **A consagração** | A história no Tratado, por que ir a Jesus por Maria e como é a preparação. |
| ✝️ | **Evangelho do dia** | As leituras da missa de hoje, da Liturgia Diária da CNBB. |
| 🙏 | **Orações** | As orações básicas e as de Nossa Senhora, em cartões que abrem e fecham. |
| 📿 | **Santo Terço** | Os nove passos, o desenho do terço com lupa e os mistérios do dia. |
| 📖 | **Lições** | As 34 lições da apostila, cada uma na própria tela. |
| 👤 | **Sobre** | O que é o site, de onde vem o conteúdo e quem faz. |

<p align="center">
  <img src="./frontend/assets/tela-caminho.png" width="49%" alt="Seção Um caminho de preparação, passo a passo, com os cartões 1. Ler, 2. Meditar e 3. Rezar, num fundo um pouco mais claro que o da página e com o ícone num círculo vermelho">
  <img src="./frontend/assets/tela-no-site.png" width="49%" alt="Seção Tudo da consagração, num só lugar, com os cartões Evangelho do dia, 10 Orações e 34 Lições">
</p>

<p align="center">
  <img src="./frontend/assets/tela-consagracao.png" width="49%" alt="Tela A consagração., com as seções A história, Por que por Maria e A preparação e, no menu, o botão Começar com a onda vermelha">
  <img src="./frontend/assets/tela-sobre.png" width="49%" alt="Tela Sobre o site., com as seções O que é, terminando na frase A Jesus, por Maria., com por Maria. em vermelho, e De onde vem o conteúdo, o quadro Uma palavra sobre os títulos de Nossa Senhora, com o link Leia a nota no site do Vaticano, e o cartão Quem faz, com os botões do Instagram, do e-mail e do GitHub">
</p>

### ✝️ Evangelho do dia

O navegador busca as leituras na [API Liturgia Diária](https://github.com/Dancrf/liturgia-diaria) ao abrir a tela, então elas mudam sozinhas todo dia. Se a API não responder, a tela mostra o link da CNBB e o botão `Tentar de novo`.

<p align="center">
  <img src="./frontend/assets/tela-evangelho.png" width="90%" alt="Tela Evangelho do dia., com o ícone de calendário e o dia 27 de dezembro de 2026, Sagrada Família de Jesus, Maria e José, e a primeira leitura direto na página, com o título grande Leitura do Livro do Eclesiástico e os números dos versículos em vermelho">
</p>

### 🙏 Orações e Santo Terço

As orações ficam em cartões que abrem e fecham, e o cartão do topo leva ao terço. No terço, o desenho tem uma **lupa** que amplia as contas e mostra onde se reza cada passo. A tela já abre nos mistérios do dia, no horário de Brasília.

<p align="center">
  <img src="./frontend/assets/tela-oracoes.png" width="49%" alt="Tela Orações para cada dia., com o cartão do Santo Terço no topo, com ondas vermelhas e a seta num círculo preto, e a lista das orações em ordem alfabética, com a Ave-Maria aberta">
  <img src="./frontend/assets/tela-terco.png" width="49%" alt="Tela Santo Terço., com a faixa da frase Rezem o terço todos os dias., de Nossa Senhora em Fátima, da altura da tela abaixo do menu, o título Santo Terço. e o quadro O caminho do terço, com a lupa aberta sobre a cruz do terço, o 1, o 2 e o 3 em cima dela e os três primeiros passos acesos em vermelho na lista ao lado">
</p>

### 📖 Lições

Cada lição segue a apostila: o texto, o `Medite` com as saudações a Nossa Senhora, as `Perguntas` (nas lições 13, 15, 27 e 30), o quadro `Oração` e o `Diário espiritual`. As respostas e o diário ficam guardados só no navegador. Por enquanto, só a lição 1 tem texto, e ele é um **exemplo** do formato.

Uma faixa vermelha avisa que os conteúdos atuais estão desatualizados em relação à nota doutrinal *Mater Populi fidelis* (2025), e o `Saiba mais…` leva à explicação na tela Sobre.

<p align="center">
  <img src="./frontend/assets/tela-licao.png" width="49%" alt="Lição 1, Maria no desígnio de Deus, com a faixa do aviso, a caixa para escolher a lição, o texto, uma citação de Romanos e o Medite, com a barra vermelha ao lado e as três saudações da lição, como Salve, Virgem Maria, Santuário da Santíssima Trindade, cada uma seguida de Ave Maria…">
  <img src="./frontend/assets/tela-licao-fim.png" width="49%" alt="Fim da lição 1, com o quadro Oração, com o Vinde, Espírito Santo, o Diário espiritual com três linhas escritas e o cartão Próxima lição">
</p>

<p align="center">
  <img src="./frontend/assets/tela-licao-perguntas.png" width="90%" alt="Perguntas da lição 13, com o título Perguntas centralizado entre duas linhas, três perguntas numeradas em vermelho, as duas primeiras já respondidas nas linhas pautadas, a terceira em branco, e uma linha embaixo fechando a seção">
</p>

### 📱 No celular

<p align="center">
  <img src="./frontend/assets/celular-inicio.png" width="12%" alt="Página inicial no celular, com o menu em duas linhas: o nome Consagra-te e o botão Começar em cima e Início, A consagração e Sobre embaixo">
  &nbsp;
  <img src="./frontend/assets/celular-caminho.png" width="12%" alt="Os passos da consagração no celular">
  &nbsp;
  <img src="./frontend/assets/celular-evangelho.png" width="12%" alt="Evangelho do dia no celular, com o dia e o começo da primeira leitura">
  &nbsp;
  <img src="./frontend/assets/celular-oracoes.png" width="12%" alt="Orações no celular, com o cartão do Santo Terço e a Ave-Maria aberta">
  &nbsp;
  <img src="./frontend/assets/celular-terco.png" width="12%" alt="Santo Terço no celular, com a lupa aberta sobre a cruz e o nome dos três primeiros passos embaixo do desenho">
  &nbsp;
  <img src="./frontend/assets/celular-licao.png" width="12%" alt="Lição 1 no celular, com a faixa do aviso em três linhas e a caixa para escolher a lição em largura total">
  &nbsp;
  <img src="./frontend/assets/celular-sobre.png" width="12%" alt="Cartão Quem faz no celular, com os botões do Instagram, do e-mail e do GitHub um embaixo do outro">
</p>

---

## ✨ Destaques

* ♿ **Acessível, seguindo o WCAG 2.1 AA:** teclado, foco visível, leitor de tela, contraste de 4,5:1 e animações desligadas para quem pede menos movimento.
* 🔎 **Lido por buscadores e IAs:** cada página já chega com o texto no HTML, com `sitemap.xml`, `robots.txt` e `llms.txt`.
* 🔒 **Sem conta e sem rastreio:** sem login nem cookies, com as fontes servidas pelo próprio site.
* 🧪 **Testes automatizados**, com lint, tipos, testes e build no GitHub Actions a cada envio.

---

## 🎨 Identidade visual

<p align="center">
  <img src="https://img.shields.io/badge/Preto-%230A0A0A-0a0a0a?style=for-the-badge&labelColor=0a0a0a" alt="Preto #0A0A0A">
  <img src="https://img.shields.io/badge/Cart%C3%B5es-%23121212-121212?style=for-the-badge&labelColor=0a0a0a" alt="Cartões #121212">
  <img src="https://img.shields.io/badge/Superf%C3%ADcie-%231C1A1A-1c1a1a?style=for-the-badge&labelColor=121212" alt="Superfície #1C1A1A">
  <img src="https://img.shields.io/badge/Cinza-%23828080-828080?style=for-the-badge&labelColor=121212" alt="Cinza #828080">
  <img src="https://img.shields.io/badge/Branco-%23FFFFFF-ffffff?style=for-the-badge&labelColor=121212" alt="Branco #FFFFFF">
  <img src="https://img.shields.io/badge/Vermelho-%23F04C59-f04c59?style=for-the-badge&labelColor=121212" alt="Vermelho #F04C59">
</p>

Inspirada no tema escuro do **bible.com**. **Playfair Display** nos títulos, **Inter** na interface e **Source Serif 4** nos textos de leitura, todas servidas pelo próprio site.

---

## 🏗️ Arquitetura

Site estático, sem servidor nem banco. O build gera o HTML de cada página, e o React assume a página no navegador.

```text
Consagra-te/
├── .github/workflows/       checagem a cada envio
├── docs/                    o estado do projeto e o que falta decidir
├── frontend/
│   ├── assets/              imagens deste README
│   ├── public/              ícones, manifesto e imagem da prévia do link
│   ├── gerarPaginas.mjs     o HTML de cada página, o sitemap, o robots.txt e o llms.txt
│   ├── vercel.json          endereços e cabeçalhos de segurança
│   └── src/
│       ├── componentes/     uma pasta por área (lições, orações, terço…) e o compartilhado
│       ├── estilos/         tema e regras globais
│       ├── telas/           uma pasta por tela, que só monta os componentes
│       └── paginas.ts       título, descrição e endereço de cada página
├── scripts/                 preparo do computador e geração da arte
└── package.json             scripts da raiz
```

Os textos (lições, orações, terço e telas de apresentação) ficam em arquivos de dados tipados, separados da interface.

---

## ⚙️ Tecnologias

<p align="center">
  <img src="https://skillicons.dev/icons?i=react,ts,css,html,nodejs,git" alt="React, TypeScript, CSS, HTML, Node.js e Git">
</p>

* **React 19**, **TypeScript 7** em modo estrito e **Vite 8**
* **React Router** para as rotas
* **Pré-renderização no build**, com `react-dom/server`
* **CSS puro**, separado por componente
* **lucide-react** nos ícones e **Lenis** na rolagem suave
* **Vitest**, **Testing Library** e **ESLint**
* **GitHub Actions** e **Vercel**

---

## 🚀 Como executar

> Requer **Node.js 24.15** ou mais novo. A tela Evangelho do dia precisa de internet para buscar as leituras.

```bash
git clone https://github.com/Luis-Fernando-R-Bueno/Consagra-te.git
cd Consagra-te
npm run dev
```

O `npm run dev` instala o que falta e abre o site em `http://localhost:5190`.

| Comando | O que faz |
|---|---|
| `npm run build` | Gera o site, com o HTML de cada página |
| `npm test` | Roda os testes |
| `npm run lint` | Analisa o código |
| `npm run typecheck` | Verifica os tipos |
| `npm run arte` | Gera a coroa, os ícones e a imagem da prévia |

---

## 📄 Licença

O código é distribuído sob a licença MIT. Veja o arquivo [`LICENSE`](./LICENSE). O nome Consagra-te e o conteúdo da apostila pertencem à formação, e os textos das leituras, à Liturgia Diária da CNBB.

---

## 👨‍💻 Autor

Desenvolvido por **Luis Fernando Rodrigues Bueno**, que fez a formação e se consagrou a Nossa Senhora em 13 de dezembro de 2026.

<p>
  <a href="https://instagram.com/luisnanddo">
    <img src="https://img.shields.io/badge/luisnanddo-E4405F?style=for-the-badge&logo=instagram&logoColor=white" alt="Instagram luisnanddo">
  </a>
  <a href="mailto:77luisnando@gmail.com">
    <img src="https://img.shields.io/badge/77luisnando@gmail.com-121212?style=for-the-badge&logo=gmail&logoColor=white" alt="E-mail 77luisnando@gmail.com">
  </a>
</p>
