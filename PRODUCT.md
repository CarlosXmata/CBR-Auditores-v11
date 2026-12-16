# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

CBR Auditores & Consultores atiende a cuatro perfiles con el mismo peso; la web no prioriza uno sobre otro:

- **Empresas medianas**: gerentes generales y directores financieros (CFO) que evalúan una firma externa de auditoría, contabilidad o impuestos.
- **Sujetos Obligados por la Ley 155-17**: oficiales de cumplimiento de entidades obligadas por la ley contra el lavado de activos y el financiamiento del terrorismo.
- **PYMEs y emprendedores**: dueños de negocios pequeños que necesitan tener al día la contabilidad, la DGII y la TSS.
- **Profesionales independientes**: personas físicas con obligaciones fiscales y sin estructura de empresa.

Todos visitan la web para decidir si confían en la firma lo suficiente como para pedir una reunión.

## Product Purpose

La web corporativa de una firma de auditoría, contabilidad, impuestos y consultoría financiera de República Dominicana. Su trabajo es generar confianza y convertirla en contacto: una solicitud de consulta por formulario, WhatsApp, teléfono o correo.

El éxito se mide en consultas cualificadas de los cuatro perfiles.

La web debe transmitir:

- autoridad profesional;
- confianza institucional;
- experiencia financiera;
- independencia y rigor;
- elegancia y sobriedad;
- cercanía empresarial.

## Positioning

Lo que distingue a CBR, confirmado por el responsable del proyecto:

- **Especialización en la Ley 155-17**: el cumplimiento en prevención de lavado de activos es una línea fuerte de la firma.
- **Trato directo con los socios**: el cliente trabaja con quien firma, no con un junior.
- **Servicio integral**: auditoría, contabilidad, impuestos y consultoría en una sola firma.
- **Rigor y trazabilidad**: el trabajo se apoya en evidencia y en fuentes oficiales, y el criterio técnico es demostrable.

## Operating Context

- **Entorno regulatorio dominicano**: DGII, TSS, Ministerio de Trabajo, Superintendencia de Bancos y Ley 155-17.
- **Canales de primer contacto**: WhatsApp, que es habitual en República Dominicana, además de formulario, teléfono y correo.
- **Centro de Actualizaciones Profesionales** (`/noticias`):
  - publica resúmenes breves de normas y avisos oficiales, cada uno con fecha, categoría, fuente oficial y enlace directo a esa fuente;
  - se actualiza de 2 a 4 veces al mes;
  - el criterio editorial está en `MANTENIMIENTO_NOTICIAS.md`: no se copian artículos completos, solo se resume y se enlaza.
- **Aprobación**: la clienta aprueba el contenido. Ningún texto aprobado se reescribe sin su autorización.

## Capabilities and Constraints

- **Stack**: SPA en React 18 + Vite.
  - Interfaz en `src/App.jsx`, estilos en `src/styles.css`, noticias en `src/content/news.js` y metadatos por ruta en `src/seo.js`.
  - Router propio por `pathname`.
  - La salida de build va a `dist`. La web se aloja en Cloudflare Pages desde el 29/11/2026 (ver `LISTA_PUBLICACION.md` y `HOSTING_CLOUDFLARE_PAGES.md`). Vercel conserva una copia hasta que se apague.
- **Dominio oficial**: `cbrauditores.com`.
  - Registrado en Squarespace, donde **se queda el DNS** (decisión del 28/11/2026): `www` es un CNAME hacia Cloudflare Pages y no se cambiaron los servidores de nombres.
  - El correo del dominio está configurado en Google (MX, SPF y DKIM, 28/11/2026). Esos registros no se tocan. DNSSEC se mantiene activado.
  - **Confirmado (15/12/2026)**: el correo público es `info@cbrauditores.com`, que también recibe el formulario (FormSubmit). Antes se usaba `info.cbrauditores@gmail.com` (20/11/2026).
  - Dominio canónico: `www.cbrauditores.com`. El `sitemap.xml` y el HTML con metadatos de cada ruta se generan en cada build. `cbrauditores.com` llega a `www` mediante la redirección de dominio de Squarespace.
- **Navegación principal aprobada**: Inicio, Servicios, Nosotros y Contacto.
  - No se modifica sin autorización.
  - La Ley 155-17, Noticias y el Aviso de privacidad son apartados secundarios: se llega a ellos desde el pie de página y desde enlaces internos.
- **Rutas**: `/`, `/servicios`, `/quienes-somos`, `/contacto`, `/noticias`, `/noticias/<slug>`, `/ley-155-17`, `/aviso-privacidad`.
- **Servicios**: seis líneas editoriales aprobadas por la clienta. Sus textos se conservan literalmente, sin reescribirlos.
  - Outsourcing Estratégico
  - Auditoría y Aseguramiento
  - Estrategia y Cumplimiento Fiscal
  - Consultoría Financiera Corporativa
  - Estrategia y Valoración de Negocios
  - Soluciones Contables Especializadas
- **Formularios**: el formulario de contacto funciona con FormSubmit. El boletín está retirado temporalmente (no existía una suscripción real); en su lugar hay un enlace al Centro de Actualizaciones. El primer envío exige confirmarlo desde el correo de destino.
- **Contacto vigente**:
  - teléfono y WhatsApp: +1 (849) 254-4460;
  - Instagram: @cbrauditores;
  - correo: `info@cbrauditores.com`.
- **Idioma**: español de República Dominicana (`es-DO`).

## Brand Commitments

- **Nombre**: "CBR Auditores & Consultores".
- **Logo**: se usa el archivo original existente, `src/assets/cbr-logo.png`, sin redibujarlo ni alterarlo.
- **Trato al visitante**: siempre de **usted**, en todo el sitio.
- **Llamado a la acción principal**: uno solo, con el mismo texto en todo el sitio.
- **Dirección visual vigente**: «Azul corporativo». El detalle está en `DESIGN.md`.

## Evidence on Hand

**Confirmado y disponible:**

- el logo original;
- el dominio `cbrauditores.com`;
- los textos de los seis servicios (`src/App.jsx`);
- las noticias, cada una con su fuente oficial enlazada;
- teléfono, WhatsApp e Instagram;
- el JSON-LD `ProfessionalService` de `index.html`.

**Sin confirmar. No se inventa, no se rellena con contenido comercial provisional y no se presenta como real:**

- fotografías reales de socios o empleados;
- nombres y cargos de los socios;
- RNC e inscripción en el ICPARD;
- dirección física y horario;
- sectores empresariales atendidos;
- clientes, testimonios y casos de éxito;
- dirección de correo profesional definitiva.

El diseño puede prever un lugar para cada uno de estos elementos en una iteración futura, pero ese espacio no se publica vacío ni con texto de relleno.

## Product Principles

1. **La confianza se demuestra, no se declara**: con fuentes oficiales y, cuando estén confirmadas, con personas y credenciales reales. Nunca con métricas decorativas ni con estados simulados.
2. **Se vende criterio profesional, no software**: la firma es el producto, y la web debe sentirse como un documento profesional, no como una aplicación.
3. **Ningún perfil queda relegado**: los cuatro tipos de cliente encuentran su camino, y la Ley 155-17 gana protagonismo sin tocar la navegación aprobada.
4. **Hay que facilitar el contacto sin cargar la decisión**: un solo llamado a la acción coherente, y canales que no se repitan en la misma vista.
5. **El contenido aprobado es intocable**: el diseño transforma la forma, no las afirmaciones.

## Accessibility & Inclusion

- **Objetivo**: WCAG 2.1 AA, pendiente de confirmar. Incluye contraste AA en el texto de lectura y foco visible en todos los controles.
- **Movimiento**: respetar `prefers-reduced-motion`.
- **Móvil**: es un contexto principal, porque el contacto llega a menudo por WhatsApp. Esto es una inferencia y está pendiente de confirmar.
