import { useSyncExternalStore } from 'react'

// Chave no navegador da anotacao de cada licao.
export function chaveDaAnotacao(numero: number): string {
  return `consagra-te:anotacao:${numero}`
}

// Quem esta mostrando uma anotacao, para ser avisado quando ela muda.
const ouvintes = new Set<() => void>()

// O que esta na tela e nao fica guardado no navegador: o texto so com espacos ou linhas em branco
// (que nao se guarda) e o texto de um navegador que bloqueia o armazenamento (ex.: modo privado).
// Vale so enquanto a pagina estiver aberta.
const soNaTela = new Map<string, string>()

function lerAnotacao(chave: string): string {
  const naTela = soNaTela.get(chave)
  if (naTela !== undefined) {
    return naTela
  }
  try {
    return localStorage.getItem(chave) ?? ''
  } catch {
    return ''
  }
}

function guardarAnotacao(chave: string, texto: string) {
  soNaTela.delete(chave)
  try {
    if (texto.trim()) {
      localStorage.setItem(chave, texto)
    } else {
      localStorage.removeItem(chave)
      if (texto) {
        soNaTela.set(chave, texto)
      }
    }
  } catch {
    soNaTela.set(chave, texto)
  }
  ouvintes.forEach((avisar) => avisar())
}

function assinar(avisar: () => void) {
  ouvintes.add(avisar)
  // Outra aba do site mudou a anotacao: esta tambem mostra.
  window.addEventListener('storage', avisar)
  return () => {
    ouvintes.delete(avisar)
    window.removeEventListener('storage', avisar)
  }
}

// O que a pessoa escreveu na licao, guardado so neste navegador (localStorage): o site nao tem conta
// nem servidor. A pagina gerada no build (ver "Site aberto a buscadores e IAs" em
// docs/decisoes.md) traz o espaco vazio, porque o texto so existe no navegador da pessoa; ao
// assumir a pagina, o React comeca igual a ela (vazio) e logo troca pelo texto guardado, sem
// diferenca entre as duas.
function useAnotacaoLicao(numero: number): [string, (texto: string) => void] {
  const chave = chaveDaAnotacao(numero)
  const texto = useSyncExternalStore(
    assinar,
    () => lerAnotacao(chave),
    () => '',
  )

  return [texto, (novo: string) => guardarAnotacao(chave, novo)]
}

export default useAnotacaoLicao
