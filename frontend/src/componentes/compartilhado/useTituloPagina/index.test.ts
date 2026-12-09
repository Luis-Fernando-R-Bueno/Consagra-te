import { NOME_DO_SITE, tituloDaAba } from '.'

describe('tituloDaAba', () => {
  it('junta o titulo da tela e o nome do site', () => {
    expect(tituloDaAba('Lição 1')).toBe(`Lição 1 · ${NOME_DO_SITE}`)
  })

  it('sem titulo, fica so o nome do site', () => {
    expect(tituloDaAba()).toBe(NOME_DO_SITE)
  })
})
