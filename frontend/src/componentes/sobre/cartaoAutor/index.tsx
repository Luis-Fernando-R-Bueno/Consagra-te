import { CONTATOS, PERFIL_GITHUB, USUARIO_GITHUB } from '../../compartilhado/contatos'
import IconeGithub from '../../compartilhado/iconeGithub'
import TextoQueRola from '../../compartilhado/textoQueRola'
import useRevelarAoRolar from '../../compartilhado/useRevelarAoRolar'
import { AUTOR } from '../sobreDados'
import './styles.css'

// Secao "Quem faz" de Sobre: o autor, com as iniciais num circulo vermelho, e os contatos com os
// botoes da abertura da pagina inicial: o Instagram no branco (como o Comecar) e o e-mail no de
// contorno (como o Conhecer a consagracao), com as letras que rolam no hover. Depois deles, o
// botao para o perfil do autor no GitHub. O cartao sobe ao
// rolar ate ele, como os da pagina inicial.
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
            {CONTATOS.map(({ rotulo, titulo, destino, Icone, externo }, indice) => (
              <li key={destino}>
                <a
                  className={`botao ${indice === 0 ? 'botao--primario' : 'botao--secundario'}`}
                  href={destino}
                  aria-label={`${titulo}: ${rotulo}`}
                  {...(externo ? { target: '_blank', rel: 'noreferrer' } : {})}
                >
                  <Icone size={18} strokeWidth={2} aria-hidden="true" />
                  <TextoQueRola texto={rotulo} />
                </a>
              </li>
            ))}
            <li>
              <a
                className="botao botao--secundario"
                href={PERFIL_GITHUB}
                aria-label={`GitHub: ${USUARIO_GITHUB}`}
                target="_blank"
                rel="noreferrer"
              >
                <IconeGithub size={18} strokeWidth={2} aria-hidden="true" />
                <TextoQueRola texto={USUARIO_GITHUB} />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export default CartaoAutor
