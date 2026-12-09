// Caminhos das rotas do site. Ficam aqui (e nao no App.tsx) porque o App, o menu, o rodape e as
// telas importam os mesmos caminhos, como no Divulga.
export const ROTA_INICIO = '/'
// As 34 licoes da apostila (por enquanto, so a tela vazia: as licoes chegam aos poucos).
export const ROTA_LICOES = '/licoes'
// As oracoes, cada uma abrindo e fechando. Uma oracao pode ser aberta direto pela ancora
// (ex.: /oracoes#ave-maria), com o id dela em oracoesDados.
export const ROTA_ORACOES = '/oracoes'

export function rotaDaOracao(id: string): string {
  return `${ROTA_ORACOES}#${id}`
}
