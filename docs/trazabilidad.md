# Trazabilidad (modo liviano)

Historia → Spec → Criterio → Cómo se verifica → Estado. Generada con la skill `trazabilidad`. No se marcan coberturas que no se encontraron.

| HU | CA | Cómo se verifica | Estado | Evidencia |
| --- | --- | --- | --- | --- |
| HU-01 | CA-01.1 | Chequeo `scripts/check.mjs` | ✓ | `npm run check` · `PRODUCT.md` § Marca |
| HU-01 | CA-01.2 | Chequeo `scripts/check.mjs` | ✓ | `npm run check` · § Marca › Personalidad |
| HU-01 | CA-01.3 | Chequeo `scripts/check.mjs` | ✓ | `npm run check` · § Marca › Ubicación y alcance |
| HU-01 | CA-01.4 | Chequeo `scripts/check.mjs` | ✓ | `npm run check` · § Marca › Canales |
| HU-01 | CA-01.5 | Checklist (firma Matias) | ✓ firmado 2026-11-07 | `docs/specs/HU-01-brief-de-marca.md` |
| HU-01 | CA-01.6 | Checklist (firma Matias) | ✓ firmado 2026-11-07 | `docs/specs/HU-01-brief-de-marca.md` |
| HU-07 | CA-07.1 | Chequeo `scripts/check.mjs` | ✓ | `npm run check` · `index.html` #planes |
| HU-07 | CA-07.2 | Chequeo `scripts/check.mjs` | ✓ | `npm run check` · JSON-LD de `index.html` |
| HU-07 | CA-07.3 | Chequeo `scripts/check.mjs` | ✓ | `npm run check` · 3 tarjetas de #planes |
| HU-07 | CA-07.4 | Chequeo `scripts/check.mjs` | ✓ | `npm run check` · `PRODUCT.md` |
| HU-02 | CA-02.1 | Chequeo `scripts/check.mjs` | ✓ | `brand/nombres.md` § Candidatos (14) |
| HU-02 | CA-02.2 | Chequeo `scripts/check.mjs` | ✓ | Formato con descriptor "Webs" (RN-02.1 modificada) |
| HU-02 | CA-02.3 | Chequeo `scripts/check.mjs` | ✓ | `brand/nombres.md` § Lista corta (4) |
| HU-02 | CA-02.4 | Chequeo `scripts/check.mjs` | ✓ | RDAP NIC.ar y Verisign + búsqueda web, 2026-11-07 |
| HU-02 | CA-02.5 | Chequeo `scripts/check.mjs` | ✓ | `PRODUCT.md` › Marca › Tipo: Efesto Webs (provisorio) |
| HU-02 | CA-02.6 | Checklist (firma Matias) | ✓ | Firmado 2026-11-08 |
| HU-02 | CA-02.7 | Checklist (firma Matias) | pendiente | @efestowebs ✓ (2026-11-08) · falta dominio efestowebs.com.ar |
| HU-03 | CA-03.1 | Chequeo `scripts/check.mjs` | ✓ | `brand/direcciones.html` (ronda 2) · ronda 1 en `brand/direcciones-ronda1.html` |
| HU-03 | CA-03.2 | Chequeo `scripts/check.mjs` | ✓ | `brand/tokens.json` (15,5 / 6,7 / 6,4 : 1) |
| HU-03 | CA-03.3 | Chequeo `scripts/check.mjs` | ✓ | `brand/logo/*.svg` (trazos, `brand/trazar-logo.mjs`) |
| HU-03 | CA-03.4 | Chequeo `scripts/check.mjs` | ✓ | `brand/export/*.png` (`brand/export.mjs`) |
| HU-03 | CA-03.5 | Chequeo `scripts/check.mjs` | ✓ | `brand/marca.html` |
| HU-03 | CA-03.6 | Checklist (firma Matias) | ✓ firmado 2026-11-07 | Dirección elegida: Barra al rojo + Hexágono con </> |
| HU-03 | CA-03.7 | Checklist (firma Matias) | ✓ firmado 2026-11-07 | Logo en 32 px y en círculo (`brand/marca.html` › Logo) |
| HU-04 | CA-04.1 | Chequeo `scripts/check.mjs` | ✓ | `brand/instagram/perfil.md` (bio ≤ 150) |
| HU-04 | CA-04.2 | Chequeo `scripts/check.mjs` | ✓ | `brand/instagram/destacadas/*.png` |
| HU-04 | CA-04.3 | Chequeo `scripts/check.mjs` | ✓ | `brand/instagram/posts/post-1..9.png` (`generar.mjs`) |
| HU-04 | CA-04.4 | Chequeo `scripts/check.mjs` | ✓ | `brand/instagram/textos.md` |
| HU-04 | CA-04.5 | Chequeo `scripts/check.mjs` | ✓ | `brand/instagram/plantillas/{post,historia}.html` |
| HU-04 | CA-04.6 | Chequeo `scripts/check.mjs` | ✓ | `brand/instagram/calendario.md` (desde 2026-11-09) |
| HU-04 | CA-04.7 | Checklist (firma Matias) | ✓ firmado 2026-11-07 | `brand/instagram/vista-perfil.png` |
| HU-04 | CA-04.8 | Checklist (firma Matias) | ✓ firmado 2026-11-07 | `brand/instagram/textos.md` |
| HU-06 | CA-06.1 | Escenario BDD (colores y tipografías) | ✓ | `features/HU-06-portfolio-con-la-marca.feature` · `npm test` |
| HU-06 | CA-06.2 | Escenario BDD (logo y título) | ✓ | `features/HU-06-portfolio-con-la-marca.feature` · `npm test` |
| HU-06 | CA-06.3 | Escenario BDD (og, JSON-LD y favicon) | ✓ | `features/HU-06-portfolio-con-la-marca.feature` · `npm test` |
| HU-06 | CA-06.4 | Escenario BDD (Formspree intacto) | ✓ | `features/HU-06-portfolio-con-la-marca.feature` · `npm test` |
| HU-06 | CA-06.5 | Escenario BDD (link a Instagram) | ✓ | `features/HU-06-portfolio-con-la-marca.feature` · `npm test` |
| HU-06 | CA-06.6 | Escenario BDD (375 px sin scroll ni errores) | ✓ | `features/HU-06-portfolio-con-la-marca.feature` · `npm test` |
| HU-06 | CA-06.7 | Escenario BDD (un solo número de WhatsApp) | ✓ | `features/HU-06-portfolio-con-la-marca.feature` · `npm test` |
| HU-06 | CA-06.8 | Checklist (firma Matias) | ✓ firmado 2026-11-08 | `docs/specs/HU-06-portfolio-con-la-marca.md` |
| HU-05 | CA-05.1 | Escenario BDD (número nuevo, sin el viejo) | ✓ | `features/HU-05-whatsapp-business.feature` · `npm test` |
| HU-05 | CA-05.2 | Chequeo `scripts/check.mjs` | ✓ | `brand/whatsapp/perfil.md` |
| HU-05 | CA-05.3 | Chequeo `scripts/check.mjs` | ✓ | `brand/whatsapp/catalogo/*.png` · `contenido.json` |
| HU-05 | CA-05.4 | Chequeo `scripts/check.mjs` | ✓ | `brand/whatsapp/mensajes.md` |
| HU-05 | CA-05.5 | Chequeo `scripts/check.mjs` | ✓ | `brand/whatsapp/flyer.png` · `qr-whatsapp.png` |
| HU-05 | CA-05.6 | Chequeo `scripts/check.mjs` | ✓ | `brand/whatsapp/plantillas/*.html` |
| HU-05 | CA-05.7 | Checklist (firma Matias) | ✓ firmado 2026-11-16 | Perfil y catálogo cargados en la app |
| HU-08 | CA-08.1 | Escenario BDD (precio debajo del nombre) | ✓ | `features/HU-08-pulido-del-portfolio.feature` · `npm test` |
| HU-08 | CA-08.2 | Escenario BDD (precio cerca en 375 px) | ✓ | `features/HU-08-pulido-del-portfolio.feature` · `npm test` |
| HU-08 | CA-08.3 | Escenario BDD (símbolo decorativo en el inicio) | ✓ | `features/HU-08-pulido-del-portfolio.feature` · `npm test` |
| HU-08 | CA-08.4 | Escenario BDD (números de pasos grandes) | ✓ | `features/HU-08-pulido-del-portfolio.feature` · `npm test` |
| HU-08 | CA-08.5 | Escenario BDD (separadores alineados) | ✓ | `features/HU-08-pulido-del-portfolio.feature` · `npm test` |
| HU-08 | CA-08.6 | Escenario BDD (botón flotante no tapa el pie) | ✓ | `features/HU-08-pulido-del-portfolio.feature` · `npm test` |
| HU-08 | CA-08.7 | Checklist (firma Matias) | pendiente | Ver el sitio pulido en la compu y en el celular |
| HU-09 | CA-09.1 | Chequeo `scripts/check.mjs` | ✓ | `brand/instagram/posts/post-10..12.png` |
| HU-09 | CA-09.2 | Chequeo `scripts/check.mjs` | ✓ | `brand/instagram/textos.md § Post 10 a 12` |
| HU-09 | CA-09.3 | Chequeo `scripts/check.mjs` | ✓ | `brand/instagram/contenido.json (post 11) · textos.md` |
| HU-09 | CA-09.4 | Chequeo `scripts/check.mjs` | ✓ | `brand/instagram/calendario.md (desde 2026-11-11)` |
| HU-09 | CA-09.5 | Checklist (firma Matias) | pendiente | Ver los posts 10 a 12 en la grilla |
| HU-10 | CA-10.1 | Test (TDD) | ✓ | `test/publicar-instagram.test.mjs` · `npm run test:unit` |
| HU-10 | CA-10.2 | Test (TDD) | ✓ | `test/publicar-instagram.test.mjs` · `npm run test:unit` |
| HU-10 | CA-10.3 | Test (TDD) | ✓ | `test/publicar-instagram.test.mjs` · `npm run test:unit` |
| HU-10 | CA-10.4 | Test (TDD) | ✓ | `test/publicar-instagram.test.mjs` · `npm run test:unit` |
| HU-10 | CA-10.5 | Test (TDD, API simulada) | ✓ | `test/publicar-instagram.test.mjs` · `npm run test:unit` |
| HU-10 | CA-10.6 | Chequeo `scripts/check.mjs` | ✓ | `.github/workflows/publicar-instagram.yml` |
| HU-10 | CA-10.7 | Chequeo `scripts/check.mjs` | ✓ | todos los archivos del repo |
| HU-10 | CA-10.8 | Checklist (firma Matias) | pendiente | Post 4 publicado solo el 2026-11-18 a las 19 |
| HU-10 · DEF-01 | CA-10.9 | Test (TDD) | ✓ | `test/publicar-instagram.test.mjs` · `npm run test:unit` · commits [RED] 500ec3c → [GREEN] `fix(DEF-01)` |
| HU-10 · DEF-02 | CA-10.4 | Test (TDD) + chequeo CA-14.4 | ✓ | `validarTexto` (máx. 5 hashtags) · carruseles recortados a 5 · commits [RED] e89e032 → [GREEN] `fix(DEF-02)` |
| HU-10 · DEF-07 | CA-10.1 | Test (TDD) | ✓ | `elegirPublicaciones` y `leer` de `check.mjs` pasan CRLF a LF (en Windows, con core.autocrlf, el lector no encontraba ningún texto) · commits [RED] d9c7809 → [GREEN] `fix(DEF-07)` |
| HU-10 · DEF-08 | CA-10.10 | Test (TDD) | ✓ | `enHorario` en `publicar-instagram.mjs` (solo de 18 a 23 de Argentina) · workflow cada hora de 15 a 23 UTC (CA-10.6) · commits [RED] b8c220b → [GREEN] `fix(DEF-08)` |
| HU-10 · DEF-09 | CA-10.6 | Chequeo `scripts/check.mjs` | ✓ | workflow cada 15 min de 19:07 a 22:52 de Argentina, fuera del minuto 0 (`.github/workflows/publicar-instagram.yml`) · commits [RED] 53ac0cb → [GREEN] `fix(DEF-09)`. Se perdieron C6, C9, R9 y R5 por corridas descartadas o atrasadas por GitHub |
| HU-11 | CA-11.1 | Chequeo `scripts/check.mjs` | ✓ | `brand/instagram/estrategia/ (9 .md) + estrategia.html` |
| HU-11 | CA-11.2 | Chequeo `scripts/check.mjs` | ✓ | `brand/instagram/estrategia/personas.md` |
| HU-11 | CA-11.3 | Chequeo `scripts/check.mjs` | ✓ | `brand/instagram/estrategia/personas.md (fuentes)` |
| HU-11 | CA-11.4 | Chequeo `scripts/check.mjs` | ✓ | `brand/instagram/estrategia/competencia.md (10 cuentas, 2026-11-11)` |
| HU-11 | CA-11.5 | Chequeo `scripts/check.mjs` | ✓ | `brand/instagram/estrategia/voz-y-tono.md` |
| HU-11 | CA-11.6 | Chequeo `scripts/check.mjs` | ✓ | `brand/instagram/estrategia/matriz-de-contenido.md` |
| HU-11 | CA-11.7 | Chequeo `scripts/check.mjs` | ✓ | `brand/instagram/estrategia/validacion.md` |
| HU-11 | CA-11.8 | Chequeo `scripts/check.mjs` | ✓ | `brand/instagram/estrategia/*` |
| HU-11 | CA-11.9 | Checklist (firma Matias) | pendiente | Leer las personas y la página `estrategia.html` |
| HU-13 | CA-13.1 | Chequeo `scripts/check.mjs` | ✓ | archivos vivos (RN-13.2) |
| HU-13 | CA-13.2 | Escenario BDD | ✓ | `features/HU-13-nombre-hefesto.feature` |
| HU-13 | CA-13.3 | Chequeo `scripts/check.mjs` | ✓ | `brand/logo/*.svg` · `brand/trazar-logo.mjs` |
| HU-13 | CA-13.4 | Chequeo `scripts/check.mjs` | ✓ | piezas en `brand/export`, `brand/instagram`, `brand/whatsapp`, `assets/og-hefesto.png` |
| HU-13 | CA-13.5 | Suite completa | ✓ | `npm test` (16) · `npm run test:unit` (11) · `npm run check` (47) |
| HU-13 | CA-13.6 | Chequeo `scripts/check.mjs` | ✓ | `brand/nombres.md` · HU-02 historial |
| HU-13 | CA-13.7 | Checklist (firma Matias) | ✓ firmado 2026-11-16 | Instagram, WhatsApp Business y Meta |

| HU-14 | CA-14.1 | Chequeo `scripts/check.mjs` | ✓ | `brand/instagram/carruseles/C1..C3` |
| HU-14 | CA-14.2 | Chequeo `scripts/check.mjs` | ✓ | `contenido.json` › carruseles |
| HU-14 | CA-14.3 | Chequeo `scripts/check.mjs` | ✓ | `plantillas/carrusel.html` (slide CTA) |
| HU-14 | CA-14.4 | Chequeo `scripts/check.mjs` | ✓ | `textos.md` § Carrusel C1..C12 |
| HU-14 | CA-14.5 | Chequeo `scripts/check.mjs` | ✓ | `plantillas/carrusel.html` |
| HU-14 | CA-14.6 | Chequeo `scripts/check.mjs` | ✓ | `calendario.md` (2026-11-16 a 2026-12-11) |
| HU-14 | CA-14.7 | Test (TDD, API simulada) | ✓ | `test/publicar-instagram.test.mjs` · `npm run test:unit` |
| HU-14 | CA-14.8 | Checklist (firma Matias) | ✓ firmado 2026-11-13 | 3 muestras aprobadas |
| HU-14 | CA-14.9 | Checklist (firma Matias) | ✓ firmado 2026-11-14 | 12 carruseles revisados |
| HU-15 | CA-15.1 | Chequeo `scripts/check.mjs` | ✓ | `brand/instagram/reels/mascota/partes-v4/` · `recortar-partes.mjs` |
| HU-15 | CA-15.2 | Chequeo `scripts/check.mjs` | ✓ | `brand/instagram/reels/R1/R1.mp4` · `render.mjs` |
| HU-15 | CA-15.3 | Chequeo `scripts/check.mjs` | ✓ | `reel.html` (subtítulos) · `R1/subtitulos.json` |
| HU-15 | CA-15.4 | Chequeo `scripts/check.mjs` | ✓ | `reel.html` (cierre con CTA) |
| HU-15 | CA-15.5 | Test (TDD, API simulada) | ✓ | `test/publicar-instagram.test.mjs` · `publicarReel` en `scripts/publicar-instagram.mjs` |
| HU-15 | CA-15.6 | Checklist (firma Matias) | ✓ firmado 2026-11-17 | R1 visto por Matias |

| HU-12 | CA-12.1 | Chequeo `scripts/check.mjs` | ✓ | `assets/hero/*.webp` |
| HU-12 | CA-12.2 | Escenario BDD | ✓ | `features/HU-12-sitio-forja.feature` · `npm test` |
| HU-12 | CA-12.3 | Escenario BDD | ✓ | `features/HU-12-sitio-forja.feature` · `npm test` |
| HU-12 | CA-12.4 | Escenario BDD | ✓ | `features/HU-12-sitio-forja.feature` · `npm test` |
| HU-12 | CA-12.5 | Escenario BDD | ✓ | `features/HU-12-sitio-forja.feature` · `npm test` |
| HU-12 | CA-12.6 | Escenario BDD | ✓ | `features/HU-12-sitio-forja.feature` · `npm test` |
| HU-12 | CA-12.7 | Escenario BDD | ✓ | `features/HU-12-sitio-forja.feature` · `npm test` |
| HU-12 | CA-12.8 | Escenario BDD | ✓ | `features/HU-12-sitio-forja.feature` · `npm test` |
| HU-12 | CA-12.9 | Suite completa | ✓ | `npm test` (23) · `npm run test:unit` (16) · `npm run check` (55) |
| HU-12 | CA-12.10 | Chequeo `scripts/check.mjs` | ✓ | `DESIGN.md` › Decisions Log |
| HU-12 | CA-12.11 | Checklist (firma Matias) | ✓ firmado 2026-11-14 | `docs/specs/HU-12-hero-forja.md` |
| HU-16 | CA-16.1 | Chequeo `scripts/check.mjs` | ✓ | `mascota/hoja-partes-v5b.jpg` → `mascota/partes-v5b/` (`recortar-partes.mjs` con PURO=1) |
| HU-16 | CA-16.2 | Test (node) | ✓ | `test/gestos.test.mjs` · `brand/instagram/reels/gestos.js` |
| HU-16 | CA-16.3 | Test (node) | ✓ | `test/gestos.test.mjs` (transición de 0,35 s) |
| HU-16 | CA-16.4 | Test (node) | ✓ | `test/gestos.test.mjs` (movimiento al hablar) |
| HU-16 | CA-16.5 | Test (node) | ✓ | `test/gestos.test.mjs` · `validarGuion` en `render.mjs` (antes de la voz) |
| HU-16 | CA-16.6 | Chequeo `scripts/check.mjs` | ✓ | `guiones.json` (R1, R2 sin "muneco") · muestras de R1 y R2 iguales byte a byte a las de antes del cambio (comparadas el 2026-11-17) |
| HU-16 | CA-16.7 | Chequeo `scripts/check.mjs` | ✓ | `R2/manos.json` (lo escribe `render.mjs` recorriendo todos los cuadros) |
| HU-16 | CA-16.8 | Checklist (firma Matias) | pendiente | se firma con el R3 |
| HU-16 | CA-16.10 | Test (node) | ✓ | `test/gestos.test.mjs` (golpe en "Hefesto", martillo levantado antes) · `planGestos` en `gestos.js` |
| HU-16 | CA-16.11 | Chequeo `scripts/check.mjs` | ✓ | `R2/logo.json` (lo escribe `render.mjs` con `medirLogo`) |
| HU-16 | CA-16.12 | Chequeo `scripts/check.mjs` | ✓ | `R2/logo.json` (cuadros con dos logos: 0) |
| HU-16 · DEF-06 | CA-16.9 | Revisión visual (muestras del P16) | ✓ | mano del martillo espejada · golpe hacia afuera, a la cintura · `fix(DEF-06)` |
| HU-16 · DEF-05 | CA-16.4 | Test (node) | ✓ | `test/gestos.test.mjs` (sin temblequeo con pausas entre palabras) · `nivelVoz` en `gestos.js` · `fix(DEF-05)` |
| HU-16 · DEF-03 | CA-16.8 | Revisión visual (muestras del P16) | ✓ | mano de reposo espejada · antebrazos delante del bíceps · parche del codo con la mediana de la piel · `fix(DEF-03)` |
| HU-16 | CA-16.9 | Test (node) | ✓ | `test/gestos.test.mjs` (martillo solo en su línea; línea corta avisa) |

| HU-17 | CA-17.1 | Escenario BDD `features/HU-17-reels-formatos-probados.feature` | ✓ | `R3.mp4` a `R6.mp4` |
| HU-17 | CA-17.2 | Escenario BDD | ✓ | `subtitulos.json` (ganchoDesde, primeraLinea) |
| HU-17 | CA-17.3 | Escenario BDD + test (node) `test/telefono.test.mjs` | ✓ | `subtitulos.json`, `telefono.json` · `telefono.js` |
| HU-17 | CA-17.4 | Escenario BDD | ✓ | `brand/instagram/textos.md` · `clave` en `guiones.json` |
| HU-17 | CA-17.5 | Escenario BDD | ✓ | `brand/instagram/recursos/lista-revisa-tu-web.png` |
| HU-17 | CA-17.6 | Checklist (firma Matias) + test (node) `test/grabar-sitio.test.mjs` | test ✓ · firma pendiente | `grabar-sitio.mjs` (capturas en tamaño celular, pedidos a WhatsApp bloqueados) |
| HU-17 | CA-17.8 | Test (node) `test/velocidad.test.mjs` | ✓ | voz a x1,5 sin pausas largas (`velocidad.mjs`), palabras ubicadas antes de recortar y alineador por frases en orden (`voz-gemini.mjs`), martillo que se prepara más rápido (`gestos.js`) |
| HU-17 | CA-17.9 | Escenario BDD | ✓ | `subtitulos.json` › `arranque` (R3, R5, R6): voz a los 0,3 s, texto en el cuadro 0, golpe y chispas |
| HU-17 | CA-17.7 | Checklist (firma Matias) | pendiente | muestras en `brand/instagram/reels/R3` a `R6` |

| HU-19 | CA-19.1 | Escenario BDD `features/HU-19-reels-sabias-que.feature` | ✓ | `brand/instagram/datos/datos.md` (7 datos con fuente; D3, D4 y D5 aprobados) |
| HU-19 | CA-19.2 | Escenario BDD | ✓ | `R9.mp4`, `R10.mp4`, `R11.mp4` |
| HU-19 | CA-19.3 | Escenario BDD + test (node) `test/sabias.test.mjs` | ✓ | `subtitulos.json` › `sabias` · `sabias.js` (la primera escena es la pregunta) |
| HU-19 | CA-19.4 | Escenario BDD + test (node) | ✓ | `subtitulos.json` (datoDesde, cierre) |
| HU-19 | CA-19.5 | Escenario BDD | ✓ | `brand/instagram/textos.md` (línea "Fuente:") |
| HU-19 | CA-19.6 | Checklist (firma Matias) | pendiente | `R9` a `R11` |
| HU-19 | CA-19.7 | Escenario BDD + test (node) `test/velocidad.test.mjs` | ✓ | `insertarPausa` en `velocidad.mjs` · `subtitulos.json` › `sabias.pausaCuriosidad` · `R11` (el R9 y el R10 salieron antes de la regla) |
| HU-20 | CA-20.1 | Chequeo `scripts/check.mjs` | ✓ | `npm run check` · `CNAME` |
| HU-20 | CA-20.2 | Chequeo `scripts/check.mjs` | ✓ | `npm run check` · `index.html` (canonical, Open Graph, JSON-LD) |
| HU-20 | CA-20.3 | Chequeo `scripts/check.mjs` | ✓ | `npm run check` · `sitemap.xml` |
| HU-20 | CA-20.4 | Chequeo `scripts/check.mjs` | ✓ | `npm run check` · `robots.txt` |
| HU-20 | CA-20.5 | Chequeo `scripts/check.mjs` | ✓ | `npm run check` · Formspree y PostHog intactos |
| HU-20 | CA-20.6 | Checklist (firma Matias) | ✓ firmado 2026-12-17 | `https://hefestowebs.com/` (HTTPS verificado el 2026-12-16) |
| HU-20 | CA-20.7 | Checklist (firma Matias) | ✓ firmado 2026-12-17 | Search Console |
| HU-20 | CA-20.8 | Checklist (firma Matias) | ✓ firmado 2026-12-17 | Inspección de URL |
| HU-20 | CA-20.9 | Checklist (firma Matias) | pendiente | Búsqueda "Hefesto Webs" |
| HU-21 | CA-21.2 | Chequeo `scripts/check.mjs` + tests (node) `test/tension.test.mjs` | ✓ solo formato E | `R18` › `subtitulos.json` › `tension` (los reels A, B, C y D nuevos todavía no existen) |
| HU-21 | CA-21.1, CA-21.3, CA-21.4 | Chequeo `scripts/check.mjs` | pendiente | falta armar `seguimiento.md` y los reels R12 a R17 |
| HU-21 | CA-21.5, CA-21.6, CA-21.7 | Checklist (firma Matias) | pendiente | — |

## Huecos
- HU-21: el R18 (formato E) está armado y sin programar; la plantilla (`tension.html`) y los efectos de sonido (`sfx.mjs`) se escribieron antes que sus tests (`test/tension.test.mjs`), sin commits [RED] → [GREEN]. Faltan `seguimiento.md`, los chequeos CA-21.1, CA-21.3 y CA-21.4 y los reels R12 a R17. HU-15 (RN-15.4) dice "sin música" y deja fuera los efectos de sonido: el formato E los usa (sintetizados, sin música), con el OK de Matias a esta spec.
- HU-20: falta CA-20.9 (que Google muestre la página al buscar "Hefesto Webs"; puede tardar días o semanas). Commits [RED] 54fb032 → [GREEN] 48a8cf5, publicada el 2026-12-16. Search Console quedó verificado y con el sitemap en "Correcto" el 2026-12-17.
- HU-19: falta firmar CA-19.6. Commits [RED] 992863a → [GREEN] (este). Sin programar.
- HU-17: faltan las firmas de CA-17.6 y CA-17.7. El R4 cambió a 3 errores nuevos (el original repetía el R1 y el C2). Commits [RED] 56b0558 → [GREEN] (este). Los reels no están programados: las filas "Reel por hacer" pasan a "Reel" con el OK de Matias.
- HU-16: falta CA-16.8 (checklist, se firma al ver el R3 con el muñeco v5). Verificación liviana por decisión de Matias (tests de node y chequeos, sin BDD ni RED/GREEN). El P16 (prueba con la voz del R2) se sacó: el R2 pasó al v5.
- HU-12: ninguno. Commits [RED] 662f7b7 → [GREEN] (este). Se adaptaron CA-06.1 (fondo en las placas), CA-08.3 (logo 3D) y CA-08.5 (placas). Publicada el 2026-11-14.
- HU-15: ninguno (CA-15.6 firmado 2026-11-17). Commits b5f4009 (armado) → [RED] 8cff7df → [GREEN] (este). El R1 no está en el calendario: falta confirmar la frecuencia (propuesta: 1 reel por semana, los miércoles) y el OK para programarlo. Sonido (efectos/música) fuera de alcance: RN-15.4 dice sin música; cambiarlo es una historia nueva.
- HU-14: ninguno. Commits [RED] cfbeedb → [GREEN] (este). Posts viejos en `brand/instagram/archivo/`; los 3 borradores de Business Suite siguen ahí (se borran con OK de Matias). Sin publicar.
- HU-13: ninguno. El link a Instagram del sitio sigue en `efestowebs` hasta que se cambie el @ (RN-13.4). Se arregló un error de opentype.js (punto NaN en la "B") en `trazar-logo.mjs`. Commits [RED] a0e3007 → [GREEN] (este). Sin publicar.
- HU-11: CA-11.9 sin firmar. Commits [RED] ef8ef89 → [GREEN] (este). Las 4 personas son proto-personas (sin entrevistas): se validan con `validacion.md`.
- HU-10: CA-10.8 pendiente (requiere la app de Meta, los secrets en GitHub y el push). Commits [RED] b790cbe → [GREEN] (este). No hay aviso de vencimiento del token: la API básica no lo informa sin una clave de app; si vence, el workflow falla en rojo y GitHub avisa por mail (RN-10.5).
- HU-09: CA-09.5 sin firmar. Commits [RED] 6eb79e6 → [GREEN] (este). CA-04.4 se ajustó a "9 o más textos" porque ahora hay 12.
- HU-08: CA-08.7 sin firmar. Commits [RED] 6d39437 → [GREEN] (este). CA-08.6 ya pasaba antes del cambio (el botón se oculta al llegar al contacto); queda como protección. Sin publicar.
- HU-05: ninguno. Los mensajes automáticos los carga Matias (textos en `brand/whatsapp/mensajes.md`).
- HU-06: ninguno. Commits [RED] 90c99d7 → [GREEN] ff3990f. Pendiente de mirar en un celular real ya publicado. Fuera de la historia: número nuevo (HU-05) y dominio (HU-02).
- HU-04: ninguno.
- HU-03: ninguno. Pendiente de verificar en un celular real (firmado viendo en la notebook).
- HU-02: CA-02.7 pendiente (falta registrar el dominio efestowebs.com.ar; el @ ya está).
- HU-07: ninguno. Commits [RED] c33a038 → [GREEN] (este). Las piezas viejas de WhatsApp se reemplazaron en la HU-05.
- HU-01: ninguno.
