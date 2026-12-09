import { Link } from 'react-router-dom'
import { rotaDaLicao } from '../../../rotas'
import { LICOES, NUMEROS_LICOES, licaoDoNumero } from '../licoesDados'
import './styles.css'

// As 34 licoes em grade, na ordem da apostila. As que ja estao no site abrem a licao; as outras
// aparecem apagadas, "Em breve", sem link.
function ListaLicoes() {
  const exemplos = LICOES.filter(({ exemplo }) => exemplo).map(({ numero }) => numero)

  return (
    <section className="lista-licoes" aria-label="Todas as lições">
      {exemplos.length > 0 && (
        <p className="lista-licoes__aviso">
          {exemplos.length === 1 ? 'A lição' : 'As lições'} {formatarNumeros(exemplos)}{' '}
          {exemplos.length === 1 ? 'é um exemplo' : 'são exemplos'}, só para ver o formato da tela. O texto da apostila
          entra no lugar delas aos poucos.
        </p>
      )}
      <ol className="lista-licoes__grade">
        {NUMEROS_LICOES.map((numero) => {
          const licao = licaoDoNumero(numero)
          return (
            <li key={numero} className="lista-licoes__item">
              {licao ? (
                <Link
                  className="lista-licoes__cartao cor-cartao"
                  to={rotaDaLicao(numero)}
                  aria-label={`Lição ${numero}: ${licao.titulo}`}
                >
                  <span className="lista-licoes__numero">{numero}</span>
                  <span className="lista-licoes__titulo">{licao.titulo}</span>
                </Link>
              ) : (
                <div className="lista-licoes__cartao lista-licoes__cartao--em-breve">
                  <span className="lista-licoes__numero" aria-hidden="true">
                    {numero}
                  </span>
                  <span className="lista-licoes__titulo">
                    <span className="visualmente-oculto">Lição {numero}: </span>Em breve
                  </span>
                </div>
              )}
            </li>
          )
        })}
      </ol>
    </section>
  )
}

// [1, 2, 3] -> "1, 2 e 3"
function formatarNumeros(numeros: number[]): string {
  if (numeros.length === 1) {
    return String(numeros[0])
  }
  return `${numeros.slice(0, -1).join(', ')} e ${numeros[numeros.length - 1]}`
}

export default ListaLicoes
