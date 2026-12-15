// Caminhos das rotas do site. Ficam aqui (e nao no App.tsx) porque o App, o menu, o rodape e as
// telas importam os mesmos caminhos.
export const ROTA_INICIO = '/'
// A historia e o sentido da consagracao, na parte de apresentacao, como o inicio.
export const ROTA_CONSAGRACAO = '/a-consagracao'
// As 34 licoes da apostila: a lista em /licoes e cada licao em /licoes/1, /licoes/2...
export const ROTA_LICOES = '/licoes'
export const ROTA_LICAO = '/licoes/:numero'
// As oracoes, cada uma abrindo e fechando. Uma oracao pode ser aberta direto pela ancora
// (ex.: /oracoes#ave-maria), com o id dela em oracoesDados.
export const ROTA_ORACOES = '/oracoes'
// Como rezar o terco, aberta pelo cartao em destaque da tela Oracoes.
export const ROTA_TERCO = '/oracoes/terco'
// O Evangelho do dia, que o navegador busca a cada dia na API Liturgia Diaria.
export const ROTA_EVANGELHO = '/evangelho'

// Quem faz o site e de onde vem o conteudo (na parte de apresentacao).
export const ROTA_SOBRE = '/sobre'
// O quadro da tela Sobre, em "De onde vem o conteudo", que explica a nota Mater Populi fidelis: o
// "Saiba mais…" da faixa das licoes leva direto a ele.
export const ANCORA_MATER_POPULI = 'mater-populi-fidelis'
export const ROTA_MATER_POPULI = `${ROTA_SOBRE}#${ANCORA_MATER_POPULI}`

export function rotaDaOracao(id: string): string {
  return `${ROTA_ORACOES}#${id}`
}

export function rotaDaLicao(numero: number): string {
  return `${ROTA_LICOES}/${numero}`
}
