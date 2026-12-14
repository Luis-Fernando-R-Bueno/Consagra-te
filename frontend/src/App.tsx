import { Route, Routes } from 'react-router-dom'
import LayoutPrincipal from './componentes/compartilhado/layoutPrincipal'
import useRolagemNavegacao from './componentes/compartilhado/useRolagemNavegacao'
import {
  ROTA_CONSAGRACAO,
  ROTA_EVANGELHO,
  ROTA_INICIO,
  ROTA_LICAO,
  ROTA_LICOES,
  ROTA_ORACOES,
  ROTA_SOBRE,
  ROTA_TERCO,
} from './rotas'
import Consagracao from './telas/consagracao'
import Evangelho from './telas/evangelho'
import Inicio from './telas/inicio'
import Licao from './telas/licao'
import Licoes from './telas/licoes'
import NaoEncontrada from './telas/naoEncontrada'
import Oracoes from './telas/oracoes'
import Sobre from './telas/sobre'
import Terco from './telas/terco'

// Rotas do site. Tudo e publico: nao ha login. A parte de dentro (Evangelho, oracoes e licoes)
// so tem outro menu (compartilhado/marcacaoMenu). Com poucas telas, todas vao no mesmo
// arquivo; quando crescerem (as 34 licoes), cada tela passa a ser baixada so quando aberta (lazy),
// como no Divulga.
function App() {
  // A cada navegacao: o topo, a ancora (ex.: /oracoes#ave-maria) ou, ao voltar, onde estava.
  useRolagemNavegacao()

  return (
    <Routes>
      <Route element={<LayoutPrincipal />}>
        <Route path={ROTA_INICIO} element={<Inicio />} />
        <Route path={ROTA_CONSAGRACAO} element={<Consagracao />} />
        <Route path={ROTA_LICOES} element={<Licoes />} />
        <Route path={ROTA_LICAO} element={<Licao />} />
        <Route path={ROTA_ORACOES} element={<Oracoes />} />
        <Route path={ROTA_TERCO} element={<Terco />} />
        <Route path={ROTA_EVANGELHO} element={<Evangelho />} />
        <Route path={ROTA_SOBRE} element={<Sobre />} />
        <Route path="*" element={<NaoEncontrada />} />
      </Route>
    </Routes>
  )
}

export default App
