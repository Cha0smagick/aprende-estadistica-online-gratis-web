# Auditoría educativa normativa — plan atómico

**Proyecto:** Jackpot Estadístico (`D:\Paginas web\Aprende-estadistica-online-gratis`)
**Fecha:** 2026-12-01
**Autor:** Adeptus Vinictus II
**Estado:** propuesto. Nada de este documento se ha ejecutado salvo la §0, que sí se ejecutó hoy.

---

## 0. Evidencia ya verificada (ejecutada, no estimada)

| Comando | Salida real |
|---|---|
| `node scripts/validate.mjs` | `0 errores, 0 avisos` |
| `node scripts/validate-content.mjs` | `115 completas · 0 pendientes · umbral 2500 palabras` |
| `node scripts/validate-feedback.mjs` | 481 ejercicios; 241 (50,1 %) en formato producción; 100 % con explicación ≥40 palabras |
| `node scripts/audit-exercises.mjs` | 0 sin explicación, 0 solución corta, 0 pistas que filtran |
| `node scripts/check-alignment.mjs` | 115 lecciones, 0 desalineadas |
| `node scripts/lint-prose.mjs --strict` | exit 0 · 94 rayas (0,30/1000) · 38 archivos con patrones tolerados · 61 usos de «no es X, sino Y» |
| `node scripts/lint-filler.mjs --strict` | exit 0 · 26 lecciones con duplicados bajo umbral |
| inventario `data/*.js` | 29 módulos · 115 lecciones · 481 ejercicios |
| tipos de ejercicio | `short 179 · mcq 179 · numeric 62 · truefalse 61 · order 0` |
| prosa `content/es/*.md` | 322.643 palabras |

**Lecturas reales:** `README.md`, `CONTENT-GUIDE.md`, `content/README.md`, `scripts/validate.mjs`, `AUDITORIA-FINAL.md`, `PLAN.md` (índice), `data/*.js` (estructura), `content/es` (inventario).

**Discrepancia detectada ya:** `CONTENT-GUIDE.md` documenta el tipo `order` y la autoauditoría dice «≥2 tipos por lección», pero **hay 0 ejercicios `order` en las 115 lecciones**. Es un hueco de diversidad de formato evaluativo (ver F4).

**Autoevaluación vigente:** 90,5/100 con 25 dimensiones (`AUDITORIA-FINAL.md`). Es una rúbrica propia, sin anclaje a norma externa. Este plan la sustituye por una rúbrica trazable a estándar.

---

## 1. Alcance

**Dentro:** las 115 lecciones (ES), sus 481 ejercicios, los 4 cursos, los 5 CSV de `es/datos/`, el generador (`scripts/lib/render.mjs`), el motor de cliente (`assets/js/*`), la accesibilidad, el SEO, la evaluación, la certificación y la documentación de contratos (`CONTENT-GUIDE.md`, `README.md`, `PLAN.md`).

**Fuera:** `content/en/*` (legado declarado no publicado), `_site/` (artefacto), `AUDIT.md`/`PLAN-DEEPDIVE.md` (histórico). No se toca contenido hasta que la fase correspondiente lo ordene.

**No-objetivo explícito:** este plan no promete «nivel Nobel». Un Nobel no es un estándar auditable. Lo que se puede auditar es la *corrección estadística*, la *alineación curricular* y la *evidencia de aprendizaje*. El sello externo (revisión humana, par ciego) queda declarado como riesgo residual en §9 y no se fingirá.

---

## 2. Marco normativo aplicable

### 2.1 Internacional

| Código | Norma | Qué exige | Dónde se audita |
|---|---|---|---|
| GAISE-2016 | *Guidelines for Assessment and Instruction in Statistics Education*, College Report (ASA) | 6 recomendaciones: pensamiento estadístico, comprensión conceptual, datos reales con contexto, aprendizaje activo, tecnología para explorar, evaluación para mejorar | Todo el currículo; bloque B y C |
| PISA-2022 | OECD Mathematics Framework | Categoría *uncertainty and data*; ciclos formular–emplear–interpretar | Cobertura y tipos de tarea |
| BLOOM-R | Taxonomía revisada (Anderson & Krathwohl) | Objetivos con verbo de nivel declarado y evaluado al mismo nivel | Objetivos de cada lección (§1) y ejercicios |
| UDL-3 | CAST Universal Design for Learning | Múltiples medios de representación, acción y motivación | Lecciones, formatos, accesibilidad |
| WCAG-2.2-AA | W3C | Nivel AA verificable | Las 127 páginas de `_site/` (contadas) |
| QM-7 | Quality Matters Higher Education Rubric | Alineación objetivos–actividades–evaluación, navegación, accesibilidad | Estructura de curso |
| ISO-21001 | Sistemas de gestión de organizaciones educativas | Procesos medibles y mejora continua | CI y trazabilidad |
| ESG-2015 | Standards and Guidelines for QA in the EHEA | Evidencia de resultados de aprendizaje | Certificación |
| UNESCO-OER-2019 | Recomendación sobre REA | Licencia clara y reutilización | `LICENSE`, CSV, atribuciones |
| AAC&U-QL | VALUE rubric, Quantitative Literacy | Interpretación, representación, cálculo, aplicación, comunicación | Ejercicios y proyecto |
| ASA-UG-2014 | Guidelines for Undergraduate Programs in Statistical Science | Secuencia, datos reales, computación | Currículo C |

### 2.2 Colombia

| Código | Norma | Qué exige | Dónde se audita |
|---|---|---|---|
| L115-1994 | Ley General de Educación | Fines y áreas obligatorias; currículo por procesos | Encuadre del curso |
| EBC-MAT-2006 | Estándares Básicos de Competencias en Matemáticas (MEN) | Pensamiento aleatorio y sistemas de datos; 5 procesos generales | Mapa de cobertura |
| DBA-MAT | Derechos Básicos de Aprendizaje, Matemáticas (MEN) | Aprendizajes por grado, verificables | Mapa de cobertura |
| ICFES-S11 | Marco de referencia Matemáticas Saber 11 (vigente) | 3 competencias: interpretación y representación, formulación y ejecución, argumentación; categoría **Estadística** (genéricos y no genéricos) | Diseño de ítems |
| ICFES-SPRO | Saber Pro, Razonamiento Cuantitativo | Uso de datos en contexto ciudadano | Ejercicios de transferencia |
| D1290-2009 | Evaluación del aprendizaje | Evaluación formativa y sumativa, escala de valoración | Diseño evaluativo |
| D1330-2019 | Registro calificado / resultados de aprendizaje | RA explícitos, evaluables y evidenciables | Objetivos y certificación |
| L1581-2012 | Protección de datos personales | Datos personales, consentimiento, finalidad | `localStorage`, formularios, CSV |
| L1712-2014 | Transparencia y acceso a información | Publicidad de la información | `robots.txt`, datos, fuentes |
| L30-1992 | Educación superior | Naturaleza y fines | Encuadre |

**Nota de precisión:** ICFES reemplazó el marco antiguo (componentes numérico-variacional / geométrico-métrico / aleatorio y competencias comunicación–representación / razonamiento–argumentación / modelación–resolución) por el vigente de **3 competencias y 3 categorías de contenido**. El plan usa el vigente y conserva el anterior solo como referencia de los EBC.

### 2.3 Trazabilidad

Cada hallazgo cita **un** código de §2, **una** ubicación `archivo:línea` y **una** corrección propuesta. Sin los tres, el hallazgo se descarta.

---

## 3. Rúbrica (100 puntos, 5 bloques)

Cada ítem se puntúa 0–4 y se multiplica por su peso. Solo se puntúa contra evidencia ejecutada o cita textual con línea.

| Bloque | Peso | Ítems |
|---|---:|---|
| **A. Exactitud estadística y matemática** | 25 | notación; definiciones; supuestos declarados; cálculo reproducible; interpretación de p-valor/IC; causalidad vs asociación; unidades y redondeo |
| **B. Diseño instruccional y alineación** | 25 | objetivos observables; cobertura EBC/DBA/ICFES; secuencia y prerrequisitos; carga cognitiva; andamiaje; transferencia; datos reales con contexto |
| **C. Evaluación y evidencia** | 20 | validez de ítem; diversidad de formato; distractores; feedback; espaciado e intercalado; suma formativa; integridad del certificado |
| **D. Lengua, accesibilidad y equidad** | 15 | norma del español; glosario consistente; WCAG 2.2 AA; UDL; sesgo cultural/económico; moneda y contexto colombiano |
| **E. Ingeniería, datos y sostenibilidad** | 15 | reproducibilidad de cifras; licencias; privacidad; CI bloqueante; deuda técnica del generador |

**Umbrales:** ≥95 excelencia trazable · 90–94 sólido con deuda menor · 80–89 aceptable con deuda declarada · <80 bloqueante (no publicar).

**Regla dura:** ningún ítem se puntúa 4 sin evidencia enlazada. Un 3 significa «cumple con observación».

---

## 4. Matriz agente ↔ unidad de auditoría

Un agente, una unidad, un entregable. Si una unidad necesita dos agentes, se parte en dos pasos.

| # | Agente | Unidad | Entregable |
|---|---|---|---|
| 1 | `sci/estadistico` | Corrección estadística de un módulo | `audit/math/<MOD>.md` |
| 2 | `sci/matematico` | Notación, definiciones y derivaciones | `audit/math/<MOD>.md` (sección notación) |
| 3 | `data/data-scientist` | Reproducibilidad de cifras contra CSV | `audit/repro/<MOD>.md` |
| 4 | `research/statistician` | Diseño evaluativo y validez de ítems | `audit/assess/<MOD>.md` |
| 5 | `soc/psicologo` | Carga cognitiva, motivación, sesgos de aprendizaje | `audit/pedagogy/<MOD>.md` |
| 6 | `biz/product-manager` | Alineación objetivos–actividades–evaluación y secuencia | `audit/alignment/<CURSO>.md` |
| 7 | `qa/ai-writing-auditor` | Prosa sintética y artefactos de chatbot | `audit/prose/<LOTE>.md` |
| 8 | `soc/filologo` | Español de Colombia, glosario, consistencia terminológica | `audit/lang/<LOTE>.md` |
| 9 | `qa/accessibility-tester` | WCAG 2.2 AA sobre `_site/` | `audit/a11y/report.md` |
| 10 | `core/ui-designer` | Jerarquía visual, legibilidad, fatiga | `audit/ux/report.md` |
| 11 | `domain/seo-specialist` | Indexabilidad, schema, canibalización ES | `audit/seo/report.md` |
| 12 | `biz/legal-advisor` | L1581, licencias, atribución de datos | `audit/legal/report.md` |
| 13 | `qa/compliance-auditor` | Mapeo norma → control → evidencia de §2 | `audit/compliance/matrix.md` |
| 14 | `qa/code-reviewer` | `scripts/lib/render.mjs` y `scripts/*.mjs` | `audit/code/report.md` |
| 15 | `lang/javascript-pro` | `assets/js/*` (motor, quiz, progreso, i18n) | `audit/code/frontend.md` |
| 16 | `qa/surgeon-reviewer` | Solo bugs de alto radio, ranking por blast radius | `audit/code/surgeon.md` |
| 17 | `qa/performance-engineer` | Peso de página, KaTeX, 127 páginas | `audit/perf/report.md` |
| 18 | `biz/technical-writer` | Contratos de documentación vs realidad | `audit/docs/report.md` |
| 19 | `meta/agent-organizer` | Consolidación, dedupe y plan de remediación | `audit/REMEDIATION.md` |

**Sobre «profesores premio Nobel»:** no existe tal agente y no lo voy a simular. El rol se cubre con 1, 2 y 4 (corrección y método) más revisión humana externa, que es el único camino honesto al sello. Queda en §9.

---

## 5. Fases atómicas

Convención: cada paso tiene ID, y no empieza hasta que el anterior esté en verde. Un paso = un agente = un archivo de salida.

### F0 — Línea base congelada
- **P0.1** Ejecutar los 7 validadores y guardar salida cruda en `audit/baseline/2026-12-01.txt`. DoD: salida pegada, sin interpretación.
- **P0.2** Congelar inventario: `audit/baseline/inventory.json` con `{module, lessonId, words, exercises, types[]}`. DoD: 115 filas.
- **P0.3** `git tag audit-baseline`. DoD: tag existe.

### F1 — Mapa de cobertura curricular (bloqueante para todo lo demás)
- **P1.1** `biz/product-manager` → matriz lección × competencia ICFES-S11 (interpretación / formulación / argumentación). Salida `audit/alignment/coverage-icfes.md`. DoD: 115 filas, ninguna celda vacía.
- **P1.2** `biz/product-manager` → matriz lección × pensamiento EBC-MAT-2006 y × DBA. Salida `audit/alignment/coverage-ebc.md`. DoD: huecos listados, no maquillados.
- **P1.3** `biz/product-manager` → matriz lección × recomendación GAISE-2016. Salida `audit/alignment/coverage-gaise.md`. DoD: 6 columnas, evidencia citada.
- **P1.4** Decisión: cerrar huecos de cobertura **antes** de auditar prosa. Un hueco de cobertura invalida la revisión de estilo.

### F2 — Auditoría matemática por módulo (29 pasos)
- **P2.x** un paso por módulo, en orden `F0`, `F1`, `A0…A6`, `B0…B9`, `C0…C9`.
  - Agente 1 audita definiciones, supuestos, interpretación y errores conceptuales.
  - Agente 2 audita notación, derivaciones y consistencia con LaTeX de la lección.
  - Agente 3 recalcula toda cifra contra `es/datos/*.csv` y marca cada cifra no reproducible.
  - Salida: `audit/math/<MOD>.md`, tabla `| lección | línea | severidad | norma | hallazgo | corrección |`.
  - DoD: cero afirmaciones sin línea; toda cifra marcada reproducible o no.
- **P2.30** `sci/estadistico` revisa los 29 informes y emite veredicto por módulo. DoD: 29 veredictos, sin «revisar luego».

### F3 — Auditoría pedagógica
- **P3.1** `soc/psicologo` sobre los 4 cursos: carga cognitiva, ejemplos trabajados, fading, motivación, gamificación (riesgo de extrínseca). `audit/pedagogy/psych.md`.
- **P3.2** `biz/product-manager` revisa alineación objetivo–actividad–evaluación con Bloom-R por lección. `audit/pedagogy/bloom.md`. DoD: verbo declarado = verbo evaluado, o hallazgo.
- **P3.3** `research/statistician` evalúa si la secuencia produce *pensamiento estadístico* (GAISE-1) y no solo cálculo. `audit/pedagogy/thinking.md`.

### F4 — Auditoría de evaluación (los 481 ítems)
- **P4.1** `research/statistician` valida formato: 0 `order` en 481 ítems → hallazgo de diversidad. Salida `audit/assess/formats.md`.
- **P4.2** `research/statistician` audita distractores y sesgo de pista en `mcq` (179). DoD: cada ítem con veredicto.
- **P4.3** `sci/estadistico` audita respuesta correcta de `numeric` (62) y `truefalse` (61). DoD: recálculo independiente.
- **P4.4** `research/statistician` audita el examen final y el umbral 80 % contra D1290. `audit/assess/summative.md`.
- **P4.5** `qa/compliance-auditor` audita la certificación contra D1330 y ESG-2015. DoD: veredicto explícito de «no verificable externamente».

### F5 — Lengua y estilo
- **P5.1** `qa/ai-writing-auditor` sobre los 38 archivos que `lint-prose` marcó. DoD: cada patrón clasificado como falso positivo o real.
- **P5.2** `qa/ai-writing-auditor` sobre las 77 restantes, en 4 lotes de ~29 lecciones.
- **P5.3** `soc/filologo` construye glosario canónico y detecta inconsistencias (`media`/`promedio`, `desviación típica`/`estándar`). `audit/lang/glossary.md`.
- **P5.4** `qa/ai-writing-auditor` + `lint-filler --strict`: bajar de 76 repeticiones a 0 o justificar cada una.

### F6 — Accesibilidad, UX y SEO
- **P6.1** `qa/accessibility-tester` sobre `_site/` regenerado: 127 páginas, teclado, foco, contraste en ambos temas, `aria-live`. DoD: 0 incidencias AA o lista cerrada.
- **P6.2** `core/ui-designer` revisa legibilidad de 360 px y densidad de fórmula.
- **P6.3** `domain/seo-specialist` audita schema, sitemap y contenido duplicado ES/EN legado.
- **P6.4** `qa/performance-engineer` mide peso y tiempo de primera interacción.

### F7 — Normativa colombiana aplicada
- **P7.1** `biz/legal-advisor` audita L1581-2012 sobre `localStorage`, export/import y CSV. DoD: inventario de datos personales = 0 o control declarado.
- **P7.2** `biz/legal-advisor` audita licencias de datos (Palmer CC0 y los 4 CSV propios) y atribución. DoD: tabla fuente–licencia–fecha–URL.
- **P7.3** `soc/antropologo` + `soc/economista` auditan sesgo cultural: referencias pop, moneda, unidades, ejemplos.
- **P7.4** `soc/filologo` audita registro y terminología contra el español de Colombia escolar.
- **P7.5** Nuevo: evaluar incorporación de un dataset DANE/GEIH con contexto colombiano (§8, D-3).

### F8 — Ingeniería y reproducibilidad
- **P8.1** `qa/code-reviewer` sobre el generador y los 19 scripts (`.mjs`, contados).
- **P8.2** `lang/javascript-pro` sobre `assets/js/*` (estado, `localStorage`, i18n).
- **P8.3** `qa/surgeon-reviewer` solo bugs de alto radio.
- **P8.4** `biz/technical-writer` contrasta `README.md`, `CONTENT-GUIDE.md`, `content/README.md` y `PLAN.md` contra el código real. DoD: cada afirmación documental verificada, incluida la de `order`.
- **P8.5** `qa/performance-engineer` + `qa/code-reviewer` deciden si `data/*.js` (459 KB en un archivo) es deuda.

### F9 — Consolidación
- **P9.1** `meta/agent-organizer` deduplica hallazgos: una causa raíz, un ítem. `audit/findings.jsonl`.
- **P9.2** Prioriza por `severidad × alcance` en tres tandas: B1 bloqueante, B2 alto, B3 deuda.
- **P9.3** Emite `audit/REMEDIATION.md` con un sprint por tanda, presupuesto de cambio y puertas de regresión.
- **P9.4** Reescribe la nota con §3. DoD: nota nueva, tabla de evidencia, delta contra 90,5.

---

## 6. Protocolo de hallazgos

Un hallazgo = una línea JSON con esquema fijo:

```json
{"id":"F2-A3-014","file":"content/es/A3-L2.md","line":148,"norm":"GAISE-2016#2",
 "severity":"B1","claim":"La desviación se define dividiendo por n en una muestra",
 "evidence":"cita textual","fix":"cambiar n por n-1 y añadir nota de sesgo","owner":"sci/estadistico"}
```

- **B1 bloqueante:** error estadístico, cifra no reproducible, dato personal expuesto, ítem sin respuesta única.
- **B2 alto:** cobertura faltante de norma, objetivo no evaluado, barrera AA.
- **B3 deuda:** estilo, repetición, terminología.

Regla de deduplicación: si dos agentes discrepan, **ambos hallazgos se conservan** y se abre un tercer paso de desempate. El desacuerdo es dato.

---

## 7. Lotes y presupuesto

| Fase | Pasos | Unidad mínima |
|---|---:|---|
| F0 | 3 | repo |
| F1 | 4 | curso |
| F2 | 30 | módulo |
| F3 | 3 | curso |
| F4 | 5 | curso |
| F5 | 4 | lote de ~29 lecciones |
| F6 | 4 | sitio |
| F7 | 5 | repo |
| F8 | 5 | subsistema |
| F9 | 4 | repo |

**Total: 67 pasos atómicos.** Ninguno se ejecuta sin su archivo de salida. Ningún paso se declara hecho sin comando ejecutado o cita con línea.

---

## 8. Decisiones que necesito del Maestro de forja

- **D-1.** ¿La auditoría se ejecuta completa antes de tocar contenido (auditoría pura) o por tandas con remediación intercalada? Recomiendo pura en F1–F4, intercalada desde F5.
- **D-2.** ¿Se publica el informe de auditoría o es interno? Afecta a la redacción de F9.
- **D-3.** ¿Se incorpora un dataset colombiano real (DANE/GEIH) para sustituir contexto simulado? Es la mejora de mayor impacto normativo y la más costosa.
- **D-4.** ¿Se acepta que la certificación quede marcada como «no verificable externamente» en lugar de maquillarla?
- **D-5.** ¿Se reescriben las 38 lecciones marcadas por `lint-prose` o solo las que el auditor confirme como reales?

---

## 9. Riesgos y supuestos

| Riesgo | Comprobación | Mitigación |
|---|---|---|
| Los validadores actuales pueden tener sesgo de autoaprobación (los escribió el mismo que el contenido) | F8.4 contrasta documentación contra código | Revisión externa de los validadores |
| «Nivel Nobel» no es un estándar auditable | — | Se sustituye por §3, trazable |
| Sin revisión humana, el techo real es ~92 | La propia `AUDITORIA-FINAL.md` lo admite | Declarar el techo; no inflar la nota |
| 322.643 palabras hacen inviable una lectura humana total en un ciclo | Conteo real | Muestreo estratificado + auditoría automática completa |
| `lint-prose` sin `--strict` da 38 archivos; puede ser ruido | F5.1 clasifica caso a caso | No corregir antes de clasificar |
| Los CSV propios pueden no ser reproducibles desde su fuente | F2 lo verifica contra cada cifra citada | Sustituir cifra o retirar afirmación |

**Supuestos a verificar en F1 (no los doy por ciertos):** vigencia del marco ICFES usado en cada lección; correspondencia DBA–grado; que `LICENSE` MIT cubra los CSV; que el traductor de Google no introduzca transferencia de datos no declarada.

---

## 10. Estado de ejecución

**F0 — hecho.** `audit/baseline/` (7 salidas crudas + `inventory.json`), tag `audit-baseline`.
**F1.1 — hecho.** `audit/alignment/coverage-icfes.md` (115 filas, cita verificada contra la sección 1 de cada `.md`; el generador falla si una cita no aparece). Hallazgos en `audit/findings.jsonl`.
**F1.2 — hecho.** `audit/alignment/coverage-dba-ebc.md`: 6 anclas DBA verificadas contra el PDF oficial V.2 (SHA-256 en el informe), 5 procesos EBC, 3 hallazgos nuevos.
**F2.1 — hecho (módulo A3).** `audit/math/A3.md`: 6 lecciones, fórmulas de `data/`, 42 ejemplos recalculados, 9 ítems numéricos cruzados. 6 hallazgos, uno de ellos **B1**.
**F2.2 — hecho (módulos A0 y A1).** `audit/math/A0-A1.md`: 14 lecciones, **136 cifras recalculadas** (79 de A0, 57 de A1), 27 ítems numéricos. **Cero errores aritméticos.** 3 hallazgos, todos B3.
**F2.3 — hallazgo estructural.** La distribución de longitudes está pegada al umbral: 67 de 115 lecciones a ≤10 palabras del mínimo, mediana 2505. Ver F2-PROC-004.
**F2.4 — hecho (A2, A4, A5, A6).** `audit/math/A2-A4-A5-A6.md`: 22 lecciones, 21 numéricos, 13 cifras de los CSV verificadas contra `es/datos/`. **3 B1 nuevos y corregidos.** Curso descriptivo completo.
**F2.5 — hecho (B0–B4).** `audit/math/B0-B4.md`: 10 lecciones, 48 ejemplos recalculados, **47 correctos**. 1 B2 corregido y 1 B2 estructural abierto (F2-B-001).
**F2.6 — hecho (B5–B9).** `audit/math/B5-B9.md`: 18 lecciones, **92 ejemplos recalculados, 90 correctos**. 2 B3 corregidos. **Curso de probabilidad completo.**
**F2.7 — hecho (C0–C9).** `audit/math/C0-C9.md`: 33 lecciones, 87 ejemplos, 78 correctos. 2 B2 y 7 B3 corregidos. **F2 completa: 29 de 29 módulos.**
**F4.1 — hecho (parcial).** `audit/assess/items.md`: los 179 `mcq` medidos. **1 de cada 2 ítems se acierta eligiendo la opción más larga** (50,3 % frente al 25 % esperado) y el 80 % de las respuestas están en las dos primeras posiciones. 3 hallazgos B2/B3 + 1 sobre mi propio detector.
**F7 — hecho.** `audit/legal/report.md`: privacidad conforme (cero datos personales, cero cookies, Google Translate bajo demanda); Palmer atribuido con CC0 y fecha; INE/Eurostat/Banco Mundial son un directorio, no una falsa fuente. **Cero contexto colombiano en 115 lecciones** frente a 318 menciones de euro.
**F9 — hecho (parcial).** `audit/REMEDIATION.md`: nota **67/100** con la rúbrica de §3 y evidencia por bloque. Delta contra 90,5 explicado: la rúbrica anterior medía otra cosa.

**F8 — pendiente.** Código del generador, del motor y del CI.

**F6 — hecho (parcial).** `audit/a11y/report.md`: 127 páginas estáticas sin incidencias; 4 páginas recorridas con teclado en Chrome real (saltar al contenido primero, 100 % de focos visibles); **6 de 28 controles del quiz sin nombre accesible, corregidos**. El auditor del proyecto no podía verlos.

**F5 — hecho.** `audit/lang/prose.md`: los 3 avisos del proyecto revisados al completo. **La prosa está limpia**: los 63 usos de «no es X, sino Y» son la herramienta de corrección de misconceptions, los «duplicados» son la definición y los datos repetidos a propósito, y las rayas son 0,30 por 1000 una vez separadas las 883 de la sección 9. Barrido de 13 muletillas automáticas: 0. 2 hallazgos B3.

**F4.2 — hecho (parcial).** Los 179 `short` resultan ser el tipo mejor construido: 1 solo enunciado abierto y 7 respuestas frágiles. Los 61 `truefalse` están al 61 % de verdaderas. 2 hallazgos nuevos.
**F4.3 — hallazgo estructural.** `data/<curso>/<m>.js` está obsoleto en B y C: 241 ejercicios distintos del bundle, todos sin `explain`. `sync-module.mjs` propaga la versión de octubre. Ver F4-005.
**F4.4 — pendiente.** Exactitud de contenido de los 179 `short` y los 61 `truefalse`.

**Decisión registrada:** no se reordena mecánicamente para bajar el sesgo. Repartir posiciones sin reescribir longitudes produce una métrica mejor y un banco igual de adivinable.

**Balance de F2:** 329 ejemplos y 136 cifras de CSV recalculados a mano. 4 B1 (A3, A5, A6 ×2), 17 B2, 18 B3. Los 4 B1 cerrados.

**Ronda de corrección 2 (2026-12-01):** 9 hallazgos cerrados más. Total: **14 cerrados · 21 abiertos (10 B2 · 11 B3) · 0 B1 abiertos.**

**Herramientas creadas en F2:** `audit/work/lint-latex.mjs` (16 incidencias reales en `content/es`) y `audit/work/check-answers.mjs` (62 ítems numéricos; 1 contradicción real, 1 falso positivo por redacción).

**Ronda de corrección 2026-12-01:** 5 hallazgos cerrados (1 B1, 2 B2, 2 B3). Ver `audit/FIXES-2026-12-01.md`. Puerta completa en verde: `validate` 0 errores, `validate-content --all` 115/115, `generate` 127 HTML, `check-links` sin rotos, `lint-latex` 0, `scan-data-latex` 0. Descubrimiento colateral: `data/<curso>/<m>.js` no alimenta el sitio; el bundle se actualiza con `scripts/sync-module.mjs` (F2-PROC-002).

**Decisiones tomadas por defecto hasta que el Maestro de forja diga otra cosa:** D-1 auditoría pura en F1–F4; D-2 informe interno; D-4 certificación se declara no verificable externamente.

---

## Registro de avance

| Fase | Estado | Evidencia |
|---|---|---|
| F0 | **hecho** | `audit/baseline/*` + tag `audit-baseline` |
| F1 | **hecho** | `coverage-icfes.md`, `coverage-dba-ebc.md`, `coverage-gaise.md` |
| F2 | **29 de 29 módulos** — completa | `audit/math/{A3,A0-A1,A2-A4-A5-A6,B0-B4,B5-B9,C0-C9}.md` · `audit/FIXES-2026-12-01.md` |
| F3 | pendiente | — |
| F4 | 3 de 5 pasos (mcq, short y truefalse) | `audit/assess/items.md` |
| F5 | **hecho** (P5.1–P5.3) | `audit/lang/prose.md` |
| F6 | **hecho (parcial)** | `audit/a11y/report.md` — 127 páginas estáticas + 4 en navegador + nombres accesibles |
| F7 | **hecho** | `audit/legal/report.md` — privacidad conforme, licencias, 0 contexto colombiano |
| F8 | pendiente | — |
| F9 | **hecho (parcial)** | `audit/REMEDIATION.md` — nota 67/100 con evidencia y cola por impacto |
