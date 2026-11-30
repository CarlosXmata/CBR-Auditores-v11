// Lee las noticias de src/content/noticias/: un archivo .json por publicación; su nombre da el slug (la URL).
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

export const NEWS_DIR = fileURLToPath(new URL('../src/content/noticias/', import.meta.url))

// No se sabe cómo nombra el panel los archivos con tildes o signos: el slug se limpia siempre aquí.
// Dos archivos que den el mismo slug hacen fallar la compilación («slug repetido»).
export const slugFrom = name => name.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')

export function readEntries(dir = NEWS_DIR) {
  return readdirSync(dir).filter(file => file.endsWith('.json')).map(file => {
    let data
    try {
      data = JSON.parse(readFileSync(join(dir, file), 'utf8'))
    } catch (error) {
      throw new Error(`${file}: no se puede leer como JSON (${error.message}).`)
    }
    // Un valor como "true" (texto) dejaría la entrada oculta sin aviso: mejor detener la publicación.
    if (typeof data?.publicado !== 'boolean') throw new Error(`${file}: «publicado» debe ser true o false.`)
    return { ...data, slug: slugFrom(file.slice(0, -'.json'.length)) }
  })
}

// Orden de la web: noticias de la más reciente a la más antigua y después los recursos según «orden».
const rank = item => (item.type === 'noticia' ? 0 : 1)
const position = item => (Number.isFinite(item.orden) ? item.orden : Number.MAX_SAFE_INTEGER)

export const publishedEntries = entries => entries
  .filter(item => item.publicado)
  .sort((a, b) => rank(a) - rank(b)
    || (rank(a) === 0 ? String(b.publishedAt).localeCompare(String(a.publishedAt)) : position(a) - position(b))
    || a.slug.localeCompare(b.slug))

// Cloudflare Pages puede seguir sirviendo hasta una semana una página que ya no existe; sus redirecciones
// se aplican siempre. Por eso cada noticia no publicada redirige a /noticias. 302: puede volver a publicarse.
export function hiddenRedirects(entries) {
  const published = new Set(publishedEntries(entries).map(item => item.slug))
  return entries.filter(item => item.slug && !published.has(item.slug)).map(item => `/noticias/${item.slug} /noticias 302`)
}
