import { Outlet } from 'react-router-dom'
import Menu from '../menu'
import PularConteudo, { ID_CONTEUDO_PRINCIPAL } from '../pularConteudo'
import Rodape from '../rodape'

// Layout de todas as telas: o link de pular para o conteudo, o menu fixo no topo, a tela da rota
// atual (no lugar do Outlet) e o rodape.
function LayoutPrincipal() {
  return (
    <div className="app">
      <PularConteudo />
      <Menu />
      <main className="app__conteudo" id={ID_CONTEUDO_PRINCIPAL} tabIndex={-1}>
        <Outlet />
      </main>
      <Rodape />
    </div>
  )
}

export default LayoutPrincipal
