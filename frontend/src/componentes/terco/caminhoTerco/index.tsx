import { Link } from 'react-router-dom'
import DesenhoTerco from '../desenhoTerco'
import { PASSOS_TERCO } from '../tercoDados'
import './styles.css'

// O caminho do terco num olhar so: o desenho com os numeros e, ao lado, a lista dos passos, que leva a
// cada um.
function CaminhoTerco() {
  return (
    <section className="caminho-terco" aria-labelledby="caminho-terco-titulo">
      <DesenhoTerco />
      <div>
        <h2 className="caminho-terco__titulo" id="caminho-terco-titulo">
          O caminho do terço
        </h2>
        <ol className="caminho-terco__passos">
          {PASSOS_TERCO.map(({ id, titulo }, indice) => (
            <li key={id}>
              <Link className="caminho-terco__passo" to={`#${id}`}>
                <span className="caminho-terco__numero">{indice + 1}</span>
                {titulo}
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default CaminhoTerco
