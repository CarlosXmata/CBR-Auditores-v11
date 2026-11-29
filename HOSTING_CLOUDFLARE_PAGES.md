# Alojamiento en Cloudflare Pages (plan gratuito)

Guía para publicar CBR Auditores & Consultores en Cloudflare Pages. El sitio es **estático** (React + Vite, prerenderizado por ruta): no usa funciones de servidor ni base de datos. El formulario de contacto sigue usando FormSubmit desde el navegador.

> **Estado (29/11/2026):** publicada. `https://www.cbrauditores.com` funciona sobre Cloudflare Pages. El proyecto de Vercel sigue publicando una copia en su dirección `.vercel.app` hasta que se apague (paso 7 de `LISTA_PUBLICACION.md`); `vercel.json` se conserva mientras tanto.

## 1. Archivos de este repositorio que Cloudflare lee

| Archivo | Para qué sirve |
| --- | --- |
| `public/_redirects` | Redirección 301 de la antigua URL de Ley 30-26 a `/noticias`. |
| `public/_headers` | Cabeceras de seguridad, caché de `/assets/*` y `X-Robots-Tag: noindex` en las direcciones `*.pages.dev`. |
| `vercel.json` | Lo usa solo la copia de Vercel mientras siga activa. |

Vite copia todo `public/` a `dist/`, así que `_headers` y `_redirects` quedan en la raíz de `dist/` (comprobado en el build).

## 2. Equivalencias con Vercel

| Función | Vercel (`vercel.json`) | Cloudflare Pages |
| --- | --- | --- |
| URLs limpias (`/servicios` sirve `servicios.html`) | `cleanUrls: true` | Comportamiento por defecto de Pages: sirve `servicios.html` en `/servicios` y redirige `/servicios.html` a `/servicios`. |
| Sin barra final | `trailingSlash: false` | Comprobar en la vista previa (apartado 6). |
| Redirección 301 de Ley 30-26 | `redirects` | `public/_redirects` |
| Cabeceras de seguridad | `headers` `/(.*)` | `public/_headers` `/*` |
| Caché de `/assets/*` (un año, inmutable) | `headers` `/assets/(.*)` | `public/_headers` `/assets/*` |
| Página 404 con estado 404 | Rutas desconocidas reciben `404.html` | Pages sirve `404.html` en la raíz con estado 404 cuando existe y no hay `index.html` de respaldo para SPA que lo reemplace (el proyecto tiene `404.html`). |
| `cbrauditores.com` -> `www.cbrauditores.com` | Regla por host en `vercel.json` | **No va en Pages.** Redirección de dominio en Squarespace (apartado 5). |
| Vistas previas sin indexar | Automático | `X-Robots-Tag: noindex` en `*.pages.dev` desde `_headers`. |

Rutas prerenderizadas (12 más `404.html`): `/`, `/servicios`, `/quienes-somos`, `/ley-155-17`, `/noticias`, `/contacto`, `/aviso-privacidad` y cinco artículos en `/noticias/<slug>`.

## 3. Crear el proyecto en Cloudflare Pages

Requisitos: cuenta de Cloudflare (plan gratuito) y acceso de administración al repositorio `CarlosXmata/CBR-Auditores-v11`.

1. Entrar en el panel de Cloudflare -> **Workers & Pages** -> **Create application**. La pantalla propone Workers; abajo, pulsar **Continue to Pages** (Cloudflare lo llama flujo antiguo, *legacy*) y elegir **Import an existing Git repository** (visto el 28/11/2026).
2. Pulsar **Connect GitHub** y conceder acceso **solo** al repositorio `CBR-Auditores-v11` (**Only select repositories**; la opción marcada por defecto es **All repositories**). La aplicación se instala en la cuenta de GitHub propietaria del repositorio y pide lectura y escritura sobre él. Cloudflare solo muestra las instalaciones a las que tiene acceso la cuenta de GitHub que quedó vinculada (aparece como «GitHub user» en esa pantalla): si no es la propietaria, esa cuenta necesita ser colaboradora del repositorio y aceptar la invitación.
3. Seleccionar el repositorio y pulsar **Begin setup**.
4. Configurar:

   | Campo | Valor |
   | --- | --- |
   | Project name | `cbr-auditores-v11` (creado el 28/11/2026; dirección `cbr-auditores-v11.pages.dev`) |
   | Production branch | `main` |
   | Framework preset | `Vite` (o `None`) |
   | Build command | `npm run build` |
   | Build output directory | `dist` |
   | Root directory | vacío |

5. En **Environment variables (advanced)** añadir, para Production y Preview:
   - `NODE_VERSION` = `24.11.0` (**no usar `22`**: el build falla, ver apartado 4). Para cambiarlo después: **Settings** -> **Variables and secrets**, una vez con el selector en **Production** y otra en **Preview**; luego **Deployments** -> menú `⋯` -> **Retry deployment**.
6. Pulsar **Save and Deploy**. El primer despliegue construye la rama `main`.
7. Cada rama distinta de `main` que se suba genera una **vista previa** (Preview deployment) en una dirección `.pages.dev` propia.

---

## 4. Variables y dependencias

- No hay variables secretas ni funciones de servidor. Solo `NODE_VERSION`.
- **Versión de Node: `24.11.0`.** Vite 8 (con `@vitejs/plugin-react` 6) requiere Node `^20.19.0` o `>=22.12.0`, pero cumplirlo no basta. El 28/11/2026, con `NODE_VERSION=22` (Node 22.23.4, npm 10.9.9), `npm clean-install` falló: `Missing: @emnapi/core@2.0.0-beta.2 from lock file` (y `@emnapi/runtime`). Con `24.11.0` el build y el despliegue terminaron bien. En local se había probado con Node 24.11.0 y npm 11.6.1. El registro de Cloudflare siguió mostrando `npm@10.9.9` en la detección inicial, así que no está confirmado qué versión de npm instaló; además avisa que Node 24.11.0 está en mantenimiento. Antes de cambiar de versión, probarlo en una vista previa.
- El build tiene tres pasos, todos dentro de `npm run build` (no hay que escribirlos en Cloudflare):
  1. `vite build`: la web para el navegador, en `dist/`.
  2. `vite build --ssr src/entry-server.jsx --outDir dist-server`: una versión de la web que se ejecuta en Node solo durante el build, en `dist-server/`.
  3. `node scripts/prerender.mjs`: usa `dist-server/` para escribir en `dist/` un HTML por ruta con el contenido de la página ya dibujado (React lo hidrata en el navegador) y sus metadatos, más `404.html` y `sitemap.xml`.
- Cloudflare publica solo `dist/`. `dist-server/` es intermedio y no se publica (Vite 8 también copia ahí `public/`; no afecta).
- Comprobado el 20/11/2026 con Vite 8.3.8 y Node 24.11: build y pruebas sin errores, y el HTML de cada ruta es idéntico al que genera Vite 5 salvo los nombres con hash de `assets/`.
- La migración a Cloudflare no añadió dependencias. Después se actualizó la cadena de compilación (Vite 5 -> 8 y `@vitejs/plugin-react` 4 -> 6, ver «Seguridad de dependencias»).

## 4.1 Seguridad de dependencias

**Actualización 20/11/2026:** `npm audit` ya no informa de ninguna vulnerabilidad (con `picomatch` 4.0.7). Se conserva la nota original como historial:

Tras actualizar a Vite 8, `npm audit` informaba de una advertencia de severidad alta sobre `picomatch` (ReDoS, GHSA-fc5q-39xc-vjpf). No existe versión corregida (`picomatch` 4.0.7 es la última y está afectada). Es una dependencia **solo de compilación** que usa Vite para sus patrones internos; no llega al sitio publicado y no recibe patrones de usuarios. No se fuerza ninguna «corrección» (la sugerida por `npm audit fix --force` sería bajar a Vite 6.2.7, que reintroduce otras vulnerabilidades). Revisar de nuevo con `npm audit` cuando salga una versión corregida de `picomatch`.

## 5. Dominio personalizado (hecho; pasos para repetirlo o revertirlo)

**Decisión (28/11/2026): el DNS se queda en Squarespace.** No se cambian los servidores de nombres, no se crea la zona en Cloudflare y **DNSSEC se mantiene activado**. Motivo: el dominio tiene correo en Google, y así sus registros no se tocan. Según la [documentación de Pages](https://developers.cloudflare.com/pages/configuration/custom-domains/), un subdominio (`www`) se conecta con un CNAME en un DNS externo; el dominio raíz como dominio de Pages sí exigiría la zona en Cloudflare, por eso solo se redirige.

Si más adelante se quisiera mover el DNS a Cloudflare: antes habría que desactivar DNSSEC en Squarespace, esperar a que desaparezca el registro DS y copiar todos los registros, incluidos los del correo.

1. **Copia de los registros:** hecha el 28/11/2026 (`COPIA_DNS_cbrauditores_2026-11-28.md`, local, sin commit). MX, SPF y DKIM no se modifican.
2. En el proyecto de Pages -> **Custom domains** -> añadir `www.cbrauditores.com` con DNS externo (CNAME). **Este paso va antes que el CNAME**: un CNAME hacia Pages sin el dominio asociado al proyecto responde con error 522.
3. En Squarespace (DNS del dominio), dejar `www` como CNAME hacia `cbr-auditores-v11.pages.dev`. El `www` anterior pertenecía al bloque «Opciones predeterminadas de Squarespace» (cuatro A, CNAME `www` y HTTPS), que se eliminó entero; el CNAME nuevo se creó en «Registros personalizados» y los registros del correo se conservaron.
4. Esperar a que Pages muestre el dominio como activo y emita el certificado TLS.
5. **Redirección del dominio raíz** en Squarespace, según [Forwarding a domain](https://support.squarespace.com/hc/en-us/articles/214767107-Forwarding-a-domain): sección **Sitio web**, reglas de redirección; subdominio `@`; destino `www.cbrauditores.com` sin protocolo; **301**; conservar rutas. Squarespace crea sus propios registros A en `@`; nunca quitar los MX ni TXT. Comprobado el 29/11/2026: `http://` y `https://cbrauditores.com` responden 301 a `http://www…`, y de ahí otro 301 lleva a `https://www…`. No se añade ninguna regla por host en `_redirects`. No pulsar «Agregar ajustes predeterminados» ni «Actualizar registros de DNS».
6. Ejecutar la lista de comprobación del apartado 6 con `HOST` = `www.cbrauditores.com` y probar el correo `@cbrauditores.com`.
7. **Reversión:** borrar la regla de redirección y el CNAME `www` nuevo, restaurar los registros web de la copia y quitar el dominio personalizado del proyecto de Pages. Vercel sigue publicando en su dirección `.vercel.app` hasta que se apague (paso 7 de `LISTA_PUBLICACION.md`).

Los límites del plan gratuito (builds por mes, número y tamaño de archivos) deben consultarse en la documentación de Cloudflare; este proyecto genera pocos archivos pequeños.

## 6. Lista de comprobación de la vista previa

Sustituir `HOST` por la dirección de la vista previa (o `www.cbrauditores.com` al final). Estado esperado entre paréntesis.

```bash
# Rutas principales (200)
for r in "" servicios quienes-somos ley-155-17 noticias contacto aviso-privacidad \
  noticias/dgii-acompanamiento-facturacion-electronica-sin-multas \
  noticias/dgii-facturas-electronicas-tipo-e-grandes-locales-medianos \
  noticias/seguimiento-obligaciones-tss-empleadores \
  noticias/prensa-regulatoria-superintendencia-bancos-rd \
  noticias/ley-155-17-marco-prevencion-laft; do
  printf "/%s -> " "$r"; curl -s -o /dev/null -w "%{http_code}\n" "https://HOST/$r"; done

# Redirección de Ley 30-26 (301, Location: /noticias)
curl -sI https://HOST/noticias/ley-30-26-beneficios-fiscales-formalizacion | grep -iE "^HTTP|^location"

# Contenido prerenderizado: el HTML ya trae el texto de la página, no solo el contenedor vacío (debe imprimir 1 o más)
curl -s https://HOST/servicios | grep -c "Outsourcing Estratégico"

# Solo con el dominio real: el dominio raíz redirige a www conservando la ruta (301 a http://www.cbrauditores.com/servicios, que redirige a https)
curl -sI https://cbrauditores.com/servicios | grep -iE "^HTTP|^location"

# Ruta inexistente (404 con el HTML de 404.html)
curl -s -o /dev/null -w "%{http_code}\n" https://HOST/ruta-que-no-existe
curl -s https://HOST/ruta-que-no-existe | grep -o "<title>[^<]*"   # Página no encontrada | CBR Auditores & Consultores

# URLs limpias: /servicios.html debe redirigir a /servicios; /servicios/ no debe romper
curl -sI https://HOST/servicios.html | grep -iE "^HTTP|^location"
curl -sI https://HOST/servicios/    | grep -iE "^HTTP|^location"

# Cabeceras de seguridad
curl -sI https://HOST/ | grep -iE "x-content-type-options|referrer-policy|x-frame-options|permissions-policy"

# Caché inmutable de /assets (sustituir por un archivo real de dist/assets)
curl -sI https://HOST/assets/<archivo-con-hash>.css | grep -i cache-control   # public, max-age=31536000, immutable

# Solo en *.pages.dev: noindex. En www.cbrauditores.com NO debe aparecer.
curl -sI https://HOST/ | grep -i x-robots-tag

# SEO: canonical y og:url deben apuntar a https://www.cbrauditores.com
curl -s https://HOST/servicios | grep -oE '<link rel="canonical"[^>]*>|<meta property="og:url"[^>]*>'
curl -s https://HOST/robots.txt
curl -s https://HOST/sitemap.xml | head -5
```

Comprobación visual (escritorio y móvil): Inicio, Servicios, Contacto y Noticias; botones de WhatsApp e Instagram; el formulario **no** se envía en las pruebas técnicas (los mensajes llegan al correo real; enviar solo con autorización).

## 7. Qué no cambia

Diseño, textos, noticias, teléfono `+1 (849) 254-4460`, formulario de contacto (FormSubmit) y política de privacidad no se tocan en esta migración. La verificación semanal de noticias sigue ejecutándose en GitHub Actions, independiente del alojamiento.
