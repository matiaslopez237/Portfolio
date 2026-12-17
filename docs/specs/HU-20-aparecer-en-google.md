# HU-20: Aparecer en Google con el dominio propio

**Historia:** Como dueño del estudio, quiero que mi página aparezca en Google cuando alguien busca "Hefesto Webs" o mi nombre, para que los clientes me encuentren sin pasar por Instagram.
**Estado de la spec:** Aprobada

## Objetivo
Cuando el dominio propio esté activo, dejar el sitio listo para que Google lo encuentre y lo indexe:
1. **El sitio se sirve desde el dominio nuevo** (archivo `CNAME` + configuración de GitHub Pages).
2. **Todas las direcciones del sitio apuntan al dominio nuevo:** `canonical`, Open Graph, datos estructurados y `sitemap.xml`.
3. **`robots.txt`** en la raíz, con la línea del sitemap (ahora sí funciona, porque el sitio queda en la raíz del dominio).
4. **Verificación de Google Search Console** y envío del sitemap.

## Reglas
- **RN-20.1 (dominio):** el dominio oficial es `hefestowebs.com` (elegido por Matias). Los otros comprados (`.info`, `.store`, `.org`) no son oficiales; si IONOS lo permite sin costo, redirigen al `.com`.
- **RN-20.2 (no romper):** Formspree (action y campos), PostHog, WhatsApp y todo lo verificado en HU-05 a HU-08 sigue en verde. No cambian textos, precios ni proyectos.
- **RN-20.3 (una sola dirección):** el sitio tiene una sola dirección "oficial" (la del dominio nuevo). La de `github.io` solo redirige; GitHub Pages lo hace solo al configurar el dominio.
- **RN-20.4 (cuentas de Matias):** el DNS en el registrador, la configuración de GitHub Pages (Settings → Pages), Search Console y el perfil de Google Business los hace **Matias**. Claude solo prepara el código y las instrucciones. Nada se publica sin su OK (push incluido).
- **RN-20.5 (sin promesas):** no se promete posición en Google ni plazos. Aparecer buscando "Hefesto Webs" es la meta; para búsquedas genéricas no hay garantía.
- **RN-20.6 (orden):** el cambio de direcciones se publica **después** de que el dominio ya responda con HTTPS. Si se publica antes, las direcciones apuntan a un sitio que todavía no existe.

## Casos límite
- **El dominio todavía no está activo:** no se toca `index.html`. Se prepara todo, pero se aplica recién cuando Matias confirme que abre con HTTPS.
- **Subdominio `www`:** decidido: versión oficial **sin www**; `www.hefestowebs.com` redirige a `hefestowebs.com` (GitHub Pages lo hace solo con los registros DNS correctos). No se sirven las dos.
- **Imagen para compartir:** `og:image` también pasa al dominio nuevo; si no, las vistas previas de WhatsApp pueden mostrar la dirección vieja.
- **Verificación por DNS vs. etiqueta:** decidido: propiedad "Dominio" por **DNS** (registro TXT en IONOS), que cubre `www` y `http/https` y no toca el código. Si Matias prefiere la etiqueta HTML, va en el `<head>` y se agrega un chequeo.

## Criterios de aceptación
| CA | Dado / cuando / entonces | Se verifica con |
| --- | --- | --- |
| CA-20.1 | Dado el repo, entonces existe `CNAME` con exactamente `hefestowebs.com` | `npm run check` |
| CA-20.2 | Dado `index.html`, entonces `canonical`, `og:url`, `og:image`, `twitter:image` y todas las `url`/`image` del JSON-LD usan el dominio nuevo y ninguna apunta a la dirección vieja del portfolio (`github.io/Portfolio`; el link al proyecto Bacssa en `github.io/Bacssa` es de otro sitio y se queda) | `npm run check` |
| CA-20.3 | Dado `sitemap.xml`, entonces su `<loc>` es la raíz del dominio nuevo y la fecha `lastmod` es la del cambio | `npm run check` |
| CA-20.4 | Dado `robots.txt`, entonces permite rastrear todo y tiene `Sitemap: https://hefestowebs.com/sitemap.xml` | `npm run check` |
| CA-20.5 | Dado `index.html`, entonces siguen el `action` de Formspree, los campos `nombre`, `contacto` y `proyecto` y el snippet de PostHog | `npm run check` |
| CA-20.6 | Dado el dominio ya activo, cuando abro `https://hefestowebs.com/`, entonces carga con HTTPS y `http://` y `www` redirigen a esa única dirección | Checklist |
| CA-20.7 | Dado Search Console, entonces la propiedad está verificada y el sitemap figura como enviado sin errores | Checklist |
| CA-20.8 | Dado Inspección de URL, entonces la página principal figura como "En Google" tras solicitar la indexación | Checklist |
| CA-20.9 | Dada una búsqueda de "Hefesto Webs" en Google, entonces la página aparece (puede tardar días o semanas) | Checklist |

## Checklist (lo firma Matias)
- [x] CA-20.6: HTTPS activo y una sola dirección — firmado: Matias, 2026-12-17
- [x] CA-20.7: Search Console verificado y sitemap enviado — firmado: Matias, 2026-12-17 (sitemap `https://hefestowebs.com/sitemap.xml` en "Correcto", 1 página descubierta; queda una fila vieja con error de un envío equivocado, sin efecto)
- [x] CA-20.8: Indexación solicitada y aceptada — firmado: Matias, 2026-12-17 (solicitud enviada; falta que Google indexe)
- [ ] CA-20.9: Aparece al buscar "Hefesto Webs" — firmado:

## Pasos de Matias (no los hace Claude)
1. Cuando el registrador entregue el dominio, cargar los registros DNS que indica GitHub Pages (los pasa Claude al momento, con la guía vigente).
2. En el repo: Settings → Pages → Custom domain → poner el dominio y activar **Enforce HTTPS** cuando esté disponible.
3. Avisar a Claude que el dominio abre con HTTPS; recién ahí se aplica el cambio de direcciones.
4. Dar de alta el dominio en Search Console, enviar el sitemap y pedir indexación de la página principal.
5. Opcional, aparte de esta historia: perfil de Google Business y enlazar el dominio desde el Instagram.

## Preguntas abiertas
- Resuelta: el dominio oficial es `hefestowebs.com`.
- Resuelta: versión oficial **sin www**.
- Resuelta: Search Console por **DNS**.
- A verificar por Matias en IONOS: si los otros 3 dominios se pueden redirigir al `.com` sin costo.

## Historial
- 2026-12-15: creada como borrador, a partir de la consulta sobre cómo aparecer en Google. El sitio ya tenía `title`, `description`, `canonical`, Open Graph, JSON-LD y `sitemap.xml` con la dirección de `github.io`.
- 2026-12-15: Matias eligió `hefestowebs.com` como dominio oficial (compró también `.info`, `.store` y `.org` en IONOS, todavía sin entregar). Se propone sin www y verificación por DNS.
- 2026-12-15: Matias confirmó sin www y verificación por DNS, y aprobó la spec.
- 2026-12-17: limpieza (chore) por pedido de Matias: las direcciones `github.io/Portfolio` de `PRODUCT.md`, `CLAUDE.md`, textos de WhatsApp e Instagram y del publicador de Instagram pasan a `hefestowebs.com`. Se dejan `brand/prototipos/sitio-forja.html` (prototipo viejo) y los `ejemplo.github.io` de los tests.
- 2026-12-17: Matias firmó CA-20.6, CA-20.7 y CA-20.8. Search Console verificó el dominio con la conexión automática de IONOS (sin cargar el TXT a mano). Queda CA-20.9, a la espera de que Google indexe.
- 2026-12-16: el dominio abre con HTTPS (DNS verificado en GitHub Pages). CA-20.2 acotado a `github.io/Portfolio`: el proyecto Bacssa vive en otro `github.io` y no se toca.
