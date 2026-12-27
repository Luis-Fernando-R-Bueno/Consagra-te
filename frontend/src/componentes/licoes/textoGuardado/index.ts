import { useSyncExternalStore } from 'react'

// O que a pessoa escreve nas licoes (o Diario espiritual e as respostas das Perguntas), guardado so
// neste navegador (localStorage), cada texto na propria chave: o site nao tem conta nem servidor.

// Quem esta mostrando um texto, para ser avisado quando ele muda.
const ouvintes = new Set<() => void>()

// O que esta na tela e nao fica guardado no navegador: o texto so com espacos ou linhas em branco
// (que nao se guarda) e o texto de um navegador que bloqueia o armazenamento (ex.: modo privado).
// Vale so enquanto a pagina estiver aberta.
const soNaTela = new Map<string, string>()

function lerTexto(chave: string): string {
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

function guardarTexto(chave: string, texto: string) {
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
  // Outra aba do site mudou o texto: esta tambem mostra.
  window.addEventListener('storage', avisar)
  return () => {
    ouvintes.delete(avisar)
    window.removeEventListener('storage', avisar)
  }
}

// O texto guardado na chave e a funcao que o troca. A pagina gerada no build traz o espaco vazio,
// porque o texto so existe no navegador da pessoa; ao assumir a pagina, o React comeca igual a ela
// (vazio) e logo troca pelo texto guardado, sem diferenca entre as duas.
function useTextoGuardado(chave: string): [string, (texto: string) => void] {
  const texto = useSyncExternalStore(
    assinar,
    () => lerTexto(chave),
    () => '',
  )

  return [texto, (novo: string) => guardarTexto(chave, novo)]
}

export default useTextoGuardado
