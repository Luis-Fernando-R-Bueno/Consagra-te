// Textos da tela Quem somos. Cada secao tem o titulo, os paragrafos e, quando ha, o fecho: a frase
// final, maior, em serifa. O Consagra-te e uma formacao de consagracao a Nossa Senhora, que o autor
// nao criou: ele so levou a apostila dela para o site.

export type SecaoQuemSomos = {
  id: string
  titulo: string
  paragrafos: string[]
  fecho?: string
}

export const SECOES_QUEM_SOMOS: SecaoQuemSomos[] = [
  {
    id: 'a-consagracao',
    titulo: 'A consagração',
    paragrafos: [
      'A consagração a Nossa Senhora, como é feita hoje, vem do Tratado da Verdadeira Devoção à Santíssima Virgem, escrito por São Luís Maria Grignion de Montfort por volta de 1712, na França. O manuscrito ficou escondido num baú durante a Revolução Francesa e só foi encontrado em 1842.',
      'Para Montfort, a devoção a Maria nunca é um fim em si mesma: é um caminho fácil, curto, perfeito e seguro para chegar a Jesus. Assim como Deus veio ao mundo por meio de Maria, por ela também chegamos a Ele. Por isso, a consagração é a perfeita renovação das promessas do Batismo: a entrega a Jesus, pelas mãos de Maria, de tudo o que somos e temos.',
      'O Tratado propõe uma preparação de 33 dias: doze para se desapegar do espírito do mundo e três semanas para conhecer a si mesmo, a Virgem Maria e Jesus Cristo. No fim, a pessoa se confessa, comunga e reza o ato de consagração, de preferência numa festa de Nossa Senhora.',
      'São João Paulo II se inspirou em Montfort para o lema do seu pontificado: Totus Tuus, "Todo teu".',
    ],
  },
  {
    id: 'o-consagra-te',
    titulo: 'O Consagra-te',
    paragrafos: [
      'O Consagra-te é uma formação que segue esse caminho, guiada por uma apostila de papel com 34 lições e orações, uma lição por dia.',
      'Este site leva a apostila para a internet, para que qualquer pessoa, em qualquer lugar, possa se preparar pelo celular. Ele não criou a formação nem muda o conteúdo dela.',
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
