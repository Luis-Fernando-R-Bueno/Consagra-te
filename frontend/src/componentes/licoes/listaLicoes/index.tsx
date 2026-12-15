import { Link } from 'react-router-dom'
import { rotaDaLicao } from '../../../rotas'
import { LICOES } from '../licoesDados'
import './styles.css'

// As 34 licoes em grade, na ordem da apostila: o numero e o titulo de cada uma, que abre a licao. O
// subtitulo fica so dentro da licao.
function ListaLicoes() {
  return (
    <section className="lista-licoes" aria-label="Todas as lições">
      <ol className="lista-licoes__grade">
        {LICOES.map(({ numero, titulo }) => (
          <li key={numero} className="lista-licoes__item">
            <Link className="lista-licoes__cartao" to={rotaDaLicao(numero)}>
              {/* O leitor de tela ouve "Licao 1: Maria no designio de Deus": o numero visivel fica escondido dele. */}
              <span className="lista-licoes__numero">
                <span className="visualmente-oculto">Lição {numero}:</span>
                <span aria-hidden="true">{numero}</span>
              </span>{' '}
              <span className="lista-licoes__titulo">{titulo}</span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default ListaLicoes
