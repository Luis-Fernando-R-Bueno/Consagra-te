import {
  ENDERECO_DA_API,
  dataDeHoje,
  dataPorExtenso,
  dividirEstrofes,
  dividirParagrafos,
  dividirVersiculos,
  enderecoDasLeituras,
  extrairLeituras,
} from '.'

// O essencial da resposta da API (https://liturgia.up.railway.app/v2/) num domingo do Advento.
const PRIMEIRA = {
  referencia: 'Is 61,1-2.10-11',
  titulo: 'Leitura do livro do profeta Isaías',
  texto: 'O espírito do Senhor Deus está sobre mim; 2para proclamar o tempo da graça do Senhor.',
}
const SALMO = {
  referencia: 'Sl Lc 1',
  refrao: 'A minha alma se alegra no meu Deus.',
  texto: '– A minha alma engrandece ao Senhor.\n– O Poderoso fez por mim maravilhas.',
}
const SEGUNDA = {
  referencia: '1Ts 5,16-24',
  titulo: 'Leitura da primeira carta de São Paulo aos Tessalonicenses',
  texto: 'Irmãos, 16estai sempre alegres! 17Rezai sem cessar.',
}
const EVANGELHO = {
  referencia: 'Jo 1,6-8.19-28',
  titulo: 'Proclamação do Evangelho de Jesus Cristo segundo João',
  texto: '6Surgiu um homem enviado por Deus; seu nome era João.',
}
const RESPOSTA = {
  data: '13/12/2026',
  liturgia: '3º Domingo do Advento',
  cor: 'Rosa',
  leituras: { primeiraLeitura: [PRIMEIRA], salmo: [SALMO], segundaLeitura: [SEGUNDA], evangelho: [EVANGELHO] },
}

describe('dataDeHoje', () => {
  it('usa o dia no horario de Brasilia, e nao o do aparelho', () => {
    // 02:30 em Greenwich e ainda 23:30 do dia anterior em Brasilia.
    expect(dataDeHoje(new Date('2026-12-11T02:30:00Z'))).toEqual({ dia: 10, mes: 12, ano: 2026 })
    expect(dataDeHoje(new Date('2026-12-11T03:30:00Z'))).toEqual({ dia: 11, mes: 12, ano: 2026 })
  })
})

describe('enderecoDasLeituras', () => {
  it('pede a liturgia do dia', () => {
    expect(enderecoDasLeituras({ dia: 5, mes: 1, ano: 2027 })).toBe(`${ENDERECO_DA_API}?dia=5&mes=1&ano=2027`)
  })
})

describe('dataPorExtenso', () => {
  it('escreve o mes por extenso e deixa como veio o que nao conhece', () => {
    expect(dataPorExtenso('10/12/2026')).toBe('10 de dezembro de 2026')
    expect(dataPorExtenso('01/03/2027')).toBe('1 de março de 2027')
    expect(dataPorExtenso('hoje')).toBe('hoje')
  })
})

describe('extrairLeituras', () => {
  it('le o dia, a liturgia, as duas leituras, o salmo e o Evangelho', () => {
    expect(extrairLeituras(RESPOSTA)).toEqual({
      data: '13 de dezembro de 2026',
      liturgia: '3º Domingo do Advento',
      primeiraLeitura: PRIMEIRA,
      salmo: SALMO,
      segundaLeitura: SEGUNDA,
      evangelho: EVANGELHO,
    })
  })

  it('num dia de semana, sem a segunda leitura, traz so a primeira e o Evangelho', () => {
    const leituras = extrairLeituras({ ...RESPOSTA, leituras: { ...RESPOSTA.leituras, segundaLeitura: [] } })

    expect(leituras?.primeiraLeitura).toEqual(PRIMEIRA)
    expect(leituras?.segundaLeitura).toBeUndefined()
    expect(leituras?.evangelho).toEqual(EVANGELHO)
  })

  it('aceita o salmo sem o refrao e deixa de fora o que vem sem texto', () => {
    const semRefrao = extrairLeituras({ ...RESPOSTA, leituras: { ...RESPOSTA.leituras, salmo: [{ ...SALMO, refrao: '' }] } })
    const semTexto = extrairLeituras({ ...RESPOSTA, leituras: { ...RESPOSTA.leituras, salmo: [{ ...SALMO, texto: '' }] } })

    expect(semRefrao?.salmo).toEqual({ referencia: 'Sl Lc 1', refrao: undefined, texto: SALMO.texto })
    expect(semTexto?.salmo).toBeUndefined()
  })

  it('nao aceita uma resposta sem o Evangelho', () => {
    expect(extrairLeituras(null)).toBeUndefined()
    expect(extrairLeituras('erro')).toBeUndefined()
    expect(extrairLeituras({ ...RESPOSTA, leituras: {} })).toBeUndefined()
    expect(extrairLeituras({ ...RESPOSTA, leituras: { ...RESPOSTA.leituras, evangelho: [] } })).toBeUndefined()
    expect(
      extrairLeituras({ ...RESPOSTA, leituras: { ...RESPOSTA.leituras, evangelho: [{ ...EVANGELHO, texto: ' ' }] } }),
    ).toBeUndefined()
  })
})

describe('dividirParagrafos', () => {
  it('separa os paragrafos nas quebras de linha, sem linhas vazias', () => {
    expect(dividirParagrafos('Primeiro.\n3Segundo.\n\n Terceiro. ')).toEqual(['Primeiro.', '3Segundo.', 'Terceiro.'])
  })
})

describe('dividirEstrofes', () => {
  it('poe uma estrofe por paragrafo, sem o travessao do comeco', () => {
    expect(dividirEstrofes('– Ó meu Deus.\n— Que vossas obras.\nSem travessão.')).toEqual([
      'Ó meu Deus.',
      'Que vossas obras.',
      'Sem travessão.',
    ])
  })
})

describe('dividirVersiculos', () => {
  it('separa os numeros dos versiculos colados na palavra seguinte, tambem no comeco', () => {
    expect(dividirVersiculos('13Eu sou o Senhor: 14“Não temas.')).toEqual([
      { tipo: 'versiculo', valor: '13' },
      { tipo: 'texto', valor: 'Eu sou o Senhor: ' },
      { tipo: 'versiculo', valor: '14' },
      { tipo: 'texto', valor: '“Não temas.' },
    ])
  })

  it('deixa no texto os numeros que nao sao versiculos', () => {
    expect(dividirVersiculos('os 12 apóstolos, 5ª feira, 2º dia, 30.')).toEqual([
      { tipo: 'texto', valor: 'os 12 apóstolos, 5ª feira, 2º dia, 30.' },
    ])
  })
})
