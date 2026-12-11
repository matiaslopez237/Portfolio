---
name: sdd-spec
description: Escribe o revisa la especificación SDD de una historia de usuario (modo completo de 8 secciones o modo corto). Usar antes de implementar o producir cualquier funcionalidad o pieza, cuando el usuario dice "spec", "especificación", "SDD", o pide hacer una historia que todavía no tiene spec en docs/specs/.
---

# Especificación SDD

**Nada se hace sin spec.** La spec es el contrato del que salen los escenarios BDD (`bdd`), los tests (`tdd`), los chequeos (`scripts/check.*`) y la trazabilidad (`trazabilidad`).

El modo lo dice el `CLAUDE.md` del proyecto (completo o liviano). Si no lo dice, usá el completo para software y el corto para diseño o marca.

## Dónde va

- Una spec por historia: `docs/specs/HU-XX-nombre-corto.md`.
- Si hay tablero o issues, el ID es el mismo (`HU-04: Planning Poker`).
- Si la spec cambia después de implementada, se actualiza en el mismo commit que el cambio y se anota en "Historial".

## Proceso

1. Leé la historia y las specs relacionadas.
2. **Si faltan definiciones, preguntá** antes de escribir (`grill-me` si son muchas). No inventes reglas: lo dudoso va en "Preguntas abiertas".
3. Escribí la spec con la plantilla del modo. No saltees secciones: si una no aplica, poné "No aplica" y por qué.
4. Numerá los criterios `CA-XX.N`. **Cada CA tiene que poder verificarse** con un escenario, un test, un chequeo automático o un checklist con una pregunta de sí o no. Si no, reescribilo.
5. Cubrí casos límite y errores reales: vacío, cero, negativo, máximo, duplicado, estado inválido, datos de otro usuario o proyecto.
6. Mostrale la spec al usuario y **esperá su OK** antes de seguir. Al aprobarla, cambiá el estado a `Aprobada`.

## Plantilla: modo completo

```markdown
# HU-XX: <Título>

**Historia:** Como <rol>, quiero <acción>, para <beneficio>.
**Issue:** #<n>  ·  **Sprint:** <N>  ·  **Story points:** <SP>      (borrar lo que no aplique)
**Estado de la spec:** Borrador | Aprobada | Implementada

## 1. Objetivo
Qué problema resuelve y para quién, en 2 a 4 líneas.

## 2. Entradas
| Dato | Tipo | Obligatorio | Validación |
|---|---|---|---|

## 3. Salidas esperadas
Qué devuelve, en qué estado queda o qué ve el usuario.

## 4. Reglas de negocio
- **RN-XX.1:** ...

## 5. Restricciones
Técnicas o de dominio.

## 6. Casos límite
- ...

## 7. Condiciones de error
| Situación | Error | Mensaje / comportamiento |
|---|---|---|

## 8. Criterios de aceptación
- **CA-XX.1:** Dado ..., cuando ..., entonces ...

## Decisiones tomadas
- ...

## Preguntas abiertas
- ...

## Historial
- AAAA-MM-DD: creada.
```

## Plantilla: modo corto (liviano)

```markdown
# HU-XX: <Título>

**Historia:** Como <rol>, quiero <acción>, para <beneficio>.
**Estado de la spec:** Borrador | Aprobada | Implementada

## Objetivo
2 a 3 líneas.

## Reglas
- **RN-XX.1:** ...

## Casos límite
- ...

## Criterios de aceptación
| CA | Dado / cuando / entonces | Se verifica con |
|---|---|---|
| CA-XX.1 | Dado ..., cuando ..., entonces ... | Chequeo automático · Checklist · Escenario BDD |

## Checklist (lo firma el dueño del proyecto)
- [ ] CA-XX.N: <pregunta de sí o no> — firmado: <fecha>

## Preguntas abiertas
- ...

## Historial
- AAAA-MM-DD: creada.
```

## Revisar una spec existente

Chequeá:
- que estén todas las secciones de su modo
- que los CA estén numerados y sean verificables
- que cada regla tenga al menos un CA
- que los errores tengan nombre concreto (modo completo)
- que los casos límite sean reales y no genéricos

Reportá lo que falta en una lista corta.
