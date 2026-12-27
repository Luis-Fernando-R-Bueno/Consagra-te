// @vitest-environment jsdom
import { fireEvent, render, screen } from '@testing-library/react'
import { chaveDaResposta } from './useRespostaPergunta'
import PerguntasLicao from '.'

const PERGUNTAS = ['Primeira pergunta?', 'Segunda pergunta?']

describe('PerguntasLicao', () => {
  it('mostra o titulo e uma caixa de resposta para cada pergunta, na ordem', () => {
    render(<PerguntasLicao licao={13} perguntas={PERGUNTAS} linhas={2} />)

    expect(screen.getByRole('region', { name: 'Perguntas' })).toBeInTheDocument()
    expect(screen.getAllByRole('listitem')).toHaveLength(2)
    expect(screen.getByRole('textbox', { name: 'Primeira pergunta?' })).toHaveAttribute('rows', '2')
    expect(screen.getByRole('textbox', { name: 'Segunda pergunta?' })).toBeInTheDocument()
  })

  it('guarda cada resposta separada, por licao e por pergunta', () => {
    const { unmount } = render(<PerguntasLicao licao={13} perguntas={PERGUNTAS} linhas={2} />)

    fireEvent.change(screen.getByRole('textbox', { name: 'Segunda pergunta?' }), {
      target: { value: 'Minha resposta.' },
    })
    expect(localStorage.getItem(chaveDaResposta(13, 2))).toBe('Minha resposta.')
    expect(localStorage.getItem(chaveDaResposta(13, 1))).toBeNull()

    // Volta quando a licao abre de novo, e nao aparece na mesma pergunta de outra licao.
    unmount()
    const { unmount: fecharDeNovo } = render(<PerguntasLicao licao={13} perguntas={PERGUNTAS} linhas={2} />)
    expect(screen.getByRole('textbox', { name: 'Segunda pergunta?' })).toHaveValue('Minha resposta.')
    fecharDeNovo()
    render(<PerguntasLicao licao={15} perguntas={PERGUNTAS} linhas={2} />)
    expect(screen.getByRole('textbox', { name: 'Segunda pergunta?' })).toHaveValue('')
  })

  it('a chave da resposta tem a licao e o numero da pergunta', () => {
    expect(chaveDaResposta(27, 4)).toBe('consagra-te:pergunta:27:4')
    expect(chaveDaResposta(27, 4)).not.toBe(chaveDaResposta(30, 4))
  })
})
