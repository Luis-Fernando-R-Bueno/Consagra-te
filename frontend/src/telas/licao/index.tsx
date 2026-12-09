// Tela de uma licao (/licoes/1 ate /licoes/34). So composicao: a barra para trocar de licao, o
// titulo, o texto com as oracoes no meio, a oracao do fim, o espaco para escrever o que sentiu e a
// licao anterior e a seguinte.
import { useParams } from 'react-router-dom'
import useTituloPagina from '../../componentes/compartilhado/useTituloPagina'
import AnotacaoLicao from '../../componentes/licoes/anotacaoLicao'
import { TOTAL_LICOES, licaoDoNumero, numeroDoEndereco } from '../../componentes/licoes/licoesDados'
import NavegacaoLicoes from '../../componentes/licoes/navegacaoLicoes'
import OracaoDaLicao from '../../componentes/licoes/oracaoDaLicao'
import SeletorLicao from '../../componentes/licoes/seletorLicao'
import TextoLicao from '../../componentes/licoes/textoLicao'
import NaoEncontrada from '../naoEncontrada'
import './styles.css'

function Licao() {
  const numero = numeroDoEndereco(useParams().numero)
  return numero === null ? <NaoEncontrada /> : <TelaLicao numero={numero} />
}

function TelaLicao({ numero }: { numero: number }) {
  const licao = licaoDoNumero(numero)
  useTituloPagina(licao ? `Lição ${numero}: ${licao.titulo}` : `Lição ${numero}`)

  return (
    <div className="conteudo pagina-licao">
      <SeletorLicao numero={numero} />
      <article className="pagina-licao__artigo">
        <header className="pagina-licao__cabecalho">
          <p className="pagina-licao__numero">
            Lição {numero} de {TOTAL_LICOES}
          </p>
          <h1 className="titulo-grande">{licao ? licao.titulo : `Lição ${numero}`}</h1>
          {licao?.exemplo && (
            <p className="pagina-licao__aviso">
              Texto de exemplo, só para ver o formato da tela. O texto da apostila entra no lugar dele.
            </p>
          )}
        </header>
        {licao ? (
          <>
            <TextoLicao blocos={licao.blocos} />
            <OracaoDaLicao oracao={licao.oracaoFinal} />
            <AnotacaoLicao key={numero} numero={numero} />
          </>
        ) : (
          <p className="pagina-licao__em-breve">
            Esta lição ainda está sendo digitada e vai aparecer aqui em breve.
          </p>
        )}
      </article>
      <NavegacaoLicoes numero={numero} />
    </div>
  )
}

export default Licao
