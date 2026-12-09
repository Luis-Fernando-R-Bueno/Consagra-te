import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// A porta do Consagra-te e so dele (5190), para nao bater com as de outros projetos abertos no mesmo
// computador (o Divulga usa 5180, e o SC Censo Diario, 5173, a padrao do Vite). Com a porta ocupada,
// o Vite para em vez de pular para a seguinte, e o aviso diz qual e.
const PORTA_DO_SITE = 5190

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: 'localhost',
    port: PORTA_DO_SITE,
    strictPort: true,
  },
  // Testes (Vitest): ficam ao lado do codigo que testam, em src. Os *.test.ts (funcoes puras)
  // rodam no Node; os *.test.tsx (telas e hooks) pedem o navegador simulado no topo do arquivo
  // (`// @vitest-environment jsdom`). src/configuracaoTestes.ts completa o que o jsdom nao tem.
  test: {
    include: ['src/**/*.test.{ts,tsx}'],
    setupFiles: ['src/configuracaoTestes.ts'],
    // describe, it e expect sao globais: os testes nao importam de 'vitest'. No Windows, o
    // terminal pode abrir a pasta como "c:\..." (o do VS Code faz isso), e o import 'vitest'
    // do teste carregava uma segunda copia do Vitest (por "c:" e por "C:"), o que quebrava todos
    // os testes antes de rodar ("Vitest failed to find the current suite"; visto no Divulga).
    globals: true,
  },
})
