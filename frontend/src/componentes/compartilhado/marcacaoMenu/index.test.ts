import { ROTA_INICIO, ROTA_LICOES, ROTA_ORACOES } from '../../../rotas'
import { ITENS_APRESENTACAO, ITENS_DE_DENTRO, estaNaParteDeDentro, marcacaoDoItem } from '.'

describe('itens dos menus', () => {
  it('tem as telas de cada parte, na ordem', () => {
    expect(ITENS_APRESENTACAO.map(({ rotulo }) => rotulo)).toEqual(['Início', 'A consagração', 'Sobre'])
    expect(ITENS_DE_DENTRO.map(({ rotulo }) => rotulo)).toEqual(['Evangelho', 'Orações', 'Lições'])
  })
})

describe('estaNaParteDeDentro', () => {
  it.each(['/evangelho', '/oracoes', '/oracoes/terco', '/licoes', '/licoes/8'])('%s fica na parte de dentro', (rota) => {
    expect(estaNaParteDeDentro(rota)).toBe(true)
  })

  it.each(['/', '/a-consagracao', '/sobre', '/nao-existe'])('%s fica na apresentacao', (rota) => {
    expect(estaNaParteDeDentro(rota)).toBe(false)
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
