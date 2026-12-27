import type { CSSProperties } from 'react'
import './styles.css'

type CampoPautadoProps = {
  id: string
  // Quantas linhas pautadas o campo mostra antes de a pessoa aumenta-lo.
  linhas: number
  valor: string
  aoMudar: (texto: string) => void
}

// A caixa de texto pautada, como um caderno, do Diario espiritual e das respostas das Perguntas.
function CampoPautado({ id, linhas, valor, aoMudar }: CampoPautadoProps) {
  return (
    <textarea
      className="campo-pautado"
      id={id}
      rows={linhas}
      style={{ '--linhas': linhas } as CSSProperties}
      value={valor}
      onChange={(evento) => aoMudar(evento.target.value)}
    />
  )
}

export default CampoPautado
