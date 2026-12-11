# {{NOMBRE_PROYECTO}}

{{DESCRIPCION_CORTA}}

**Forma de trabajo:** modo **completo** (SDD + BDD + TDD + trazabilidad). Guía: `docs/METODOLOGIA.md`.

## Reglas para Claude

1. **Explicá cada cambio:** qué cambiaste, por qué y cómo verificarlo. Si usás algo no obvio del lenguaje, explicalo en una línea.
2. **No inventes reglas de negocio.** Si la spec no lo define, preguntá.
3. **No implementes sin spec.** Si la historia no tiene `docs/specs/HU-XX-*.md`, usá primero la skill `sdd-spec` (modo completo).
4. **Test primero.** Nada de código de dominio sin un test que falle antes (skill `tdd`).
5. **No hagas `git push`, ni publiques, ni toques issues, tableros o cuentas, sin confirmación explícita.**
6. Escribí en español (identificadores de código consistentes con lo que ya exista).

## Flujo por historia de usuario

1. **Refinar** la historia (si hay dudas: `grill-me`).{{SCRUM_PASO_1}}
2. **Spec SDD** → `docs/specs/HU-XX-*.md` (`sdd-spec`). Esperar OK.
3. **Escenarios BDD** → `features/HU-XX-*.feature` + steps en rojo (`bdd`).
4. **TDD** del núcleo, ciclo por ciclo, con un commit por etapa (`tdd`).
5. **Adaptadores e interfaz** sobre el núcleo ya testeado.
6. **Revisión** del cambio (`/review`).
7. **Trazabilidad** verificada antes de cerrar la historia (`trazabilidad`).

## Convenciones

**IDs:** `HU-XX` (historia) · `RN-XX.N` (regla de negocio) · `CA-XX.N` (criterio de aceptación) · `DEF-XX` (defecto).

**Commits:**
```
docs(HU-04): spec de ...
test(HU-04): [RED] ...
feat(HU-04): [GREEN] ...
refactor(HU-04): [REFACTOR] ...
fix(DEF-03): ...
```
No hacer squash de los commits RED/GREEN/REFACTOR.

**Trazas en el código:** tests con `CA-XX.N` en el nombre (o comentario `Traza: HU-XX CA-XX.N`); funciones principales con `Implementa HU-XX (RN-XX.N)`.

{{RAMAS}}

## Estructura

```
{{ESTRUCTURA}}
features/              # escenarios BDD (.feature)
docs/specs/            # specs SDD por historia
docs/trazabilidad.md   # matriz
{{SCRUM_ESTRUCTURA}}
```

## Comandos

```bash
{{COMANDOS}}
```

## Definition of Done (por historia)

- Spec aprobada en `docs/specs/`.
- Todos los CA con escenario BDD (o `@manual` justificado) y test, en verde.
- Commits RED → GREEN (→ REFACTOR) en el historial.
- {{LINT}} limpios; cambio revisado{{REVISION_EQUIPO}}.
- Matriz de trazabilidad actualizada, sin huecos sin justificar.
