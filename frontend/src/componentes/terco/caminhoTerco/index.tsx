import { useState } from 'react'
import { Link } from 'react-router-dom'
import { NENHUM_PASSO } from '../contasDados'
import DesenhoTerco from '../desenhoTerco'
import { PASSOS_TERCO } from '../tercoDados'
import './styles.css'

// O caminho do terco num olhar so: o desenho com os numeros e, ao lado, a lista dos passos, que leva a
// cada um. Os passos da parte do terco que esta embaixo da lupa acendem na lista.
function CaminhoTerco() {
  const [passosNaLupa, setPassosNaLupa] = useState(NENHUM_PASSO)

  return (
    <section className="caminho-terco" aria-labelledby="caminho-terco-titulo">
      <DesenhoTerco passos={passosNaLupa} aoApontar={setPassosNaLupa} />
      <div>
        <h2 className="caminho-terco__titulo" id="caminho-terco-titulo">
          O caminho do terço
        </h2>
        <ol className="caminho-terco__passos">
          {PASSOS_TERCO.map(({ id, titulo }, indice) => (
            <li key={id}>
              <Link
                className={`caminho-terco__passo${passosNaLupa.includes(indice + 1) ? ' caminho-terco__passo--na-lupa' : ''}`}
                to={`#${id}`}
              >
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
