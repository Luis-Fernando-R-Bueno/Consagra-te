import { CONTATOS } from '../../compartilhado/contatos'
import useRevelarAoRolar from '../../compartilhado/useRevelarAoRolar'
import { AUTOR } from '../quemSomosDados'
import './styles.css'

// Secao "Quem faz" de Quem somos (como no Divulga): o autor, com as iniciais num circulo vermelho,
// e os contatos (Instagram e e-mail) em pilulas. O cartao sobe ao rolar ate ele, como os da
// pagina inicial.
function CartaoAutor() {
  const { referencia, visivel } = useRevelarAoRolar<HTMLDivElement>()

  return (
    <section className="secao-leitura" aria-labelledby="cartao-autor-titulo">
      <h2 className="titulo-secao" id="cartao-autor-titulo">
        Quem faz
      </h2>

      <div ref={referencia} className={`cartao-autor cartao-sobe${visivel ? '' : ' cartao-sobe--escondido'}`}>
        <span className="cartao-autor__avatar" aria-hidden="true">
          {AUTOR.iniciais}
        </span>
        <div>
          <h3 className="cartao-autor__nome">{AUTOR.nome}</h3>
          <p className="cartao-autor__papel">{AUTOR.papel}</p>
          <p className="cartao-autor__texto">{AUTOR.texto}</p>

          <ul className="cartao-autor__contatos">
            {CONTATOS.map(({ rotulo, titulo, destino, Icone, externo }) => (
              <li key={destino}>
                <a
                  className="cartao-autor__contato"
                  href={destino}
                  aria-label={`${titulo}: ${rotulo}`}
                  {...(externo ? { target: '_blank', rel: 'noreferrer' } : {})}
                >
                  <Icone size={18} strokeWidth={2} aria-hidden="true" />
                  <span>{rotulo}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default CartaoAutor
