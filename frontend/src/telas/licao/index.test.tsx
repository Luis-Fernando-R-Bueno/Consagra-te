// @vitest-environment jsdom
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { chaveDaAnotacao } from '../../componentes/licoes/anotacaoLicao/useAnotacaoLicao'
import { ROTA_LICAO, rotaDaLicao } from '../../rotas'
import Licao from '.'

function abrir(endereco: string) {
  return render(
    <MemoryRouter initialEntries={[endereco]}>
      <Routes>
        <Route path={ROTA_LICAO} element={<Licao />} />
      </Routes>
    </MemoryRouter>,
  )
}

describe('Licao', () => {
  it('mostra o texto, a oracao do fim, o espaco para escrever e a proxima licao', () => {
    abrir(rotaDaLicao(1))

    expect(screen.getByRole('heading', { level: 1, name: 'O começo do caminho' })).toBeInTheDocument()
    expect(screen.getByText('Lição 1 de 34')).toBeInTheDocument()
    expect(screen.getByRole('complementary', { name: 'Oração: Ave-Maria' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: 'Vinde, Espírito Santo' })).toBeInTheDocument()
    expect(screen.getByRole('textbox', { name: /o que esta lição tocou em você/ })).toHaveAttribute('rows', '5')
    expect(screen.getByRole('link', { name: /Próxima lição/ })).toHaveAttribute('href', rotaDaLicao(2))
    expect(screen.queryByText('Lição anterior')).not.toBeInTheDocument()
    expect(document.title).toBe('Lição 1: O começo do caminho · Consagra-te')
  })

  it('troca de licao pela caixa e pelo link da proxima', () => {
    abrir(rotaDaLicao(1))

    fireEvent.change(screen.getByRole('combobox', { name: 'Escolher a lição' }), { target: { value: '3' } })
    expect(screen.getByRole('heading', { level: 1, name: 'Maria, o caminho mais curto' })).toBeInTheDocument()

    fireEvent.click(screen.getByRole('link', { name: /Lição anterior/ }))
    expect(screen.getByRole('heading', { level: 1, name: 'O que ocupa o coração' })).toBeInTheDocument()
  })

  it('so deixa escolher na caixa as licoes que ja estao no site', () => {
    abrir(rotaDaLicao(3))

    expect(screen.getByRole('option', { name: 'Lição 2 · O que ocupa o coração' })).toBeEnabled()
    expect(screen.getByRole('option', { name: 'Lição 4 · em breve' })).toBeDisabled()
    expect(screen.queryByRole('link', { name: /Próxima lição/ })).not.toBeInTheDocument()
    expect(screen.getByText('4. Em breve')).toBeInTheDocument()
  })

  it('guarda o que a pessoa escreveu, separado por licao', () => {
    abrir(rotaDaLicao(1))
    const campo = screen.getByRole('textbox')

    fireEvent.change(campo, { target: { value: 'Senti paz.' } })
    expect(localStorage.getItem(chaveDaAnotacao(1))).toBe('Senti paz.')

    fireEvent.click(screen.getByRole('link', { name: /Próxima lição/ }))
    expect(screen.getByRole('textbox')).toHaveValue('')

    fireEvent.click(screen.getByRole('link', { name: /Lição anterior/ }))
    expect(screen.getByRole('textbox')).toHaveValue('Senti paz.')
  })

  it('licao que ainda nao esta no site avisa que esta sendo digitada', () => {
    abrir(rotaDaLicao(10))

    expect(screen.getByRole('heading', { level: 1, name: 'Lição 10' })).toBeInTheDocument()
    expect(screen.getByText(/ainda está sendo digitada/)).toBeInTheDocument()
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument()
  })

  it('numero fora das 34 licoes e pagina nao encontrada', () => {
    abrir('/licoes/35')

    expect(screen.getByRole('heading', { level: 1, name: 'Página não encontrada.' })).toBeInTheDocument()
  })
})
