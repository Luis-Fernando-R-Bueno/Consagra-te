export type Oracao = {
  // Id da oracao no HTML, o mesmo da ancora (ex.: /oracoes#ave-maria). Nao muda depois de
  // publicado, porque pode estar em links compartilhados e nas licoes.
  id: string
  titulo: string
  // Uma frase sobre a oracao, mostrada com ela fechada.
  descricao: string
  // O texto, um paragrafo por item. Versiculo e resposta (V. e R.) ficam em paragrafos proprios.
  paragrafos: string[]
}

// As oracoes basicas, em ordem alfabetica pelo titulo (a ordem da tela; um teste confere). Os
// textos sao os usados no Brasil; o Pai-Nosso segue a 3a edicao do Missal Romano (2023).
export const ORACOES: Oracao[] = [
  {
    id: 'ave-maria',
    titulo: 'Ave-Maria',
    descricao: 'A saudação do anjo e o pedido à Mãe de Deus.',
    paragrafos: [
      'Ave Maria, cheia de graça, o Senhor é convosco; bendita sois vós entre as mulheres, e bendito é o fruto do vosso ventre, Jesus.',
      'Santa Maria, Mãe de Deus, rogai por nós, pecadores, agora e na hora de nossa morte. Amém.',
    ],
  },
  {
    id: 'creio',
    titulo: 'Creio',
    descricao: 'O Símbolo dos Apóstolos: a fé da Igreja em poucas linhas.',
    paragrafos: [
      'Creio em Deus Pai todo-poderoso, criador do céu e da terra; e em Jesus Cristo, seu único Filho, nosso Senhor, que foi concebido pelo poder do Espírito Santo; nasceu da Virgem Maria; padeceu sob Pôncio Pilatos, foi crucificado, morto e sepultado; desceu à mansão dos mortos; ressuscitou ao terceiro dia; subiu aos céus; está sentado à direita de Deus Pai todo-poderoso, donde há de vir a julgar os vivos e os mortos.',
      'Creio no Espírito Santo, na santa Igreja católica, na comunhão dos santos, na remissão dos pecados, na ressurreição da carne, na vida eterna. Amém.',
    ],
  },
  {
    id: 'gloria',
    titulo: 'Glória ao Pai',
    descricao: 'O louvor à Santíssima Trindade.',
    paragrafos: ['Glória ao Pai, e ao Filho, e ao Espírito Santo. Como era no princípio, agora e sempre. Amém.'],
  },
  {
    id: 'lembrai-vos',
    titulo: 'Lembrai-vos',
    descricao: 'A oração de confiança atribuída a São Bernardo.',
    paragrafos: [
      'Lembrai-vos, ó piíssima Virgem Maria, que nunca se ouviu dizer que algum daqueles que têm recorrido à vossa proteção, implorado a vossa assistência e reclamado o vosso socorro, fosse por vós desamparado.',
      'Animado eu, pois, com igual confiança, a vós, ó Virgem entre todas singular, como a Mãe recorro, de vós me valho e, gemendo sob o peso dos meus pecados, me prostro a vossos pés.',
      'Não desprezeis as minhas súplicas, ó Mãe do Verbo de Deus humanado, mas dignai-vos de as ouvir propícia e de me alcançar o que vos rogo. Amém.',
    ],
  },
  {
    id: 'o-meu-jesus',
    titulo: 'Ó meu Jesus',
    descricao: 'A oração ensinada por Nossa Senhora em Fátima, para rezar no terço.',
    // Rezada dentro do terco, depois do Gloria de cada dezena: por isso nao termina com Amem.
    paragrafos: [
      'Ó meu Jesus, perdoai-nos, livrai-nos do fogo do inferno, levai as almas todas para o céu e socorrei principalmente as que mais precisarem.',
    ],
  },
  {
    id: 'o-senhora-minha',
    titulo: 'Ó Senhora minha',
    descricao: 'Uma breve consagração a Nossa Senhora, para rezar todos os dias.',
    paragrafos: [
      'Ó Senhora minha, ó minha Mãe, eu me ofereço todo a vós e, em prova da minha devoção para convosco, vos consagro neste dia meus olhos, meus ouvidos, minha boca, meu coração e inteiramente todo o meu ser.',
      'E porque assim sou vosso, ó incomparável Mãe, guardai-me e defendei-me como coisa e propriedade vossa. Amém.',
    ],
  },
  {
    id: 'pai-nosso',
    titulo: 'Pai-Nosso',
    descricao: 'A oração que o próprio Jesus ensinou.',
    paragrafos: [
      'Pai nosso que estais nos céus, santificado seja o vosso nome; venha a nós o vosso Reino; seja feita a vossa vontade, assim na terra como no céu.',
      'O pão nosso de cada dia nos dai hoje; perdoai-nos as nossas ofensas, assim como nós perdoamos a quem nos tem ofendido; e não nos deixeis cair em tentação, mas livrai-nos do mal. Amém.',
    ],
  },
  {
    id: 'salve-rainha',
    titulo: 'Salve-Rainha',
    descricao: 'A súplica à Mãe de misericórdia.',
    paragrafos: [
      'Salve, Rainha, Mãe de misericórdia, vida, doçura e esperança nossa, salve! A vós bradamos, os degredados filhos de Eva. A vós suspiramos, gemendo e chorando neste vale de lágrimas.',
      'Eia, pois, advogada nossa, esses vossos olhos misericordiosos a nós volvei. E depois deste desterro, mostrai-nos Jesus, bendito fruto do vosso ventre, ó clemente, ó piedosa, ó doce sempre Virgem Maria.',
      'V. Rogai por nós, santa Mãe de Deus.',
      'R. Para que sejamos dignos das promessas de Cristo. Amém.',
    ],
  },
  {
    id: 'santo-anjo',
    titulo: 'Santo Anjo',
    descricao: 'O pedido de proteção ao anjo da guarda.',
    paragrafos: [
      'Santo Anjo do Senhor, meu zeloso guardador, se a ti me confiou a piedade divina, sempre me rege, me guarda, me governa e me ilumina. Amém.',
    ],
  },
  {
    id: 'sinal-da-cruz',
    titulo: 'Sinal da Cruz',
    descricao: 'Para começar e terminar toda oração.',
    paragrafos: [
      'Pelo sinal da Santa Cruz, livrai-nos, Deus, nosso Senhor, dos nossos inimigos.',
      'Em nome do Pai, e do Filho, e do Espírito Santo. Amém.',
    ],
  },
]

// A oracao de um id, para as licoes e o terco, que usam as oracoes do site sem copiar o texto. Um id
// que nao existe para o build, em vez de deixar um buraco na tela.
export function oracaoPeloId(id: string): Oracao {
  const oracao = ORACOES.find((item) => item.id === id)
  if (!oracao) {
    throw new Error(`Oracao "${id}" nao existe em ORACOES`)
  }
  return oracao
}
