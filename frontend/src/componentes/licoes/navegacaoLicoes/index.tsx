import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { rotaDaLicao } from '../../../rotas'
import { licaoDoNumero, licoesVizinhas } from '../licoesDados'
import './styles.css'

type NavegacaoLicoesProps = {
  numero: number
}

// No fim da licao, a anterior e a seguinte. A que ainda nao esta no site aparece apagada, sem link.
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
  const licao = licaoDoNumero(numero)
  const Seta = direcao === 'anterior' ? ArrowLeft : ArrowRight
  const classe = `navegacao-licoes__vizinha navegacao-licoes__vizinha--${direcao}`
  const conteudo = (
    <>
      <span className="navegacao-licoes__direcao">
        <Seta size={16} strokeWidth={2.25} aria-hidden="true" />
        {direcao === 'anterior' ? 'Lição anterior' : 'Próxima lição'}
      </span>
      <span className="navegacao-licoes__nome">
        {numero}. {licao ? licao.titulo : 'Em breve'}
      </span>
    </>
  )

  return licao ? (
    <Link className={`${classe} cor-cartao`} to={rotaDaLicao(numero)}>
      {conteudo}
    </Link>
  ) : (
    <div className={`${classe} navegacao-licoes__vizinha--em-breve`} aria-disabled="true">
      {conteudo}
    </div>
  )
}

export default NavegacaoLicoes
