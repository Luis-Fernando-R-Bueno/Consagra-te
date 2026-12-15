// As paginas geradas no build: cada endereco do site vira um arquivo HTML com o conteudo da tela ja
// escrito, para buscadores e IAs que nao rodam JavaScript lerem o site. Aqui ficam a lista das
// paginas e o que se monta com ela (o HTML de cada uma, o sitemap.xml, o robots.txt e o llms.txt); o
// gerarPaginas.mjs, depois do build, grava os arquivos. Tudo sai dos mesmos dados das telas, para
// nunca ficar diferente delas.
import {
  DESCRICAO_DO_SITE,
  TITULOS_DAS_TELAS,
  tituloDaAba,
  tituloDaLicao,
} from './componentes/compartilhado/useTituloPagina'
import { LICOES, TOTAL_LICOES } from './componentes/licoes/licoesDados'
import { ORACOES } from './componentes/oracoes/oracoesDados'
import {
  ROTA_CONSAGRACAO,
  ROTA_EVANGELHO,
  ROTA_INICIO,
  ROTA_LICOES,
  ROTA_ORACOES,
  ROTA_SOBRE,
  ROTA_TERCO,
  rotaDaLicao,
  rotaDaOracao,
} from './rotas'

// Endereco do site publicado (Vercel).
export const ENDERECO_DO_SITE = 'https://consagrate.vercel.app'

export type Pagina = {
  rota: string
  // Nome da pagina no llms.txt (ex.: "Lições").
  nome: string
  // Titulo da aba (ex.: "Lições · Consagra-te").
  titulo: string
  // Resumo da pagina para buscadores e previas de link.
  descricao: string
}

function descricaoDaLicao(numero: number, titulo: string, subtitulo?: string): string {
  const inicio = `Lição ${numero} de ${TOTAL_LICOES} da consagração a Nossa Senhora: ${titulo}.`
  return subtitulo ? `${inicio} ${subtitulo}.` : inicio
}

const NOMES_DAS_ORACOES = ORACOES.map(({ titulo }) => titulo)

// Todas as paginas do site, na ordem dos menus: o inicio, A consagracao, o Evangelho do dia, as oracoes, o terco, as licoes (a
// grade e cada uma) e Sobre.
export const PAGINAS: Pagina[] = [
  { rota: ROTA_INICIO, nome: 'Início', titulo: tituloDaAba(), descricao: DESCRICAO_DO_SITE },
  {
    rota: ROTA_CONSAGRACAO,
    nome: TITULOS_DAS_TELAS.consagracao,
    titulo: tituloDaAba(TITULOS_DAS_TELAS.consagracao),
    descricao:
      'A história da consagração a Nossa Senhora, no Tratado de São Luís Maria Grignion de Montfort, por que ir a Jesus por Maria e como é a preparação.',
  },
  {
    rota: ROTA_EVANGELHO,
    nome: TITULOS_DAS_TELAS.evangelho,
    titulo: tituloDaAba(TITULOS_DAS_TELAS.evangelho),
    descricao:
      'As leituras da missa de hoje (a primeira leitura, o salmo, a segunda leitura, nos domingos e nas solenidades, e o Evangelho), da Liturgia Diária da CNBB. Muda sozinho a cada dia.',
  },
  {
    rota: ROTA_ORACOES,
    nome: TITULOS_DAS_TELAS.oracoes,
    titulo: tituloDaAba(TITULOS_DAS_TELAS.oracoes),
    descricao: `As orações básicas da vida cristã e as de Nossa Senhora: ${NOMES_DAS_ORACOES.slice(0, -1).join(', ')} e ${NOMES_DAS_ORACOES.at(-1)}.`,
  },
  {
    rota: ROTA_TERCO,
    nome: TITULOS_DAS_TELAS.terco,
    titulo: tituloDaAba(TITULOS_DAS_TELAS.terco),
    descricao: 'Como rezar o Santo Terço, passo a passo: o desenho do terço, as orações completas e os mistérios de cada dia da semana.',
  },
  {
    rota: ROTA_LICOES,
    nome: TITULOS_DAS_TELAS.licoes,
    titulo: tituloDaAba(TITULOS_DAS_TELAS.licoes),
    descricao: `As ${TOTAL_LICOES} lições da consagração a Nossa Senhora, no caminho de São Luís Maria Grignion de Montfort, uma de cada vez.`,
  },
  ...LICOES.map(({ numero, titulo, subtitulo }) => ({
    rota: rotaDaLicao(numero),
    nome: tituloDaLicao(numero, titulo),
    titulo: tituloDaAba(tituloDaLicao(numero, titulo)),
    descricao: descricaoDaLicao(numero, titulo, subtitulo),
  })),
  {
    rota: ROTA_SOBRE,
    nome: TITULOS_DAS_TELAS.sobre,
    titulo: tituloDaAba(TITULOS_DAS_TELAS.sobre),
    descricao: 'O site da formação Consagra-te, de consagração a Nossa Senhora: de onde vem o conteúdo e quem faz.',
  },
]

// A pagina de qualquer endereco que nao existe (a Vercel a serve com o status 404). Fica fora das
// buscas e do sitemap.
export const PAGINA_NAO_ENCONTRADA: Pagina = {
  rota: '/404',
  nome: TITULOS_DAS_TELAS.naoEncontrada,
  titulo: tituloDaAba(TITULOS_DAS_TELAS.naoEncontrada),
  descricao: DESCRICAO_DO_SITE,
}

export function enderecoCompleto(rota: string): string {
  return rota === ROTA_INICIO ? `${ENDERECO_DO_SITE}/` : `${ENDERECO_DO_SITE}${rota}`
}

// O arquivo de cada pagina em dist: / em index.html, /licoes em licoes.html e /licoes/1 em
// licoes/1.html. A Vercel serve cada um sem o .html no endereco (cleanUrls no vercel.json).
export function arquivoDaPagina(rota: string): string {
  if (rota === ROTA_INICIO) {
    return 'index.html'
  }
  return `${rota.slice(1)}.html`
}

function escaparHtml(texto: string): string {
  return texto.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
}

// Troca um trecho do index.html do build e para o build se ele nao estiver la (o index.html mudou e
// a pagina sairia sem o titulo ou sem o conteudo).
function trocar(html: string, procurado: string | RegExp, novo: string): string {
  const achou = typeof procurado === 'string' ? html.includes(procurado) : procurado.test(html)
  if (!achou) {
    throw new Error(`Trecho não encontrado no index.html do build: ${procurado}`)
  }
  return html.replace(procurado, () => novo)
}

// O HTML de uma pagina: o index.html do build com o titulo, a descricao e o endereco dela e, dentro
// do #root, o conteudo da tela. O data-rota diz ao main.tsx de qual endereco e o conteudo, para o
// React assumir a pagina em vez de desenhar de novo. A pagina nao encontrada fica fora das buscas e
// sem data-rota (serve qualquer endereco, e o React desenha a tela de novo).
export function montarHtml(modelo: string, pagina: Pagina, conteudo: string, indexar = true): string {
  const titulo = escaparHtml(pagina.titulo)
  const descricao = escaparHtml(pagina.descricao)
  const endereco = escaparHtml(enderecoCompleto(pagina.rota))
  const marcacaoDoEndereco = indexar
    ? `<link rel="canonical" href="${endereco}" />\n    <meta property="og:url" content="${endereco}" />`
    : '<meta name="robots" content="noindex" />'
  const raiz = indexar ? `<div id="root" data-rota="${escaparHtml(pagina.rota)}">` : '<div id="root">'

  let html = modelo
  html = trocar(html, /<title>[^<]*<\/title>/, `<title>${titulo}</title>`)
  html = trocar(html, /<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${descricao}" />`)
  html = trocar(html, /<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${titulo}" />`)
  html = trocar(
    html,
    /<meta property="og:description" content="[^"]*" \/>/,
    `<meta property="og:description" content="${descricao}" />\n    ${marcacaoDoEndereco}`,
  )
  html = trocar(html, '<div id="root"></div>', `${raiz}${conteudo}</div>`)
  return html
}

// A lista de todas as paginas para os buscadores (https://www.sitemaps.org).
export function montarSitemap(): string {
  const enderecos = PAGINAS.map(({ rota }) => `  <url><loc>${escaparHtml(enderecoCompleto(rota))}</loc></url>`)
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...enderecos,
    '</urlset>',
    '',
  ].join('\n')
}

// Buscadores e IAs podem ler o site inteiro; o sitemap diz onde estao as paginas.
export function montarRobotsTxt(): string {
  return ['User-agent: *', 'Allow: /', '', `Sitemap: ${ENDERECO_DO_SITE}/sitemap.xml`, ''].join('\n')
}

// Guia do site para IAs, no formato do llms.txt (https://llmstxt.org): o que e o site e o
// endereco de cada pagina, em Markdown.
export function montarLlmsTxt(): string {
  const licoes = LICOES.map(
    ({ numero, titulo, subtitulo }) =>
      `- [${tituloDaLicao(numero, titulo)}](${enderecoCompleto(rotaDaLicao(numero))})${subtitulo ? `: ${subtitulo}` : ''}`,
  )
  const oracoes = ORACOES.map(
    ({ id, titulo, descricao }) => `- [${titulo}](${enderecoCompleto(rotaDaOracao(id))}): ${descricao}`,
  )
  // As telas, sem cada licao (que tem a lista propria).
  const telas = PAGINAS.filter(({ rota }) => !rota.startsWith(`${ROTA_LICOES}/`)).map(
    ({ rota, nome, descricao }) => `- [${nome}](${enderecoCompleto(rota)}): ${descricao}`,
  )

  return [
    '# Consagra-te',
    '',
    `> ${DESCRICAO_DO_SITE} O site leva para a internet a apostila da formação Consagra-te, de consagração a Nossa Senhora no caminho de São Luís Maria Grignion de Montfort (Tratado da Verdadeira Devoção à Santíssima Virgem): as lições e as orações, de graça e sem cadastro.`,
    '',
    'Cada página abaixo traz o texto completo no próprio HTML.',
    '',
    '## Páginas',
    '',
    ...telas,
    '',
    '## Lições',
    '',
    ...licoes,
    '',
    '## Orações',
    '',
    ...oracoes,
    '',
  ].join('\n')
}
