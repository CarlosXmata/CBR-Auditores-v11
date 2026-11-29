import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { NEWS_DIR, publishedEntries, readEntries } from './scripts/news-data.mjs'
import { checkData } from './scripts/news-check.mjs'
import { CONTACT_EMAIL, PHONE_DISPLAY, PHONE_E164 } from './src/config/site.js'

// index.html (JSON-LD y noscript) toma el teléfono y el correo de src/config/site.js.
const siteData = () => ({
  name: 'cbr-site-data',
  transformIndexHtml: html => html.replaceAll('{{PHONE_E164}}', PHONE_E164).replaceAll('{{PHONE_DISPLAY}}', PHONE_DISPLAY).replaceAll('{{CONTACT_EMAIL}}', CONTACT_EMAIL),
})

// Entrega a src/content/news.js las noticias publicadas. Si alguna tiene errores, la compilación falla
// y el alojamiento conserva la versión anterior. Los borradores no se comprueban ni se incluyen.
const NEWS_ID = '\0virtual:noticias'
const newsData = () => ({
  name: 'cbr-news-data',
  resolveId: id => (id === 'virtual:noticias' ? NEWS_ID : null),
  load(id) {
    if (id !== NEWS_ID) return null
    const published = publishedEntries(readEntries())
    const { errors } = checkData(published)
    if (errors.length) this.error(`Hay noticias publicadas con errores:\n- ${errors.join('\n- ')}`)
    return `export default ${JSON.stringify(published.map(({ publicado, orden, ...item }) => item))}`
  },
  // En desarrollo: recargar al crear, cambiar o borrar una noticia.
  configureServer(server) {
    server.watcher.on('all', (event, path) => {
      if (!resolve(path).startsWith(resolve(NEWS_DIR))) return
      const mod = server.moduleGraph.getModuleById(NEWS_ID)
      if (mod) server.moduleGraph.invalidateModule(mod)
      server.ws.send({ type: 'full-reload' })
    })
  },
})

export default defineConfig({
  plugins: [react(), siteData(), newsData()],
})
