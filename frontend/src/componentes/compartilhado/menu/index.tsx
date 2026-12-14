import { ArrowRight, House } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { ROTA_INICIO } from '../../../rotas'
import Marca from '../marca'
import {
  BOTAO_COMECAR,
  ITENS_APRESENTACAO,
  ITENS_DE_DENTRO,
  estaNaParteDeDentro,
  marcacaoDoItem,
} from '../marcacaoMenu'
import './styles.css'

// Menu fixo no topo: o nome do site a esquerda (leva ao inicio) e os itens no centro, em pilulas, com
// o da tela aberta marcado. Na apresentacao, os itens sao Inicio e A consagracao, e a direita fica o
// botao que leva a parte de dentro; la, os itens sao Evangelho, Oracoes e Licoes, e a direita fica a
// casa, que volta ao inicio.
function Menu() {
  const { pathname } = useLocation()
  const naParteDeDentro = estaNaParteDeDentro(pathname)
  // Na apresentacao, o item atual e cinza, para o branco ficar so no botao Comecar, ao lado dele.
  const classeDoAtual = naParteDeDentro ? 'menu__item--atual' : 'menu__item--atual-cinza'
  const itens = naParteDeDentro ? ITENS_DE_DENTRO : ITENS_APRESENTACAO

  return (
    <header className="menu">
      <div className="conteudo menu__barra">
        <Link className="menu__marca" to={ROTA_INICIO}>
          <Marca />
        </Link>

        <nav className="menu__navegacao" aria-label="Principal">
          {itens.map(({ rotulo, destino }) => {
            const { atual, ariaCurrent } = marcacaoDoItem(destino, pathname)

            return (
              <Link
                key={destino}
                className={`menu__item${atual ? ` ${classeDoAtual}` : ''}`}
                to={destino}
                aria-current={ariaCurrent}
              >
                {rotulo}
              </Link>
            )
          })}
        </nav>

        {naParteDeDentro ? (
          <Link className="menu__casa" to={ROTA_INICIO} aria-label="Voltar ao início" title="Voltar ao início">
            <House size={20} strokeWidth={2} aria-hidden="true" />
          </Link>
        ) : (
          <Link className="botao botao--primario botao--seta menu__comecar" to={BOTAO_COMECAR.destino}>
            <span className="botao__texto">{BOTAO_COMECAR.rotulo}</span>
            <ArrowRight className="botao__seta" size={16} strokeWidth={2.25} aria-hidden="true" />
          </Link>
        )}
      </div>
    </header>
  )
}

export default Menu
