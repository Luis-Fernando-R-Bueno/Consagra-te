// @vitest-environment jsdom
import { act, screen } from '@testing-library/react'
import { StrictMode } from 'react'
import { hydrateRoot, type Root } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { chaveDaAnotacao } from './componentes/licoes/anotacaoLicao/useAnotacaoLicao'
import { desenharPagina } from './entradaServidor'

// Todo navegador de verdade tem os dois; o jsdom nao. Sem o IntersectionObserver, os cartoes da
// pagina inicial ja comecariam visiveis no navegador simulado e nao no HTML gerado; sem o
// ResizeObserver, a rolagem suave (Lenis) da pagina inicial nao abre.
class ObservadorParado {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return []
  }
}

const raizesAbertas: Root[] = []

beforeEach(() => {
  vi.stubGlobal('IntersectionObserver', ObservadorParado)
  vi.stubGlobal('ResizeObserver', ObservadorParado)
  // A tela do Evangelho busca as leituras na API ao abrir; aqui a busca nunca termina, e a tela fica
  // no "Buscando", como no HTML gerado.
  vi.stubGlobal('fetch', () => new Promise(() => {}))
})

afterEach(() => {
  raizesAbertas.splice(0).forEach((raiz) => act(() => raiz.unmount()))
  document.body.innerHTML = ''
  vi.unstubAllGlobals()
})

// Faz o que o site publicado faz: o HTML gerado no build dentro do #root e o React assumindo a
// pagina (hydrate). Devolve as diferencas que o React achou entre o HTML e o que ele desenharia.
async function assumirPagina(rota: string): Promise<string[]> {
  const conteudo = desenharPagina(rota)
  window.history.replaceState(null, '', rota)
  const elemento = document.createElement('div')
  elemento.id = 'root'
  elemento.innerHTML = conteudo
  document.body.append(elemento)

  const diferencas: string[] = []
  const console_error = vi.spyOn(console, 'error').mockImplementation((...partes: unknown[]) => {
    const mensagem = partes.map(String).join(' ')
    if (/hydrat|didn't match|did not match/i.test(mensagem)) {
      diferencas.push(mensagem)
    }
  })

  await act(async () => {
    raizesAbertas.push(
      hydrateRoot(
        elemento,
        <StrictMode>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </StrictMode>,
        { onRecoverableError: (erro) => diferencas.push(String(erro)) },
      ),
    )
  })
  console_error.mockRestore()

  return diferencas
}

describe('desenharPagina', () => {
  it('escreve no HTML o titulo e o texto da licao', () => {
    const html = desenharPagina('/licoes/1')

    expect(html).toContain('Maria no desígnio de Deus')
    expect(html).toContain('Toda consagração começa com um sim pequeno')
    expect(html).toContain('O que senti')
  })

  it('escreve o texto de todas as oracoes, tambem das fechadas, para quem nao roda JavaScript', () => {
    const html = desenharPagina('/oracoes')

    expect(html).toContain('Santo Anjo do Senhor, meu zeloso guardador')
    expect(html).toContain('Ó meu Jesus, perdoai-nos')
  })

  it('escreve a tela do Evangelho buscando as leituras, porque elas so chegam no navegador', () => {
    expect(desenharPagina('/evangelho')).toContain('Buscando as leituras de hoje')
  })

  it('desenha a pagina nao encontrada para um endereco que nao existe', () => {
    expect(desenharPagina('/404')).toContain('Página <em>não encontrada.</em>')
  })
})

describe('React assumindo a pagina gerada no build', () => {
  it.each(['/', '/a-consagracao', '/licoes', '/licoes/1', '/licoes/15', '/oracoes', '/evangelho', '/quem-somos'])(
    '%s: o HTML e o React desenham igual',
    async (rota) => {
      expect(await assumirPagina(rota)).toEqual([])
    },
  )

  it('o O que senti guardado no navegador aparece depois de o React assumir a pagina', async () => {
    localStorage.setItem(chaveDaAnotacao(1), 'Senti uma paz grande.')

    expect(await assumirPagina('/licoes/1')).toEqual([])
    expect(screen.getByRole('textbox', { name: /Escreva em poucas linhas/ })).toHaveValue('Senti uma paz grande.')
  })
})
