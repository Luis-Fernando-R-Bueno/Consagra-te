import { Link } from 'react-router-dom'
import { CONTATOS, REPOSITORIO_DO_PROJETO } from '../contatos'
import IconeGithub from '../iconeGithub'
import Marca from '../marca'
import { ITENS_APRESENTACAO, ITENS_DE_DENTRO } from '../marcacaoMenu'
import TextoQueRola from '../textoQueRola'
import './styles.css'

type LinkRodape = {
  rotulo: string
  destino: string
}

type GrupoRodape = {
  titulo: string
  links: LinkRodape[]
}

// Os grupos: Explorar (a parte de dentro) e Saiba mais (a apresentacao).
const GRUPOS_RODAPE: GrupoRodape[] = [
  { titulo: 'Explorar', links: ITENS_DE_DENTRO },
  { titulo: 'Saiba mais', links: ITENS_APRESENTACAO },
]

// Rodape: o nome do site, uma frase e os contatos (Instagram e e-mail) a esquerda, os grupos de links
// a direita e, embaixo, o ano e o botao para a pagina do projeto no GitHub.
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

      <div className="conteudo rodape__base">
        <p>© {anoAtual} Consagra-te</p>
        <a
          className="botao botao--secundario rodape__github"
          href={REPOSITORIO_DO_PROJETO}
          aria-label="Consagra-te no GitHub"
          target="_blank"
          rel="noreferrer"
        >
          <IconeGithub size={18} strokeWidth={2} aria-hidden="true" />
          <TextoQueRola texto="Consagra-te" />
        </a>
      </div>
    </footer>
  )
}

export default Rodape
