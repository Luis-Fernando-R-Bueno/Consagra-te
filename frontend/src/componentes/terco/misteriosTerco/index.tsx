import { GRUPOS_DE_MISTERIOS } from '../tercoDados'
import './styles.css'

// Os quatro grupos de misterios, cada um num cartao com os dias da semana em que e rezado.
function MisteriosTerco() {
  return (
    <div className="misterios-terco">
      {GRUPOS_DE_MISTERIOS.map(({ titulo, dias, misterios }) => (
        <section key={titulo} className="misterios-terco__grupo" aria-label={titulo}>
          <p className="misterios-terco__dias">{dias}</p>
          <h3 className="misterios-terco__titulo">{titulo}</h3>
          <ol className="misterios-terco__lista">
            {misterios.map((misterio) => (
              <li key={misterio}>{misterio}</li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  )
}

export default MisteriosTerco
