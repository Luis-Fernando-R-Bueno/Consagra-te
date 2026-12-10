import './styles.css'

// O nome do site escrito em serifa italica, no lugar de um logotipo, com o "-te" em vermelho, como a
// palavra em italico dos titulos grandes. O simbolo (o M branco num circulo vermelho, o mesmo da
// arte da pagina inicial) fica so no icone da aba. Usado no menu e no rodape (ver "Menu com Início,
// Evangelho, Orações e Lições" em docs/decisoes.md).
function Marca() {
  return (
    <span className="marca">
      Consagra<span className="marca__destaque">-te</span>
    </span>
  )
}

export default Marca
