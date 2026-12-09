import type { MouseEvent } from 'react'
import './styles.css'

// Id do <main> do layout, para onde o link leva o foco.
export const ID_CONTEUDO_PRINCIPAL = 'conteudo-principal'

// Primeiro item do Tab: escondido ate receber o foco, leva direto ao conteudo da tela, sem passar
// pelo menu. Move o foco em vez de usar a ancora, para nao mudar o endereco nem rolar a pagina.
function PularConteudo() {
  function pular(evento: MouseEvent<HTMLAnchorElement>) {
    evento.preventDefault()
    document.getElementById(ID_CONTEUDO_PRINCIPAL)?.focus({ preventScroll: true })
  }

  return (
    <a className="pular-conteudo" href={`#${ID_CONTEUDO_PRINCIPAL}`} onClick={pular}>
      Pular para o conteúdo
    </a>
  )
}

export default PularConteudo
