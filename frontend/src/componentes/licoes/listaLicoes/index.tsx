import { Link } from 'react-router-dom'
import { rotaDaLicao } from '../../../rotas'
import { LICOES } from '../licoesDados'
import './styles.css'

// As 34 licoes em grade, na ordem da apostila: o numero e o titulo de cada uma, que abre a licao. O
// subtitulo fica so dentro da licao (ver "Títulos e subtítulos das lições, da apostila" em
// docs/decisoes.md).
function ListaLicoes() {
  return (
    <section className="lista-licoes" aria-label="Todas as lições">
      <ol className="lista-licoes__grade">
        {LICOES.map(({ numero, titulo }) => (
          <li key={numero} className="lista-licoes__item">
            <Link
              className="lista-licoes__cartao"
              to={rotaDaLicao(numero)}
              aria-label={`Lição ${numero}: ${titulo}`}
            >
              <span className="lista-licoes__numero">{numero}</span>
              <span className="lista-licoes__titulo">{titulo}</span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default ListaLicoes
