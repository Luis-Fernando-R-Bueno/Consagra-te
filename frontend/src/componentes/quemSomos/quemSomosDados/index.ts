// Textos da tela Quem somos (versao inicial, para o autor revisar e completar). Cada secao tem o
// titulo, os paragrafos e, quando ha, o fecho: a frase final, maior, em serifa. O Consagra-te e
// uma formacao de consagracao a Nossa Senhora, que o autor nao criou: ele so levou a apostila dela
// para o site (ver "A apostila da consagração como site" em docs/decisoes.md). A origem da
// consagracao (Montfort) vem de um texto de referencia que o autor passou.

export type SecaoQuemSomos = {
  id: string
  titulo: string
  paragrafos: string[]
  fecho?: string
}

export const SECOES_QUEM_SOMOS: SecaoQuemSomos[] = [
  {
    id: 'nossa-historia',
    titulo: 'Nossa história',
    paragrafos: [
      'A consagração a Nossa Senhora, como é feita hoje, vem do Tratado da Verdadeira Devoção à Santíssima Virgem, escrito por São Luís Maria Grignion de Montfort por volta de 1712, na França. O manuscrito ficou escondido num baú durante a Revolução Francesa e só foi redescoberto em 1842. Desde então, a obra correu o mundo.',
      'Para Montfort, a devoção a Maria nunca é um fim em si mesma: é o caminho mais rápido, fácil, seguro e perfeito para chegar a Jesus. Assim como Deus veio ao mundo por meio de Maria, por ela também chegamos a Ele. Por isso, a consagração é a perfeita renovação das promessas do Batismo: a entrega a Jesus, pelas mãos de Maria, de tudo o que somos e temos.',
      'O Tratado propõe uma preparação de 33 dias, um para cada ano da vida de Jesus: doze dias para se desapegar do espírito do mundo e três semanas para conhecer a si mesmo, a Virgem Maria e Jesus Cristo. No fim, de preferência numa festa de Nossa Senhora, a pessoa se confessa, comunga e reza o ato de consagração.',
      'Foi nesse livro que São João Paulo II encontrou o lema do seu pontificado, Totus Tuus ("Todo teu"), tirado da consagração de Montfort.',
      'O Consagra-te é uma formação de consagração a Nossa Senhora que segue o caminho de Montfort. A preparação é guiada por uma apostila com 34 lições, além de orações e curiosidades, que acompanham cada dia do caminho.',
      'A apostila é de papel: para seguir as lições, é preciso tê-la em mãos. Este site nasceu durante a formação, da ideia de levar a apostila para a internet, para que qualquer pessoa, em qualquer lugar, possa se preparar e se consagrar pelo celular.',
      'O site não cria a formação nem muda o conteúdo dela: só leva o mesmo material para a tela.',
      'As lições estão sendo digitadas aos poucos e vão aparecendo no site, uma a uma. Enquanto isso, as orações já estão prontas para rezar.',
    ],
    fecho: 'Tudo aqui é gratuito e aberto a todos, sem cadastro. A Jesus, por Maria.',
  },
  {
    id: 'de-onde-vem',
    titulo: 'De onde vem o conteúdo',
    paragrafos: [
      'As lições e as curiosidades vêm da apostila da formação Consagra-te, que segue o Tratado da Verdadeira Devoção, de São Luís Maria Grignion de Montfort. A fonte e os créditos de quem a escreveu vão aparecer aqui, junto com as lições.',
      'As orações são as tradicionais da Igreja, nos textos usados no Brasil. O Pai-Nosso segue a tradução da 3ª edição do Missal Romano.',
      'Encontrou um erro ou quer sugerir alguma coisa? Fale com a gente pelos contatos abaixo.',
    ],
  },
]

// Quem faz o site (e nao a formacao), no cartao do fim da tela. O mesmo autor do Divulga.
export const AUTOR = {
  nome: 'Luis Fernando Rodrigues Bueno',
  iniciais: 'LF',
  papel: 'Fez o site do Consagra-te',
  texto: 'Está fazendo a formação Consagra-te e transformou a apostila em site, para que ela chegue a mais pessoas.',
}
