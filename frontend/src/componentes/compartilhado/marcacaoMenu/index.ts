import {
  ROTA_CONSAGRACAO,
  ROTA_EVANGELHO,
  ROTA_INICIO,
  ROTA_LICOES,
  ROTA_ORACOES,
  ROTA_QUEM_SOMOS,
} from '../../../rotas'

export type ItemMenu = {
  rotulo: string
  destino: string
}

// O site tem duas partes, cada uma com o proprio menu, e nenhuma pede login: a apresentacao (o
// site, a consagracao e quem faz) e a parte de dentro, para ler e rezar. Os mesmos nomes aparecem no rodape.
export const ITENS_APRESENTACAO: ItemMenu[] = [
  { rotulo: 'Início', destino: ROTA_INICIO },
  { rotulo: 'A consagração', destino: ROTA_CONSAGRACAO },
  { rotulo: 'Quem somos', destino: ROTA_QUEM_SOMOS },
]

export const ITENS_DE_DENTRO: ItemMenu[] = [
  { rotulo: 'Evangelho', destino: ROTA_EVANGELHO },
  { rotulo: 'Orações', destino: ROTA_ORACOES },
  { rotulo: 'Lições', destino: ROTA_LICOES },
]

// O botao que leva da apresentacao para a parte de dentro (no menu e na abertura da pagina inicial):
// abre a primeira tela dela.
export const BOTAO_COMECAR: ItemMenu = { rotulo: 'Começar', destino: ITENS_DE_DENTRO[0].destino }

export type MarcacaoItem = {
  atual: boolean
  ariaCurrent: 'page' | 'true' | undefined
}

// Se o item e o da tela aberta: na propria tela (aria-current="page") e nas subpaginas dela (ex.:
// Licoes tambem numa licao, /licoes/1, com aria-current="true"). O inicio (/) so na propria tela,
// porque todo endereco comeca com ele.
export function marcacaoDoItem(destino: string, pathname: string): MarcacaoItem {
  const naPropriaTela = destino === pathname
  const naSubpagina = destino !== ROTA_INICIO && pathname.startsWith(`${destino}/`)

  return {
    atual: naPropriaTela || naSubpagina,
    ariaCurrent: naPropriaTela ? 'page' : naSubpagina ? 'true' : undefined,
  }
}

// Se o endereco e da parte de dentro (o Evangelho, as oracoes, as licoes e cada licao).
export function estaNaParteDeDentro(pathname: string): boolean {
  return ITENS_DE_DENTRO.some(({ destino }) => marcacaoDoItem(destino, pathname).atual)
}
