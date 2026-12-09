import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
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

createRoot(document.getElementById('root') as HTMLElement).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
