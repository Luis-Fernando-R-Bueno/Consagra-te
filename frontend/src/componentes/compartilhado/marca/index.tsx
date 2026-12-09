import { Star } from 'lucide-react'
import './styles.css'

// A marca do site (provisoria, ate o logo ser decidido): uma estrela branca num quadrado vermelho
// e o nome em serifa. A estrela lembra a coroa de doze estrelas de Nossa Senhora (Ap 12,1), a mesma
// da abertura da pagina inicial. Usada no menu e no rodape; quem usa da o nome acessivel.
function Marca() {
  return (
    <span className="marca" aria-hidden="true">
      <span className="marca__simbolo">
        <Star size={18} strokeWidth={0} fill="currentColor" />
      </span>
      <span className="marca__nome">Consagra-te</span>
    </span>
  )
}

export default Marca
