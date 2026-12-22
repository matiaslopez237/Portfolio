# HU-19: Reels "¿Sabías que…?" con animación 2D

**Historia:** Como dueño del estudio, quiero reels que arranquen con un dato curioso y real, animado en 2D, y que lo conecten con mi servicio ("si no querés que te pase esto, escribinos"), para frenar el scroll de gente que no me conoce y que me escriban por WhatsApp.
**Estado de la spec:** Aprobada (Matias, 2026-11-27)

## Contexto
- Los reels de Hefesto llegan a gente que no sigue la cuenta, pero el R4 lo pasó de largo el 79 % (Buzzfy, 2026-11-26). Hace falta un gancho más fuerte.
- La HU-18 (video de tensión, tipo cámara de seguridad) queda en pausa: los clips de bancos libres se ven armados y las webs de video con IA no dejaron generar gratis.
- El "¿Sabías que…?" con animación 2D es un formato muy usado: la pregunta abre curiosidad desde el primer segundo y se puede hacer gratis con el armador de reels del proyecto.
- El dato **no tiene que ser sobre páginas web**: puede ser de negocios, de psicología o una curiosidad de todos los días. Lo que lo conecta con Hefesto Webs es el puente ("si no querés que te pase esto con tu negocio, escribinos").
- Se copia el **formato**, no los datos ni los textos de otros creadores.

## Objetivo
1. Una lista de **6 a 8 datos** con su fuente y su puente, para que Matias elija (`brand/instagram/datos/datos.md`).
2. Un armador de reels de este formato (animación 2D plana, en el estilo Forja).
3. Los **2 o 3 primeros reels** con los datos que elija Matias.

## Reglas
- **RN-19.1 (dato real):** cada dato tiene una fuente seria (un estudio, una encuesta conocida, un organismo, un diario o libro reconocido) con su link, y Matias lo aprueba antes de armar el reel. Si no hay una fuente firme, el dato no se usa, aunque sea famoso (hay muchos "datos curiosos" falsos, como la atención de 8 segundos del pez dorado). En el texto de la publicación va "Fuente: …".
- **RN-19.2 (sin exagerar):** el dato se dice como dice la fuente, sin redondear para que suene más fuerte ni sacarlo de contexto. El puente no promete resultados ("con una página vas a vender el doble").
- **RN-19.3 (estructura):**
  - **gancho (0 a 2 s):** "¿Sabías que…?" y la primera parte del dato, a la vista desde el cuadro 0, con movimiento desde el primer segundo;
  - **el dato (hasta los 8 s):** el número o el hecho principal, grande, con una animación que lo muestre;
  - **puente:** una frase que lo conecte con el negocio de quien mira ("Si no querés que te pase con tu negocio…");
  - **cierre:** "Hefesto Webs · WhatsApp 260 466-1138" (o @hefestowebs);
  - duración de **8 a 30 s** (según la historia; subido de 15 s por pedido de Matias, 2026-12-17).
- **RN-19.4 (animación 2D):** animación plana (formas simples, colores sólidos, movimientos suaves con rebote), con los colores de `brand/tokens.json`, las tipografías Archivo y Public Sans y el estilo Forja. Nada infantil ni recargado (PRODUCT.md › Personalidad). Gratis: se arma con el armador del proyecto (HTML, Playwright y ffmpeg).
- **RN-19.5 (voz y texto):** los textos se leen sin sonido. La voz es opcional: si lleva, es la de Hefesto (Gemini) a x1,5 sin pausas largas (RN-17.9). Hefesto puede aparecer en el cierre, pero no es obligatorio.
- **RN-19.6 (texto del reel):** igual que RN-17.7 (palabra clave en los primeros 125 caracteres, de 3 a 5 hashtags, pedido de guardar o mandar), más la línea "Fuente: …".
- **RN-19.7 (cómo se mide):** a las 48 h, con Buzzfy: cuántos lo pasan de largo, cuánto lo miran, compartidos y guardados, comparados con los reels de Hefesto.
- **RN-19.8 (la voz abre con "¿Sabías que…?" y deja 1 s de pausa):** la primera línea hablada es **solo** "¿Sabías que…?" (no se saca de la voz aunque el cartel ya la muestre), y después la voz se detiene **1 segundo** antes de contar el dato, para dar curiosidad. La pausa se mide en el audio final del MP4 (`pausaCuriosidad` en `subtitulos.json`, con una tolerancia de 0,1 s). Se pide con `"pausaCuriosidad": 1` en el guion. Rige para los reels nuevos desde 2026-12-22 (pedido de Matias, porque el R9 salió sin el "¿Sabías que?" hablado); el R9 y el R10 ya estaban publicados y quedan como salieron.

## Casos límite
- **Dos fuentes dicen cosas distintas:** se usa la más seria y se dice como la dice esa, o el dato no se usa.
- **El dato es de otro país o de hace muchos años:** se aclara en el reel o en el texto ("en Estados Unidos", "en 2016").
- **La fuente pide pago para leerla:** se usa solo si hay una nota seria que la cite con el dato.

## Criterios de aceptación
| CA | Dado / cuando / entonces | Se verifica con |
| --- | --- | --- |
| CA-19.1 | Dada la lista de datos, entonces cada uno tiene fuente con link, el puente y si Matias lo aprobó | Escenario BDD |
| CA-19.2 | Dado cada reel, entonces es un MP4 H.264 de 1080×1920, de 8 a 30 s y de menos de 20 MB | Escenario BDD |
| CA-19.3 | Dado cada reel, entonces en el cuadro 0 ya se ve "¿Sabías que…?" y hay movimiento antes de los 0,5 s | Escenario BDD |
| CA-19.4 | Dado cada reel, entonces el dato principal aparece antes de los 8 s y el último tramo muestra "Hefesto Webs" y el WhatsApp | Escenario BDD |
| CA-19.5 | Dado el texto de cada reel en `textos.md`, entonces cumple RN-19.6 y su "Fuente:" es la de la lista | Escenario BDD |
| CA-19.6 | Dados los reels, cuando Matias los ve en el celular, entonces el dato da curiosidad, la animación se ve prolija y el puente no suena forzado | Checklist |
| CA-19.7 | Dado cada reel nuevo, entonces su primera línea hablada es solo "¿Sabías que…?" y hay 1 s de pausa (±0,1 s) medida en el audio antes del dato | Escenario BDD |

## Checklist (lo firma Matias)
- [ ] CA-19.6: ¿El dato da curiosidad, la animación se ve prolija y el puente no suena forzado? — firma: ____

## Preguntas abiertas
1. ¿Con voz de Hefesto o solo texto con música? (Se puede probar uno de cada uno.)

## Historial
- 2026-11-27: creada. Matias propone el "¿Sabías que…?" con animación 2D, con datos que no tienen que ser sobre páginas web, conectados con "si no querés que te pase esto, escribinos". La HU-18 queda en pausa.
- 2026-11-27: aprobada por Matias.
- 2026-12-22: Matias pide que la voz diga siempre "¿Sabías que…?" y deje 1 s de pausa (RN-19.8, CA-19.7). Por eso y por las historias más largas, el dato principal pasa de "antes de los 6 s" a "antes de los 8 s" (RN-19.3, CA-19.4).
