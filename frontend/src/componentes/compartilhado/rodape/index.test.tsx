// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { ROTA_CONSAGRACAO, ROTA_EVANGELHO, ROTA_INICIO, ROTA_LICOES, ROTA_ORACOES, ROTA_SOBRE } from '../../../rotas'
import { EMAIL_CONTATO } from '../contatos'
import Rodape from '.'

describe('Rodape', () => {
  it('tem o Explorar com a parte de dentro e o Saiba mais com a apresentacao', () => {
    render(
      <MemoryRouter>
        <Rodape />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { name: 'Explorar' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Início' })).toHaveAttribute('href', ROTA_INICIO)
    expect(screen.getByRole('link', { name: 'Lições' })).toHaveAttribute('href', ROTA_LICOES)
    expect(screen.getByRole('link', { name: 'Orações' })).toHaveAttribute('href', ROTA_ORACOES)
    expect(screen.getByRole('link', { name: 'Evangelho' })).toHaveAttribute('href', ROTA_EVANGELHO)
    expect(screen.getByRole('heading', { name: 'Saiba mais' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'A consagração' })).toHaveAttribute('href', ROTA_CONSAGRACAO)
    expect(screen.getByRole('link', { name: 'Sobre' })).toHaveAttribute('href', ROTA_SOBRE)
  })

  it('leva ao Instagram em outra aba e ao e-mail', () => {
    render(
      <MemoryRouter>
        <Rodape />
      </MemoryRouter>,
    )

    const instagram = screen.getByRole('link', { name: 'Instagram: luisnanddo' })
    expect(instagram).toHaveAttribute('href', 'https://instagram.com/luisnanddo')
    expect(instagram).toHaveAttribute('target', '_blank')
    expect(screen.getByRole('link', { name: `E-mail: ${EMAIL_CONTATO}` })).toHaveAttribute(
      'href',
      `mailto:${EMAIL_CONTATO}`,
    )
  })

  it('tem, no fim, o botao para a pagina do projeto no GitHub, em outra aba', () => {
    render(
      <MemoryRouter>
        <Rodape />
      </MemoryRouter>,
    )

    const github = screen.getByRole('link', { name: 'Consagra-te no GitHub' })
    expect(github).toHaveAttribute('href', 'https://github.com/Luis-Fernando-R-Bueno/Consagra-te')
    expect(github).toHaveAttribute('target', '_blank')
  })
})
