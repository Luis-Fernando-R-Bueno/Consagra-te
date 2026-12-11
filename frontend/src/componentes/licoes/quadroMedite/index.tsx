import { ORACAO_DO_MEDITE, RESPOSTA_DAS_SAUDACOES, SAUDACOES_DO_MEDITE, textoDaOracao } from '../licoesDados'
import './styles.css'

// O quadro Medite, igual em todas as licoes, depois do texto (ou do titulo, na licao que ainda nao
// tem o texto): o rotulo, o nome da oracao (sem o texto dela) e as saudacoes, cada uma seguida de
// "Ave Maria…".
function QuadroMedite() {
  return (
    <aside className="quadro-medite" aria-label="Medite">
      <p className="quadro-medite__rotulo">Medite</p>
      <p className="quadro-medite__titulo">{textoDaOracao(ORACAO_DO_MEDITE).titulo}</p>
      <ol className="quadro-medite__saudacoes">
        {SAUDACOES_DO_MEDITE.map((saudacao) => (
          <li key={saudacao}>
            {saudacao}: <span className="quadro-medite__resposta">{RESPOSTA_DAS_SAUDACOES}</span>
          </li>
        ))}
      </ol>
    </aside>
  )
}

export default QuadroMedite
