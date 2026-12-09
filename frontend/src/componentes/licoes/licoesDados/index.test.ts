import { ORACOES } from '../../oracoes/oracoesDados'
import { LICOES, TOTAL_LICOES, licoesVizinhas, numeroDoEndereco, textoDaOracao } from '.'

describe('LICOES', () => {
  it('cada licao tem um numero unico, de 1 a 34, em ordem', () => {
    const numeros = LICOES.map(({ numero }) => numero)

    expect(new Set(numeros).size).toBe(numeros.length)
    expect([...numeros].sort((a, b) => a - b)).toEqual(numeros)
    numeros.forEach((numero) => {
      expect(numero).toBeGreaterThanOrEqual(1)
      expect(numero).toBeLessThanOrEqual(TOTAL_LICOES)
    })
  })

  it('as oracoes citadas pelo id existem na tela Oracoes', () => {
    const ids = new Set(ORACOES.map(({ id }) => id))
    const citadas = LICOES.flatMap(({ blocos, oracaoFinal }) => [
      ...blocos.flatMap((bloco) => (bloco.tipo === 'oracao' ? [bloco.oracao] : [])),
      oracaoFinal,
    ]).flatMap((oracao) => ('id' in oracao ? [oracao.id] : []))

    citadas.forEach((id) => expect(ids.has(id)).toBe(true))
  })

  it('a oracao pelo id traz o titulo e o texto da tela Oracoes', () => {
    expect(textoDaOracao({ id: 'ave-maria' }).titulo).toBe('Ave-Maria')
    expect(textoDaOracao({ titulo: 'Jaculatória', paragrafos: ['Texto.'] }).paragrafos).toEqual(['Texto.'])
  })
})

describe('numeroDoEndereco', () => {
  it('aceita so numeros de licao', () => {
    expect(numeroDoEndereco('1')).toBe(1)
    expect(numeroDoEndereco('34')).toBe(34)
    expect(numeroDoEndereco('0')).toBeNull()
    expect(numeroDoEndereco('35')).toBeNull()
    expect(numeroDoEndereco('abc')).toBeNull()
    expect(numeroDoEndereco('2.5')).toBeNull()
    expect(numeroDoEndereco(undefined)).toBeNull()
  })
})

describe('licoesVizinhas', () => {
  it('nao tem anterior na primeira nem seguinte na ultima', () => {
    expect(licoesVizinhas(1)).toEqual({ anterior: null, proxima: 2 })
    expect(licoesVizinhas(10)).toEqual({ anterior: 9, proxima: 11 })
    expect(licoesVizinhas(34)).toEqual({ anterior: 33, proxima: null })
  })
})
