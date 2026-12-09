import { ORACOES } from '.'

describe('ORACOES', () => {
  it('cada oracao tem um id unico, que serve de ancora no endereco', () => {
    const ids = ORACOES.map(({ id }) => id)

    expect(new Set(ids).size).toBe(ids.length)
    ids.forEach((id) => expect(id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/))
  })

  it('cada oracao tem titulo, descricao e texto, e termina com Amem', () => {
    for (const { titulo, descricao, paragrafos } of ORACOES) {
      expect(titulo.trim()).not.toBe('')
      expect(descricao.trim()).not.toBe('')
      expect(paragrafos.length).toBeGreaterThan(0)
      expect(paragrafos.at(-1)).toMatch(/Amém\.$/)
    }
  })
})
