// Testes do gerador da arte (npm run test, na raiz, roda com o node --test).
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { ALTURA_DA_PREVIA, ARQUIVOS_DA_ARTE, LARGURA_DA_PREVIA, gerarArte } from './gerar-arte.mjs'

const lerBytes = (relativo) => readFileSync(fileURLToPath(new URL(`../${relativo}`, import.meta.url)))
const ler = (relativo) => lerBytes(relativo).toString('utf8').replace(/\r\n/g, '\n')

// A largura e a altura de um PNG, do cabecalho dele.
const medidas = (png) => [png.readUInt32BE(16), png.readUInt32BE(20)]

test('a arte no repositorio e a que o script gera (rode npm run arte depois de mudar o script)', () => {
  const arte = gerarArte()
  for (const [nome, relativo] of Object.entries(ARQUIVOS_DA_ARTE)) {
    if (relativo.endsWith('.png')) {
      assert.ok(lerBytes(relativo).equals(arte[nome]), relativo)
    } else {
      assert.equal(ler(relativo), arte[nome], relativo)
    }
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

test('a previa de link tem o tamanho e o endereco que o index.html diz, e cabe no WhatsApp', () => {
  const html = ler('frontend/index.html')
  const previa = lerBytes(ARQUIVOS_DA_ARTE.previa)
  assert.deepEqual(medidas(previa), [LARGURA_DA_PREVIA, ALTURA_DA_PREVIA])
  assert.match(html, /property="og:image" content="https:\/\/consagrate\.vercel\.app\/previa\.png"/)
  assert.ok(html.includes(`property="og:image:width" content="${LARGURA_DA_PREVIA}"`))
  assert.ok(html.includes(`property="og:image:height" content="${ALTURA_DA_PREVIA}"`))
  assert.ok(previa.length < 300 * 1024, 'o WhatsApp pode nao mostrar imagens pesadas')
})

test('os icones do manifesto e o do iPhone existem, no tamanho que o arquivo diz', () => {
  const { icons } = JSON.parse(ler('frontend/public/manifest.webmanifest'))
  assert.equal(icons.length, 3)
  for (const { src, sizes } of icons) {
    assert.equal(medidas(lerBytes(`frontend/public${src}`)).join('x'), sizes, src)
  }
  assert.ok(ler('frontend/index.html').includes('rel="apple-touch-icon" href="/icones/apple-touch-icon.png"'))
  assert.deepEqual(medidas(lerBytes(ARQUIVOS_DA_ARTE.iconeApple)), [180, 180])
})
