import { Link } from 'react-router-dom'
import { CONTATOS } from '../contatos'
import Marca from '../marca'
import { ITENS_MENU } from '../marcacaoMenu'
import './styles.css'

type LinkRodape = {
  rotulo: string
  // Sem destino: pagina ainda nao criada, mostrada como "em breve".
  destino?: string
}

type GrupoRodape = {
  titulo: string
  links: LinkRodape[]
}

// Os grupos, como no rodape do Divulga: Explorar (as telas do menu) e Saiba mais.
const GRUPOS_RODAPE: GrupoRodape[] = [
  { titulo: 'Explorar', links: ITENS_MENU },
  { titulo: 'Saiba mais', links: [{ rotulo: 'Quem somos' }] },
]

// Rodape organizado como o do Divulga: o nome do site, uma frase e os contatos (Instagram e
// e-mail) a esquerda, os grupos de links a direita e o ano embaixo.
function Rodape() {
  const anoAtual = new Date().getFullYear()

  return (
    <footer className="rodape">
      <div className="conteudo rodape__grade">
        <div className="rodape__sobre">
          <p className="rodape__marca">
            <Marca />
          </p>
          <p className="rodape__descricao">A consagração a Nossa Senhora, lição por lição, aberta a todos.</p>

          <ul className="rodape__contatos">
            {CONTATOS.map(({ rotulo, titulo, destino, Icone, externo }) => (
              <li key={destino}>
                <a
                  className="rodape__contato"
                  href={destino}
                  title={titulo}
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

        {GRUPOS_RODAPE.map((grupo) => (
          <div key={grupo.titulo} className="rodape__grupo">
            <h2 className="rodape__titulo">{grupo.titulo}</h2>
            <ul className="rodape__links">
              {grupo.links.map(({ rotulo, destino }) => (
                <li key={rotulo}>
                  {destino ? (
                    <Link to={destino}>{rotulo}</Link>
                  ) : (
                    <span className="rodape__em-breve">
                      {rotulo} <small>em breve</small>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="conteudo rodape__base">© {anoAtual} Consagra-te</div>
    </footer>
  )
}

export default Rodape
