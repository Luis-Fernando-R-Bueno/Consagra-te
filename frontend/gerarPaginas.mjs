// Depois do build (npm run build): grava em dist o HTML de cada pagina, ja com o conteudo da tela,
// a pagina nao encontrada (404.html), o sitemap.xml, o robots.txt e o llms.txt. O que vai em cada
// arquivo fica em src/paginas.ts; o desenho de cada tela vem do build do servidor (dist-ssr), feito
// antes deste script (ver "Site aberto a buscadores e IAs" em docs/decisoes.md).
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { pathToFileURL } from 'node:url'

// O React de producao, o mesmo do site publicado (o de desenvolvimento e mais lento e traz avisos
// so de desenvolvimento). Antes de o build do servidor carregar o React.
process.env.NODE_ENV ??= 'production'

const pastaDoSite = join(import.meta.dirname, 'dist')
const servidor = await import(pathToFileURL(join(import.meta.dirname, 'dist-ssr', 'entradaServidor.js')).href)
const modelo = await readFile(join(pastaDoSite, 'index.html'), 'utf8')

// O index.html do build e o modelo de todas as paginas, e este script o troca pela pagina inicial.
if (!modelo.includes('<div id="root"></div>')) {
  throw new Error('O dist/index.html já é a página gerada: rode o npm run build inteiro, e não só este script.')
}

async function gravar(arquivo, conteudo) {
  const caminho = join(pastaDoSite, arquivo)
  await mkdir(dirname(caminho), { recursive: true })
  await writeFile(caminho, conteudo)
}

for (const pagina of servidor.PAGINAS) {
  const conteudo = servidor.desenharPagina(pagina.rota)
  await gravar(servidor.arquivoDaPagina(pagina.rota), servidor.montarHtml(modelo, pagina, conteudo))
}

const naoEncontrada = servidor.PAGINA_NAO_ENCONTRADA
await gravar('404.html', servidor.montarHtml(modelo, naoEncontrada, servidor.desenharPagina(naoEncontrada.rota), false))

await gravar('sitemap.xml', servidor.montarSitemap())
await gravar('robots.txt', servidor.montarRobotsTxt())
await gravar('llms.txt', servidor.montarLlmsTxt())

console.log(`Páginas geradas: ${servidor.PAGINAS.length} e a 404, com sitemap.xml, robots.txt e llms.txt.`)
