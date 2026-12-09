import { Link, useLocation } from 'react-router-dom'
import { ROTA_INICIO } from '../../../rotas'
import Marca from '../marca'
import { ITENS_MENU, marcacaoDoItem } from '../marcacaoMenu'
import './styles.css'

// Menu fixo no topo, o mais simples possivel: a marca a esquerda e os tres itens (Inicio, Licoes e
// Oracoes) a direita, em pilulas. O item da tela aberta fica preto. Com tres itens curtos, nao ha
// gaveta no celular: no estreito, a marca mostra so o simbolo e os itens ficam mais justos.
function Menu() {
  const { pathname } = useLocation()

  return (
    <header className="menu">
      <div className="conteudo menu__barra">
        <Link className="menu__marca" to={ROTA_INICIO} aria-label="Consagra-te, início">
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
