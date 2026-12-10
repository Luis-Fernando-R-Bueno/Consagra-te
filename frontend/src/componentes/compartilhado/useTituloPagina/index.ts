import { useLayoutEffect } from 'react'

export const NOME_DO_SITE = 'Consagra-te'

// O titulo de cada tela (a pagina inicial fica so com o nome do site). Fica aqui, e nao em cada
// tela, porque as paginas geradas no build (src/paginas.ts) usam os mesmos titulos.
export const TITULOS_DAS_TELAS = {
  licoes: 'Lições',
  oracoes: 'Orações',
  quemSomos: 'Quem somos',
  naoEncontrada: 'Página não encontrada',
} as const

export function tituloDaLicao(numero: number, titulo: string): string {
  return `Lição ${numero}: ${titulo}`
}

// O titulo da aba no formato "Lição 1 · Consagra-te"; sem titulo, so o nome do site.
export function tituloDaAba(titulo?: string): string {
  return titulo ? `${titulo} · ${NOME_DO_SITE}` : NOME_DO_SITE
}

// Troca o titulo da aba para a tela atual, antes de a tela ser desenhada (useLayoutEffect), para a
// aba mudar junto com o que aparece na pagina.
function useTituloPagina(titulo?: string) {
  useLayoutEffect(() => {
    document.title = tituloDaAba(titulo)
  }, [titulo])
}

export default useTituloPagina
