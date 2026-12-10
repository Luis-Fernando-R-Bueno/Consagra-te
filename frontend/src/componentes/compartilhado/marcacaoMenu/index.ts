import { ROTA_EVANGELHO, ROTA_INICIO, ROTA_LICOES, ROTA_ORACOES } from '../../../rotas'

export type ItemMenu = {
  rotulo: string
  destino: string
}

// Os itens do menu, na ordem: o mesmo nome aparece no rodape.
export const ITENS_MENU: ItemMenu[] = [
  { rotulo: 'Início', destino: ROTA_INICIO },
  { rotulo: 'Evangelho', destino: ROTA_EVANGELHO },
  { rotulo: 'Orações', destino: ROTA_ORACOES },
  { rotulo: 'Lições', destino: ROTA_LICOES },
]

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
