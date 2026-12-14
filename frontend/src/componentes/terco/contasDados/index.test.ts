import { CENTRO, CONTAS, CRUZ_Y, MEDALHA_Y, NUMEROS, passosEm } from '.'

describe('passosEm', () => {
  it('diz os passos de cada parte do terco', () => {
    expect(passosEm({ x: 200, y: CRUZ_Y })).toEqual([1, 2, 3])
    expect(passosEm({ x: 200, y: 510 })).toEqual([4])
    expect(passosEm({ x: 200, y: 462 })).toEqual([5])
    expect(passosEm({ x: 200, y: 420 })).toEqual([6])
    expect(passosEm(CENTRO)).toEqual([7])
    expect(passosEm({ x: 200, y: MEDALHA_Y })).toEqual([8, 9])
  })

  it('em cima de cada numero, inclui o passo dele', () => {
    for (const { passo, lugares } of NUMEROS) {
      for (const lugar of lugares) {
        expect(passosEm(lugar)).toContain(passo)
      }
    }
  })

  it('a volta inteira, com as contas e o meio, e das dezenas', () => {
    for (const conta of CONTAS.filter(({ y }) => y < MEDALHA_Y)) {
      expect(passosEm(conta)).toEqual([7])
      expect(passosEm({ x: (conta.x + CENTRO.x) / 2, y: (conta.y + CENTRO.y) / 2 })).toEqual([7])
    }
  })

  it('longe do terco, nenhum', () => {
    expect(passosEm({ x: 20, y: 600 })).toEqual([])
  })
})
