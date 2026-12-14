import { dataDeHoje, diaDaSemana } from '.'

describe('dataDeHoje', () => {
  it('usa o dia no horario de Brasilia, e nao o do aparelho', () => {
    // 02:30 em Greenwich e ainda 23:30 do dia anterior em Brasilia.
    expect(dataDeHoje(new Date('2026-12-11T02:30:00Z'))).toEqual({ dia: 10, mes: 12, ano: 2026 })
    expect(dataDeHoje(new Date('2026-12-11T03:30:00Z'))).toEqual({ dia: 11, mes: 12, ano: 2026 })
  })
})

describe('diaDaSemana', () => {
  it('vai de 0, no domingo, a 6, no sabado', () => {
    expect(diaDaSemana({ dia: 13, mes: 12, ano: 2026 })).toBe(0)
    expect(diaDaSemana({ dia: 14, mes: 12, ano: 2026 })).toBe(1)
    expect(diaDaSemana({ dia: 19, mes: 12, ano: 2026 })).toBe(6)
  })
})
