import CartaoOracao from '../../compartilhado/cartaoOracao'
import type { Oracao } from '../oracoesDados'
import './styles.css'

type ListaOracoesProps = {
  oracoes: Oracao[]
  // A oracao que ja comeca aberta (a da ancora do endereco, ex.: a Ave-Maria em /oracoes#ave-maria).
  // Para uma ancora nova abrir a oracao dela, a tela recria a lista a cada ancora (key).
  idInicial?: string
}

// As oracoes, uma embaixo da outra, cada uma num cartao que abre e fecha. Varias podem ficar abertas
// ao mesmo tempo.
function ListaOracoes({ oracoes, idInicial }: ListaOracoesProps) {
  return (
    <ul className="lista-oracoes">
      {oracoes.map(({ id, titulo, descricao, paragrafos }) => (
        <li key={id} id={id} className="lista-oracoes__item">
          <CartaoOracao
            nivel="h2"
            titulo={titulo}
            descricao={descricao}
            paragrafos={paragrafos}
            comecaAberta={id === idInicial}
          />
        </li>
      ))}
    </ul>
  )
}

export default ListaOracoes
