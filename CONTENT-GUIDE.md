# Guía de contenido — cómo se escribe una lección

Fuente de verdad del temario: `PLAN.md`. Este documento es el checklist operativo y describe **lo que el banco tiene hoy y lo que el CI exige**. Si algo no coincide con los scripts, mandan los scripts.

## Anatomía de una lección (7 bloques, ~15 min)

1. **Gancho** (1′): un dato pop que intriga.
2. **Concepto** (3′): teoría clara con LaTeX y visual.
3. **Ejemplo resuelto** (3′): paso a paso, cultura pop.
4. **Blueprint** (4′): el alumno rellena los pasos; andamiaje con pistas.
5. **Ejercicios** (4′): banco actual 3–5 por lección; **objetivo ≥6 y ≥2 tipos** (en curso).
6. **Trampa común**: el error clásico y por qué falla.
7. **Repaso**: preguntas de lecciones anteriores (las intercaladas las añade `generate.mjs`).

## Contrato que se valida en CI

- `title`, `hook`, `theory`, `example` en español.
- Al menos 1 ejercicio por lección (`validate.mjs`); hoy hay 3–5 por lección (481 en total).
- `misconception` presente en todas las lecciones.
- LaTeX: cada `formulas[].latex` del bundle y el LaTeX de los ejercicios de solución compilan en KaTeX (`scripts/lint-latex.mjs`, `scripts/check-coherence.mjs`).
- Coherencia (`scripts/check-coherence.mjs`): `mcq.answer` entero en rango y opciones sin duplicados exactos; `truefalse` booleano; `numeric` con `tol` numérica > 0 y ≤ 1; `short` con `answers`; ids de ejercicio únicos; `order` como permutación.
- Feedback (`validate-feedback --strict`): cada ejercicio con `hint`, `solution` (≥60 caracteres) y `explain` (≥40 palabras), sin pistas que filtren la solución.
- Prosa (`lint-boilerplate.mjs`, `lint-filler.mjs --strict`, `lint-prose.mjs --strict`): sin colas de repetición degeneradas, sin encabezados que absorban párrafos, sin markdown roto.
- Ítems (`scripts/check-items.mjs`): la respuesta no aparece escrita en el enunciado, sin enunciados duplicados y con la clave equilibrada tras el barajado de opciones del cliente.
- Contenido profundo en `content/es/<ID>.md`: 9 secciones, ≥2.500 palabras de prosa (`validate-content --strict --all`).

## Tono

- Directo, sin jerga innecesaria; define cada término la primera vez.
- Cultura pop **evergreen**: loot boxes, Spotify Wrapped, penales, Squid Game, cripto, memes consolidados. Evita referencias de semana.
- Ejemplos reales con números plausibles.
- Nunca «es obvio que…».
- Español de Colombia con **desviación típica**, **error estándar**, **nivel de significación** y coma decimal.

## Reglas de LaTeX

- En strings JS, **duplica cada barra invertida**: `\\frac`, `\\sum`, `\\bar`.
- Inline `$...$`; bloque `$$...$$`; coma decimal dentro de `{,}` en fórmulas.
- Nombres de fórmulas en `formulas[].name` como `{es,en}`.
- Sin caracteres de control (un `\f` o `\b` comido rompe la fórmula).

## Reglas de ejercicios

- Tipos: `mcq`, `truefalse` (afirmación, no pregunta), `numeric` (con `tol`), `short` (`answers` con variantes naturales) y `order` (soportado; hoy 0 ítems).
- `xp`: 10 por defecto.
- `jackpot: true` solo en repaso (1 ítem marcado hoy; el ×10 se sortea al 5 % en el cliente).
- La respuesta correcta nunca aparece en el enunciado; las opciones no se ordenan ni por longitud ni por posición: el cliente las baraja con un hash del `id`.
- Cada `explain` diagnosticando una opción debe citar una opción que exista de verdad.

## Numeración y slugs

- Lección: `A3-L1` (curso A, módulo 3, lección 1). Slug: `media-aritmetica`.
- Slugs en minúsculas con guiones, sin acentos.

## Archivos

- `data/<curso>.js` es la **fuente publicada** (bundle JSON; es lo que consume `scripts/generate.mjs`).
- `data/<curso>/<mod>.js` existe para editar cómodo y se regenera desde el bundle con `node scripts/split-bundle.mjs [curso]`.
- Si editas un módulo: `node scripts/sync-module.mjs <curso> <archivo> <MOD>` y después `node scripts/split-bundle.mjs <curso>`. Si editas el bundle, basta con `split-bundle`.
