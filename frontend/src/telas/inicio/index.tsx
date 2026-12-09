// Pagina inicial (/). Por enquanto, so o nome do site e o aviso de que as licoes estao chegando; o
// conteudo depende da apostila (ver docs/ideias.md).
import useTituloPagina from '../../componentes/compartilhado/useTituloPagina'
import './styles.css'

function Inicio() {
  useTituloPagina()

  return (
    <div className="conteudo pagina-inicio">
      <h1 className="pagina-inicio__titulo">Consagra-te</h1>
      <p className="pagina-inicio__texto">
        A consagração a Nossa Senhora, lição por lição. As lições, as orações e as curiosidades chegam em breve.
      </p>
    </div>
  )
}

export default Inicio
