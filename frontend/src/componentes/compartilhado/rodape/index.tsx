import { Link } from 'react-router-dom'
import { ROTA_INICIO } from '../../../rotas'
import Marca from '../marca'
import { ITENS_MENU } from '../marcacaoMenu'
import './styles.css'

// Rodape simples: a marca com a frase do site, os mesmos itens do menu e o ano.
function Rodape() {
  const anoAtual = new Date().getFullYear()

  return (
    <footer className="rodape">
      <div className="conteudo rodape__conteudo">
        <div className="rodape__marca">
          <Link to={ROTA_INICIO} className="rodape__link-marca" aria-label="Consagra-te, início">
            <Marca />
          </Link>
          <p className="rodape__frase">A Jesus, por Maria.</p>
        </div>

        <nav aria-label="Rodapé">
          <ul className="rodape__links">
            {ITENS_MENU.map(({ rotulo, destino }) => (
              <li key={destino}>
                <Link to={destino} className="rodape__link">
                  {rotulo}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="conteudo">
        <p className="rodape__direitos">© {anoAtual} Consagra-te</p>
      </div>
    </footer>
  )
}

export default Rodape
