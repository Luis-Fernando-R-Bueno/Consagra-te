// @vitest-environment jsdom
import { act, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { NUMEROS } from '../contasDados'
import CaminhoTerco from '.'

const desenho = () => screen.getByRole('img', { name: /Desenho de um terço/ })
const lupa = () => desenho().querySelector('.desenho-terco__lupa')

// O jsdom nao mede nada: o desenho ocupa 400 x 650 na tela, uma unidade por pixel.
function abrirDesenho() {
  render(<CaminhoTerco />, { wrapper: MemoryRouter })
  vi.spyOn(desenho(), 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 400, 650))
}

// O PointerEvent do jsdom nao aceita o pointerType no fireEvent de todas as versoes: vai por fora.
function ponteiro(elemento: Element, tipo: string, dados: { pointerType: string; clientX?: number; clientY?: number }) {
  const evento = new MouseEvent(tipo, { bubbles: true, ...dados })
  Object.defineProperty(evento, 'pointerType', { value: dados.pointerType })
  fireEvent(elemento, evento)
}

describe('CaminhoTerco', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('tem as contas de um terco de verdade (53 Ave-Marias e 6 Pai-Nossos) e os nove numeros', () => {
    abrirDesenho()

    expect(desenho().querySelectorAll('.contas-terco__conta')).toHaveLength(53)
    expect(desenho().querySelectorAll('.contas-terco__conta-grande')).toHaveLength(6)
    expect(NUMEROS.map(({ passo }) => passo)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9])
    expect(lupa()).not.toBeInTheDocument()
  })

  it('o 5 se divide nas tres contas pequenas, e o 7, nas cinco contas grandes que abrem as dezenas', () => {
    const lugares = Object.fromEntries(NUMEROS.map(({ passo, lugares: onde }) => [passo, onde.length]))

    expect(lugares).toEqual({ 1: 1, 2: 1, 3: 1, 4: 1, 5: 3, 6: 1, 7: 5, 8: 1, 9: 1 })
  })

  it('com o mouse, a lupa abre embaixo dele e os numeros vao para o lugar; ao sair, voltam', () => {
    abrirDesenho()

    ponteiro(desenho(), 'pointermove', { pointerType: 'mouse', clientX: 200, clientY: 510 })
    act(() => vi.advanceTimersByTime(3000))

    expect(lupa()).toHaveAttribute('transform', 'translate(200 510) scale(1)')
    expect(desenho().style.getPropertyValue('--no-lugar')).toBe('1')

    ponteiro(desenho(), 'pointerleave', { pointerType: 'mouse' })
    act(() => vi.advanceTimersByTime(3000))

    expect(lupa()).toHaveAttribute('opacity', '0')
    expect(desenho().style.getPropertyValue('--no-lugar')).toBe('0')
  })

  it('no toque, a lupa fica onde a pessoa tocou ate um toque fora do desenho', () => {
    abrirDesenho()

    ponteiro(desenho(), 'pointerup', { pointerType: 'touch', clientX: 200, clientY: 340 })
    ponteiro(desenho(), 'pointerleave', { pointerType: 'touch' })
    act(() => vi.advanceTimersByTime(3000))
    expect(lupa()).toHaveAttribute('opacity', '1')

    ponteiro(document.body, 'pointerdown', { pointerType: 'touch' })
    act(() => vi.advanceTimersByTime(3000))
    expect(lupa()).toHaveAttribute('opacity', '0')
  })

  it('os passos embaixo da lupa acendem na lista e tem o nome embaixo do desenho ate ela fechar', () => {
    abrirDesenho()
    const acesos = () => [...document.querySelectorAll('.caminho-terco__passo--na-lupa')].map((passo) => passo.textContent)
    const nomes = () => [...document.querySelectorAll('.desenho-terco__nomes li')].map((nome) => nome.textContent)
    const daCruz = ['1Ofereça o terço', '2Faça o sinal da cruz', '3Reze o Creio']

    ponteiro(desenho(), 'pointermove', { pointerType: 'mouse', clientX: 200, clientY: 572 })
    expect(acesos()).toEqual(daCruz)
    expect(nomes()).toEqual(daCruz)

    ponteiro(desenho(), 'pointermove', { pointerType: 'mouse', clientX: 200, clientY: 462 })
    expect(acesos()).toEqual(['5Reze três Ave-Marias'])

    ponteiro(desenho(), 'pointerleave', { pointerType: 'mouse' })
    expect(acesos()).toEqual([])
    expect(nomes()).toEqual([])
  })

  it('no toque, a lupa nao desce alem dos bracos da cruz, para nao cobrir os nomes', () => {
    abrirDesenho()

    ponteiro(desenho(), 'pointerup', { pointerType: 'touch', clientX: 200, clientY: 630 })
    act(() => vi.advanceTimersByTime(3000))

    expect(lupa()).toHaveAttribute('transform', 'translate(200 572) scale(1)')
  })

  it('com "menos movimento", a lupa aparece ja na primeira vez, sem deslizar', () => {
    vi.spyOn(window, 'matchMedia').mockReturnValue({ matches: true } as MediaQueryList)
    abrirDesenho()

    // O primeiro quadro chega antes de o React por a lupa na pagina, como no navegador.
    act(() => {
      ponteiro(desenho(), 'pointermove', { pointerType: 'mouse', clientX: 200, clientY: 510 })
      vi.advanceTimersByTime(20)
    })
    act(() => vi.advanceTimersByTime(20))

    expect(lupa()).toHaveAttribute('opacity', '1')
    vi.mocked(window.matchMedia).mockRestore()
  })
})
