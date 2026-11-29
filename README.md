# CBR Auditores & Consultores — Web Corporativa

Sitio web corporativo desarrollado con React + Vite para CBR Auditores & Consultores.

## Ejecutar localmente

```bash
npm install
npm run dev
```

## Compilar para producción

```bash
npm run build
```

El build ejecuta `vite build` y después `scripts/prerender.mjs`, que genera un `index.html`
por ruta con su título, descripción, canonical y Open Graph (visibles para WhatsApp, LinkedIn,
Facebook y otros rastreadores que no ejecutan JavaScript): las 7 páginas principales, una ficha por
noticia publicada de `src/content/noticias/`, un `404.html` y el `sitemap.xml`. Los textos SEO de cada página se
editan en `src/seo.js`; las noticias, en `src/content/noticias/`.

Contenido y datos: los datos de contacto viven en `src/config/site.js` (una sola fuente), los textos
institucionales en `src/App.jsx` y las noticias en `src/content/noticias/` (un archivo por publicación).

## Centro de Actualizaciones

```bash
npm run news:check   # verifica datos y enlaces oficiales; informe en news-report/
npm run news:feeds   # lista candidatos desde los RSS oficiales (no publica nada)
```

El procedimiento editorial está en `MANTENIMIENTO_NOTICIAS.md`. GitHub Actions ejecuta la verificación
cada lunes (`.github/workflows/news-check.yml`) sin modificar contenido ni desplegar.

Dominio oficial y canónico: `https://www.cbrauditores.com` (el dominio sin `www` redirige a él).

La carpeta de salida es:

```bash
dist
```

## Publicación

Cloudflare Pages publica cada cambio de `main`. Comando `npm run build`, carpeta `dist` y `NODE_VERSION=24.11.0`. Los detalles están en `HOSTING_CLOUDFLARE_PAGES.md`.

## Secciones

- Inicio
- Servicios
- Nosotros
- Contacto
- Centro de actualizaciones profesionales
- Ley 155-17
- Aviso de privacidad
