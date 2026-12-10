import { ArrowLeft, ChevronDown } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { ROTA_LICOES, rotaDaLicao } from '../../../rotas'
import { LICOES } from '../licoesDados'
import './styles.css'

type SeletorLicaoProps = {
  numero: number
}

// Barra do topo da licao: a volta para a lista e a caixa para pular para qualquer licao, pelo numero
// e o titulo (sem o subtitulo, que fica so no topo da licao).
function SeletorLicao({ numero }: SeletorLicaoProps) {
  const navegar = useNavigate()

  return (
    <div className="seletor-licao">
      <Link className="seletor-licao__voltar" to={ROTA_LICOES}>
        <ArrowLeft size={18} strokeWidth={2.25} aria-hidden="true" />
        Todas as lições
      </Link>
      <label className="seletor-licao__campo">
        <span className="visualmente-oculto">Escolher a lição</span>
        <select
          className="seletor-licao__caixa"
          value={numero}
          onChange={(evento) => navegar(rotaDaLicao(Number(evento.target.value)))}
        >
          {LICOES.map(({ numero: opcao, titulo }) => (
            <option key={opcao} value={opcao}>
              {`Lição ${opcao} · ${titulo}`}
            </option>
          ))}
        </select>
        <ChevronDown className="seletor-licao__seta" size={18} strokeWidth={2.25} aria-hidden="true" />
      </label>
    </div>
  )
}

export default SeletorLicao
