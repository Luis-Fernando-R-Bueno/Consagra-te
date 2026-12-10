import { useId } from 'react'
import useAnotacaoLicao from './useAnotacaoLicao'
import './styles.css'

type AnotacaoLicaoProps = {
  numero: number
}

// Espaco do fim da licao para escrever o que sentiu, em poucas linhas, como na apostila. A tela da
// licao troca este componente a cada licao (key), para cada uma ter a propria anotacao.
function AnotacaoLicao({ numero }: AnotacaoLicaoProps) {
  const [texto, guardar] = useAnotacaoLicao(numero)
  const id = useId()

  return (
    <section className="anotacao-licao" aria-labelledby={`${id}-titulo`}>
      <h2 className="anotacao-licao__titulo" id={`${id}-titulo`}>
        O que senti
      </h2>
      <label className="anotacao-licao__pergunta" htmlFor={`${id}-campo`}>
        Escreva em poucas linhas o que esta lição tocou em você.
      </label>
      <textarea
        className="anotacao-licao__campo"
        id={`${id}-campo`}
        rows={5}
        value={texto}
        onChange={(evento) => guardar(evento.target.value)}
      />
    </section>
  )
}

export default AnotacaoLicao
