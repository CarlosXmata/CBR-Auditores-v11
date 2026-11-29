# Producción — CBR Auditores & Consultores v11 entrega final

## Cambios finales incluidos

### Página de servicios
Se mantiene la versión editorial aprobada con:
- Hero: “Servicios profesionales”
- Título: “Más que asesores, somos su ventaja estratégica”
- Propuesta de valor
- Grilla de 6 servicios
- CTA final “Demos el primer paso”

### Centro de actualizaciones profesionales
Se completa la idea de noticias como un centro de curaduría profesional:
- Noticias reales / fuentes oficiales.
- Resúmenes breves orientados al impacto empresarial.
- Enlace directo a la fuente oficial.
- Frecuencia sugerida: 2 a 4 actualizaciones mensuales.
- Acceso desde footer y desde la sección de inicio.

### Navegación principal
- Inicio
- Servicios
- Nosotros
- Contacto

### Apartados secundarios conservados
- `/noticias`
- `/ley-155-17`
- `/aviso-privacidad`

## Publicación en Cloudflare Pages
- Framework preset: Vite
- Build command: npm run build
- Build output directory: dist
- Root directory: vacío
- NODE_VERSION: 24.11.0

La configuración completa está en `HOSTING_CLOUDFLARE_PAGES.md`.

## Nota
Dominio canónico: `www.cbrauditores.com`. El sitemap se genera en cada build (`scripts/prerender.mjs`).
