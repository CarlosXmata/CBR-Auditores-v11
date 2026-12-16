# Lista de publicación

**Estado (29/11/2026): la web está publicada en https://www.cbrauditores.com, alojada en Cloudflare Pages.** Lo marcado está hecho; lo demás sigue pendiente. Ningún paso pide inventar datos: si Google pregunta algo que la clienta no ha confirmado (dirección, horario, zonas que atiende), se deja en blanco.

Cuando esta lista no sabe con certeza el nombre exacto de un botón o de un menú, lo dice. En ese caso, buscar la opción en la ayuda de cada servicio. Los detalles técnicos están en `HOSTING_CLOUDFLARE_PAGES.md`.

## Cómo quedó

- El dominio `cbrauditores.com` está registrado y su DNS **sigue en Squarespace**. No se cambiaron los servidores de nombres y **DNSSEC sigue activado**.
- `www` es un CNAME hacia `cbr-auditores-v11.pages.dev`. `cbrauditores.com` redirige a `www` con una redirección de dominio de Squarespace.
- El dominio **tiene correo con Google**. Squarespace avisa de que Google Workspace administra el dominio y de que los cambios pueden afectar su funcionamiento.
- El correo público de la web es info@cbrauditores.com, y a él llegan los mensajes del formulario. Antes de publicar este cambio, FormSubmit debe haber activado esa dirección (ver «Pendiente de comprobar»). Hasta entonces se usaba info.cbrauditores@gmail.com.
- Cada cambio que llega a `main` en GitHub se publica en Cloudflare **y** en Vercel. Las demás ramas generan vistas previas. No enviar el formulario desde una copia de prueba: los mensajes llegan al correo real.
- Proyecto de Cloudflare Pages: `cbr-auditores-v11`, comando `npm run build`, carpeta `dist` y `NODE_VERSION` = `24.11.0`. **No usar `22`: la compilación falla.**

### Registros DNS que no se deben editar ni borrar

| Tipo | Nombre | Valor | Para qué |
| --- | --- | --- | --- |
| MX | `@` | `smtp.google.com`, prioridad 1 | Correo |
| TXT | `@` | `v=spf1 include:_spf.google.com ~all` | Correo |
| TXT | `google._domainkey` | Clave larga que empieza por `v=DKIM1` | Correo |
| TXT | `@` | El que empieza por `google-site-verification=` | Search Console |
| CNAME | `www` | `cbr-auditores-v11.pages.dev` | Web |
| A | `@` (cuatro) | Los del bloque «Redirección de URL de Squarespace» | Redirección a `www` |

**No pulsar en Squarespace «Agregar ajustes predeterminados» ni «Actualizar registros de DNS»:** pueden volver a poner los registros antiguos.

**Para dar marcha atrás en la web:** borrar la regla de redirección y el CNAME `www` y volver a poner los registros web de la copia hecha antes del cambio (`COPIA_DNS_cbrauditores_2026-11-28.md`, archivo local fuera del repositorio; no borrarla). No se ha probado. Los registros del correo no se tocan.

## Hecho

- [x] Cambios aprobados unidos a `main` y compilación correcta en Cloudflare Pages.
- [x] `www.cbrauditores.com` activo en Cloudflare Pages, con certificado.
- [x] CNAME `www` y redirección permanente (301) de `cbrauditores.com` conservando la ruta.
- [x] Comprobado el 29/11/2026: las 12 páginas del sitemap responden 200; una dirección inventada responde 404 con la página propia; la antigua dirección de la Ley 30-26 redirige a `/noticias`; están las cabeceras de seguridad y la caché de `/assets`; `*.pages.dev` lleva `noindex` y `www` no. `http://` y `https://` sin `www` terminan en `https://www` tras dos saltos.
- [x] Registros MX y SPF presentes y DKIM igual a la copia (DNS público, 29/11/2026). El envío y la recepción de correo del dominio se probaron después de conectar la web, antes de añadir el TXT de Search Console.
- [x] El formulario entregó los mensajes de prueba en info.cbrauditores@gmail.com, el correo anterior. Durante las pruebas, la web mostró error en envíos que sí llegaron (causa sin identificar). Desde el 29/11/2026 espera 30 s y, si no puede confirmar, avisa de que la solicitud quizá llegó y ofrece WhatsApp o correo.
- [x] Las dos webs antiguas redirigen a la actual (29/11/2026): `cbr-consultores.vercel.app` conserva la ruta y `cbr-auditores-web.vercel.app` lleva a Inicio.

## Pendiente de comprobar

- [ ] Probar en un teléfono con datos móviles: menú y botón de WhatsApp (debe abrir una conversación con +1 (849) 254-4460).
- [ ] Formulario: confirmar que el mensaje llega como tabla con nombre, correo, teléfono, servicio y mensaje, y revisar también la carpeta de spam.
- [ ] **Correo nuevo `info@cbrauditores.com` (recibido el 15/12/2026):** el 16/12 se envió a esa dirección la solicitud de activación de FormSubmit. Falta confirmar que llegó el correo y pulsar su enlace. Después: probar un envío real del formulario, publicar el cambio, cambiar el destinatario del aviso de fallos de Cloudflare y revisar dónde más aparece el correo anterior (Instagram, Perfil de Empresa en Google, Search Console).
- [ ] Revisar durante unos días el correo anterior (`info.cbrauditores@gmail.com`), por si alguien escribe a esa dirección.

## 6. Darse a conocer

### Google Search Console

- [x] Propiedad de tipo **Dominio** `cbrauditores.com` verificada por DNS (29/11/2026).
- [x] Sitemap `https://www.cbrauditores.com/sitemap.xml` enviado: estado «Correcto», 12 páginas.
- [x] Indexación de la portada solicitada. Ese día todavía no estaba en Google.
- [ ] En unos días, comprobar que la portada está indexada (sin volver a solicitarlo) y buscar `site:cbrauditores.com`.
- [ ] Revisar la lista de usuarios de la propiedad: figura un sitemap enviado en 2015, así que el dominio ya se había usado en Search Console.

### Bing Webmaster Tools

- [x] Sitio importado desde Search Console (29/11/2026). Bing queda con acceso de solo lectura a Search Console para revalidar el sitio y actualizar sitemaps.
- [x] Sitemap nuevo enviado; ese día figuraba «Processing». El de 2015 sigue en la lista y no se tocó.
- [ ] En unos días, comprobar que el sitemap nuevo figura como «Success» y buscar la firma en Bing. Bing avisa de que sus datos pueden tardar hasta 48 horas en verse.

### Enlaces propios

- [ ] Poner `https://www.cbrauditores.com` en el perfil de Instagram de la firma.
- [ ] Decidir qué hacer con el blog antiguo `cbr-audit.blogspot.com`, que aún aparecía en Bing.

### Perfil de Empresa en Google

Es lo que más ayuda a aparecer en búsquedas como «auditores en Santo Domingo» y en Google Maps. Lo hace la clienta, o alguien con ella al lado, porque Google verifica que el negocio es suyo.

- [x] **Comprobado el 20/11/2026:** al buscar «CBR Auditores & Consultores» en Google Maps no aparece ningún perfil.
- [ ] **Antes de crear el perfil, volver a buscar en Google Maps** por si alguien lo creó mientras tanto. Si aparece uno que no es de la firma, no crear otro: reclamarlo desde el propio perfil (opción para reclamar o solicitar acceso a la empresa).
- [ ] Si sigue sin existir, crearlo en business.google.com con la cuenta de Google de la firma.
- [ ] Nombre: «CBR Auditores & Consultores», tal cual, sin palabras añadidas.
- [ ] Categoría principal: la que más se acerque a «Auditor» o «Contable» de las que ofrece Google.
- [ ] Cuando pregunte si los clientes visitan un local, responder **No**. Así el perfil es de «zona de servicio» y no muestra dirección.
- [ ] Zonas de servicio: solo las que la clienta confirme que atiende. Si no está confirmado, poner «República Dominicana».
- [ ] Teléfono: +1 (849) 254-4460. Sitio web: `https://www.cbrauditores.com`.
- [ ] Horario: dejarlo en blanco hasta que la clienta lo confirme.
- [ ] Verificar el perfil por el método que ofrezca Google (llamada, SMS, correo o vídeo). Puede tardar varios días.
- [ ] Usar el mismo logo de la web como foto de perfil. No subir fotos del equipo hasta que la clienta las apruebe.

### Estadísticas sin cookies

Cloudflare Web Analytics cuenta visitas y páginas vistas sin cookies, así que no hace falta el aviso de cookies.

- [ ] Activarlas para el proyecto de la web en Cloudflare. Suelen estar en la sección de métricas del proyecto de Pages. **No he podido verificar la ruta exacta**: si no aparecen ahí, buscar «Web Analytics» en el panel de Cloudflare.
- [ ] Al día siguiente, comprobar que aparecen visitas.

Límite: estas estadísticas no cuentan cuántas personas pulsan WhatsApp ni cuántas envían el formulario. Mientras tanto, contar a mano los mensajes que llegan por cada vía. Medirlo más adelante requiere un cambio pequeño en la web y una herramienta que cuente «eventos».

## 7. Apagar la copia de Vercel

El proyecto de Vercel `cbr-auditores-v11` (equipo `polenzconsultingweb`) sigue publicando cada cambio de `main` en su dirección `.vercel.app`. Esa copia no está en `cbrauditores.com`, pero Google podría encontrarla.

**No borrar los proyectos de Vercel de las dos webs antiguas** (repositorios `CBR-Consultores` y `CBR-auditores-web`): las redirecciones viven en ellos.

- [ ] Cuando las comprobaciones pendientes estén hechas, en Vercel → proyecto `cbr-auditores-v11` → **Settings** → **Git**, desconectar el repositorio para que deje de publicar.
- [ ] Una o dos semanas después, si todo sigue bien, borrar ese proyecto en **Settings** → **General** → **Delete Project**.

## Última revisión, unos días después

- [ ] Abrir `https://www.cbrauditores.com` en un teléfono y en una computadora: Inicio, Servicios, Nosotros, Contacto, Ley 155-17 y una noticia.
