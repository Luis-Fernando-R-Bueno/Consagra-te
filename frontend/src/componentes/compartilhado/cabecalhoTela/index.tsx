import type { ReactNode } from 'react'
import './styles.css'

type CabecalhoTelaProps = {
  selo: string
  // O titulo pode ter uma palavra em italico (<em>), que fica em vermelho.
  titulo: ReactNode
  texto: string
}

// Topo das telas de conteudo (Licoes e Oracoes): o selo, o titulo grande em serifa e uma frase.
function CabecalhoTela({ selo, titulo, texto }: CabecalhoTelaProps) {
  return (
    <header className="cabecalho-tela">
      <p className="selo">{selo}</p>
      <h1 className="titulo-grande cabecalho-tela__titulo">{titulo}</h1>
      <p className="texto-secao">{texto}</p>
    </header>
  )
}

export default CabecalhoTela
