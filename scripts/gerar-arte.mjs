// Gera a arte do Consagra-te a partir do M da Playfair Display seminegrito (npm run arte):
// - a arte da abertura da pagina inicial, um SVG animado (coroa.svg) e a versao parada, para quem
//   pede menos movimento (coroa-parada.svg), em frontend/src/componentes/compartilhado/coroaEstrelas;
// - o icone da aba (frontend/public/favicon.svg): o M branco no circulo vermelho;
// - os icones do celular, em PNG, para o site salvo na tela inicial (frontend/public/icones);
// - a imagem da previa de link (frontend/public/previa.png), que aparece ao compartilhar o site.
// O M vira caminho (o contorno da letra), porque a fonte da web nao carrega dentro de uma imagem nem
// no icone da aba. As animacoes sao do proprio SVG (SMIL), sem <style> nem script, para valerem
// dentro de <img> e com a politica de conteudo do site. A fonte, o leitor dela (opentype.js) e o que
// passa o SVG para PNG (resvg) ficam nas dependencias de desenvolvimento do frontend.
import { createRequire } from 'node:module'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const caminho = (relativo) => fileURLToPath(new URL(`../${relativo}`, import.meta.url))
const doFrontend = createRequire(caminho('frontend/package.json'))
const opentype = doFrontend('opentype.js')
const { Resvg } = doFrontend('@resvg/resvg-js')

// Onde cada arquivo gerado fica, a partir da raiz.
export const ARQUIVOS_DA_ARTE = {
  coroa: 'frontend/src/componentes/compartilhado/coroaEstrelas/coroa.svg',
  coroaParada: 'frontend/src/componentes/compartilhado/coroaEstrelas/coroa-parada.svg',
  favicon: 'frontend/public/favicon.svg',
  iconeApple: 'frontend/public/icones/apple-touch-icon.png',
  icone192: 'frontend/public/icones/icone-192.png',
  icone512: 'frontend/public/icones/icone-512.png',
  iconeMascara: 'frontend/public/icones/icone-mascara-512.png',
  previa: 'frontend/public/previa.png',
}

const T = 460
const C = T / 2
const f = (n) => Math.round(n * 100) / 100

// A Playfair Display 600, normal ou italica.
function lerFonte(estilo) {
  const buffer = readFileSync(
    caminho(`frontend/node_modules/@fontsource/playfair-display/files/playfair-display-latin-600-${estilo}.woff`),
  )
  return opentype.parse(buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength))
}

// O caminho do M centralizado em (centro, centro), um pouco abaixo do centro, onde o olho ve o meio.
function caminhoDoM(glifo, tamanho, centro, abaixo) {
  const caixa = glifo.getPath(0, 0, tamanho).getBoundingBox()
  const x = centro - (caixa.x2 - caixa.x1) / 2 - caixa.x1
  const y = centro + (caixa.y2 - caixa.y1) / 2 - caixa.y2 + abaixo
  return glifo.getPath(x, y, tamanho).toPathData(2)
}

// ---------- Formas ----------
function estrela(raioFora, raioDentro, pontas = 5) {
  const pts = []
  for (let i = 0; i < pontas * 2; i++) {
    const r = i % 2 === 0 ? raioFora : raioDentro
    const a = (Math.PI / pontas) * i - Math.PI / 2
    pts.push(`${f(Math.cos(a) * r)},${f(Math.sin(a) * r)}`)
  }
  return `M${pts.join('L')}Z`
}
// Brilho de quatro pontas (as faiscas).
function brilho(r) {
  const k = r * 0.22
  return `M0,${-r}Q${k},${-k} ${r},0Q${k},${k} 0,${r}Q${-k},${k} ${-r},0Q${-k},${-k} 0,${-r}Z`
}
const ESTRELA = estrela(14.5, 6.2)

// Faiscas espalhadas pelo disco: [x, y, raio, duracao, atraso].
const FAISCAS = [
  [96, 112, 5, 3.1, 0.2],
  [372, 96, 4, 2.6, 1.1],
  [402, 300, 5, 3.4, 0.6],
  [70, 318, 4, 2.8, 1.7],
  [150, 52, 3.5, 2.4, 2.2],
  [318, 418, 3.5, 3.0, 0.9],
  [44, 214, 3, 2.2, 1.4],
  [420, 200, 3, 2.7, 2.6],
  [262, 30, 3, 3.3, 1.9],
  [138, 400, 3, 2.9, 0.4],
]

function coroa(animada, caminhoM) {
  const sempre = 'repeatCount="indefinite"'
  const suave = (n) => `calcMode="spline" keySplines="${Array(n).fill('.45 0 .55 1').join(';')}"`

  // As doze estrelas (Ap 12,1): entram uma depois da outra e, depois, uma onda de brilho da a volta
  // na coroa.
  const estrelas = Array.from({ length: 12 }, (_, i) => {
    const a = (i * 30 - 90) * (Math.PI / 180)
    const x = f(C + Math.cos(a) * 179)
    const y = f(C + Math.sin(a) * 179)
    const entrada = f(0.55 + i * 0.08)
    const onda = f(2 + i * 0.3)
    const anim = animada
      ? `
      <animate attributeName="opacity" from="0" to="1" dur=".6s" begin="${entrada}s" fill="freeze"/>
      <animateTransform attributeName="transform" type="scale" additive="sum" values="1;1.32;1;1" keyTimes="0;.09;.22;1" dur="3.6s" begin="${onda}s" ${sempre}/>`
      : ''
    const animHalo = animada
      ? `<animate attributeName="opacity" values="0;.9;0;0" keyTimes="0;.09;.25;1" dur="3.6s" begin="${onda}s" ${sempre}/>`
      : ''
    return `
    <g transform="translate(${x} ${y})">
      <circle r="20" fill="url(#halo-estrela)" opacity="${animada ? 0 : 0.35}">${animHalo}</circle>
      <g opacity="${animada ? 0 : 1}">${anim}
        <path d="${ESTRELA}" fill="url(#estrela)" stroke="#ffffff" stroke-width="2.2" stroke-linejoin="round"/>
      </g>
    </g>`
  }).join('')

  const faiscas = FAISCAS.map(([x, y, r, dur, atraso]) => {
    const anim = animada
      ? `<animate attributeName="opacity" values="0;.85;0" dur="${dur}s" begin="${atraso}s" ${sempre} ${suave(2)}/>
        <animateTransform attributeName="transform" type="rotate" values="0;45" dur="${dur}s" begin="${atraso}s" ${sempre}/>`
      : ''
    return `
    <g transform="translate(${x} ${y})"><path d="${brilho(r)}" fill="#ffffff" opacity="${animada ? 0 : 0.45}">${anim}</path></g>`
  }).join('')

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${T}" height="${T}" viewBox="0 0 ${T} ${T}">
  <!-- Arte da abertura do Consagra-te: o monograma de Maria num circulo vermelho, com a
       aura e a coroa de doze estrelas (Ap 12,1): ${animada ? 'versao animada' : 'versao parada, para quem pede menos movimento'}. -->
  <defs>
    <radialGradient id="disco" cx="50%" cy="46%" r="54%">
      <stop offset="0" stop-color="#2c2929"/>
      <stop offset=".7" stop-color="#232121"/>
      <stop offset="1" stop-color="#1d1b1b"/>
    </radialGradient>
    <radialGradient id="aura" gradientUnits="userSpaceOnUse" cx="${C}" cy="${C}" r="185">
      <stop offset=".6" stop-color="#f04c59" stop-opacity=".45"/>
      <stop offset="1" stop-color="#f04c59" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="esfera" cx="34%" cy="28%" r="80%">
      <stop offset="0" stop-color="#f4707a"/>
      <stop offset=".42" stop-color="#f04c59"/>
      <stop offset=".8" stop-color="#b5323e"/>
      <stop offset="1" stop-color="#6c2228"/>
    </radialGradient>
    <radialGradient id="reflexo" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#ffffff" stop-opacity=".42"/>
      <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="estrela" x1="0" y1="-1" x2="0" y2="1">
      <stop offset="0" stop-color="#ffffff"/>
      <stop offset="1" stop-color="#e9e6e6"/>
    </linearGradient>
    <radialGradient id="halo-estrela">
      <stop offset="0" stop-color="#ffffff" stop-opacity=".55"/>
      <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
    </radialGradient>
    <filter id="sombra" x="-40%" y="-40%" width="180%" height="190%">
      <feGaussianBlur stdDeviation="18"/>
    </filter>
    <filter id="sombra-m" x="-20%" y="-20%" width="140%" height="150%">
      <feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#5a0f17" flood-opacity=".55"/>
    </filter>
  </defs>

  <!-- Disco de fundo, com o contorno fino e os aneis -->
  <circle cx="${C}" cy="${C}" r="${C}" fill="url(#disco)"/>
  <circle cx="${C}" cy="${C}" r="${C - 1}" fill="none" stroke="#353333" stroke-width="2"/>
  <circle cx="${C}" cy="${C}" r="212" fill="none" stroke="#ffffff" stroke-opacity=".07" stroke-width="1" stroke-dasharray="2 7"/>

  <!-- Aura vermelha, respirando -->
  <circle cx="${C}" cy="${C}" r="170" fill="url(#aura)" opacity=".8">${
    animada
      ? `<animate attributeName="r" values="160;182;160" dur="4.8s" ${sempre} ${suave(2)}/>
    <animate attributeName="opacity" values=".6;1;.6" dur="4.8s" ${sempre} ${suave(2)}/>`
      : ''
  }</circle>
${faiscas}

  <!-- Sombra do circulo -->
  <ellipse cx="${C}" cy="${C + 34}" rx="118" ry="112" fill="#000000" opacity=".55" filter="url(#sombra)"/>

  <!-- O circulo vermelho, com o reflexo de luz e a borda mais escura -->
  <circle cx="${C}" cy="${C}" r="133" fill="url(#esfera)"/>
  <circle cx="${C}" cy="${C}" r="131.5" fill="none" stroke="#5a0f17" stroke-opacity=".35" stroke-width="3"/>
  <ellipse cx="186" cy="168" rx="62" ry="40" fill="url(#reflexo)" transform="rotate(-32 186 168)"/>
  <circle cx="${C}" cy="${C}" r="118" fill="none" stroke="#ffffff" stroke-opacity=".14" stroke-width="1.2"/>

  <!-- O M -->
  <path d="${caminhoM}" fill="#ffffff" filter="url(#sombra-m)"/>

  <!-- As doze estrelas -->${estrelas}
</svg>
`
}

// O icone da aba: o M num circulo vermelho de 64, com a mesma luz no alto a esquerda.
function favicon(caminhoM) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><radialGradient id="g" cx="34%" cy="28%" r="75%"><stop offset="0" stop-color="#f2616d"/><stop offset=".45" stop-color="#f04c59"/><stop offset="1" stop-color="#6c2228"/></radialGradient></defs><circle cx="32" cy="32" r="32" fill="url(#g)"/><path fill="#fff" d="${caminhoM}"/></svg>
`
}

// O icone que o proprio celular recorta (no iPhone, em quadrado de cantos redondos; no Android, na
// forma de cada aparelho): o vermelho vai ate a borda, e o M fica menor, na area que nunca e cortada.
function iconeCheio(caminhoM) {
  return favicon(caminhoM)
    .replace('<circle cx="32" cy="32" r="32"', '<rect width="64" height="64"')
    .replace('r="75%"', 'r="105%"')
}

// A imagem da previa de link (1200 x 630, o tamanho das previas grandes do WhatsApp e das redes): o
// nome do site e o titulo da abertura a esquerda e a coroa parada a direita, como na pagina inicial.
export const LARGURA_DA_PREVIA = 1200
export const ALTURA_DA_PREVIA = 630

// Um texto em caminho, letra por letra: o opentype.js nao le todas as regras da Playfair ao montar a
// palavra inteira, e o toPathData dele grava NaN em alguns numeros muito pequenos (por isso, os
// comandos sao escritos aqui). Devolve tambem onde o texto acaba, para o proximo continuar.
function textoEmCaminho(fonte, conteudo, x, y, tamanho, cor) {
  let fim = x
  let d = ''
  for (const letra of conteudo) {
    const glifo = fonte.charToGlyph(letra)
    for (const { type, x1, y1, x2, y2, x: px, y: py } of glifo.getPath(fim, y, tamanho).commands) {
      d += type + [x1, y1, x2, y2, px, py].filter((n) => n !== undefined).map(f).join(' ')
    }
    fim += (glifo.advanceWidth * tamanho) / fonte.unitsPerEm
  }
  return { svg: `<path d="${d}" fill="${cor}"/>`, fim }
}

function previa(normal, italica, coroaParada) {
  const nome = 46
  const titulo = 108
  const arte = 470
  const x = 84
  const consagra = textoEmCaminho(italica, 'Consagra', x, 190, nome, '#ffffff')

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${LARGURA_DA_PREVIA}" height="${ALTURA_DA_PREVIA}" viewBox="0 0 ${LARGURA_DA_PREVIA} ${ALTURA_DA_PREVIA}">
  <rect width="100%" height="100%" fill="#121212"/>
  ${consagra.svg}
  ${textoEmCaminho(italica, '-te', consagra.fim, 190, nome, '#f04c59').svg}
  ${textoEmCaminho(normal, 'A Jesus,', x, 332, titulo, '#ffffff').svg}
  ${textoEmCaminho(italica, 'por Maria.', x, 456, titulo, '#f04c59').svg}
  ${coroaParada.replace(/<svg[^>]*>/, `<svg x="${LARGURA_DA_PREVIA - arte - 70}" y="${(ALTURA_DA_PREVIA - arte) / 2}" width="${arte}" height="${arte}" viewBox="0 0 ${T} ${T}">`)}
</svg>
`
}

function paraPng(svg, largura) {
  return Buffer.from(new Resvg(svg, { fitTo: { mode: 'width', value: largura } }).render().asPng())
}

// Todos os arquivos, pelo nome de ARQUIVOS_DA_ARTE: os SVGs em texto e os PNGs em bytes.
export function gerarArte() {
  const normal = lerFonte('normal')
  const glifo = normal.charToGlyph('M')
  const mDaCoroa = caminhoDoM(glifo, 156, C, 4)
  const coroaParada = coroa(false, mDaCoroa)
  const doSite = favicon(caminhoDoM(glifo, 42, 32, 0.8))
  const cheio = iconeCheio(caminhoDoM(glifo, 38, 32, 0.8))
  return {
    coroa: coroa(true, mDaCoroa),
    coroaParada,
    favicon: doSite,
    iconeApple: paraPng(cheio, 180),
    icone192: paraPng(doSite, 192),
    icone512: paraPng(doSite, 512),
    iconeMascara: paraPng(cheio, 512),
    previa: paraPng(previa(normal, lerFonte('italic'), coroaParada), LARGURA_DA_PREVIA),
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const arte = gerarArte()
  for (const [nome, relativo] of Object.entries(ARQUIVOS_DA_ARTE)) {
    mkdirSync(dirname(caminho(relativo)), { recursive: true })
    writeFileSync(caminho(relativo), arte[nome])
    console.log(`${relativo} (${(arte[nome].length / 1024).toFixed(1)} kB)`)
  }
}
