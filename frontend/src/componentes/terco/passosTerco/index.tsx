import CartaoOracao from '../../compartilhado/cartaoOracao'
import MisteriosTerco from '../misteriosTerco'
import { PASSOS_TERCO } from '../tercoDados'
import './styles.css'

// Os nove passos, um embaixo do outro: o numero, o que fazer e a oracao, que abre e fecha, para
// rezar sem sair da tela. No passo das dezenas entram as pilulas dos misterios.
function PassosTerco() {
  return (
    <ol className="passos-terco">
      {PASSOS_TERCO.map(({ id, titulo, instrucao, lista, oracoes, comMisterios }, indice) => (
        <li key={id} id={id} className="passo-terco">
          <span className="passo-terco__numero" aria-hidden="true">
            {indice + 1}
          </span>
          <div className="passo-terco__conteudo">
            <h2 className="passo-terco__titulo">{titulo}</h2>
            <p className="passo-terco__instrucao">{instrucao}</p>
            {lista && (
              <ul className="passo-terco__lista">
                {lista.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            {oracoes.length > 0 && (
              <div className="passo-terco__oracoes">
                {oracoes.map((oracao) => (
                  <CartaoOracao
                    key={oracao.titulo}
                    nivel="h3"
                    titulo={oracao.titulo}
                    paragrafos={oracao.paragrafos}
                    compacto
                  />
                ))}
              </div>
            )}
            {comMisterios && <MisteriosTerco />}
          </div>
        </li>
      ))}
    </ol>
  )
}

export default PassosTerco
