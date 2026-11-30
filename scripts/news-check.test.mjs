// Pruebas mínimas del verificador de noticias: npm test
import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { hiddenRedirects, publishedEntries, readEntries, slugFrom } from './news-data.mjs'
import { buildReport, checkData, classify, isValidHttpsUrl } from './news-check.mjs'

const valid = {
  slug: 'prueba',
  type: 'recurso',
  title: 'Título',
  excerpt: 'Resumen corto.',
  summary: ['Párrafo propio.'],
  relevance: 'Importa.',
  category: 'DGII',
  sourceName: 'Organismo',
  sourceUrl: 'https://example.gov.do/ruta?x=1',
  verifiedAt: '2026-11-17',
}

test('isValidHttpsUrl acepta https absolutas y rechaza el resto', () => {
  assert.equal(isValidHttpsUrl('https://example.gov.do/a%20b.aspx'), true)
  for (const bad of ['https://', 'https://:80', 'https://exa mple.com', 'http://example.com', 'ftp://example.com', '/relativa', 'example.com', '', '   ', undefined, null, 42]) {
    assert.equal(isValidHttpsUrl(bad), false, `debería rechazar ${String(bad)}`)
  }
})

test('checkData exige título de 60 y descripción de 160 caracteres para buscadores', () => {
  const long = { ...valid, title: 'x'.repeat(50), excerpt: 'y'.repeat(161) }
  assert.equal(checkData([long], {}).errors.length, 2)
  assert.deepEqual(checkData([{ ...long, seoTitle: 'Corto', seoDescription: 'Corta.' }], {}).errors, [])
})

test('checkData registra la URL inválida como error sin lanzar excepción', () => {
  const { errors } = checkData([{ ...valid, sourceUrl: 'https://' }], { ley: { url: 'https://' } })
  assert.ok(errors.some(e => e.includes('sourceUrl no es una URL https válida')))
  assert.ok(errors.some(e => e.includes('LAW_SOURCES.ley')))
})

test('buildReport no consulta URL inválidas, no se detiene y mantiene los enlaces válidos', async () => {
  const calls = []
  const realFetch = globalThis.fetch
  globalThis.fetch = async url => {
    calls.push(String(url))
    return { status: 200, url: String(url), body: null }
  }
  try {
    const report = await buildReport(
      [{ ...valid, slug: 'mala', sourceUrl: 'https://' }, { ...valid, slug: 'buena' }],
      { ley: { url: 'https://:80' } },
    )
    assert.equal(report.ok, false)
    assert.equal(report.summary['url-invalida'], 2)
    assert.equal(report.summary.ok, 1)
    assert.deepEqual(calls, ['https://example.gov.do/ruta?x=1'])
    assert.ok(report.data.errors.length >= 2)
    // El informe es serializable (JSON) para el artefacto.
    assert.doesNotThrow(() => JSON.stringify(report))
  } finally {
    globalThis.fetch = realFetch
  }
})

test('classify: 401, 403 y 429 requieren revisión manual (no se marcan como rotos)', () => {
  for (const status of [401, 403, 429]) assert.equal(classify(status), 'revision-manual', `código ${status}`)
})

test('classify: 404 y 410 siguen siendo roto', () => {
  for (const status of [404, 410]) assert.equal(classify(status), 'roto', `código ${status}`)
})

test('classify: 2xx es ok y 5xx es error-servidor', () => {
  for (const status of [200, 204, 299]) assert.equal(classify(status), 'ok', `código ${status}`)
  for (const status of [500, 502, 503, 599]) assert.equal(classify(status), 'error-servidor', `código ${status}`)
})

// Carpeta temporal con un archivo .json por entrada.
function withEntries(files, run) {
  const dir = mkdtempSync(join(tmpdir(), 'noticias-'))
  try {
    for (const [name, content] of Object.entries(files)) writeFileSync(join(dir, name), typeof content === 'string' ? content : JSON.stringify(content))
    return run(dir)
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
}

test('el nombre del archivo es el slug y los borradores no se publican, aunque estén incompletos', () => {
  const { slug, ...data } = valid
  withEntries({
    'una.json': { ...data, publicado: true, slug: 'otro-slug' },
    'borrador.json': { publicado: false },
  }, dir => {
    const published = publishedEntries(readEntries(dir))
    assert.deepEqual(published.map(item => item.slug), ['una'])
    assert.deepEqual(checkData(published, {}).errors, [])
  })
})

test('orden de la web: noticias recientes primero y recursos según «orden»', () => {
  const entry = (slug, extra) => ({ slug, publicado: true, ...extra })
  const sorted = publishedEntries([
    entry('r-sin-orden', { type: 'recurso' }),
    entry('r-vacio', { type: 'recurso', orden: '' }),
    entry('r-2', { type: 'recurso', orden: 2 }),
    entry('vieja', { type: 'noticia', publishedAt: '2026-10-01' }),
    entry('r-1', { type: 'recurso', orden: 1 }),
    entry('nueva', { type: 'noticia', publishedAt: '2026-11-01' }),
  ])
  assert.deepEqual(sorted.map(item => item.slug), ['nueva', 'vieja', 'r-1', 'r-2', 'r-sin-orden', 'r-vacio'])
})

test('readEntries detiene la publicación con JSON roto o «publicado» que no es true ni false', () => {
  withEntries({ 'rota.json': '{' }, dir => assert.throws(() => readEntries(dir), /rota\.json.*JSON/))
  for (const publicado of ['true', 1, undefined]) {
    withEntries({ 'mala.json': { publicado } }, dir => assert.throws(() => readEntries(dir), /true o false/))
  }
})

test('slugFrom limpia tildes y signos y no cambia un slug ya válido', () => {
  assert.equal(slugFrom('Facturación «E»: ¿qué cambia el próximo año?'), 'facturacion-e-que-cambia-el-proximo-ano')
  assert.equal(slugFrom('ley-155-17-marco-prevencion-laft'), 'ley-155-17-marco-prevencion-laft')
  withEntries({ 'Año.json': { publicado: true }, 'ano.json': { publicado: true } }, dir => {
    assert.ok(checkData(readEntries(dir), {}).errors.some(e => e.includes('slug repetido')))
  })
})

// .pages.yml está escrito como JSON (que también es YAML) para poder comprobarlo sin dependencias.
test('el formulario del panel declara todos los campos y admite las noticias actuales', () => {
  const form = JSON.parse(readFileSync(new URL('../.pages.yml', import.meta.url), 'utf8'))
  const fields = new Map(form.content[0].fields.map(field => [field.name, field]))
  for (const { slug, ...entry } of readEntries()) {
    for (const key of Object.keys(entry)) assert.ok(fields.has(key), `${slug}: falta «${key}» en el formulario`)
    for (const [name, field] of fields) {
      const value = entry[name]
      if (field.required) assert.ok(value?.length, `${slug}: el formulario exige «${name}»`)
      if (!value) continue
      if (field.options?.maxlength) assert.ok(value.length <= field.options.maxlength, `${slug}: «${name}» es demasiado largo`)
      if (field.pattern) assert.match(value, new RegExp(field.pattern.regex), `${slug}: «${name}»`)
      if (field.type === 'select') assert.ok(field.options.values.some(option => (option.value ?? option) === value), `${slug}: «${value}» no está en «${name}»`)
      if (field.list) assert.ok(value.length <= field.list.max, `${slug}: demasiados elementos en «${name}»`)
    }
  }
  // El límite del título corto sale de la regla de 60 caracteres de checkData.
  const title = 'x'.repeat(fields.get('seoTitle').options.maxlength)
  assert.deepEqual(checkData([{ ...valid, seoTitle: title }], {}).errors, [])
  assert.equal(checkData([{ ...valid, seoTitle: title + 'x' }], {}).errors.length, 1)
})

test('una noticia oculta redirige a /noticias y nunca tapa una publicada', () => {
  const entry = (slug, publicado) => ({ slug, publicado, type: 'recurso' })
  assert.deepEqual(
    hiddenRedirects([entry('visible', true), entry('oculta', false), entry('visible', false), entry('', false)]),
    ['/noticias/oculta /noticias 302'],
  )
})
