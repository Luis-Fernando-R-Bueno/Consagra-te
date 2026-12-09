import { Route, Routes } from 'react-router-dom'
import LayoutPrincipal from './componentes/compartilhado/layoutPrincipal'
import { ROTA_INICIO } from './rotas'
import Inicio from './telas/inicio'
import NaoEncontrada from './telas/naoEncontrada'

// Rotas do site. Tudo e publico: nao ha login nem area interna (ver "Site público, sem conta" em
// docs/decisoes.md). Quando as telas crescerem, cada uma passa a ser baixada so quando aberta
// (lazy), como no Divulga.
function App() {
  return (
    <Routes>
      <Route element={<LayoutPrincipal />}>
        <Route path={ROTA_INICIO} element={<Inicio />} />
        <Route path="*" element={<NaoEncontrada />} />
      </Route>
    </Routes>
  )
}

export default App
