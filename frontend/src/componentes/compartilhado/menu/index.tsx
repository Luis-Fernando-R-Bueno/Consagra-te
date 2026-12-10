import { Link, useLocation } from 'react-router-dom'
import { ROTA_INICIO } from '../../../rotas'
import Marca from '../marca'
import { ITENS_MENU, marcacaoDoItem } from '../marcacaoMenu'
import './styles.css'

// Menu fixo no topo, o mais simples possivel: o nome do site a esquerda (leva ao inicio) e os quatro
// itens (Inicio, Evangelho, Oracoes e Licoes) no centro, em pilulas. O item da tela aberta fica
// branco. Sem o simbolo, que fica so no icone da aba (ver "Menu com Início, Evangelho, Orações e
// Lições" em docs/decisoes.md).
function Menu() {
  const { pathname } = useLocation()

  return (
    <header className="menu">
      <div className="conteudo menu__barra">
        <Link className="menu__marca" to={ROTA_INICIO}>
          <Marca />
        </Link>

        <nav className="menu__navegacao" aria-label="Principal">
          {ITENS_MENU.map(({ rotulo, destino }) => {
            const { atual, ariaCurrent } = marcacaoDoItem(destino, pathname)

            return (
              <Link
                key={destino}
                className={`menu__item${atual ? ' menu__item--atual' : ''}`}
                to={destino}
                aria-current={ariaCurrent}
              >
                {rotulo}
              </Link>
            )
          })}
        </nav>
      </div>
    </header>
  )
}

export default Menu
