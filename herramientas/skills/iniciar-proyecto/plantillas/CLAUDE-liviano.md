# {{NOMBRE_PROYECTO}}

{{DESCRIPCION_CORTA}}

**Forma de trabajo:** modo **liviano** (SDD + verificación por criterios; BDD y TDD solo en las historias con código). Guía: `docs/METODOLOGIA.md`.

## Reglas para Claude

1. **Explicá cada cambio:** qué cambiaste, por qué y cómo verificarlo, en lenguaje simple.
2. **No inventes reglas ni datos.** Si la spec no lo define, preguntá.
3. **No arranques una historia sin spec aprobada** (`docs/specs/HU-XX-*.md`, skill `sdd-spec` en modo corto).
4. **En las historias con código: test primero** (skills `bdd` y `tdd`).
5. **No hagas `git push`, ni publiques, ni toques cuentas (Instagram, WhatsApp, dominios), sin confirmación explícita.**
6. Escribí en español.

## Flujo por historia

1. **Spec corta** → `docs/specs/HU-XX-*.md` (`sdd-spec`, modo corto). Esperar OK.
2. **Hacer el trabajo.**
3. **Verificar cada criterio:**
   - Lo medible → chequeo en `{{SCRIPT_CHEQUEO}}` con el ID `CA-XX.N` en cada línea (`{{COMANDO_CHEQUEO}}`).
   - Lo de gusto → checklist en la spec, que firma el dueño del proyecto con fecha.
   - Historias con código → `.feature` + tests en rojo primero, commits `[RED]` → `[GREEN]` (`bdd`, `tdd`).
4. **Trazabilidad** simple en `docs/trazabilidad.md` (`trazabilidad`, modo liviano).
5. **Mostrar** el resultado (captura) y resumir en 3 a 5 líneas.

## Convenciones

**IDs:** `HU-XX` · `RN-XX.N` · `CA-XX.N` · `DEF-XX`.

**Commits:** `docs(HU-XX): spec ...` · `feat(HU-XX): ...` · `fix(DEF-XX): ...` · `chore: ...`. En historias con código: `test(HU-XX): [RED] ...` → `feat(HU-XX): [GREEN] ...`.

## Comandos

```bash
{{COMANDOS}}
```

## Definition of Done (por historia)

- Spec aprobada.
- Cada criterio verificado: chequeo en verde, checklist firmado, o escenario/test en verde.
- Trazabilidad actualizada.
- Resultado revisado por el dueño del proyecto.
