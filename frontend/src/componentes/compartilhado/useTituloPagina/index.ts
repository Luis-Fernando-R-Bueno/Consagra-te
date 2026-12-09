import { useLayoutEffect } from 'react'

export const NOME_DO_SITE = 'Consagra-te'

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
