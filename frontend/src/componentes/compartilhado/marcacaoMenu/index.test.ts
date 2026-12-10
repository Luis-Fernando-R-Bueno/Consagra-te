import { ROTA_INICIO, ROTA_LICOES, ROTA_ORACOES } from '../../../rotas'
import { ITENS_MENU, marcacaoDoItem } from '.'

describe('ITENS_MENU', () => {
  it('tem as telas na ordem do menu', () => {
    expect(ITENS_MENU.map(({ rotulo }) => rotulo)).toEqual(['Início', 'Evangelho', 'Orações', 'Lições'])
  })
})

describe('marcacaoDoItem', () => {
  it('marca o item da propria tela como a pagina atual', () => {
    expect(marcacaoDoItem(ROTA_ORACOES, ROTA_ORACOES)).toEqual({ atual: true, ariaCurrent: 'page' })
  })

  it('marca o item tambem nas subpaginas dele', () => {
    expect(marcacaoDoItem(ROTA_LICOES, `${ROTA_LICOES}/1`)).toEqual({ atual: true, ariaCurrent: 'true' })
  })

  it('o inicio so fica marcado na propria tela', () => {
    expect(marcacaoDoItem(ROTA_INICIO, ROTA_INICIO).atual).toBe(true)
    expect(marcacaoDoItem(ROTA_INICIO, ROTA_ORACOES)).toEqual({ atual: false, ariaCurrent: undefined })
  })

  it('nao confunde telas com o comeco do nome parecido', () => {
    expect(marcacaoDoItem(ROTA_LICOES, `${ROTA_LICOES}-extra`).atual).toBe(false)
  })
})
