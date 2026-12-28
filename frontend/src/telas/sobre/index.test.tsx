// @vitest-environment jsdom
import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { EMAIL_CONTATO } from '../../componentes/compartilhado/contatos'
import { AUTOR, SECOES_SOBRE } from '../../componentes/sobre/sobreDados'
import { ANCORA_MATER_POPULI } from '../../rotas'
import Sobre from '.'

describe('Sobre', () => {
  it('mostra as secoes de texto, quem faz o site e os contatos', () => {
    render(
      <MemoryRouter>
        <Sobre />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { level: 1, name: 'Sobre o site.' })).toBeInTheDocument()
    for (const { titulo } of SECOES_SOBRE) {
      expect(screen.getByRole('heading', { level: 2, name: titulo })).toBeInTheDocument()
    }
    expect(screen.getByRole('heading', { level: 3, name: AUTOR.nome })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Instagram: luisnanddo' })).toHaveAttribute('target', '_blank')
    expect(screen.getByRole('link', { name: `E-mail: ${EMAIL_CONTATO}` })).toHaveAttribute(
      'href',
      `mailto:${EMAIL_CONTATO}`,
    )
    const github = screen.getByRole('link', { name: 'GitHub: Luis-Fernando-R-Bueno' })
    expect(github).toHaveAttribute('href', 'https://github.com/Luis-Fernando-R-Bueno')
    expect(github).toHaveAttribute('target', '_blank')
    expect(document.title).toBe('Sobre o site · Consagra-te')
  })

  it('em De onde vem o conteudo, o quadro sobre a nota Mater Populi fidelis, na ancora do Saiba mais das licoes', () => {
    render(
      <MemoryRouter>
        <Sobre />
      </MemoryRouter>,
    )

    const secao = screen.getByRole('region', { name: 'De onde vem o conteúdo' })
    const quadro = within(secao).getByRole('region', { name: 'Uma palavra sobre os títulos de Nossa Senhora' })
    expect(quadro).toHaveAttribute('id', ANCORA_MATER_POPULI)
    expect(within(quadro).getByText('Mater Populi fidelis', { selector: 'cite' })).toBeInTheDocument()
    expect(quadro).toHaveTextContent('parte do conteúdo atual está desatualizada em relação à nota')
    expect(within(quadro).getByRole('link', { name: 'Leia a nota no site do Vaticano' })).toHaveAttribute(
      'href',
      expect.stringMatching(/^https:\/\/www\.vatican\.va\/.*mater-populi-fidelis_po\.html$/),
    )
    // Logo depois da frase das licoes, que vem da apostila.
    expect(quadro.previousElementSibling).toHaveTextContent('As lições vêm da apostila')
  })
})
