---
name: tdd
description: Ciclo TDD RED → GREEN → REFACTOR con evidencia en git (un commit por etapa, con el ID de la historia). Usar al implementar lógica de una historia con spec aprobada, cuando el usuario dice TDD, "test primero", "rojo verde", o al arreglar un defecto (DEF-XX).
---

# TDD con evidencia en git

Sirve para la lógica: reglas de negocio, cálculos, validaciones y comportamiento de la interfaz con JS propio. La spec tiene que estar **Aprobada** antes de empezar.

## El ciclo (por cada CA o regla)

1. **RED:** escribí el test del criterio (`CA-XX.N` en el nombre o en un comentario `Traza: HU-XX CA-XX.N`).
   - Corré los tests y **mostrá que falla, y que falla por el motivo correcto**: no por un error de sintaxis ni por un import roto.
   - Commit: `test(HU-XX): [RED] <qué comprueba>`.
2. **GREEN:** el código **mínimo** para que pase, sin adelantarte al siguiente CA.
   - Corré todos los tests: tienen que estar en verde.
   - Agregá `Implementa HU-XX (RN-XX.N)` en la función o el bloque principal.
   - Commit: `feat(HU-XX): [GREEN] <qué hace>`.
3. **REFACTOR** (si hace falta): ordenar sin cambiar comportamiento, con los tests en verde antes y después.
   - Commit: `refactor(HU-XX): [REFACTOR] <qué se ordenó>`.

Repetir hasta cubrir todos los CA. **No hacer squash:** esos commits son la evidencia.

## Defectos

1. Primero un test que reproduzca el bug, en rojo: `test(DEF-XX): [RED] ...`.
2. Después el arreglo: `fix(DEF-XX): ...`.
3. Si el defecto revela una regla que faltaba, actualizá la spec y su "Historial".

## Comandos por lenguaje

| Lenguaje | Unitarios | BDD | Cobertura |
| --- | --- | --- | --- |
| Go | `go test ./...` | `go test ./test/bdd/ -v` | `go test ./... -coverprofile=coverage.out` + `go tool cover -func=coverage.out` |
| JS / web | `npx vitest run` o `node --test` | `npm test` (cucumber) | `npx vitest run --coverage` |

Meta de cobertura en el núcleo: 80% (modo completo). En modo liviano no hay meta: alcanza con que cada CA con código tenga su test.

## Reglas

- **Nada de código de producción sin un test que haya fallado antes.**
- Si un test pasa sin haber estado en rojo, sospechá: probablemente no prueba lo que creés.
- Explicá cada etapa en una línea: qué test, por qué falló, qué cambió para que pase.
