import type { CSSProperties } from 'react'
import './styles.css'

type TextoQueRolaProps = {
  texto: string
}

// Texto de botao ou link em que as letras "rolam" no hover (e no foco pelo teclado): cada letra
// sobe uma linha, e uma copia dela (a sombra do texto, na mesma cor) entra por baixo, uma letra
// depois da outra, da esquerda para a direita. A palavra parece se trocar por ela mesma. Quem le
// com leitor de tela ouve o texto inteiro, e nao letra por letra (as letras ficam escondidas dele).
// So com mouse; desligado para quem pede menos movimento. Ver "Letras que rolam nos botões" em
// docs/decisoes.md.
function TextoQueRola({ texto }: TextoQueRolaProps) {
  return (
    <>
      <span className="texto-que-rola" aria-hidden="true">
        {[...texto].map((letra, indice) => (
          <span key={indice} className="texto-que-rola__letra" style={{ '--indice': indice } as CSSProperties}>
            {letra}
          </span>
        ))}
      </span>
      <span className="visualmente-oculto">{texto}</span>
    </>
  )
}

export default TextoQueRola
