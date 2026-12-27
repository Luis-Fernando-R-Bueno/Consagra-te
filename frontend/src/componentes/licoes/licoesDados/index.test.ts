import { ORACOES } from '../../oracoes/oracoesDados'
import {
  CONTEUDOS_LICOES,
  LICOES,
  LICOES_SEM_DIARIO,
  MEDITES_DAS_LICOES,
  ORACAO_PADRAO_DA_LICAO,
  ORACOES_DAS_LICOES,
  PERGUNTAS_DAS_LICOES,
  TITULOS_LICOES,
  TOTAL_LICOES,
  licaoDoNumero,
  licoesVizinhas,
  meditesDaLicao,
  numeroDoEndereco,
  oracaoDaLicao,
  temDiarioEspiritual,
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

  it('as oracoes citadas pelo id (no texto e no quadro Oracao) existem na tela Oracoes', () => {
    const ids = new Set(ORACOES.map(({ id }) => id))
    const citadas = [
      ...CONTEUDOS_LICOES.flatMap(({ blocos }) =>
        blocos.flatMap((bloco) => (bloco.tipo === 'oracao' ? [bloco.oracao] : [])),
      ),
      ...TITULOS_LICOES.flatMap(({ numero }) => oracaoDaLicao(numero) ?? []),
    ].flatMap((oracao) => ('id' in oracao ? [oracao.id] : []))

    citadas.forEach((id) => expect(ids.has(id)).toBe(true))
  })

  it('a oracao pelo id traz o titulo e o texto da tela Oracoes', () => {
    expect(textoDaOracao({ id: 'ave-maria' }).titulo).toBe('Ave-Maria')
    expect(textoDaOracao({ titulo: 'Jaculatória', paragrafos: ['Texto.'] }).paragrafos).toEqual(['Texto.'])
  })
})

describe('meditesDaLicao', () => {
  const comOsDela = Object.keys(MEDITES_DAS_LICOES).map(Number)

  it('traz o quadro da propria licao', () => {
    expect(meditesDaLicao(1)).toEqual([
      [
        'Salve, Virgem Maria, Santuário da Santíssima Trindade',
        'Salve, Virgem Maria, Paraíso terrestre do novo Adão, Nosso Senhor Jesus Cristo, cuja presença salvou a humanidade',
        'Salve, Virgem Maria, Tesoureira de todas as graças',
      ],
    ])
  })

  it('traz mais de um quadro, iguais ou diferentes, na ordem da apostila', () => {
    const [primeiro, segundo] = meditesDaLicao(3)
    expect(meditesDaLicao(3)).toHaveLength(2)
    expect(segundo).toEqual(primeiro)
    expect(meditesDaLicao(32)[1]).toEqual(meditesDaLicao(32)[0])

    expect(meditesDaLicao(4).map(([saudacao]) => saudacao)).toEqual([
      'Salve, Virgem Maria, Filha de Deus Pai',
      'Salve, Virgem Maria, Tesoureira do Coração de Jesus',
    ])

    expect(meditesDaLicao(11)[0]).toEqual(meditesDaLicao(1)[0])
    expect(meditesDaLicao(19)).toEqual(meditesDaLicao(12))
    expect(meditesDaLicao(20)).toEqual(meditesDaLicao(12))
    expect(meditesDaLicao(23)[1]).toEqual(meditesDaLicao(12)[0])
    expect(meditesDaLicao(27)[1]).toEqual(meditesDaLicao(12)[0])
    expect(meditesDaLicao(31)[1]).toEqual(meditesDaLicao(12)[0])
    expect(meditesDaLicao(33)[0]).toEqual(meditesDaLicao(12)[0])
    expect(meditesDaLicao(11)[1][0]).toBe('Salve, Virgem Maria, Doçura do coração que busca Jesus')
  })

  it('as licoes sem o quadro na apostila nao tem nenhum', () => {
    expect(meditesDaLicao(8)).toEqual([])
    expect(meditesDaLicao(21)).toEqual([])
  })

  it('todas as licoes do sumario tem os quadros delas', () => {
    expect(comOsDela).toEqual(TITULOS_LICOES.map(({ numero }) => numero))
  })

  it('so tem quadros de licoes do sumario, cada um com tres saudacoes diferentes, sem o ":" do fim (o quadro poe)', () => {
    comOsDela.forEach((numero) => {
      expect(numeroDoEndereco(String(numero))).toBe(numero)
      meditesDaLicao(numero).forEach((saudacoes) => {
        expect(new Set(saudacoes).size).toBe(3)
        saudacoes.forEach((saudacao) => expect(saudacao).not.toMatch(/^\s|[\s:;,.]$/))
      })
    })
  })
})

describe('oracaoDaLicao', () => {
  it('a licao tem a oracao dela ou, enquanto nao chega, a padrao', () => {
    TITULOS_LICOES.filter(({ numero }) => !(numero in ORACOES_DAS_LICOES)).forEach(({ numero }) =>
      expect(oracaoDaLicao(numero)).toBe(ORACAO_PADRAO_DA_LICAO),
    )
    expect(textoDaOracao(ORACAO_PADRAO_DA_LICAO).titulo).toBe('Vinde, Espírito Santo')
  })

  it('as licoes sem a Oracao na apostila ficam sem ela', () => {
    expect(oracaoDaLicao(27)).toBeNull()
    expect(oracaoDaLicao(30)).toBeNull()
  })

  it('so tem oracoes de licoes do sumario, cada uma com titulo e texto', () => {
    Object.entries(ORACOES_DAS_LICOES).forEach(([numero, oracao]) => {
      expect(numeroDoEndereco(numero)).toBe(Number(numero))
      if (oracao) {
        const { titulo, paragrafos } = textoDaOracao(oracao)
        expect(titulo.trim()).not.toBe('')
        expect(paragrafos.length).toBeGreaterThan(0)
      }
    })
  })
})

describe('temDiarioEspiritual', () => {
  it('quase todas as licoes tem o Diario espiritual; a 27 e a 30 nao', () => {
    expect(temDiarioEspiritual(1)).toBe(true)
    expect(temDiarioEspiritual(27)).toBe(false)
    expect(temDiarioEspiritual(30)).toBe(false)
    LICOES_SEM_DIARIO.forEach((numero) => expect(numeroDoEndereco(String(numero))).toBe(numero))
  })
})

describe('PERGUNTAS_DAS_LICOES', () => {
  it('so tem licoes do sumario, com perguntas diferentes, linhas de resposta e um quadro Medite que existe', () => {
    Object.entries(PERGUNTAS_DAS_LICOES).forEach(([numero, secao]) => {
      expect(numeroDoEndereco(numero)).toBe(Number(numero))
      if (!secao) {
        throw new Error(`Licao ${numero} sem as Perguntas`)
      }
      const { perguntas, linhas, depoisDoMedite } = secao
      expect(perguntas.length).toBeGreaterThan(0)
      expect(new Set(perguntas).size).toBe(perguntas.length)
      // Pergunta termina com "?"; pedido ("Cite…"), com ponto.
      perguntas.forEach((pergunta) => expect(pergunta).toMatch(/^\S.*[?.]$/))
      expect(linhas).toBeGreaterThan(0)
      expect(depoisDoMedite).toBeGreaterThanOrEqual(1)
      expect(depoisDoMedite).toBeLessThanOrEqual(meditesDaLicao(Number(numero)).length)
    })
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
