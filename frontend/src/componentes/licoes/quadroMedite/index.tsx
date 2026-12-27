import { RESPOSTA_DAS_SAUDACOES, type SaudacoesDoMedite } from '../licoesDados'
import './styles.css'

type QuadroMediteProps = {
  saudacoes: SaudacoesDoMedite
  // Na licao que tem o quadro mais de uma vez: qual deste e de quantos. O nome lido pelo leitor de
  // tela diz a vez ("Medite, 2 de 2"), para os quadros iguais nao terem o mesmo nome.
  vez?: number
  vezes?: number
}

// O quadro Medite, depois do texto da licao (ou do titulo, na licao que ainda nao tem o texto): o
// rotulo e as saudacoes da licao, cada uma seguida de "Ave Maria…".
function QuadroMedite({ saudacoes, vez = 1, vezes = 1 }: QuadroMediteProps) {
  return (
    <aside className="quadro-medite" aria-label={vezes > 1 ? `Medite, ${vez} de ${vezes}` : 'Medite'}>
      <p className="quadro-medite__rotulo">Medite</p>
      <ol className="quadro-medite__saudacoes">
        {saudacoes.map((saudacao) => (
          <li key={saudacao}>
            {saudacao}: <span className="quadro-medite__resposta">{RESPOSTA_DAS_SAUDACOES}</span>
          </li>
        ))}
      </ol>
    </aside>
  )
}

export default QuadroMedite
