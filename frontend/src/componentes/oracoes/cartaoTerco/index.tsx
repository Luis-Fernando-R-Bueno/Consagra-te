import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ROTA_TERCO } from '../../../rotas'
import './styles.css'

// Cartao em destaque no topo da tela Oracoes, antes da lista: leva a tela que ensina a rezar o
// terco. Em tom de vermelho, para nao se confundir com as oracoes, que abrem ali mesmo.
function CartaoTerco() {
  return (
    <Link className="cartao-terco" to={ROTA_TERCO}>
      <span className="cartao-terco__textos">
        <span className="cartao-terco__titulo">Santo Terço</span>
        <span className="cartao-terco__texto">Aprenda a rezar o terço, passo a passo.</span>
      </span>
      <ArrowRight className="cartao-terco__seta" size={24} strokeWidth={2.25} aria-hidden="true" />
    </Link>
  )
}

export default CartaoTerco
