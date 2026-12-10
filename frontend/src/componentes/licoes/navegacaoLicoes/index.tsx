import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { rotaDaLicao } from '../../../rotas'
import { licaoDoNumero, licoesVizinhas } from '../licoesDados'
import './styles.css'

type NavegacaoLicoesProps = {
  numero: number
}

// No fim da licao, a anterior e a seguinte, com o numero e o titulo (o subtitulo fica so no topo da
// licao).
function NavegacaoLicoes({ numero }: NavegacaoLicoesProps) {
  const { anterior, proxima } = licoesVizinhas(numero)

  return (
    <nav className="navegacao-licoes" aria-label="Outras lições">
      {anterior !== null && <Vizinha numero={anterior} direcao="anterior" />}
      {proxima !== null && <Vizinha numero={proxima} direcao="proxima" />}
    </nav>
  )
}

type VizinhaProps = {
  numero: number
  direcao: 'anterior' | 'proxima'
}

function Vizinha({ numero, direcao }: VizinhaProps) {
  const { titulo } = licaoDoNumero(numero)
  const Seta = direcao === 'anterior' ? ArrowLeft : ArrowRight

  return (
    <Link
      className={`navegacao-licoes__vizinha navegacao-licoes__vizinha--${direcao}`}
      to={rotaDaLicao(numero)}
    >
      <span className="navegacao-licoes__direcao">
        <Seta size={16} strokeWidth={2.25} aria-hidden="true" />
        {direcao === 'anterior' ? 'Lição anterior' : 'Próxima lição'}
      </span>
      <span className="navegacao-licoes__nome">
        {numero}. {titulo}
      </span>
    </Link>
  )
}

export default NavegacaoLicoes
