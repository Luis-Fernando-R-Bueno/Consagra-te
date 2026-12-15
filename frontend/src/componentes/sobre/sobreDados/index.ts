import { ANCORA_MATER_POPULI } from '../../../rotas'
import type { SecaoDeLeitura } from '../../compartilhado/secoesDeLeitura'

// O texto oficial da nota doutrinal Mater Populi fidelis, no site do Vaticano, em portugues.
const ENDERECO_DA_NOTA =
  'https://www.vatican.va/roman_curia/congregations/cfaith/documents/rc_ddf_doc_20251104_mater-populi-fidelis_po.html'

// Textos da tela Sobre: o site, de onde vem o conteudo e quem faz. A historia da consagracao e a
// formacao ficam na tela A consagracao. O autor nao criou a formacao: so levou a apostila dela para o
// site. Em "De onde vem o conteudo", o quadro sobre a nota Mater Populi fidelis (com a ancora para o
// "Saiba mais…" da faixa das licoes) explica com cuidado por que parte do conteudo esta desatualizada
// (ver docs/tri maria.md).
export const SECOES_SOBRE: SecaoDeLeitura[] = [
  {
    id: 'o-que-e',
    titulo: 'O que é',
    paragrafos: [
      'Este site leva para a internet a apostila da formação Consagra-te, para que qualquer pessoa, em qualquer lugar, possa se preparar pelo celular. Ele não criou a formação nem muda o conteúdo dela.',
      'As lições entram no site uma a uma. Enquanto isso, as orações e o Evangelho do dia já estão prontos para rezar.',
    ],
    fecho: 'Tudo aqui é gratuito e aberto a todos, sem cadastro. A Jesus, por Maria.',
  },
  {
    id: 'de-onde-vem',
    titulo: 'De onde vem o conteúdo',
    paragrafos: [
      'As lições vêm da apostila da formação Consagra-te, que segue o Tratado de Montfort.',
      {
        id: ANCORA_MATER_POPULI,
        titulo: 'Uma palavra sobre os títulos de Nossa Senhora',
        paragrafos: [
          'A apostila fala de Nossa Senhora com a linguagem de São Luís de Montfort e de muitas gerações de devotos, e as lições a seguem como ela foi escrita. Alguns dos títulos que ela dá a Maria, como “Corredentora”, nasceram desse amor filial.',
          'Em novembro de 2025, a Santa Sé publicou a nota doutrinal *Mater Populi fidelis*, aprovada pelo Papa Leão XIV. A nota considera inoportuno o título de “Corredentora” e pede prudência com expressões como “Mediadora de todas as graças”, para que fique sempre claro que Cristo é o único Redentor e Mediador e que toda graça vem de Deus.',
          'Por isso, parte do conteúdo atual está desatualizada em relação à nota. Esses pontos estão sendo analisados com calma, e, enquanto isso, as lições seguem o texto da apostila. Nada disso diminui o amor a Nossa Senhora: a própria nota a chama de Mãe do Povo fiel, aquela que sempre nos leva a Jesus.',
        ],
        link: { texto: 'Leia a nota no site do Vaticano', endereco: ENDERECO_DA_NOTA },
      },
      'As orações são as tradicionais da Igreja, nos textos usados no Brasil. O Pai-Nosso segue a tradução da 3ª edição do Missal Romano.',
      'As leituras e o Evangelho de cada dia vêm da Liturgia Diária da CNBB.',
      'Encontrou um erro ou quer sugerir alguma coisa? Escreva pelos contatos abaixo.',
    ],
  },
]

// Quem faz o site (e nao a formacao), no cartao do fim da tela.
export const AUTOR = {
  nome: 'Luis Fernando Rodrigues Bueno',
  iniciais: 'LF',
  papel: 'Fez o site do Consagra-te',
  texto: 'Consagrou-se a Nossa Senhora em 13 de dezembro de 2026, pela formação Consagra-te, e transformou a apostila em site, para que ela chegue a mais pessoas.',
}
