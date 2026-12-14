import { oracaoPeloId } from '../../oracoes/oracoesDados'

export type OracaoDoPasso = {
  titulo: string
  paragrafos: string[]
}

export type PassoTerco = {
  // Ancora do passo na tela (ex.: /oracoes/terco#passo-3).
  id: string
  titulo: string
  // Onde a mao esta no terco e o que fazer.
  instrucao: string
  // O que se faz dentro do passo, em ordem (as tres Ave-Marias e cada dezena).
  lista?: string[]
  oracoes: OracaoDoPasso[]
  // No passo das dezenas, os misterios de cada dia entram depois da lista.
  comMisterios?: boolean
}

export type GrupoDeMisterios = {
  titulo: string
  dias: string
  misterios: string[]
}

// Os nove passos do terco, numerados tambem no desenho (desenhoTerco). As oracoes vem da tela
// Oracoes, pelo id; o oferecimento e o agradecimento, que so se rezam no terco, ficam aqui. A ordem e
// os dois textos seguem o roteiro "Terço em família" da Arquidiocese de Fortaleza.
export const PASSOS_TERCO: PassoTerco[] = [
  {
    id: 'passo-1',
    titulo: 'Ofereça o terço',
    instrucao: 'Segure a cruz do terço e diga a Deus por quem e por que você vai rezar.',
    oracoes: [
      {
        titulo: 'Oferecimento',
        paragrafos: [
          'Divino Jesus, eu vos ofereço este terço que vou rezar, contemplando os mistérios de nossa Redenção. Concedei-me, pela intercessão de Maria, vossa Mãe Santíssima, a quem me dirijo, as graças necessárias para bem rezá-lo e ganhar as indulgências desta santa devoção. Amém.',
        ],
      },
    ],
  },
  {
    id: 'passo-2',
    titulo: 'Faça o sinal da cruz',
    instrucao: 'Ainda com a cruz na mão, trace o sinal da cruz.',
    oracoes: [oracaoPeloId('sinal-da-cruz')],
  },
  {
    id: 'passo-3',
    titulo: 'Reze o Creio',
    instrucao: 'Também na cruz, professe a fé da Igreja.',
    oracoes: [oracaoPeloId('creio')],
  },
  {
    id: 'passo-4',
    titulo: 'Reze um Pai-Nosso',
    instrucao: 'Passe para a primeira conta grande, logo depois da cruz.',
    oracoes: [oracaoPeloId('pai-nosso')],
  },
  {
    id: 'passo-5',
    titulo: 'Reze três Ave-Marias',
    instrucao: 'Nas três contas pequenas, uma Ave-Maria em cada uma:',
    lista: [
      'a primeira, em honra a Deus Pai, que nos criou;',
      'a segunda, em honra a Deus Filho, que nos remiu;',
      'a terceira, em honra ao Espírito Santo, que nos santifica.',
    ],
    oracoes: [oracaoPeloId('ave-maria')],
  },
  {
    id: 'passo-6',
    titulo: 'Reze o Glória ao Pai e o Ó meu Jesus',
    instrucao: 'No espaço depois da terceira Ave-Maria, antes da próxima conta grande.',
    oracoes: [oracaoPeloId('gloria'), oracaoPeloId('o-meu-jesus')],
  },
  {
    id: 'passo-7',
    titulo: 'Reze as cinco dezenas',
    instrucao:
      'Cada dezena contempla um mistério da vida de Jesus e de Maria. A primeira começa na conta grande junto da medalha. Em cada uma:',
    lista: [
      'diga o mistério e pense nele por um instante;',
      'reze um Pai-Nosso na conta grande;',
      'reze dez Ave-Marias nas contas pequenas, contemplando o mistério;',
      'termine com o Glória ao Pai e o Ó meu Jesus.',
    ],
    oracoes: [],
    comMisterios: true,
  },
  {
    id: 'passo-8',
    titulo: 'Agradeça a Nossa Senhora',
    instrucao: 'Depois da quinta dezena, de volta à medalha, agradeça.',
    oracoes: [
      {
        titulo: 'Agradecimento',
        paragrafos: [
          'Infinitas graças vos damos, Soberana Rainha, pelos benefícios que todos os dias recebemos de vossas mãos liberais. Dignai-vos, agora e para sempre, tomar-nos debaixo do vosso poderoso amparo e, para mais vos agradar, vos saudamos com uma Salve-Rainha.',
        ],
      },
    ],
  },
  {
    id: 'passo-9',
    titulo: 'Reze a Salve-Rainha',
    instrucao: 'Termine com a Salve-Rainha e faça de novo o sinal da cruz.',
    oracoes: [oracaoPeloId('salve-rainha')],
  },
]

// Os vinte misterios, na ordem da vida de Jesus, com os dias em que cada grupo e rezado (os do
// Santuario de Fatima: https://www.fatima.pt/pt/pages/terco).
export const GRUPOS_DE_MISTERIOS: GrupoDeMisterios[] = [
  {
    titulo: 'Mistérios Gozosos',
    dias: 'Segunda e sábado',
    misterios: [
      'A anunciação do Anjo a Nossa Senhora',
      'A visitação de Nossa Senhora a Santa Isabel',
      'O nascimento de Jesus em Belém',
      'A apresentação do Menino Jesus no Templo',
      'A perda e o encontro do Menino Jesus no Templo',
    ],
  },
  {
    titulo: 'Mistérios Luminosos',
    dias: 'Quinta',
    misterios: [
      'O batismo de Jesus no rio Jordão',
      'A revelação de Jesus nas bodas de Caná',
      'O anúncio do Reino de Deus e o convite à conversão',
      'A transfiguração de Jesus',
      'A instituição da Eucaristia',
    ],
  },
  {
    titulo: 'Mistérios Dolorosos',
    dias: 'Terça e sexta',
    misterios: [
      'A agonia de Jesus no Horto das Oliveiras',
      'A flagelação de Jesus',
      'A coroação de espinhos',
      'Jesus carrega a cruz até o Calvário',
      'A crucificação e a morte de Jesus',
    ],
  },
  {
    titulo: 'Mistérios Gloriosos',
    dias: 'Quarta e domingo',
    misterios: [
      'A ressurreição de Jesus',
      'A ascensão de Jesus ao céu',
      'A vinda do Espírito Santo sobre Nossa Senhora e os Apóstolos',
      'A assunção de Nossa Senhora ao céu',
      'A coroação de Nossa Senhora como Rainha do céu e da terra',
    ],
  },
]
