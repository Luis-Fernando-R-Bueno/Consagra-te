import { ArrowLeft, ChevronDown } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { ROTA_LICOES, rotaDaLicao } from '../../../rotas'
import { NUMEROS_LICOES, licaoDoNumero } from '../licoesDados'
import './styles.css'

type SeletorLicaoProps = {
  numero: number
}

// Barra do topo da licao: a volta para a lista e a caixa para pular para outra licao. As licoes que
// ainda nao estao no site aparecem na caixa, mas nao podem ser escolhidas.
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
          {NUMEROS_LICOES.map((opcao) => {
            const licao = licaoDoNumero(opcao)
            return (
              <option key={opcao} value={opcao} disabled={!licao}>
                {`Lição ${opcao} · ${licao ? licao.titulo : 'em breve'}`}
              </option>
            )
          })}
        </select>
        <ChevronDown className="seletor-licao__seta" size={18} strokeWidth={2.25} aria-hidden="true" />
      </label>
    </div>
  )
}

export default SeletorLicao
