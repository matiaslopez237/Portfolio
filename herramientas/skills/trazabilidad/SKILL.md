---
name: trazabilidad
description: Genera o verifica la matriz de trazabilidad Historia → Spec → Criterios → Escenarios BDD / chequeos / checklist → Tests → Código → commits, en modo completo o liviano. Usar cuando el usuario pide trazabilidad, la matriz, preparar una demo, o verificar que una historia está terminada.
---

# Trazabilidad

Se apoya en **IDs que aparecen en todos los archivos**. Si algo no lleva su ID, no se puede trazar.

| Artefacto | Dónde | Cómo lleva el ID |
| --- | --- | --- |
| Historia | Tablero o issue (si hay) | Título `HU-XX: ...` |
| Spec | `docs/specs/HU-XX-*.md` | Nombre y título |
| Reglas | Dentro de la spec | `RN-XX.N` |
| Criterios | Dentro de la spec | `CA-XX.N` |
| Escenarios BDD | `features/HU-XX-*.feature` | `@HU-XX` y `@CA-XX.N` |
| Tests | `*_test.go`, `*.test.js`, `*.spec.js` | `CA-XX.N` en el nombre o `Traza: HU-XX CA-XX.N` |
| Chequeos (liviano) | `scripts/check.*` | `ca: 'CA-XX.N'` en cada chequeo |
| Checklist (liviano) | Sección "Checklist" de la spec | `- [x] CA-XX.N ... — firmado: fecha` |
| Código | Funciones o bloques principales | `Implementa HU-XX (RN-XX.N)` |
| Commits | git | `(HU-XX)` y `[RED]` / `[GREEN]` / `[REFACTOR]` |

## Generar la matriz

1. Listá las specs de `docs/specs/` y su estado.
2. Para cada `HU-XX`, buscá con Grep:
   - los CA de la spec
   - `@CA-XX.` en `features/`
   - `CA-XX.` en los tests
   - `ca: 'CA-XX.` en `scripts/`
   - los checklist firmados
   - `Implementa HU-XX` en el código
   - `git log --oneline --grep="(HU-XX)"`, separando RED, GREEN y REFACTOR
3. Corré lo que se pueda (tests, `npm test`, `npm run check`) y marcá qué pasa.
4. Escribí `docs/trazabilidad.md`:
   - **Modo completo:**
     - tabla resumen por historia: Spec ✓/✗ · CA con BDD (x/y) · CA con test (x/y) · Código ✓/✗ · TDD en git · BDD en verde
     - detalle CA por CA, con links relativos y hashes de commits
   - **Modo liviano:** una sola tabla, `HU | CA | Cómo se verifica (chequeo / checklist / escenario) | Estado ✓/✗/pendiente | Evidencia (archivo, commit o fecha de firma)`.
5. Terminá con una lista de **Huecos**: CA sin verificación, checklist sin firmar, código sin ID, historias con código sin commit RED.

**No inventes coberturas:** si no se encontró, va con ✗.

## Verificar una historia antes de cerrarla

Está terminada si:
- tiene spec Aprobada
- cada CA tiene su verificación en verde (escenario, test, chequeo o checklist firmado)
- en las partes con código hay al menos un ciclo RED → GREEN en git

Reportá qué falta.

## Demo

Elegí la historia más completa y armá `docs/demo-trazabilidad.md`: spec (criterios) → `.feature` o chequeo → test → código → commits en orden → los tests corriendo en verde.
