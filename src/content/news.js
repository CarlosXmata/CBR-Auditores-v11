// Centro de Actualizaciones Profesionales.
// Criterio editorial y proceso de publicación: MANTENIMIENTO_NOTICIAS.md.
// Los datos están en src/content/noticias/: un archivo .json por publicación; el nombre del archivo es el slug.
// Los lee scripts/news-data.mjs; el plugin de vite.config.js los comprueba y entrega aquí solo los publicados,
// así que los borradores no llegan a la web ni al JavaScript que descarga el visitante.
//
// Campos de cada publicación:
//   publicado   true se muestra en la web; false es un borrador
//   type        'noticia' (fechada, con publishedAt) o 'recurso' (guía o canal permanente, sin fecha de publicación)
//   title       titular propio, fiel a la fuente
//   excerpt     una frase para listados y metadatos
//   summary     resumen propio (párrafos), sin copiar la fuente
//   relevance   por qué importa a las empresas
//   cbrNote     (opcional) cómo puede orientar CBR, sin prometer resultados
//   category    DGII, TSS, Fiscal, Regulatorio, Prevención LA/FT…
//   sourceName  organismo emisor
//   sourceUrl   enlace oficial a la publicación original
//   publishedAt fecha ISO de la publicación oficial (solo en 'noticia')
//   verifiedAt  fecha ISO de la última verificación manual del enlace y del contenido
//   orden       (solo recursos) posición entre los recursos; sin él van al final

import news from 'virtual:noticias'

export { news }

// Noticias fechadas, de la más reciente a la más antigua.
export const datedNews = () =>
  news.filter(item => item.type === 'noticia').sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))

export const resources = () => news.filter(item => item.type === 'recurso')

const MONTHS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']

// '2026-11-16' -> '16 de noviembre de 2026' (sin depender de la zona horaria del visitante)
export function formatDate(iso) {
  if (!iso) return ''
  const [year, month, day] = iso.split('-').map(Number)
  return `${day} de ${MONTHS[month - 1]} de ${year}`
}

// Retirada temporalmente de la publicación (no se muestra en la web; no la lee ningún componente ni script).
// Ley 30-26: el resumen anterior describía una presentación de la DGII a empresarios de Santiago cuya fuente
// no se pudo verificar. Requiere aprobación de CBR antes de volver a publicarse; si se republica, debe
// presentarse como resumen editorial de CBR, no como publicación de la DGII.
// Fuente normativa oficial verificada (texto de la ley): https://dgii.gov.do/transparencia/baseLegal/Documents/Leyes/30-26.pdf
// La antigua URL del artículo (/noticias/ley-30-26-beneficios-fiscales-formalizacion) redirige con 301 a /noticias (vercel.json).
export const pendientesDeAprobacion = [
  {
    slug: 'ley-30-26-beneficios-fiscales-formalizacion',
    category: 'Fiscal',
    title: 'Ley 30-26: facilidades fiscales, formalización y decisiones empresariales',
    sourceName: 'Dirección General de Impuestos Internos (DGII) — Texto de la Ley 30-26',
    sourceUrl: 'https://dgii.gov.do/transparencia/baseLegal/Documents/Leyes/30-26.pdf',
    estado: 'Pendiente de aprobación de CBR; resumen y fecha sin verificar contra una fuente oficial.',
  },
]
