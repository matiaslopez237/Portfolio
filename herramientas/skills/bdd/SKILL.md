---
name: bdd
description: Escribe escenarios BDD Given-When-Then a partir de una spec SDD y los automatiza (godog en Go, @cucumber/cucumber + Playwright en web/JS). Usar cuando el usuario pide escenarios, BDD, Gherkin, archivos .feature, step definitions, o después de aprobar una spec con código.
---

# BDD

Los escenarios salen de los **criterios de aceptación** de la spec (`docs/specs/HU-XX-*.md`). Tienen que cubrir casos **normales, alternativos, límite y de error**, y automatizarse siempre que se pueda.

## Convenciones (iguales en todos los lenguajes)

- Un archivo por historia: `features/HU-XX-nombre-corto.feature`.
- Palabras clave en inglés (`Feature`, `Scenario`, `Given`, `When`, `Then`, `And`, `But`) y el texto en español.
- **Tags obligatorios:**
  - `@HU-XX` en la `Feature`.
  - `@CA-XX.N` en cada `Scenario` (uno o más).
  - Un tipo de caso: `@normal`, `@alternativo`, `@limite` o `@error`.
  - `@manual` cuando no se puede automatizar, con un comentario que explique por qué.
- **Todos los CA** de la spec tienen al menos un escenario, y aparece al menos uno de cada tipo de caso.
- El escenario se escribe **antes** de implementar: arranca en rojo o en `pending`, nunca pasando en falso.

```gherkin
@HU-04
Feature: Planning Poker
  Como integrante del equipo
  quiero votar sin ver los votos de los demás
  para evitar sesgos de anclaje

  @CA-04.1 @normal
  Scenario: Los votos permanecen ocultos hasta cerrar la votación
    Given una ronda de votación abierta para "HU-07"
    When "Ana" vota 5 puntos
    Then los votos visibles de la ronda son 0

  @CA-04.5 @error
  Scenario: Un integrante no puede votar dos veces en la misma ronda
    Given "Ana" ya votó 5 puntos
    When "Ana" vota 8 puntos
    Then se rechaza el voto con el error "voto duplicado"
```

## Configuración: Go (godog)

- Dependencia: `github.com/cucumber/godog` (`go get github.com/cucumber/godog@latest`, previo OK).
- Runner `test/bdd/bdd_test.go`: `TestFeatures` con `godog.TestSuite{ScenarioInitializer: InitializeScenario, Options: &godog.Options{Format: "pretty", Paths: []string{"../../features"}, TestingT: t}}`.
- Steps por historia en `test/bdd/huXX_steps_test.go`:
  - el estado vive en un struct que se limpia en `ctx.Before`
  - los steps llaman a los **casos de uso**, no a la interfaz
  - los steps sin implementar devuelven `godog.ErrPending`
  - los errores se comparan con `errors.Is` contra el error de la spec
- Correr: `go test ./test/bdd/ -v` (y `go test ./...` incluye BDD).

## Configuración: web / JS (cucumber + Playwright)

- Dependencias de desarrollo (previo OK): `npm i -D @cucumber/cucumber` y `playwright`, si no está.
- `cucumber.js` en la raíz:
  ```js
  export default { paths: ['features/**/*.feature'], import: ['features/steps/**/*.js'], format: ['progress-bar', 'summary'] };
  ```
- `package.json`: `"type": "module"` y `"test": "cucumber-js"`.
- `features/steps/world.js`:
  - abre Chromium en `Before` y lo cierra en `After`
  - guarda `page`
  - lleva la URL base en `process.env.BASE_URL`, por defecto `http://localhost:8080`
- Steps por historia en `features/steps/huXX.steps.js`, con `Given/When/Then` de `@cucumber/cucumber` y `expect` de `@playwright/test`, o `node:assert`.
- Un step sin implementar devuelve `'pending'`.
- Para sitios estáticos, el servidor tiene que estar corriendo (`py -m http.server 8080` o el de `.claude/launch.json`). Decíselo al usuario si no está.
- Correr: `npm test`, o una historia sola con `npx cucumber-js --tags @HU-06`.

## Al terminar

Mostrá la tabla: CA → escenario(s) → tipo → automatizado sí/no. Si algo queda sin cubrir, decilo.
