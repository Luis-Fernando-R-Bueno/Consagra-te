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
  // Sem o "Misterios" (ex.: Gozosos), como aparece na pilula.
  nome: string
  dias: string
  // Os mesmos dias em numero, de 0 (domingo) a 6 (sabado).
  diasDaSemana: number[]
  // A continuacao de "contemplamos", que a tela escreve antes de cada um.
  misterios: string[]
}

// O pedido de Nossa Senhora aos pastorinhos, na faixa do comeco da tela: o inicio da frase de 13 de
// maio de 1917, nas Memorias da Irma Lucia (https://www.fatima.pt/pt/pages/narrativa-das-aparicoes).
export const CITACAO_DO_TERCO = {
  frase: 'Rezem o terço todos os dias.',
  fonte: 'Nossa Senhora, em Fátima · 1917',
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

// Os vinte misterios, com os luminosos por ultimo (os mais novos, de 2002), e os dias em que cada
// grupo e rezado (os do Santuario de Fatima: https://www.fatima.pt/pt/pages/terco).
export const GRUPOS_DE_MISTERIOS: GrupoDeMisterios[] = [
  {
    nome: 'Gozosos',
    dias: 'Segunda e sábado',
    diasDaSemana: [1, 6],
    misterios: [
      'a anunciação do Anjo a Nossa Senhora',
      'a visitação de Nossa Senhora a Santa Isabel',
      'o nascimento de Jesus em Belém',
      'a apresentação do Menino Jesus no Templo',
      'a perda e o encontro do Menino Jesus no Templo',
    ],
  },
  {
    nome: 'Dolorosos',
    dias: 'Terça e sexta',
    diasDaSemana: [2, 5],
    misterios: [
      'a agonia de Jesus no Horto das Oliveiras',
      'a flagelação de Jesus',
      'a coroação de espinhos',
      'Jesus carregando a cruz até o Calvário',
      'a crucificação e a morte de Jesus',
    ],
  },
  {
    nome: 'Gloriosos',
    dias: 'Quarta e domingo',
    diasDaSemana: [3, 0],
    misterios: [
      'a ressurreição de Jesus',
      'a ascensão de Jesus ao céu',
      'a vinda do Espírito Santo sobre Nossa Senhora e os Apóstolos',
      'a assunção de Nossa Senhora ao céu',
      'a coroação de Nossa Senhora como Rainha do céu e da terra',
    ],
  },
  {
    nome: 'Luminosos',
    dias: 'Quinta',
    diasDaSemana: [4],
    misterios: [
      'o batismo de Jesus no rio Jordão',
      'a revelação de Jesus nas bodas de Caná',
      'o anúncio do Reino de Deus e o convite à conversão',
      'a transfiguração de Jesus',
      'a instituição da Eucaristia',
    ],
  },
]
