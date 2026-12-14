import { LICOES, TOTAL_LICOES } from './componentes/licoes/licoesDados'
import { ORACOES } from './componentes/oracoes/oracoesDados'
import {
  ENDERECO_DO_SITE,
  PAGINAS,
  PAGINA_NAO_ENCONTRADA,
  arquivoDaPagina,
  montarHtml,
  montarLlmsTxt,
  montarRobotsTxt,
  montarSitemap,
} from './paginas'

// O essencial do index.html do build: os trechos que cada pagina troca.
const MODELO = `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta name="description" content="A consagração a Nossa Senhora, lição por lição, aberta a todos." />
    <meta property="og:title" content="Consagra-te" />
    <meta property="og:description" content="A consagração a Nossa Senhora, lição por lição, aberta a todos." />
    <title>Consagra-te</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" crossorigin src="/assets/index-abc.js"></script>
  </body>
</html>`

const licao3 = PAGINAS.find(({ rota }) => rota === '/licoes/3')!

describe('PAGINAS', () => {
  it('tem o inicio, A consagracao, a grade, as 34 licoes, as oracoes, o terco, o Evangelho e Sobre, sem endereco repetido', () => {
    const rotas = PAGINAS.map(({ rota }) => rota)

    expect(rotas).toHaveLength(TOTAL_LICOES + 7)
    expect(new Set(rotas).size).toBe(rotas.length)
    expect(rotas).toEqual(
      expect.arrayContaining([
        '/',
        '/a-consagracao',
        '/licoes',
        '/licoes/1',
        '/licoes/34',
        '/oracoes',
        '/oracoes/terco',
        '/evangelho',
        '/sobre',
      ]),
    )
  })

  it('cada pagina tem nome, titulo da aba e descricao proprios', () => {
    for (const { nome, titulo, descricao } of PAGINAS) {
      expect(nome.trim()).not.toBe('')
      expect(titulo).toMatch(/Consagra-te$/)
      expect(descricao.trim()).not.toBe('')
    }
    expect(new Set(PAGINAS.map(({ titulo }) => titulo)).size).toBe(PAGINAS.length)
  })

  it('a licao tem o titulo da aba e, na descricao, o titulo e o subtitulo', () => {
    expect(licao3.titulo).toBe('Lição 3: Princípios da verdadeira devoção · Consagra-te')
    expect(licao3.descricao).toBe(
      'Lição 3 de 34 da consagração a Nossa Senhora: Princípios da verdadeira devoção. Primeiro Deus quis servir-se de Maria na encarnação.',
    )
  })
})

describe('arquivoDaPagina', () => {
  it('grava o inicio em index.html e as outras pelo endereco, com .html', () => {
    expect(arquivoDaPagina('/')).toBe('index.html')
    expect(arquivoDaPagina('/licoes')).toBe('licoes.html')
    expect(arquivoDaPagina('/licoes/12')).toBe('licoes/12.html')
    expect(arquivoDaPagina('/sobre')).toBe('sobre.html')
  })
})

describe('montarHtml', () => {
  it('poe o titulo, a descricao, o endereco e o conteudo da pagina', () => {
    const html = montarHtml(MODELO, licao3, '<main>texto da lição</main>')

    expect(html).toContain('<title>Lição 3: Princípios da verdadeira devoção · Consagra-te</title>')
    expect(html).toContain(`<meta name="description" content="${licao3.descricao}" />`)
    expect(html).toContain(`<meta property="og:title" content="${licao3.titulo}" />`)
    expect(html).toContain(`<link rel="canonical" href="${ENDERECO_DO_SITE}/licoes/3" />`)
    expect(html).toContain(`<meta property="og:url" content="${ENDERECO_DO_SITE}/licoes/3" />`)
    expect(html).toContain('<div id="root" data-rota="/licoes/3"><main>texto da lição</main></div>')
    expect(html).not.toContain('noindex')
  })

  it('escapa aspas e sinais de tag no titulo e na descricao', () => {
    const html = montarHtml(MODELO, { rota: '/x', nome: 'x', titulo: 'A <b> "c"', descricao: 'd & e' }, '')

    expect(html).toContain('<title>A &lt;b&gt; &quot;c&quot;</title>')
    expect(html).toContain('content="d &amp; e"')
  })

  it('deixa a pagina nao encontrada fora das buscas e sem data-rota', () => {
    const html = montarHtml(MODELO, PAGINA_NAO_ENCONTRADA, '<p>não encontrada</p>', false)

    expect(html).toContain('<meta name="robots" content="noindex" />')
    expect(html).not.toContain('canonical')
    expect(html).toContain('<div id="root"><p>não encontrada</p></div>')
  })

  it('para o build se o index.html nao tiver o #root vazio', () => {
    expect(() => montarHtml(MODELO.replace('<div id="root"></div>', ''), licao3, '')).toThrow(/não encontrado/)
  })
})

describe('arquivos para buscadores e IAs', () => {
  it('o sitemap lista todas as paginas, com o endereco completo, e nao a nao encontrada', () => {
    const sitemap = montarSitemap()

    expect(sitemap.match(/<loc>/g)).toHaveLength(PAGINAS.length)
    expect(sitemap).toContain(`<loc>${ENDERECO_DO_SITE}/</loc>`)
    expect(sitemap).toContain(`<loc>${ENDERECO_DO_SITE}/licoes/34</loc>`)
    expect(sitemap).not.toContain('404')
  })

  it('o robots.txt libera o site inteiro e aponta o sitemap', () => {
    const robots = montarRobotsTxt()

    expect(robots).toContain('User-agent: *\nAllow: /')
    expect(robots).not.toContain('Disallow')
    expect(robots).toContain(`Sitemap: ${ENDERECO_DO_SITE}/sitemap.xml`)
  })

  it('o llms.txt traz o link de cada licao e de cada oracao', () => {
    const llms = montarLlmsTxt()

    expect(llms.startsWith('# Consagra-te\n')).toBe(true)
    for (const { numero, titulo } of LICOES) {
      expect(llms).toContain(`[Lição ${numero}: ${titulo}](${ENDERECO_DO_SITE}/licoes/${numero})`)
    }
    for (const { id, titulo } of ORACOES) {
      expect(llms).toContain(`[${titulo}](${ENDERECO_DO_SITE}/oracoes#${id})`)
    }
  })
})
