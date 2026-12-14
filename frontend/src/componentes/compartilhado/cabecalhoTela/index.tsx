import type { ReactNode } from 'react'
import './styles.css'

type CabecalhoTelaProps = {
  // O titulo pode ter uma palavra em italico (<em>), que fica em vermelho.
  titulo: ReactNode
  texto?: string
  // A frase no estilo do subtitulo das licoes (cinza-claro, com a linha vermelha ao lado), e nao no
  // do texto de secao. Nas telas Licoes, Oracoes e Evangelho.
  textoComLinha?: boolean
}

// Topo das telas de conteudo (A consagracao, Evangelho, Oracoes, Santo Terco, Licoes e
// Sobre): o titulo grande em serifa e, se houver, uma frase.
function CabecalhoTela({ titulo, texto, textoComLinha = false }: CabecalhoTelaProps) {
  return (
    <header className="cabecalho-tela">
      <h1 className="titulo-grande cabecalho-tela__titulo">{titulo}</h1>
      {texto && <p className={textoComLinha ? 'cabecalho-tela__texto texto-com-linha' : 'texto-secao'}>{texto}</p>}
    </header>
  )
}

export default CabecalhoTela
