import { useId } from 'react'
import CampoPautado from '../campoPautado'
import useAnotacaoLicao from './useAnotacaoLicao'
import './styles.css'

type AnotacaoLicaoProps = {
  numero: number
}

// O Diario espiritual, no fim da licao, como na apostila: um pequeno relato do momento de oracao. A
// tela da licao troca este componente a cada licao (key), para cada uma ter a propria anotacao.
function AnotacaoLicao({ numero }: AnotacaoLicaoProps) {
  const [texto, guardar] = useAnotacaoLicao(numero)
  const id = useId()

  return (
    <section className="anotacao-licao" aria-labelledby={`${id}-titulo`}>
      <h2 className="anotacao-licao__titulo" id={`${id}-titulo`}>
        Diário espiritual
      </h2>
      <label className="anotacao-licao__pergunta" htmlFor={`${id}-campo`}>
        Escreva um pequeno relato sobre seu momento de oração.
      </label>
      <CampoPautado id={`${id}-campo`} linhas={5} valor={texto} aoMudar={guardar} />
    </section>
  )
}

export default AnotacaoLicao
