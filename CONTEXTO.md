# Contexto para retomar (guardado el 2026-12-11, antes de formatear)

Este archivo junta lo que estaba en la memoria de Claude y en las notas locales, para seguir el proyecto en una compu recién formateada. Con `CLAUDE.md`, `PRODUCT.md`, `DESIGN.md`, las specs de `docs/specs/` y `docs/trazabilidad.md` alcanza para retomar.

## Cómo dejar la compu lista otra vez
1. **Código:** `git clone https://github.com/matiaslopez237/Portfolio.git` en `C:\Matias\proyecto\Portfolio`.
2. **Node:** `npm install` y `npx playwright install chromium` (los reels y los tests usan Playwright).
3. **Python:** `py` (para `py -m http.server 8080`, el servidor local de los escenarios BDD).
4. **Clave de Gemini (voz de Hefesto):** va en `C:\Users\<usuario>\.claves\gemini.txt`, **fuera del repo**. No está en GitHub (el repo es público): guardala vos antes de formatear, o sacá una nueva en Google AI Studio (gratis). `voz-gemini.mjs` la lee sola. La cuota gratis de voz es de unas pocas voces por día.
5. **Rhubarb Lip Sync 1.14.0** (la boca de Hefesto): bajarlo de GitHub (DanielSWolf/rhubarb-lip-sync) y dejar `rhubarb.exe` en `~/.2d-character-sketch/rhubarb/` (o poner la ruta en la variable `RHUBARB`). Sin Rhubarb los reels igual salen; la boca sigue al volumen.
6. **ffmpeg:** el proyecto trae `ffmpeg-static` (alcanza). Opcional el del sistema: `winget install Gyan.FFmpeg.Essentials`.
7. **Skills propias de Claude** (la forma de trabajo SDD + BDD + TDD): están copiadas en `herramientas/skills/` (sdd-spec, bdd, tdd, trazabilidad, iniciar-proyecto). Copiarlas a `C:\Users\<usuario>\.claude\skills\`. `herramientas/CHECKLIST-SKILLS.md` es la guía del kit web.
8. **Skills de terceros** (se reinstalan, no se guardan acá): gstack (context-save, context-restore, qa, review, ship…), impeccable, design-taste-frontend, emil-design-eng, mobile-native, seo, webperf y las de reels (reel-craft, flat-2d-motion, 2d-character-rig-animation, character-design-continuity, social-short-production, instagram-reel-script-generator, instagram-seo-caption-generator, earshot, real-sound, openverse-sfx). Plugins de Claude: Buzzfy, instagram y Social Media Skills.
9. **Publicación automática:** no hay que hacer nada. Los secrets `IG_USER_ID` e `IG_ACCESS_TOKEN` están en GitHub › Settings › Secrets y el workflow corre en GitHub.
10. **Opcional:** earshot (para escuchar audio; `~/herramientas/earshot` con su propio Python). Solo hace falta si se trabaja el sonido de los reels.

## Dónde quedó todo (actualizado 2026-12-17; el resto de esta sección es del 11/12)
- **Sitio:** publicado en GitHub Pages con la marca Hefesto Webs (HU-01 a HU-13), en el dominio propio `https://hefestowebs.com` (HU-20; sin www, DNS en IONOS, verificado en Search Console). Falta CA-20.9: que Google lo muestre al buscar "Hefesto Webs".
- **Instagram @hefestowebs:** publicación automática desde `brand/instagram/calendario.md` (HU-10). Publicados hasta hoy: C1 a C5, C7, C8, C10, R1, R2, R4 y R10.
- **Cómo se programa:** una fila por fecha en `calendario.md` (formato "Carrusel" o "Reel" y la pieza). El texto sale de `textos.md`, las imágenes de `carruseles/Cn/` y los videos de `reels/Rn/Rn.mp4`; lo ya subido queda en `publicados.json`. Reprogramar es cambiar la fecha de la fila. Se puede probar sin publicar con `node scripts/publicar-instagram.mjs --prueba --fecha=AAAA-MM-DD`.
- **Programados** (salen solos entre las 19:07 y las 22:52 de Argentina; el flujo corre cada 15 min en ese horario, DEF-09): C9 (vie 18/12), R6 (sáb 19/12), R9 (dom 20/12), C12 (lun 21/12), R3 (mié 23/12), R5 (dom 27/12) y C6 (lun 28/12). C6, C9, R9 y R5 no salieron en sus fechas originales (30/11, 11/12, 12/12 y 13/12) y se reprogramaron el 17/12. **Se rehacen** (Matias no los aprobó): **C11** (se descartó: su tienda se hizo para un cliente que no la usó, la captura mostraba servicios de estética y la etiqueta "Caso real" no correspondía; lo reemplaza el **C13 · Proyecto de muestra: Café**, ya armado en `carruseles/C13/`, pendiente de que Matias lo apruebe; lugar reservado el mié 30/12, como "por hacer") y **R11** (falta que el cierre una el dato de Blockbuster con Hefesto: "No apostó por lo nuevo y hoy casi no existe. Que no te pase. Tené tu negocio digital. En Hefesto Webs forjamos tu página a medida."; el video se vuelve a armar con la voz de Gemini; lugar reservado el sáb 26/12; la HU-19 pide de 8 a 15 s). Esos lugares están como "por hacer" en el calendario y no publican nada.
- **Reels:**
  - Hefesto (muñeco animado): HU-15, HU-16 y HU-17. Voz Gemini (voz Algenib) a x1,5, sin pausas largas, con arranque con golpe. Se arman con `node brand/instagram/reels/render.mjs Rn`.
  - "¿Sabías que…?" con animación 2D (HU-19): R9, R10 y R11. Los datos con fuente están en `brand/instagram/datos/datos.md` (D1, D2, D6 y D7 guardados para más adelante).
  - Video de tensión tipo cámara de seguridad (HU-18): **en pausa**. Las webs de video con IA no dejaron generar gratis. Los prompts están en `brand/instagram/caidas/prompts.md`.

## Pendientes
1. **DEF-09 (arreglado el 2026-12-17, a vigilar):** GitHub descartaba o atrasaba la mayoría de las corridas programadas (1 o 2 de 9 por día, de madrugada) y se perdieron C6, C9, R9 y R5. Ahora el flujo corre cada 15 min de 19:07 a 22:52, fuera del minuto 0. No garantiza el 100 %: si vuelve a fallar, la opción es un disparador externo a la hora justa (necesita un token de Matias en un servicio de terceros). Revisar en GitHub › Actions que haya varias corridas por noche y que C11 (vie 18/12) salga.
2. **R6 (sáb 19/12), "Comentá PÁGINA":** a quien comente, Matias le manda a mano `brand/instagram/recursos/lista-revisa-tu-web.png` por mensaje privado.
3. **Medir cada reel a las 48 h** con Buzzfy (`ig_reel_checkup`): cuántos lo pasan de largo, cuánto lo miran, compartidos, guardados y clics. No medir por los "me gusta": los seguidores son casi todos conocidos de Matias.
4. **Después del 27/12 no hay reels programados.** Objetivo: 3 por semana (miércoles, sábado y domingo), intercalando Hefesto y "¿Sabías que…?".
5. **Firmas pendientes de Matias:** CA-16.8, CA-17.6, CA-17.7, CA-19.6 (ver las specs), y las viejas: CA-02.7 (dominio), CA-08.7, CA-09.5, CA-10.8 y CA-11.9.
6. **Más adelante:** probar VoiceStudio (github debpalash/VoiceStudio) como voz local de Hefesto; mejoras de animación 3 a 8 de la HU-16 (opcionales); borrar 3 borradores de Business Suite (con OK); cambiar a mano el link del perfil de Instagram y el de WhatsApp Business a `hefestowebs.com`; ver si IONOS deja redirigir `.info`, `.org` y `.store` al `.com`.

## Datos y decisiones que conviene recordar
- **Números de Buzzfy (2026-11-26):** el R4 llegó a 182 cuentas, pero el 79 % lo pasó de largo (lo normal es 57 %) y lo miraron 4,2 s en promedio. El R2 salió a las 00:56 y llegó a 22 cuentas: de ahí salió el arreglo del horario (DEF-08). El carrusel de Quiropraxia (C1) trajo 11 seguidores: los casos reales con la página en el celular son lo que más rinde. La prueba gratis de Buzzfy vencía el 24/11.
- **Reels rápidos:** voz a x1,5 y sin pausas largas, de 10 a 22 s. Cierre: "En Hefesto Webs forjamos tu página a medida" (no "te la forjamos").
- **Datos reales:** nada de cifras inventadas ni opiniones de clientes. Cada dato de un reel lleva una fuente verificada y la línea "Fuente:" en el texto de la publicación.
- **Sonido:** buscar con openverse-sfx y verificar con earshot, sin la crítica de 5 agentes de real-sound, salvo que Matias la pida para algo grande.
- **El R4 publicado** quedó como salió (más lento): no se borra ni se vuelve a subir.

## Lo que no está en GitHub a propósito
- **Claves:** `~/.claves/gemini.txt` y cualquier `.env`. El repo es público: **guardalas vos**.
- **Lo que se regenera:** `node_modules/`; las muestras de los reels (`muestra-*.png`); `voz-final.mp3` y `boca-final.json`; las capturas del sitio (`R3/sitio`, `R5/sitio`); las pruebas de voces de `R1/voces/`; y las hojas de la mascota descartadas (v3 y v5; la que se usa es la v5b, que sí está).
- **Skills de terceros en `.claude/skills/` del proyecto:** se reinstalan.
- **La memoria de Claude y las notas de gstack:** lo importante está resumido en este archivo.
