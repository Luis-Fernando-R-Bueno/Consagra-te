// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import MisteriosTerco from '.'

const pilula = (nome: RegExp) => screen.getByRole('tab', { name: nome })

// So a data e simulada; os relogios continuam os de verdade, para o userEvent.
function abrirNoDia(data: string) {
  vi.useFakeTimers({ toFake: ['Date'], now: new Date(data) })
  render(<MisteriosTerco />)
}

describe('MisteriosTerco', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it.each([
    ['domingo', '2026-12-13', 'Gloriosos'],
    ['segunda', '2026-12-14', 'Gozosos'],
    ['terca', '2026-12-15', 'Dolorosos'],
    ['quarta', '2026-12-16', 'Gloriosos'],
    ['quinta', '2026-12-17', 'Luminosos'],
    ['sexta', '2026-12-18', 'Dolorosos'],
    ['sabado', '2026-12-19', 'Gozosos'],
  ])('%s abre nos misterios do dia', (_dia, data, nome) => {
    abrirNoDia(`${data}T12:00:00-03:00`)

    expect(screen.getByRole('tab', { selected: true })).toHaveTextContent(nome)
    expect(screen.getByRole('tabpanel')).toHaveTextContent(`Mistérios ${nome}`)
  })

  it('cada pilula traz o nome e os dias, e a escolhida mostra so os misterios dela', async () => {
    const pessoa = userEvent.setup()
    abrirNoDia('2026-12-14T12:00:00-03:00')

    expect(screen.getAllByRole('tab').map((aba) => aba.textContent)).toEqual([
      'Gozosos Segunda e sábado',
      'Dolorosos Terça e sexta',
      'Gloriosos Quarta e domingo',
      'Luminosos Quinta',
    ])
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Mistérios Gozosos')

    await pessoa.click(pilula(/Dolorosos/))

    expect(pilula(/Dolorosos/)).toHaveAttribute('aria-selected', 'true')
    expect(pilula(/Gozosos/)).toHaveAttribute('aria-selected', 'false')
    expect(screen.getByRole('tabpanel')).toHaveTextContent('3º Mistério: contemplamos a coroação de espinhos')
    expect(screen.getAllByRole('listitem')).toHaveLength(5)
  })

  it('pelo teclado, as setas dao a volta e o Home e o End vao as pontas', async () => {
    const pessoa = userEvent.setup()
    abrirNoDia('2026-12-14T12:00:00-03:00')

    await pessoa.tab()
    expect(pilula(/Gozosos/)).toHaveFocus()

    await pessoa.keyboard('{ArrowLeft}')
    expect(pilula(/Luminosos/)).toHaveFocus()
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Mistérios Luminosos')

    await pessoa.keyboard('{ArrowRight}')
    expect(pilula(/Gozosos/)).toHaveFocus()

    await pessoa.keyboard('{End}')
    expect(pilula(/Luminosos/)).toHaveFocus()

    await pessoa.keyboard('{Home}')
    expect(pilula(/Gozosos/)).toHaveAttribute('aria-selected', 'true')
  })
})
