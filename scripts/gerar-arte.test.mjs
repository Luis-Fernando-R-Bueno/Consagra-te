// Testes do gerador da arte (npm run test, na raiz, roda com o node --test).
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { ARQUIVOS_DA_ARTE, gerarArte } from './gerar-arte.mjs'

const ler = (relativo) =>
  readFileSync(fileURLToPath(new URL(`../${relativo}`, import.meta.url)), 'utf8').replace(/\r\n/g, '\n')

test('a arte no repositorio e a que o script gera (rode npm run arte depois de mudar o script)', () => {
  const arte = gerarArte()
  for (const [nome, relativo] of Object.entries(ARQUIVOS_DA_ARTE)) {
    assert.equal(ler(relativo), arte[nome], relativo)
  }
})

test('a coroa animada tem as doze estrelas e a parada nao tem animacao', () => {
  const { coroa, coroaParada } = gerarArte()
  assert.equal(coroa.match(/fill="url\(#estrela\)"/g).length, 12)
  assert.equal(coroaParada.match(/fill="url\(#estrela\)"/g).length, 12)
  assert.match(coroa, /<animate/)
  assert.doesNotMatch(coroaParada, /<animate/)
  assert.doesNotMatch(coroa, /<style|<script/)
})
