import { ORACOES } from '../../oracoes/oracoesDados'
import {
  CONTEUDOS_LICOES,
  LICOES,
  TITULOS_LICOES,
  TOTAL_LICOES,
  licaoDoNumero,
  licoesVizinhas,
  numeroDoEndereco,
  textoDaOracao,
} from '.'

describe('TITULOS_LICOES', () => {
  it('tem as 34 licoes da apostila, de 1 a 34, em ordem, cada uma com titulo', () => {
    expect(TITULOS_LICOES.map(({ numero }) => numero)).toEqual(
      Array.from({ length: TOTAL_LICOES }, (_, indice) => indice + 1),
    )
    for (const { titulo, subtitulo } of TITULOS_LICOES) {
      expect(titulo.trim()).not.toBe('')
      if (subtitulo !== undefined) {
        expect(subtitulo.trim()).not.toBe('')
      }
    }
  })

  it('cada titulo e unico (as licoes do mesmo tema tem o capitulo no titulo)', () => {
    const titulos = TITULOS_LICOES.map(({ titulo }) => titulo)

    expect(new Set(titulos).size).toBe(titulos.length)
  })

  it('separa o tema do capitulo com o travessao, e nao com o hifen', () => {
    for (const { titulo } of TITULOS_LICOES) {
      expect(titulo).not.toMatch(/ - /)
      if (titulo.includes('Capítulo')) {
        expect(titulo).toMatch(/ — Capítulo [IVX]+$/)
      }
    }
  })
})

describe('CONTEUDOS_LICOES', () => {
  it('cada texto e de uma licao do sumario, um por licao, em ordem', () => {
    const numeros = CONTEUDOS_LICOES.map(({ numero }) => numero)

    expect(new Set(numeros).size).toBe(numeros.length)
    expect([...numeros].sort((a, b) => a - b)).toEqual(numeros)
    numeros.forEach((numero) => {
      expect(numero).toBeGreaterThanOrEqual(1)
      expect(numero).toBeLessThanOrEqual(TOTAL_LICOES)
    })
  })

  it('as oracoes citadas pelo id existem na tela Oracoes', () => {
    const ids = new Set(ORACOES.map(({ id }) => id))
    const citadas = CONTEUDOS_LICOES.flatMap(({ blocos, oracaoFinal }) => [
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

describe('licaoDoNumero', () => {
  it('traz o titulo, o subtitulo e, quando ja esta no site, o texto', () => {
    expect(LICOES).toHaveLength(TOTAL_LICOES)
    expect(licaoDoNumero(3)).toMatchObject({
      titulo: 'Princípios da verdadeira devoção',
      subtitulo: 'Primeiro Deus quis servir-se de Maria na encarnação',
    })
    expect(licaoDoNumero(1).conteudo?.numero).toBe(1)
    expect(licaoDoNumero(10).conteudo).toBeUndefined()
  })

  it('numero fora das licoes e erro', () => {
    expect(() => licaoDoNumero(0)).toThrow()
    expect(() => licaoDoNumero(35)).toThrow()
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
