# Plan — Auditoría atómica y mejora integral de Jackpot Estadístico

**Slug:** `auditoria-atomica-app` · **Fecha:** 2026-12-28 · **Base:** commit `3b93349` · **Informe previo del que parte:** `audit/AUDITORIA-PARES-CIEGOS-2026-12-28.md` (47/100, 17 B1, 64 B2/B3)

---

## Objetivo

Llevar `D:\13. PAGINAS WEB\Aprende-estadistica-online-gratis` de **47/100** a **≥90/100** con **0 B1**, auditando cada capa de forma atómica (contenido, evaluación, datos, runtime, CI, rendimiento, accesibilidad, SEO, legal, diseño, Android/PWA, retención, viralidad, competencia y clientes simulados), corrigiendo todos los defectos verificados y superando a los 25 competidores principales en lo que un alumno hispanohablante valora.

**Cobertura atómica (cada dimensión tiene su unidad, su agente y su prueba):**

| # | Dimensión | Quién la audita | Evidencia de cierre |
|---|---|---|---|
| D01 | Exactitud estadística/matemática | `sci/estadistico` ×5 + `sci/matematico` | cálculo recalculado y pegado |
| D02 | Ítems y validez de evaluación | `sci/estadistico` (psicometría) | métricas de sesgo/longitud/clave |
| D03 | Currículo y alineación (ICFES/DBA/GAISE) | `biz/product-manager` (encarnado) + `sci/estadistico` | matriz objetivo→ejercicio |
| D04 | Datos y reproducibilidad | `data/data-scientist` | SHA/recálculo contra CSV |
| D05 | Runtime JS y generador | `qa/surgeon-reviewer` + `lang/javascript-pro` | E2E en Chrome bajo prefijo |
| D06 | CI, validadores y reproducibilidad de build | `qa/qa-expert` | mutaciones deben fallar |
| D07 | Rendimiento | `qa/performance-engineer` | CDP con cifras antes/después |
| D08 | Accesibilidad y móvil | `qa/accessibility-tester` (pergamino) + `qa/ui-ux-tester` | WCAG 2.2 AA + 360 px |
| D09 | SEO técnico | `domain/seo-specialist` (pergamino) | `audit-meta.mjs` en verde |
| D10 | Legal, licencias, privacidad | `biz/legal-advisor` + `qa/gdpr-ccpa-compliance` | páginas legales + avisos |
| D11 | Diseño visual / sistema | `core/ui-designer` + skill `nexu-open-design` | `audit/visual/design-system.md` |
| D12 | App Android (Material 3 + PWA) | `core/mobile-developer` + `qa/ui-ux-tester` | instalable y offline en Chrome |
| D13 | Retención y viralidad | `soc/antropologo`, `soc/psicologo`, `soc/sociologo`, `biz/growth-loops` | plan + mecánicas implementadas |
| D14 | Competencia (25) | `research/competitive-analyst`, `research/market-researcher`, `domain/seo-specialist` | `audit/competencia/matriz.csv` |
| D15 | Clientes y pares ciegos | 8 personas + subagentes «novatos» + 13 paneles | `audit/personas/sesiones.md` |
| D16 | Documentación y contratos | `biz/technical-writer` (encarnado) | README/guía contra realidad |

---

## Archivos

**Existentes que se tocan** (abiertos y verificados en esta sesión):

- Contenido y datos: `content/es/*.md` (115), `data/fundamentos.js`, `data/descriptiva.js`, `data/probabilidad.js`, `data/inferencial.js` (bundles publicados), `data/fundamentos/*.js`, `data/descriptiva/*.js`, `data/probabilidad/*.js`, `data/inferencial/*.js` (módulos; B y C desfasados), `es/datos/index.html`, `es/datos/*.csv` (5), `es/proyecto/index.html`, `es/repaso/index.html`, `es/lab/index.html`, `es/glosario/index.html`.
- Generador: `scripts/generate.mjs`, `scripts/lib/render.mjs`, `scripts/serve-site.mjs`, `scripts/make-datasets.mjs`, `scripts/sync-module.mjs`.
- Runtime: `assets/js/lesson-engine.js`, `assets/js/quiz.js`, `assets/js/progress.js`, `assets/js/gamification.js`, `assets/js/exam.js`, `assets/js/diploma.js`, `assets/js/formula-lab.js`, `assets/js/charts.js`, `assets/js/symbols.js`, `assets/js/sound.js`, `assets/js/casino-bg.js`, `assets/js/translate.js`, `assets/js/i18n.js`.
- Estilos: `assets/css/main.css`, `assets/css/lesson.css`.
- Validadores/CI: `scripts/validate.mjs`, `scripts/validate-content.mjs`, `scripts/validate-feedback.mjs`, `scripts/audit-exercises.mjs`, `scripts/check-alignment.mjs`, `scripts/lint-prose.mjs`, `scripts/lint-filler.mjs`, `scripts/check-a11y.mjs`, `scripts/check-links.mjs`, `scripts/check-ux.mjs`, `scripts/check-site.mjs`, `scripts/lib/a11y-browser.mjs`, `.github/workflows/validate.yml`, `.github/workflows/deploy.yml`.
- Herramientas de auditoría reutilizables: `audit/work/lint-latex.mjs`, `audit/work/check-answers.mjs`, `audit/work/item-bias.mjs`, `audit/work/check-length-cue.mjs`, `audit/work/bundle-vs-module.mjs`, `audit/work/audit-short-tf.mjs`, `audit/work/currency.mjs`, `audit/work/check-quiz-a11y.mjs`.
- Docs y páginas raíz: `README.md`, `CONTENT-GUIDE.md`, `PLAN.md`, `ESTADO-DEEPDIVE.md`, `AUDITORIA-FINAL.md`, `audit/findings.jsonl`, `audit/REMEDIATION.md`, `LICENSE`, `index.html`, `404.html`, `robots.txt`.
- Informe que manda en F1–F2: `audit/AUDITORIA-PARES-CIEGOS-2026-12-28.md` (IDs V01–V90).

**Nuevos que se crean:**

- Validadores: `scripts/lint-latex.mjs`, `scripts/check-coherence.mjs`, `scripts/check-items.mjs`, `scripts/check-ux.mjs` (reescrito), `scripts/check-budget.mjs`, `scripts/check-objectives.mjs`, `scripts/audit-meta.mjs`, `scripts/test-e2e.mjs`, `scripts/split-bundle.mjs`, `scripts/check-legal.mjs`.
- CI y build: `package.json`, `package-lock.json`, `.github/workflows/validate.yml` y `deploy.yml` reescritos.
- App Android/PWA: `manifest.webmanifest`, `sw.js`, `assets/js/pwa.js`, `assets/icons/icon-192.png`, `assets/icons/icon-512.png`, `assets/icons/icon-maskable-512.png`, `assets/icons/favicon.svg`.
- Páginas legales: `es/privacidad/index.html`, `es/aviso-legal/index.html`, `THIRD-PARTY-NOTICES.md`.
- Datos/nuevos: `audit/banco-2026-10/` (copia de los módulos viejos con los 55 `numeric`), `es/datos/dane-*.csv` (dataset real nuevo, con diccionario), `es/datos/palmer-README.md`.
- Salidas de auditoría: `audit/baseline/2026-12-28.txt`, `audit/competencia/matriz.csv`, `audit/competencia/informe.md`, `audit/competencia/seo-keywords.md`, `audit/consumo/{antropologia,psicologia,sociologia,plan-retencion-viralidad}.md`, `audit/personas/{personas,sesiones}.md`, `audit/visual/{design-system,screens}.md`, `audit/visual/screenshots/`, `audit/AUDITORIA-PARES-CIEGOS-2027-01.md`, `audit/FIXES-2027-01.md`.

**Fuera del repo (entrega del proyecto):** `C:\Users\USER\Documents\opencode projects\aprende-estadistica-online-gratis\{brief.md,plan.md,status.md,output\}`.

---

## Supuestos

| # | Supuesto | Comprobación hecha | Si cae |
|---|---|---|---|
| S1 | `data/<curso>.js` es lo que se publica; `data/probabilidad/*.js` y `data/inferencial/*.js` están desfasados (241 ítems distintos) | `audit/work/bundle-vs-module.mjs` → 241 distintos; `scripts/generate.mjs` solo importa los bundles | F0.02 congela los módulos viejos en `audit/banco-2026-10/` antes de regenerarlos |
| S2 | El sitio es estático, sin backend, sin cuentas, sin cookies propias; hosting GitHub Pages | no existe `package.json` ni endpoints; `progress.js` solo usa `localStorage`; workflows solo Pages | si el dueño quiere backend (push, ranking, cuentas), se abre plan aparte |
| S3 | Solo se publica español; `content/en/` es legado | `_site/en` no existe; `generate.mjs` itera `lang="es"` | si se pide inglés, se reabre `validate-content` |
| S4 | Los agentes de subagente disponibles son los 13 usados el 2026-12-28; `qa/accessibility-tester`, `domain/seo-specialist`, `biz/technical-writer`, `biz/product-manager`, `biz/content-quality-editor` fallan por `model: nvidia/glm-5.3-flash` | errores «Model unavailable» en esta sesión y revisión de `C:\Users\USER\.config\opencode\agents\*.md` | esos cinco roles se encarnan leyendo su pergamino (como ya se hizo) |
| S5 | MCP disponible: solo `browseros-neo` (`tools["browseros-neo"].run`). `renor`, `open-design`, `opentv`, `opengame` no están conectados | `tools.search({namespace})` devolvió vacío para open-design/opentv/renor | la investigación usa `browseros-neo` + `websearch`/`webfetch`; el diseño usa la skill local `nexu-open-design` |
| S6 | `vendor/katex` no está en el repo; solo `deploy.yml` lo copia | `.gitignore` y árbol del repo | F7.02 propone render en build; si el dueño prefiere no añadir dependencia de build, se hace solo la ruta CDN+vendor actual optimizada |
| S7 | El titular legal es la persona tras «Adeptus Vinictus II» / «Alejandro Quintero Ruiz»; los pies publican nombre y LinkedIn | **NO comprobado** — requiere que el dueño confirme nombre, correo y país | F6.04 usa un marcador `[TITULAR PENDIENTE]` y **no** publica hasta confirmación; es bloqueante solo para F6.04 |
| S8 | «App Android» = PWA instalable (Chrome/Android) sobre el sitio estático, no una app nativa en Play Store | no hay código nativo ni cuenta de Play; el repo es web estática | si el dueño quiere APK/Play Store (TWA/WebView), se abre plan aparte; el diseño Material 3 vale igual |
| S9 | Los competidores se pueden fichar en vivo con `browseros-neo` + búsqueda; algunos exigirán registro/pago para ver el detalle | se acepta como límite y se marca en la ficha con fecha y fuente | las fichas no verificadas se marcan «no verificado» |
| S10 | Este plan se aprueba antes de tocar la aplicación | regla del repo y `commands/plan.md` | si no se aprueba, no se ejecuta |

**Decisiones que necesitan al dueño (responder antes de F8/F9/F10):**
1. ¿Mantener el nombre/marca «Jackpot Estadístico» y la estética casino, o renombrar? (afecta F6, F8, F9, F10)
2. ¿Titular legal, correo y país para `LICENSE`, privacidad y aviso legal? (S7)
3. ¿Se acepta PWA como «app Android»? ¿Se busca Play Store más adelante? (S8)
4. ¿La estética Material 3 respeta la marca actual o se rediseña la identidad visual completa?
5. ¿Se acepta un backend mínimo opcional (push, ranking, analítica sin cookies) o la regla «solo estático / sin tracking» es dura?

### Decisiones del dueño (2026-12-28) — aprobadas

1. **1A** — mantener «Jackpot Estadístico»; casino como capa de gamificación; bajar densidad visual de casino en pantallas de estudio; portada conserva el tono.
2. **2A** — titular legal **Alejandro Quintero Ruiz** (nombre que ya figura en pies), proyecto «Jackpot Estadístico», alias técnico «Adeptus Vinictus II», país Colombia; correo de contacto: **pendiente de que lo facilite el dueño** → en F6.03/F6.04 usar `[correo]` hasta que lo dé.
3. **3 — aplazada** — «no apps por el momento, pero tenlo en cuenta»: PWA/manifest/service-worker e «Instalar app» **no se hacen en este plan** (F8.06, F9.06-install, F9.05-notificación quedan como deuda anotada para un plan posterior). El diseño Material 3 (F8.01–F8.05, F8.07–F8.10) sí se hace.
4. **4A** — evolución, no rediseño: Material 3 sobre tokens actuales (ámbar `#ffb703`/`#fb8500`, tinta oscura), superficies neutras; landing/casino en portada; lección/repaso/lab con apariencia de app.
5. **5A** — 100 % estático y privado; sin backend, sin cuentas, sin terceros, sin push real; métricas locales + export.

---

## Pasos

Convención: cada paso tiene ID; no empieza hasta que el anterior está en verde. **Un paso = un cambio verificable** (varios archivos solo si forman un mismo arreglo atómico). Los agentes van en cursiva; los pergaminos disponibles a los que no se me puede llamar como subagente se «encarnan» leyéndolos (regla del repo). MCP/skill: `browseros-neo` = `BOS`; `websearch`/`webfetch` = `WS`; skill `nexu-open-design` = `NOD`; `tools.image_generate` = `IMG`; yo = `AV`.

### F0 — Fundación (media jornada)

- **F0.01** Congelar línea base: ejecutar los 11 validadores y guardar salida cruda en `audit/baseline/2026-12-28.txt`; `git tag audit-2026-12-28`. *AV (pergamino qa/qa-expert)*.
- **F0.02** Copiar los módulos viejos `data/probabilidad/*.js` y `data/inferencial/*.js` a `audit/banco-2026-10/` (ahí están los 55 `numeric`). *AV*. Verificación: 20 archivos + `grep -c numeric` > 0.
- **F0.03** Crear `scripts/split-bundle.mjs` (bundle → un archivo por módulo) y regenerar los módulos B y C desde los bundles; `bundle-vs-module` debe dar 0 distintos. *lang/javascript-pro*. (F4-005, V59)
- **F0.04** Añadir `--base=/aprende-estadistica-online-gratis-web/` a `scripts/serve-site.mjs` para probar el subpath en local. *lang/javascript-pro*.
- **F0.05** `package.json` con `"type":"module"`, `katex` 0.16.9 exacto, scripts `validate`, `build`, `test`, `audit:ux`; generar `package-lock.json` (`npm install --package-lock-only`); `npm ci` en workflows; acciones por SHA y `ubuntu-24.04`. *qa/qa-expert*.

### F1 — Sangre: B1/B2 de runtime y CSS (una línea o pocas cada una)

Fuente: §4, §5.3, §5.6 de `audit/AUDITORIA-PARES-CIEGOS-2026-12-28.md`.

- **F1.01** V01: `assets/js/lesson-engine.js:173` → `nextA.href=NAV.next.url` (sin `window.SITE_BASE+`). *AV*. Verif: `new URL` bajo subpath + test E2E (F5.08).
- **F1.02** V02: `scripts/generate.mjs:115` añadir `answers:q.answers, explain:q.explain` al objeto de `exIndex`. *AV*. Verif: `_site/exercises-index.js` → short con answers 179/179.
- **F1.03** V38: `lesson-engine.js` — si `!window.LESSON`, llamar a `refreshChip()` y salir; pintar el chip de progreso en todas las páginas (mover `refreshChip` a `progress.js` o incluirlo en la plantilla). *lang/javascript-pro*. Verif: consola sin TypeError en `/es/` y 4 cursos; `#progress-chip` no vacío en las 12 plantillas.
- **F1.04** V39: `quiz.js`/`gamification.js` → `window.refreshChip()` tras cada acierto/fallo. Verif: acierto E1 y chip sube en la captura/DOM.
- **F1.05** V40: `lesson-engine.js:119-121` mostrar `sol-${i}` al pulsar Pista (y al fallar el paso). Verif: 3/3 soluciones visibles en `media-aritmetica`.
- **F1.06** V41: `assets/js/formula-lab.js:184` añadir `60:2.000` a `anchors`. Verif: `tCrit(55..59)` finitos.
- **F1.07** V42: `quiz.js:116` → `recordAttempt(q.id, ok, !prevAttempt || !prevAttempt.tries)`; `progress.js:25` no pisar `first` si ya no es `null`. Verif: simulación localStorage → no se reescribe `first`.
- **F1.08** V43: desbloquear `biblioteca` (4 cursos completos) en `badgeCheck`/`render.mjs:211` y `marmota` al completar repaso (repaso/quiz); *lang/javascript-pro*. Verif: grep de `unlock(` y prueba de badges.
- **F1.09** V44: `lesson-engine.js:184` y `formula-lab.js:329` — invocar `render()`/`mountAll()` aunque KaTeX falle (timeout + `loadCdn` con `onerror`). Verif: bloqueando `*katex*` en CDP, la lección pinta ejercicios; lab pinta bloques.
- **F1.10** V45: bandera `rewarded` en el modo descubrimiento de `formula-lab.js:254`. Verif: segundo clic no incrementa XP.
- **F1.11** V69: `quiz.js:108-117` — si `ans===null || ans===""` mostrar «Elige o escribe una respuesta» y no registrar intento/racha. Verif: clic en Comprobar vacío deja `localStorage` intacto.
- **F1.12** V47/V66: `assets/css/main.css` y `lesson.css` — `flex-wrap:wrap` en `.site-nav`/`.nav-links`, media ≤720 px que compacte `#progress-chip`, `@media (max-width:900px){.toc{position:static}}`, `.table-wrap{overflow-x:auto}` y envolver la tabla del glosario. Verif: `scrollWidth==clientWidth` a 360 en las 8 páginas (con el `check-ux` nuevo).
- **F1.13** V67/V68/V74: `main.css` — H1 de la landing sin gradiente en claro (color sólido `var(--accent-2)`), `var(--accent-ink)` en `.level-banner`, `.bp-num`, `.badge.earned`, `.steps li::before`; `formula-lab.js` `PARAM_COLORS` con variante clara. Verif: script de contraste → 0 fallos.
- **F1.14** V70: regla `.btn:disabled{opacity:.45;cursor:not-allowed;pointer-events:none}` en `main.css`. Verif: computed opacity ≠ 1.
- **F1.15** V46: `progress.js` `load()` que valide campo a campo (tipos) y `Object.assign({}, defaults, saneado)`; añadir UI de exportar/importar/reiniciar en `es/repaso/index.html` (o portada) usando `exportJSON/importJSON/reset`. Verif: `{"completed":null}` no rompe la lección; botones presentes y probados.
- **F1.16** V65: quitar el segundo `<script src="diploma.js">` de `render.mjs`; `<link rel="icon" href="data:image/svg+xml,…">` en plantillas, portada y 404. Verif: 127/127 con favicon; 1 sola carga de diploma.js.
- **F1.17** V73: `render.mjs:378-381` — texto inicial «¿Terminaste esta lección?» + botón «Marcar como completada»; barra solo dice «Lección completada» tras completarla; en `coursePage`, el `.btn-primary` es la primera lección no completada y el examen pasa a `btn-ghost` hasta completar el curso. Verif: DOM de lección nueva y curso nuevo.

### F2 — Exactitud de contenido y datos

- **F2.01** Corregir los 13 B1 de contenido (V03–V15) y recalcular sus propagaciones: `A3-L2`, `A3-L3`, `A3-L5`, `A3-L4`, `A4-L1`, `A5-L5`, `A6-L4` (ej. 1, 3, 4, 5), `C6-L2`, `C3-L2`, `B8-L1` (+ bundle), `A0-L2-E4`, `A0-L3-E1`, `A0-L8-E3` (bundle). *sci/estadistico* + AV. Verif: recálculo pegado por lección.
- **F2.02** Corregir los B2 de contenido V16–V28 (`A4-L2`, `A5-L3`, `A5-L1`, `A6-L1`, `C1-L3`, `C7-L2`, `B0-L1`, `B1-L1`, `A1-L1`, `A3-L4` LaTeX, `A3-L6`, `B7-L2`, `B8-L3`, `C5-L2`, `C0-L4`, `C7-L4`, `C2-L3`, teoría de A5-L1 en bundle, A0-L4 tolerancias, A2-L2-E1, C0-L4-E1/E2, V27–V28) y `B8-L1-E4` → Falso con explicación de excepciones. *sci/estadistico*. Verif: recálculo.
- **F2.03** Datos V48–V52: `scripts/make-datasets.mjs` calcula el flag con la misma `d` redondeada que publica; regenerar CSV; actualizar `es/datos/index.html` (10,2→9,3 % y % por turno; canales 74/79/76/71; Palmer 19 celdas/11 filas y 342 pares vs 333 completos; ±8; licencias; «cinco conjuntos», «diez ejercicios»; «cuatro simulados + Palmer; solo los simulados se regeneran»), `content/es/A6-L3.md:95` (6,93), `content/es/A6-L5.md:133` (71–79). *data/data-scientist*. Verif: recalcular desde CSV.
- **F2.04** Portar `audit/work/lint-latex.mjs` a `scripts/lint-latex.mjs`, añadirlo a CI; arreglar las 0 incidencias actuales si reaparecen. *qa/qa-expert*.
- **F2.05** Crear `scripts/check-coherence.mjs` (bloqueante): strings no vacíos, `mcq.answer` entero y dentro de `choices`, `numeric.tol` numérico >0, IDs de lección únicos, `order` permutación, `answer`/`solution` coherentes (testing temporal de mutaciones: debe fallar con la clave cambiada), LaTeX con `katex.renderToString({throwOnError:true})`. *qa/qa-expert*. Verif: 10 mutaciones fallan; baseline pasa.
- **F2.06** Barrido exhaustivo independiente: 3 pares ciegos `sci/estadistico` (A0–A2+F0–F1, A3–A5, B y C) revisan las **70 lecciones no cubiertas** en la auditoría 2026-12-28 y recalculan; cada hallazgo confirmado → fix → recálculo. *sci/estadistico*. Verif: `audit/math/2027-01/*.md` y 0 B1 abiertos.
- **F2.07** Prosa: `lint-filler` incluye `dupCount` como bloqueante; nuevo `scripts/lint-boilerplate.mjs` que detecte colas degeneradas (frase > 25 palabras con n-gramas repetidos), encabezados que absorben párrafo (`### …** …`), líneas `**` sueltas y `#` sueltos; corregir V75–V81. *qa/ai-writing-auditor* + *soc/filologo*. Verif: linter nuevo en rojo antes y verde después.
- **F2.08** `scripts/check-objectives.mjs`: formato de objetivo/trazabilidad (cada ejercicio referencia `objetivo: n` o etiqueta equivalente en el bundle) y comprobación de que cada objetivo del `.md` §1 tiene ≥1 ejercicio; sustituye el umbral ciego de 2.500 palabras como criterio principal (se mantiene como suelo). *biz/product-manager* (encarnado) + *sci/estadistico*.
- **F2.09** Terminología y plantillas: normalizar «desviación típica» (367 vs 9), «error estándar» (194 vs 33), «significación», coma decimal (V80), concordancias (V81), anglicismos de UI y prosa (V82), variar aperturas/cierres; generar lista con `scripts/lint-prose.mjs` + grep y aplicar. *soc/filologo*.
- **F2.10** Docs contrato: reescribir `CONTENT-GUIDE.md` con el contrato real que queda tras F3 (6–8 ejercicios, ≥2 tipos, blueprint ≥3 pasos, fórmula, misconception, `xp`, `jackpot`); `README.md` con cifras, arquitectura (bundle), schema real, export/import real, WCAG pendiente real; `ESTADO-DEEPDIVE.md`. *biz/technical-writer* (encarnado).

### F3 — Evaluación e ítems

- **F3.01** Barajar opciones de los `mcq` de forma determinista por `q.id` en `generate.mjs` (o al renderizar) conservando `answer`; *AV*. Verif: distribución de posiciones ~25 % cada una (χ² p>0,05) y E2E de 5 ítems con opción movida.
- **F3.02** Igualar longitudes de opciones: reescribir los 6 peores y los que superen ratio 1,3 (objetivo: clave más larga ≤35 %); regla en `check-items.mjs`. *sci/estadistico*. Verif: `check-length-cue` ≤35 %.
- **F3.03** Convertir los 66 `mcq` V/F a `truefalse` (o darles 2 distractores) y equilibrar verdaderas/falsas a ~50 % en total; *sci/estadistico* + *lang/javascript-pro*. Verif: recuento 50±5 %.
- **F3.04** Regenerar los 21 `explain` que citan distractores inexistentes (y los que aparezcan con el nuevo validador) a partir de `choices`; regla en `check-items.mjs`: «Si respondiste X» ⇒ X ∈ opciones. *sci/estadistico*. Verif: 0.
- **F3.05** Quitar la respuesta del enunciado (10 `short` V32 + `A1-L1-E4`) y añadir regla de solapamiento enunciado–respuesta. *sci/estadistico*. Verif: 0.
- **F3.06** `short`: normalizador en `quiz.js` (`norm`) que elimine artículos y acepte variantes; ampliar `answers` de los 36 ítems frágiles; test que pruebe cada respuesta canónica con/sin artículo, con/sin tilde, plural. *lang/javascript-pro*. Verif: 36/36 pasan variantes.
- **F3.07** Eliminar los 13 duplicados (6 grupos) sustituyéndolos por ítems nuevos o borrándolos; regla de `prompt` normalizado único. *sci/estadistico*. Verif: 0 duplicados.
- **F3.08** `numeric`: normalizador de separador de miles («3.200», «10 000»); aclarar unidad/porcentaje en los 6 ambiguos (`A4-L3-E1` etc.) o aceptar ambas; bajar tolerancias de redondeo (A0-L4) a 0,0001/0,001/0,0001; A2-L2-E1 aceptar 8 (`tol:0.5` o `answer:8`); C0-L4-E1/E2 claves ↔ solución (97/385 o pedir el valor sin redondear); A0-L2-E4 y A0-L3-E1 (F2.01) aquí se testean. *lang/javascript-pro* + *sci/estadistico*. Verif: `checkNumeric` con 6 formatos × los 62 `numeric`.
- **F3.09** Devolver `numeric` a probabilidad e inferencia: revisar los 55 `numeric` de `audit/banco-2026-10/`, añadir `explain`/`solution` y tolerancia, e integrarlos (o crear 2 `numeric` por lección en B1, B3, B4, C2, C4 como mínimo; objetivo: ≥1 `numeric` por lección en B y C). *sci/estadistico*. Verif: recuento de tipos por curso.
- **F3.10** Elevar la evaluación: llevar las 47 lecciones con 3 ejercicios a ≥6 y ≥2 tipos (+3 ítems cada una; ~141 nuevos), y las 47 con blueprint <3 pasos a ≥3; `xp:20` en los difíciles; `jackpot` repartido (~5 % del repaso). *sci/estadistico* ×3 en paralelo. Verif: `check-items` y `check-objectives` en verde.
- **F3.11** Examen: banco por curso sin `en`, 20 preguntas de ≥10 lecciones distintas, guardrails (sin repetir la misma pregunta en dos intentos seguidos), y panel de dominio con la nueva métrica de primer intento (depende de F1.07). *lang/javascript-pro*. Verif: E2E 100/80/75/0.
- **F3.12** Datos reales en el currículo: CSV del curso en ≥2 lecciones por curso (`A1-L5`, `C0-L2`, `B4-L2`, `F1-L4`, etc.) y Palmer en ≥1 de inferencial; ejercicios con CSV. *data/data-scientist* + *sci/estadistico*. Verif: grep de `.csv` en ≥8 lecciones y respuestas calculadas.

### F4 — Currículo y alineación

- **F4.01** Cerrar huecos ICFES: añadir objetivo explícito de interpretación/representación (IR) en las 48 lecciones y de argumentación (AR) en las 11 puras, con un ejercicio de lectura (tabla/gráfico/notación) y otro de «justifica por qué este procedimiento»; *biz/product-manager* (encarnado) + *sci/estadistico*. Verif: `audit/alignment/` regenerado.
- **F4.02** GAISE: pensamiento multivariable en A6-L4 y C8-L4 (2 predictores conceptual), un cuaderno ejecutable por curso (Colab o script `es/datos/guia-*.md` con salida verificada) para la tecnología; *data/data-scientist*. Verif: enlaces y ejecución.
- **F4.03** DBA/EBC: espacio muestral no enumerable en B0; lección «Cómo se comunica un informe estadístico» en C9; mover el plan de análisis (C9-L1) al arranque de C0; *biz/product-manager*. Verif: orden en `data/*.js` y `content/es`.
- **F4.04** Contexto Colombia: sustituir parte de los 318 «euro» (43 lecciones) por COP en ejemplos de dinero; añadir un dataset real del DANE (fuente, fecha, diccionario, licencia) y 2–3 ejercicios sobre él en `es/datos`; *soc/antropologo* + *data/data-scientist*. Verif: `audit/work/currency.mjs` → Colombia > 0, DANE > 0, euro ≤ 150.
- **F4.05** Carga cognitiva: dividir las lecciones >4.000 palabras (A3-L1 5.450, etc.) o añadir índice interno; retirar el andamiaje por niveles (blueprint visible en primer intento; oculto a partir de la práctica). *soc/psicologo* + *biz/product-manager*. Verif: informe y lección demo.

### F5 — Ingeniería, CI y E2E

- **F5.01** V53: un solo gate. `validate.yml` corre **todo** (incluidos los nuevos check-*) y `deploy.yml` publica el artefacto del mismo run (`workflow_run`/`needs`), con `validate-content --all`. *infra/deployment-engineer*. Verif: push de prueba a rama con un `explain` vacío → deploy no publica.
- **F5.02** V47/V56: reescribir `scripts/check-ux.mjs`: `clientWidth` en vez de `innerWidth`, `process.exit(1)` si hay FALLA, Chrome multiplataforma (rutas Linux/Win/Mac o `CHROME_PATH`), incluir `/es/`, curso, lección, `datos`, `repaso`, `lab`, `glosario`, `proyecto`; medir también `div` y pseudo-elementos vía pares explícitos (banner, badge, bp-num, landing h1). *qa/accessibility-tester* (encarnado). Verif: corre en local y CI; en rojo ahora, en verde tras F1.
- **F5.03** `check-a11y --browser` en CI y `audit/work/check-quiz-a11y.mjs` portado a `scripts/`; nombre accesible de inputs dinámicos, `aria-live`, foco del quiz y del examen. Verif: 0 controles sin nombre en 3 lecciones + examen.
- **F5.04** `check-links.mjs`: comprobar anclas (`#id` existe en destino) y `*.csv` citados en el contenido; externos con allowlist y timeout (informativo bloqueante para 4xx/404). Verif: mutaciones fallan.
- **F5.05** `audit-exercises.mjs` devuelve EXIT 1 real cuando hay fallo; añade sesgo de posición y respuesta-en-enunciado. Verif: mutación 20 % + clave en idx1.
- **F5.06** V54: `validate.mjs` exige strings `.trim()` no vacíos, `mcq.answer` entero válido, `tol>0`, IDs de lección únicos; decidir `content/en/` (borrar o validar). Verif: las 7 mutaciones fallan.
- **F5.07** `scripts/test-e2e.mjs` (Chrome headless, CDP, sin dependencias): bajo subpath `--base`: next-link no 404, repaso resuelve un `short`, chip sube, examen 100/80/75/0, 404, export/import, sin errores de consola en 9 plantillas; falla con EXIT 1. Corre en CI. *qa/test-automator*. Verif: pegar salida.
- **F5.08** `scripts/check-budget.mjs`: presupuestos (lección HTML ≤25 KB gz, portada de curso ≤40 KB gz, JS por página ≤120 KB gz, `vendor` ≤600 KB, sin KaTeX en páginas sin fórmulas). *qa/performance-engineer*. Verif: salida con tabla.
- **F5.09** `scripts/audit-meta.mjs`: canonical, `og:*`, `twitter:*`, description, `h1` único, JSON-LD válido y tipos reales, anchos de title/description; sobre `_site`. *domain/seo-specialist* (encarnado). Verif: en verde tras F6.01.

### F6 — SEO, privacidad y legal

- **F6.01** V62: `canonical` en las 5 páginas manuales (`es/datos`, `es/glosario`, `es/lab`, `es/proyecto`, `es/repaso`), `og:image` 1200×630 (crear con `IMG` o SVG→PNG en `assets/img/og.png`), `og:title`, `og:description`, `og:locale`, `twitter:card`; en `render.mjs`, `index.html` y las manuales. *domain/seo-specialist* (encarnado) + `IMG`. Verif: `audit-meta` 0 fallos.
- **F6.02** V60: JSON-LD real: `Course` (4) + `LearningResource` (115) + `WebSite` + `Organization`; si se añade FAQ real, `FAQPage`; corregir README (sin tipos inventados). Verif: Rich Results habría que abrirlo en `BOS` (o validar JSON).
- **F6.03** `es/privacidad/index.html`: titular (pendiente S7), qué guarda `localStorage` (`jackpot-progress-v1` con progreso, proyecto y «Revisado por»; `sound_muted`), Google Translate solo al pulsar (finalidad, cookies de Google, enlace a su política), jsPDF CDN, derechos, contacto; y que el botón «Traducir» pida confirmación informada antes de cargar. Enlaces en pies de todas las plantillas y páginas manuales. *biz/legal-advisor*. Verif: enlace en 127 páginas + `check-legal.mjs`.
- **F6.04** `es/aviso-legal/index.html` con identidad real (S7), licencia MIT, fuente de los datos, contacto; **bloqueado hasta confirmación del dueño**. *biz/legal-advisor*.
- **F6.05** Licencias: `deploy.yml` copia `node_modules/katex/LICENSE` a `vendor/katex/`; jsPDF autoalojado (MIT) o SRI + atribución; `THIRD-PARTY-NOTICES.md` (KaTeX MIT, fuentes OFL, jsPDF MIT, Google Translate); copiar `LICENSE` a `_site`; enlazarlo en la página legal. *biz/legal-advisor*. Verif: `_site` contiene los textos.
- **F6.06** V64: licencia de los 4 CSV simulados (MIT) y completa de Palmer (URL, versión 0.1.0, DOI, recolectores) en `es/datos`; descargo de juego responsable en las 5 páginas manuales y 404; cláusula «diploma honorífico no oficial» en `diploma.js` y en `/es/proyecto/`. *biz/legal-advisor*. Verif: grep.

### F7 — Rendimiento

- **F7.01** V83: quitar `casino-bg.js` de las 123 páginas que no son portada; fondo `radial-gradient` CSS; en portada, pausar en `visibilitychange` y con `prefers-reduced-motion`. Verif: medición CDP — bloqueado el script, lección sin pérdida; `load` móvil ×4 −25 %.
- **F7.02** V84/V85: renderizar KaTeX en `generate.mjs` en build (importar `katex` al generar; el motor cliente solo formatea lo que quede dinámico); no emitir CSS/JS de KaTeX en páginas sin fórmulas; no incluir `lesson-engine.js` en portada/cursos; vendor solo `katex.min.css`, `katex.min.js`, `auto-render.min.js`, `fonts/*.woff2` (~550 KB). Verif: CDP → lección sin cascada KaTeX; portada sin KaTeX.
- **F7.03** V86: `render.mjs` proyecta `COURSE_DATA` a `{es}` (fuera `en`: −19 % de JSON en todo el sitio); el banco de preguntas del examen pasa a un JSON por curso que se pide al abrir el examen (`es/…/examen.json`). Verif: portada de curso ≤120 KB crudos; 296→.
- **F7.04** V87: `exercises-index.js` sin `en`, `hint`, `solution`; con `answers` y `explain` (F1.02). Verif: tamaño ≤120 KB crudos y `short` resuelven.
- **F7.05** V88: `defer` en los scripts de pie, listas por plantilla (fuera `charts.js` salvo lab, `symbols.js` solo lecciones/glosario, `diploma.js` solo curso/examen), borrar duplicado. Verif: recuento de scripts por página.
- **F7.06** V89: tabla del glosario generada en build; `min-height` en bloques del lab antes de montar. Verif: CLS lab <0,1, glosario <0,05.
- **F7.07** V90: `favicon` (ya en F1.16), `theme-color`, `manifest` (F8.06). *Arrastrado a F8*.
- **F7.08** Cierre de rendimiento: `qa/performance-engineer` repite las mediciones y entrega tabla antes/después (`audit/perf/2027-01.md`); `check-budget` bloqueante en CI.

### F8 — App Android: Material 3 + PWA y sistema de diseño

- **F8.01** `audit/visual/design-system.md` con `core/ui-designer` y la skill `NOD`: tokens completos (color M3 tonal claro/oscuro con los acentos actuales, tipografía escala 12/14/16/20/24/32, espaciado 4/8/12/16/24/32, radios, elevación/tonos, motion: duraciones 100/200/300 ms y easing estándar/desacelerado), iconografía, glifos, estados. Decidir si se conserva la identidad casino (pregunta 1/4 al dueño).
- **F8.02** Auditoría de las 10 pantallas (landing, portada de curso, lección lectura, práctica, repaso, lab, datos, glosario, proyecto, examen/diploma): jerarquía, CTA única, longitud ≤70ch, densidad, estados; salida `audit/visual/screens.md`. *core/ui-designer*.
- **F8.03** Navegación Android/M3: `NavigationBar` inferior (Inicio · Cursos · Repaso · Lab · Progreso) en ≤720 px con safe-area; top app bar compacta; botón atrás del sistema; 48dp de objetivo táctil; `ripple` en pulsables. En `render.mjs` + `main.css`. *core/mobile-developer*. Verif: capturas 360/412 y `elementFromPoint`/scrollWidth.
- **F8.04** Componentes de interacción: tarjeta de ejercicio con estados (default/ok/bad/disabled/focus), snackbar de feedback breve, barra de progreso de sesión, bottom sheet de «sesión completada», chips de racha, esqueletos, estados vacíos, animaciones M3 con `prefers-reduced-motion`. *core/ui-designer* + `lang/javascript-pro`.
- **F8.05** Modo práctica inmersiva: en móvil, una pregunta por pantalla (teclado numérico, `inputmode`), alternable con «modo lectura»; oculta el TOC. `lesson-engine.js` + CSS. *lang/javascript-pro*.
- **F8.06** PWA: `manifest.webmanifest` (name, short_name, start_url, display standalone, theme_color, background_color, lang es, icons 192/512/maskable generados en SVG→PNG o `IMG`), `sw.js` (cache del shell + stale-while-revalidate de páginas visitadas + versión por build), `assets/js/pwa.js` (registro, botón «Instalar app» con `beforeinstallprompt`, aviso offline). Verif: Chrome DevTools → instalable, offline sirve lección visitada, Lighthouse PWA sin errores.
- **F8.07** Onboarding primera visita: objetivo (ICFES / universidad / oposición / trabajo / curiosidad) y nivel (3 preguntas), guardado en `progress.js`; salta a la lección recomendada; botón «Saltar». *core/ui-designer* + *lang/javascript-pro*. Verif: E2E.
- **F8.08** «Misión diaria» e «Inicio inteligente»: tarjeta «Continuar donde ibas», 5 ítems SRS + 1 lección (10 min), racha. En portada generada y `progress.js`. Verif: con localStorage vacío y con progreso.
- **F8.09** Accesibilidad: prueba manual con NVDA (el dueño o yo si está instalado) de 3 flujos; zoom 200 %; foco; nombres; no solo color. Salida `audit/visual/a11y-2027-01.md`. *qa/accessibility-tester* (encarnado).
- **F8.10** QA visual final: `qa/ui-ux-tester` sobre 360/412/768/1280 × claro/oscuro; capturas en `audit/visual/screenshots/`; 0 desbordes, 0 solapes, 0 fallos de contraste. *qa/ui-ux-tester* con `BOS`.

### F9 — Antropología, psicología y sociología del consumo → retención y viralidad

- **F9.01** `audit/consumo/antropologia.md` (*soc/antropologo*): lectura del producto como juego/rito/regalo (Huizinga, Mauss, Caillois, Turner, Bourdieu); estigma «no soy de números» en LatAm; qué símbolos y rituales ya funcionan (fichas, racha, jackpot) y qué falta (pertenencia, relato de origen, rito semanal).
- **F9.02** `audit/consumo/psicologia.md` (*soc/psicologo*): palancas con evidencia — SDT (autonomía/competencia/relación), flow, efecto Zeigarnik, meta-gradient, prueba de recuperación, dificultad deseable, intenciones de implementación, identidad, autoeficacia, aversión a la pérdida (racha), curiosidad, «fresh start»; límites éticos y de bienestar (sin castigo desproporcionado, sin culpa, salida fácil).
- **F9.03** `audit/consumo/sociologia.md` (*soc/sociologo*): contagio e imitación (Bourdieu, Granovetter, Dawkins/memes), redes de WhatsApp y cultura escolar/universitaria en Colombia, estatus y pertenencia, comparación social mediatizada.
- **F9.04** `audit/consumo/plan-retencion-viralidad.md` (*biz/growth-loops* + *biz/content-marketer*): 3 bucles — Aprendizaje (SRS + racha + misión diaria), Contenido (SEO de lecciones, glosario, «ejercicio resuelto»), Social (reto del día compartible, tarjeta de resultado, code-sharing) — con palanca psicológica, métrica y coste de implementación.
- **F9.05** Implementar retención (en este orden): Inicio con «continuar» y misión diaria (F8.08) ✓; racha con «escudo» ganado (una vez por semana, no comprable) y sin castigo excesivo; recap semanal local («esta semana: X respuestas, Y % acierto, Z min»); logros restantes desbloqueables; notificación opcional PWA tras permiso (recordatorio diario a hora local). *lang/javascript-pro* + *soc/psicologo*.
- **F9.06** Implementar viralidad sin backend: reto diario con semilla = fecha (`?reto=YYYY-MM-DD` reproducible), 5 ítems, resultado compartible; tarjeta de resultado renderizada en canvas con nombre/marca (descarga PNG o Web Share API); enlace de «liga» que solo lleva el reto (sin ranking online); `og:image` para el reto (estática o por fecha; puede ser una imagen base). *lang/javascript-pro* + *core/ui-designer*.
- **F9.07** Medición local: `stats` en `localStorage` (installationId aleatorio, `sessionStart`, `attempt{ok,first,ms}`, `lessonComplete`, `examResult`, `share`, `install`), panel `/es/progreso/` con export JSON; North Star = sesiones semanales con ≥5 respuestas; guardrails: % de aciertos al azar, abandono de lección, tiempo por ítem. Sin tracking de terceros. *data/data-analyst* + *lang/javascript-pro*.
- **F9.08** 6 experimentos A/B offline (asignación por hash de installationId; métrica y guardrail): CTA de portada; misión diaria on/off; racha visible; «explícame mi error» antes vs después; barajar opciones on/off; reto del día en portada. Se activan tras 2 semanas de uso local; no bloquean por falta de muestra. *research/ab-test-analysis* + *biz/growth-loops*.
- **F9.09** Copy y oferta: `biz/publicista` + `biz/landing-page-copywriter` → nueva landing (promesa clara, qué incluye, «gratis, sin registro», demo, currículo, FAQ real), mensajes de retención y de compartir; sin testimonios ni cifras inventadas. *biz/publicista*.

### F10 — Competidores (25) y benchmark

- **F10.01** Lista de trabajo de 25 (validar: 10–25 según evidencia): Khan Academy, Brilliant, Duolingo (Math), IXL, DataCamp, Codecademy, Coursera, edX, Udemy, StatTrek, Seeing Theory, Statistics by Jim, OpenIntro, Statology, Wolfram MathWorld, Desmos, GeoGebra, Photomath, Socratic, Mathway, Aula Fácil, GCFGlobal, Educatina, JASP/jamovi y un competidor local ES por verificar. *research/competitive-analyst* + *research/market-researcher*.
- **F10.02** Ficha en vivo de cada uno con `BOS`/`WS`: precio real (gratis/freemium/suscripción), registro, idioma, app nativa/PWA, currículo de estadística, ejercicios, feedback, gamificación, datos reales, certificado, For education, accesibilidad, SEO. `audit/competencia/matriz.csv` + notas de fuente y fecha.
- **F10.03** `audit/competencia/informe.md` (*research/competitive-analyst*): matriz de huecos y **15 tickets «copiar/superar»** con impacto/esfuerzo; propuesta de MVP de valor: PWA offline, modo práctica, reto diario, modo docente por URL, laboratorio CSV en navegador, «misión diaria», diploma no oficial, glosario por símbolos, examen con retroalimentación.
- **F10.04** SEO/keywords: `research/search-specialist` + `domain/seo-specialist` + *biz/content-marketer*: 50 consultas ES (ICFES estadística, varianza ejemplos, probabilidad condicional, ejercicios resueltos, etc.), dificultad cualitativa, SERP; plan de 20 piezas nuevas/reescritas y enlazado interno. `audit/competencia/seo-keywords.md`.
- **F10.05** Priorizar e implementar el top-8 de tickets (los que quepan en F8/F9 y nuevos si aplica); cada uno con su verificación. Si exige backend/Play Store, queda marcado como decisión del dueño.

### F11 — Clientes simulados, pares ciegos y usabilidad

- **F11.01** `audit/personas/personas.md` (*biz/ux-researcher*): 8 personas (estudiante ICFES 16–18, universitario de ingeniería, opositor, docente, contador/analista junior, adulto reentrante 40+, profesional de marketing, padre/tutor) con contexto, tarea, éxito y barrera esperable.
- **F11.02** 12 tareas ciegas con `BOS` en perfil limpio, 360 px y escritorio: primera visita → primer ítem; terminar una lección; pedir pista; repasar fallos; examen de curso; descargar CSV y resolver un ejercicio guiado; consultar símbolo en glosario; lab; proyecto; compartir resultado; instalar PWA; volver sin conexión. Registrar tiempo, pasos, fricciones y errores en `audit/personas/sesiones.md`. *biz/ux-researcher* + `qa/ui-ux-tester`.
- **F11.03** 4 clientes simulados «novatos» (subagentes nuevos, sin contexto de auditoría) aprenden una lección y contestan sus ejercicios; informes de confusión/tiempo; `sci/estadistico` dictamina si el fallo es de ítem, de prosa o de UX. *subagentes con persona*.
- **F11.04** Test de 5 segundos y mensaje: 20 juicios ciegos (subagentes) sobre la portada → «¿qué es?», «¿es gratis?», «¿me fío?», «¿qué harías primero?»; ajustar landing/copy (F9.09). *biz/ux-researcher*.
- **F11.05** Pares ciegos finales: repetir los 13 paneles de `audit/AUDITORIA-PARES-CIEGOS-2026-12-28.md` (misma metodología, sin ver el informe anterior) → `audit/AUDITORIA-PARES-CIEGOS-2027-01.md` con nueva rúbrica; meta: 0 B1, ≥90/100, 0 hallazgos repetidos sin cerrar.
- **F11.06** Ronda de corrección (máx. 2 iteraciones) de lo que salga en F11.05; cerrar cuando la puntuación ≥90 y no queden B1.

### F12 — Cierre

- **F12.01** Gate final: `validate`, `validate-content --all`, `validate-feedback --strict`, `audit-exercises`, `lint-prose --strict`, `lint-filler --strict`, `lint-boilerplate`, `lint-latex`, `check-coherence`, `check-items`, `check-objectives`, `check-alignment`, `generate`, `check-a11y --browser`, `check-links`, `check-ux`, `check-budget`, `audit-meta`, `test-e2e`; todos EXIT 0.
- **F12.02** `README.md`, `CONTENT-GUIDE.md`, `ESTADO-DEEPDIVE.md`, `PLAN.md` actualizados; `audit/FIXES-2027-01.md` con cada ID V/ticket y su commit; `audit/REMEDIATION.md` sustituido por la rúbrica nueva.
- **F12.03** Commits atómicos por paso; push a `main`; verificar Actions en verde y **en producción**: next-link correcto, 404, PWA instalable, og:image, 0 errores de consola en 5 plantillas. `git tag v2.0.0`.
- **F12.04** Entrega del proyecto en `C:\Users\USER\Documents\opencode projects\aprende-estadistica-online-gratis\`: `brief.md`, `plan.md`, `status.md`, `output\` con el informe final y la rúbrica.
- **F12.05** Cierre: actualizar `status.md` y anunciar al Maestro de forja las decisiones pendientes (S7, S8, branding).

---

## Verificación

**Por grupo (comando y salida que lo demuestra; se pega la salida real en cada cierre):**

| Grupo | Comando | Salida esperada |
|---|---|---|
| F0 | `git tag --list audit-2026-12-28` · `node audit/work/bundle-vs-module.mjs` | tag existe · 0 distintos |
| F1 (E2E) | `node scripts/test-e2e.mjs --base=/aprende-estadistica-online-gratis-web/` | `next-link OK · repaso short OK · chip OK · exam 100/80/75/0 OK · 404 OK · consola 0 errores` |
| F1 (móvil) | `node scripts/check-ux.mjs --serve` | todas las páginas: `sin desborde · contraste ok claro/oscuro` (EXIT 0) |
| F2 | `node scripts/lint-latex.mjs` · `node scripts/check-coherence.mjs` · `node scripts/lint-boilerplate.mjs` | 0 incidencias (EXIT 0); mutación de clave → EXIT 1 |
| F2 (datos) | `node scripts/make-datasets.mjs` + recálculo de piezas | 10,2 % → 9,3 % con la regla publicada |
| F3 | `node scripts/check-items.mjs` · `node audit/work/item-bias.mjs` · `node audit/work/check-length-cue.mjs` | posición uniforme (χ² p>0,05) · larga ≤35 % · 0 citas falsas · 0 respuestas en enunciado · 0 duplicados · ≥6 ítems y ≥2 tipos por lección |
| F4 | `node audit/work/currency.mjs` · `node scripts/check-objectives.mjs` | Colombia/DANE > 0 · euro ≤ 150 · 100 % objetivos con ≥1 ejercicio |
| F5 | `node scripts/validate.mjs` (mutaciones) · `node scripts/check-links.mjs` · `node scripts/check-budget.mjs` · `node scripts/audit-meta.mjs` | 7 mutaciones EXIT 1 · anclas/CSV OK · presupuestos OK · meta 0 fallos |
| F5 (CI) | push a rama de prueba con `explain` vacío | `Deploy` no publica; `Validate` en rojo |
| F6 | `node scripts/check-legal.mjs` · `audit-meta.mjs` | 127 páginas con enlace legal, privacidad y aviso; licencias en `_site` |
| F7 | `node scripts/check-budget.mjs` + `qa/performance-engineer` CDP | lección móvil ×4 `load` <2,5 s · CLS <0,1 · portada de curso ≤120 KB crudos · 0 KaTeX en páginas sin fórmulas |
| F8 | Lighthouse/DevTools (PWA instalable, offline) · `check-ux` · capturas 360/412/768/1280 × claro/oscuro | instalable · offline sirve lección visitada · 0 desbordes/solapes/contraste |
| F9 | `node scripts/test-e2e.mjs` + panel `/es/progreso/` | misión diaria, racha, recap, reto `?reto=2026-12-28` reproducible, tarjeta PNG |
| F10 | `Get-Content audit/competencia/matriz.csv` | 25 filas con fuente y fecha; 15 tickets, top-8 implementados |
| F11 | `audit/AUDITORIA-PARES-CIEGOS-2027-01.md` | 0 B1 · ≥90/100 · personas: 12/12 tareas con éxito o fricción documentada |
| F12 | los 20 comandos del gate | todos EXIT 0; Actions verde; producción verificada |

**Rúbrica de aceptación (la del 2026-12-28: A 25 · B 25 · C 20 · D 15 · E 15):** A ≥22 (0 cifras incorrectas conocidas en las 115), B ≥22 (≥6 ítems, ≥2 tipos, objetivos cubiertos, CSV en ≥8 lecciones, DG), C ≥17 (sin sesgos >40 %, 0 claves ambiguas, short íntegras), D ≥13 (0 fallos AA, 360 px sin desborde, privacidad y licencias), E ≥13 (gate único, E2E, presupuestos, docs ciertos). **Total ≥90 y 0 B1.**

**Puerta de parada:** cualquier B1 nuevo durante la ejecución detiene la fase y se corrige antes de seguir; cualquier supuesto que caiga (S1–S10) se reporta y no se improvisa.

---

## Fuera de alcance

- **Backend, cuentas, ranking online, push real, pagos o publicidad** (el sitio es estático; si el dueño lo pide, plan aparte). «Progreso», SRS, «misión diaria», retos y tarjetas compartibles funcionan 100 % en el navegador.
- **App nativa Android en Play Store / APK** (S8): se entrega PWA instalable; el diseño Material 3 es el mismo.
- **Reescritura de las 115 lecciones desde cero** ni traducción al inglés; solo correcciones, ampliaciones (≥6 ejercicios) y prosa puntual.
- **Revisión humana presencial** (corrector profesional, lector de pantalla con usuario real, revisión estadística certificada): se documenta como límite y no se finge.
- **Cumplimiento legal definitivo** (RGPD/Ley 1581/consumidor): el plan deja páginas y avisos razonables; la calificación final la da un abogado y la titularidad (S7) la confirma el dueño.
- **Cambio de nombre/marca o rediseño visual que rompa la identidad casino**, salvo que el dueño lo pida en las preguntas de §Supuestos.
- **Compra de tráfico, SEO pagado, growth hacking fuera del producto.**
- **Migración de hosting** y **toque de contenido en `content/en/`** (legado declarado no publicado; se decide en F5.06 si se borra o se valida).
- **Auditoría de seguridad ofensiva / pentest**: no aplica a un sitio estático sin entrada de usuario salvo los XSS de contenido propio ya cubiertos.
- **Re-medición con usuarios reales en producción**: no hay analítica de terceros ni usuarios accesibles desde este entorno; las personas son simuladas.
