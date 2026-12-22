# language: es
@HU-19
Característica: Reels "¿Sabías que…?" con animación 2D
  Como dueño del estudio
  quiero reels que arranquen con un dato curioso y real, animado en 2D,
  para frenar el scroll de gente que no me conoce y que me escriban por WhatsApp.

  Los escenarios revisan brand/instagram/datos/datos.md, guiones.json, lo que deja
  node brand/instagram/reels/render.mjs <reel> (el MP4 y subtitulos.json) y brand/instagram/textos.md.

  @CA-19.1
  Escenario: Cada dato de la lista tiene fuente, puente y si está aprobado
    Dada la lista de datos
    Entonces cada dato tiene una fuente con link, un puente y la columna de aprobado completa

  @CA-19.2
  Esquema del escenario: El video del reel <reel> cumple el formato
    Dado el reel "¿Sabías que…?" "<reel>"
    Entonces su dato está aprobado en la lista
    Y el video es un MP4 H.264 de 1080×1920
    Y dura entre 8 y 30 segundos
    Y pesa menos de 20 MB

    Ejemplos:
      | reel |
      | R9   |
      | R10  |
      | R11  |

  @CA-19.3
  Esquema del escenario: El reel <reel> arranca con la pregunta y con movimiento
    Dado el reel "¿Sabías que…?" "<reel>"
    Entonces en el cuadro 0 ya se ve "¿Sabías que…?"
    Y hay movimiento antes de los 0,5 segundos

    Ejemplos:
      | reel |
      | R9   |
      | R10  |
      | R11  |

  @CA-19.4
  Esquema del escenario: El reel <reel> muestra el dato a tiempo y cierra con el WhatsApp
    Dado el reel "¿Sabías que…?" "<reel>"
    Entonces el dato principal aparece antes de los 8 segundos
    Y el último tramo de 3 s o más es el cierre con el WhatsApp y @hefestowebs

    Ejemplos:
      | reel |
      | R9   |
      | R10  |
      | R11  |

  @CA-19.5
  Esquema del escenario: El texto del reel <reel> cita su fuente
    Dado el reel "¿Sabías que…?" "<reel>"
    Entonces su texto en textos.md tiene entre 3 y 5 hashtags
    Y nombra su palabra clave en los primeros 125 caracteres
    Y tiene una línea "Fuente:" con la fuente de su dato

    Ejemplos:
      | reel |
      | R9   |
      | R10  |
      | R11  |

  @CA-19.7
  Esquema del escenario: El reel <reel> abre hablando "¿Sabías que…?" y deja 1 segundo de pausa
    Dado el reel "¿Sabías que…?" "<reel>"
    Entonces su primera línea hablada es solo "¿Sabías que…?"
    Y deja una pausa de 1 segundo antes del dato

    # El R9 y el R10 salieron antes de esta regla (2026-12-22) y quedan como salieron.
    Ejemplos:
      | reel |
      | R11  |
