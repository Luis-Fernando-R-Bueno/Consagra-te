import type { SecaoDeLeitura } from '../../compartilhado/secoesDeLeitura'

// Textos da tela Quem somos: o site, de onde vem o conteudo e quem faz. A historia da consagracao e a
// formacao ficam na tela A consagracao. O autor nao criou a formacao: so levou a apostila dela para o
// site.
export const SECOES_QUEM_SOMOS: SecaoDeLeitura[] = [
  {
    id: 'o-site',
    titulo: 'O site',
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
      'As orações são as tradicionais da Igreja, nos textos usados no Brasil. O Pai-Nosso segue a tradução da 3ª edição do Missal Romano.',
      'As leituras e o Evangelho de cada dia vêm da Liturgia Diária da CNBB.',
      'Encontrou um erro ou quer sugerir alguma coisa? Escreva pelos contatos abaixo.',
    ],
  },
]

// Quem faz o site (e nao a formacao), no cartao do fim da tela. O mesmo autor do Divulga.
export const AUTOR = {
  nome: 'Luis Fernando Rodrigues Bueno',
  iniciais: 'LF',
  papel: 'Fez o site do Consagra-te',
  texto: 'Consagrou-se a Nossa Senhora em 13 de dezembro de 2026, pela formação Consagra-te, e transformou a apostila em site, para que ela chegue a mais pessoas.',
}
