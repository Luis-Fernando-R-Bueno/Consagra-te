import { GRUPOS_DE_MISTERIOS, PASSOS_TERCO } from '.'

describe('PASSOS_TERCO', () => {
  it('tem os nove passos, com a ancora de cada um pelo numero', () => {
    expect(PASSOS_TERCO.map(({ id }) => id)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9].map((numero) => `passo-${numero}`))
  })

  it('todo passo tem a oracao inteira, menos o das dezenas, que repete as anteriores e traz os misterios', () => {
    for (const { oracoes, comMisterios } of PASSOS_TERCO) {
      expect(oracoes.length > 0).toBe(!comMisterios)
      oracoes.forEach(({ paragrafos }) => expect(paragrafos.join('')).not.toBe(''))
    }
    expect(PASSOS_TERCO.filter(({ comMisterios }) => comMisterios)).toHaveLength(1)
  })
})

describe('GRUPOS_DE_MISTERIOS', () => {
  it('tem quatro grupos de cinco misterios, sem repetir', () => {
    expect(GRUPOS_DE_MISTERIOS.map(({ misterios }) => misterios.length)).toEqual([5, 5, 5, 5])
    expect(new Set(GRUPOS_DE_MISTERIOS.flatMap(({ misterios }) => misterios)).size).toBe(20)
  })

  it('cada dia da semana tem um grupo, e so um', () => {
    const dias = GRUPOS_DE_MISTERIOS.flatMap(({ diasDaSemana }) => diasDaSemana)

    expect(dias.sort()).toEqual([0, 1, 2, 3, 4, 5, 6])
  })

  it('os dias escritos na pilula sao os mesmos em numero', () => {
    const semana = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado']

    for (const { dias, diasDaSemana } of GRUPOS_DE_MISTERIOS) {
      expect(dias.toLowerCase()).toBe(diasDaSemana.map((dia) => semana[dia]).join(' e '))
    }
  })
})
