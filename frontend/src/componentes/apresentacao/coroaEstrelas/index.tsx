import type { CSSProperties } from 'react'
import { Star } from 'lucide-react'
import './styles.css'

// "Uma mulher vestida de sol, com a lua debaixo dos pes e, sobre a cabeca, uma coroa de doze
// estrelas" (Ap 12,1).
const QUANTAS_ESTRELAS = 12

// Arte da abertura, no lugar das ilustracoes do bible.com: o monograma de Maria (M) num circulo
// vermelho e a coroa de doze estrelas em volta, que acendem uma depois da outra ao abrir a pagina.
// So decoracao: fica fora do leitor de tela.
function CoroaEstrelas() {
  return (
    <div className="coroa" aria-hidden="true">
      <div className="coroa__fundo" />
      <div className="coroa__circulo">
        <span className="coroa__monograma">M</span>
      </div>
      {Array.from({ length: QUANTAS_ESTRELAS }, (_, indice) => (
        <span key={indice} className="coroa__estrela" style={{ '--indice': indice } as CSSProperties}>
          <Star strokeWidth={0} fill="currentColor" />
        </span>
      ))}
    </div>
  )
}

export default CoroaEstrelas
