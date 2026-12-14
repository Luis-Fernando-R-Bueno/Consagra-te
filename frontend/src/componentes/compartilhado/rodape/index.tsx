import { Link } from 'react-router-dom'
import { ROTA_QUEM_SOMOS } from '../../../rotas'
import { CONTATOS } from '../contatos'
import Marca from '../marca'
import { ITENS_APRESENTACAO, ITENS_DE_DENTRO } from '../marcacaoMenu'
import './styles.css'

type LinkRodape = {
  rotulo: string
  destino: string
}

type GrupoRodape = {
  titulo: string
  links: LinkRodape[]
}

// Os grupos, como no rodape do Divulga: Explorar (a parte de dentro) e Saiba mais (a apresentacao e
// Quem somos).
const GRUPOS_RODAPE: GrupoRodape[] = [
  { titulo: 'Explorar', links: ITENS_DE_DENTRO },
  { titulo: 'Saiba mais', links: [...ITENS_APRESENTACAO, { rotulo: 'Quem somos', destino: ROTA_QUEM_SOMOS }] },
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
          <p className="rodape__descricao">A Jesus, por Maria.</p>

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
                  <Link to={destino}>{rotulo}</Link>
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
