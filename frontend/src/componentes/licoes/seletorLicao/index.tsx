import { ChevronDown } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { ROTA_LICOES, rotaDaLicao } from '../../../rotas'
import LinkVoltar from '../../compartilhado/linkVoltar'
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
      <LinkVoltar para={ROTA_LICOES} texto="Todas as lições" />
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
