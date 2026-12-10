// Entrada do build das paginas (vite build --ssr): desenha cada tela em HTML, no Node, para o
// gerarPaginas.mjs gravar um arquivo por endereco (ver src/paginas.ts). No navegador, o main.tsx
// assume esse HTML (hydrate) em vez de desenhar de novo.
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App'

export {
  PAGINAS,
  PAGINA_NAO_ENCONTRADA,
  arquivoDaPagina,
  montarHtml,
  montarLlmsTxt,
  montarRobotsTxt,
  montarSitemap,
} from './paginas'

// O conteudo do #root no endereco dado: a mesma arvore do main.tsx, com o roteador parado nele.
export function desenharPagina(rota: string): string {
  return renderToString(
    <StrictMode>
      <StaticRouter location={rota}>
        <App />
      </StaticRouter>
    </StrictMode>,
  )
}
