import coroaAnimada from './coroa.svg'
import coroaParada from './coroa-parada.svg'
import './styles.css'

// Arte da abertura, no lugar das ilustracoes do bible.com: o monograma de Maria (M) num circulo
// vermelho e a coroa de doze estrelas em volta ("Uma mulher [...] e, sobre a cabeca, uma coroa de
// doze estrelas", Ap 12,1). E um SVG animado (como o banner do awesome-healthcare-brasil): as estrelas acendem uma
// depois da outra, uma onda de brilho da a volta na coroa, a aura vermelha respira e faiscas piscam. Quem pede menos movimento no sistema recebe a versao parada. So decoracao: fica fora do
// leitor de tela.
function CoroaEstrelas() {
  return (
    <picture className="coroa" aria-hidden="true">
      <source srcSet={coroaParada} media="(prefers-reduced-motion: reduce)" />
      <img className="coroa__imagem" src={coroaAnimada} alt="" width={460} height={460} decoding="async" />
    </picture>
  )
}

export default CoroaEstrelas
