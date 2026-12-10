import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
// Fontes servidas pelo proprio site (o navegador nao acessa o Google): Playfair Display nos
// titulos (todos os pesos, normal e italico), Inter no texto e Source Serif 4 na leitura das
// oracoes e licoes.
import '@fontsource-variable/playfair-display/wght.css'
import '@fontsource-variable/playfair-display/wght-italic.css'
import '@fontsource-variable/inter'
import '@fontsource-variable/source-serif-4'
// O CSS global vem antes do App para que o CSS de cada componente possa sobrescreve-lo.
import './estilos/global.css'
import App from './App'

const raiz = document.getElementById('root') as HTMLElement
const site = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// No site publicado, cada endereco chega com o HTML da tela, gerado no build (o data-rota diz de
// qual endereco ele e; ver src/paginas.ts): o React so assume a pagina (hydrate), sem desenhar de
// novo. Desenha do zero quando o HTML nao e deste endereco (no npm run dev, que nao gera as
// paginas, e na pagina nao encontrada) ou quando ha ancora: /oracoes#ave-maria abre a oracao, que
// no HTML gerado esta fechada.
if (raiz.dataset.rota === window.location.pathname && !window.location.hash) {
  hydrateRoot(raiz, site)
} else {
  createRoot(raiz).render(site)
}
