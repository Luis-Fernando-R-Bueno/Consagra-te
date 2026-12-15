import { Link } from 'react-router-dom'
import { ROTA_MATER_POPULI } from '../../../rotas'
import './styles.css'

// Faixa fina vermelha no topo da tela Licoes e de cada licao: avisa que os conteudos atuais, que vem
// da apostila, estao desatualizados em relacao a nota doutrinal Mater Populi fidelis (2025), que trata
// de alguns titulos de Nossa Senhora. O "Saiba mais…" leva ao quadro que explica a situacao, na secao
// "De onde vem o conteudo" da tela Sobre.
function AvisoMaterPopuli() {
  return (
    <p className="aviso-mater-populi" role="note">
      Os conteúdos atuais estão desatualizados em relação à nota doutrinal <cite>Mater Populi fidelis</cite>, da
      Santa Sé. <Link to={ROTA_MATER_POPULI}>Saiba mais…</Link>
    </p>
  )
}

export default AvisoMaterPopuli
