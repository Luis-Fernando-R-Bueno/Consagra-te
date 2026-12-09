import { Outlet } from 'react-router-dom'

// Layout de todas as telas: a tela da rota atual aparece no lugar do Outlet. O menu e o rodape
// entram aqui quando existirem.
function LayoutPrincipal() {
  return (
    <div className="app">
      <main className="app__conteudo">
        <Outlet />
      </main>
    </div>
  )
}

export default LayoutPrincipal
