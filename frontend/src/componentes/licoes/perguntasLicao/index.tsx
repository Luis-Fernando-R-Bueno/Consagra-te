import { useId } from 'react'
import CampoPautado from '../campoPautado'
import useRespostaPergunta from './useRespostaPergunta'
import './styles.css'

type PerguntasLicaoProps = {
  licao: number
  perguntas: string[]
  // Quantas linhas pautadas cada caixa de resposta mostra.
  linhas: number
}

// A secao Perguntas, das licoes que a trazem na apostila: cada pergunta, numerada, com uma caixa
// pautada para a resposta, guardada so no navegador da pessoa, como o Diario espiritual. Sem caixa
// em volta, para a licao nao virar uma fila de quadros: o titulo centralizado entre duas linhas abre
// a secao, e outra linha a fecha.
function PerguntasLicao({ licao, perguntas, linhas }: PerguntasLicaoProps) {
  const id = useId()

  return (
    <section className="perguntas-licao" aria-labelledby={`${id}-titulo`}>
      <h2 className="perguntas-licao__titulo" id={`${id}-titulo`}>
        Perguntas
      </h2>
      <ol className="perguntas-licao__lista">
        {perguntas.map((pergunta, indice) => (
          <Pergunta key={pergunta} licao={licao} numero={indice + 1} texto={pergunta} linhas={linhas} />
        ))}
      </ol>
    </section>
  )
}

type PerguntaProps = {
  licao: number
  numero: number
  texto: string
  linhas: number
}

function Pergunta({ licao, numero, texto, linhas }: PerguntaProps) {
  const [resposta, guardar] = useRespostaPergunta(licao, numero)
  const id = useId()

  return (
    <li className="perguntas-licao__pergunta">
      <label className="perguntas-licao__enunciado" htmlFor={id}>
        {texto}
      </label>
      <CampoPautado id={id} linhas={linhas} valor={resposta} aoMudar={guardar} />
    </li>
  )
}

export default PerguntasLicao
