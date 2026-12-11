---
name: iniciar-proyecto
description: Prepara un proyecto con la forma de trabajo de Matías (SDD + BDD + TDD + trazabilidad) en modo completo o liviano, o sube un proyecto liviano a completo. Usar cuando el usuario escribe /iniciar-proyecto, pide "setear la metodología", "arrancar un proyecto con SDD/BDD/TDD", "armar el CLAUDE.md con mi forma de trabajo" o "pasar a modo completo".
---

# Iniciar proyecto

Arma en el proyecto actual la forma de trabajo descrita en `METODOLOGIA.md` (en esta misma carpeta). Leelo antes de empezar: ahí está qué es cada modo y cuándo conviene.

## Argumentos

| Invocación | Qué hace |
| --- | --- |
| `/iniciar-proyecto` | Pregunta el modo y recomienda uno |
| `/iniciar-proyecto completo` | Modo completo directo |
| `/iniciar-proyecto liviano` | Modo liviano directo |
| `/iniciar-proyecto subir-a-completo` | Pasa un proyecto liviano a completo sin pisar nada |

## Reglas

- **Nunca pises archivos existentes.** Si ya hay un `CLAUDE.md`, `docs/specs/` o `features/`, mostrá qué hay y proponé una fusión (secciones nuevas al final, sin borrar). Aplicala solo con el OK del usuario.
- **No instales dependencias ni crees cuentas sin confirmar.** Antes de `npm install` o `go get`, decí qué paquete y para qué.
- **No hagas push.** Al final, un solo commit `chore: forma de trabajo SDD/BDD/TDD (modo X)`, solo si el usuario está de acuerdo.
- Hablá en español, claro y sin tecnicismos innecesarios.

## Paso 1: reconocer el proyecto (sin preguntar lo que se puede ver)

Mirá la raíz: `go.mod`, `package.json` (y si tiene `next`, `react`, `playwright`), `index.html` suelto, `.git`, `CLAUDE.md`, `PRODUCT.md`, carpetas `docs/`, `features/`, `test/`. De ahí sacás el lenguaje y si ya hay algo armado.

## Paso 2: preguntas (una ronda, máximo 4, con tu recomendación)

Usá la herramienta de preguntas si existe:
1. **Modo** (solo si no vino como argumento): completo o liviano. Recomendá según la regla práctica de `METODOLOGIA.md`: si un error le cuesta plata o datos a alguien, completo; si es de gusto, liviano.
2. **Tipo de proyecto**, si no quedó claro: Go, web estática, Next.js/React, marca o diseño, otro.
3. **Solo o en equipo:** cambia la revisión (PR con otro integrante) y las ramas.
4. **Scrum** (solo en modo completo): sí → se arma `docs/scrum/`; no → se omite.

## Paso 3: armar la estructura

### Modo completo
- `CLAUDE.md` desde `plantillas/CLAUDE-completo.md`, reemplazando los `{{...}}`:
  - `{{ESTRUCTURA}}` y `{{COMANDOS}}` según el lenguaje (tabla de abajo).
  - `{{LINT}}`: Go → "`go vet` y `gofmt`"; JS/TS → "lint y formato".
  - `{{RAMAS}}`: en equipo → "**Ramas:** `main` protegida; una rama por historia (`hu-04-nombre`); PR con revisión de otro integrante."; solo → se borra la línea.
  - `{{REVISION_EQUIPO}}`: en equipo → " y por otro integrante (PR)"; solo → vacío.
  - `{{SCRUM_PASO_1}}` / `{{SCRUM_ESTRUCTURA}}`: con Scrum → " Historia en el tablero como `HU-XX: título`." y "`docs/scrum/sprint-N/   # planning, review, retro`"; sin Scrum → vacío.
- `docs/specs/` (vacío, con un `.gitkeep`).
- `features/` + el runner BDD del lenguaje (skill `bdd`, sección "Configuración").
- `docs/trazabilidad.md` con el encabezado de la skill `trazabilidad` (modo completo) y la tabla vacía.
- Con Scrum: `docs/scrum/product-backlog.md` con una tabla `ID | Historia | Prioridad | SP | Estado`.
- `docs/METODOLOGIA.md`: copia de la guía de esta skill.

### Modo liviano
- `CLAUDE.md` desde `plantillas/CLAUDE-liviano.md`.
  - `{{SCRIPT_CHEQUEO}}`: `scripts/check.mjs` (web/JS) o `scripts/check.sh`.
  - `{{COMANDO_CHEQUEO}}`: `npm run check`.
- `docs/specs/`, `docs/trazabilidad.md` (encabezado del modo liviano) y `docs/METODOLOGIA.md`.
- `scripts/check.mjs` con el esqueleto de abajo, y el script `"check"` en `package.json` (crealo con `npm init -y` si no existe, previo OK).
- `features/` y el runner BDD **solo** si el proyecto tiene código con lógica (formularios, JS propio). Si no, se agrega cuando aparezca la primera historia con código.

Esqueleto de `scripts/check.mjs` (cada chequeo lleva su CA; sale con código 1 si alguno falla):

```js
// Chequeos automáticos de criterios de aceptación (modo liviano).
// Cada chequeo lleva el ID del criterio que verifica: así lo encuentra la trazabilidad.
const chequeos = [
  // { ca: 'CA-01.1', desc: 'PRODUCT.md tiene la sección ## Marca', run: async () => true },
];

let fallas = 0;
for (const c of chequeos) {
  let ok = false, detalle = '';
  try { ok = await c.run(); } catch (e) { detalle = ' — ' + e.message; }
  if (!ok) fallas++;
  console.log(`${ok ? '✓' : '✗'} ${c.ca} ${c.desc}${detalle}`);
}
console.log(`\n${chequeos.length - fallas}/${chequeos.length} criterios en verde`);
process.exit(fallas ? 1 : 0);
```

### Por lenguaje

| Lenguaje | `{{ESTRUCTURA}}` | `{{COMANDOS}}` | BDD |
| --- | --- | --- | --- |
| Go | `cmd/`, `internal/domain/`, `internal/app/`, `internal/adapters/`, `test/bdd/` | `go test ./...` · `go test ./test/bdd/ -v` · `go test ./... -coverprofile=coverage.out` · `go vet ./...` · `gofmt -l .` | godog |
| Web estática / JS | `index.html`, `style.css`, `scripts/`, `features/steps/` | `npm test` (cucumber) · `npm run check` | `@cucumber/cucumber` + Playwright |
| Next.js / React | `app/` o `src/`, `features/steps/` | `npm test` (cucumber) · `npm run test:unit` (vitest) · `npm run lint` | `@cucumber/cucumber` + Playwright; unitarios con vitest |
| Marca / diseño | `brand/`, `scripts/` | `npm run check` | No (modo liviano) |

## Paso 4: `subir-a-completo`

1. Leé el `CLAUDE.md` y las specs existentes.
2. Por cada spec corta, listá las secciones que le faltan respecto a la plantilla completa de `sdd-spec`. **No las completes inventando:** dejá "Pendiente de definir" y anotá preguntas en "Preguntas abiertas".
3. Agregá el runner BDD si no está. Pasá a escenarios `.feature` los chequeos de `scripts/check.mjs` que verifican comportamiento, y dejá los chequeos de archivos o tamaños en el script.
4. Reemplazá en `CLAUDE.md` las secciones "Flujo" y "Definition of Done" por las del modo completo. El resto queda igual.
5. Regenerá `docs/trazabilidad.md` en modo completo (skill `trazabilidad`).
6. Mostrá un resumen: qué se agregó, qué specs quedaron con preguntas abiertas y qué falta para la Definición de terminado.

## Paso 5: cerrar

Mostrá el árbol de lo creado y el `CLAUDE.md` final, y explicá en 3 a 5 líneas cómo sigue: "la próxima historia arranca con su spec". Proponé el commit y hacelo solo con el OK.
