// Tela de uma licao (/licoes/1 ate /licoes/34). So composicao: a barra para trocar de licao, o
// titulo e o subtitulo, o texto com as oracoes no meio, o quadro Medite (igual em todas), a oracao
// do fim, o espaco para escrever o que sentiu e a licao anterior e a seguinte. Enquanto o texto da
// licao nao esta no site, ela tem so o titulo, o subtitulo, o quadro Medite e o espaco para escrever.
import { useParams } from 'react-router-dom'
import useTituloPagina, { tituloDaLicao } from '../../componentes/compartilhado/useTituloPagina'
import AnotacaoLicao from '../../componentes/licoes/anotacaoLicao'
import { TOTAL_LICOES, licaoDoNumero, numeroDoEndereco } from '../../componentes/licoes/licoesDados'
import NavegacaoLicoes from '../../componentes/licoes/navegacaoLicoes'
import OracaoDaLicao from '../../componentes/licoes/oracaoDaLicao'
import QuadroMedite from '../../componentes/licoes/quadroMedite'
import SeletorLicao from '../../componentes/licoes/seletorLicao'
import TextoLicao from '../../componentes/licoes/textoLicao'
import NaoEncontrada from '../naoEncontrada'
import './styles.css'

function Licao() {
  const numero = numeroDoEndereco(useParams().numero)
  return numero === null ? <NaoEncontrada /> : <TelaLicao numero={numero} />
}

function TelaLicao({ numero }: { numero: number }) {
  const { titulo, subtitulo, conteudo } = licaoDoNumero(numero)
  useTituloPagina(tituloDaLicao(numero, titulo))

  return (
    <div className="conteudo pagina-licao">
      <SeletorLicao numero={numero} />
      <article className="pagina-licao__artigo">
        <header className="pagina-licao__cabecalho">
          <p className="pagina-licao__numero">
            Lição {numero} de {TOTAL_LICOES}
          </p>
          <h1 className="titulo-grande pagina-licao__titulo">{titulo}</h1>
          {subtitulo && <p className="pagina-licao__subtitulo texto-com-linha">{subtitulo}</p>}
        </header>
        {conteudo && <TextoLicao blocos={conteudo.blocos} />}
        <QuadroMedite />
        {conteudo && <OracaoDaLicao oracao={conteudo.oracaoFinal} />}
        <AnotacaoLicao key={numero} numero={numero} />
      </article>
      <NavegacaoLicoes numero={numero} />
    </div>
  )
}

export default Licao
