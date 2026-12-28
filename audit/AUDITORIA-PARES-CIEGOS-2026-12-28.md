# Auditoría por pares ciegos — Jackpot Estadístico

**Fecha:** 2026-12-28 · **Commit auditado:** `3b93349` (sin cambios locales) · **Sitio generado:** `_site/` (127 HTML) · **Producción comprobada:** `https://cha0smagick.github.io/aprende-estadistica-online-gratis-web/`

**Modo:** solo auditoría. No se cambió código ni contenido.

---

## 1. Veredicto

**47 / 100** en la rúbrica de cinco bloques de `audit/REMEDIATION.md` (67/100 el 2026-12-01). La caída no viene de que el producto haya empeorado esta semana: viene de que esta pasada **ciega** —con muestras distintas, dos experimentos de mutación y navegador real— encontró defectos que la pasada del 1-dic no vio. Varios de ellos existen al menos desde el 14-nov.

**Lo más grave, por impacto:**

1. **El enlace «Siguiente lección» es un 404 en producción** en 111 de 115 lecciones (verificado en GitHub Pages: `https://cha0smagick.github.io/es/...` → *Site not found*). Rompe la navegación secuencial del curso.
2. **Las 179 preguntas `short` del repaso espaciado se califican siempre como incorrectas** (el índice `exercises-index.js` no incluye `answers`). El 37 % del banco es irresoluble en el repaso.
3. **Errores matemáticos que se enseñan como correctos** en lecciones centrales: media/mediana del «millonario» (`A3-L2`), mediana de las 10 casas (`A3-L3`/`A3-L5`), armónica 2,97 (`A3-L4`), convención de cuartiles contradictoria (`A4-L1`), pendiente 6,67/intercepto 41,65 en `A6-L4`, chi² 2,86 en `C6-L2`, z = 8 para 9 caras en `C3-L2`, «35/36−1/36 = 0» en `B8-L1`, dos opciones correctas en `A0-L2-E4` y `A0-L3-E1`, dirección del error en `A0-L8-E3`.
4. **Un TypeError de JS en las 5 páginas principales no-lección** (`/es/` y las 4 portadas de curso) y el chip de fichas/XP vacío en 10 de 12 páginas generadas.
5. **La yedra del CI**: el deploy ejecuta 3 comandos y el PR 11; los validadores dejan pasar una clave cambiada o un LaTeX roto; `check-ux` informa «desborde 0 ok» cuando el desborde real a 360 px es de 385–475 px.
6. **Móvil y tema claro**: el índice lateral sticky tapa 340 px de la lección en ≤900 px, la barra de navegación no envuelve, y en tema claro el H1 de la landing queda a 1,63:1 y el texto negro sobre ámbar a 3,54:1 (`check-ux` no los mide).
7. **Colas de relleno degeneradas** en ≥10 lecciones publicadas (`A2-L2:13` y compañía), invisibles para `lint-filler --strict`.
8. **Rendimiento**: un canvas `requestAnimationFrame` en 124 de 127 páginas cuesta ~30 % del `load` de cada lección; KaTeX se descarga en 5 páginas sin fórmulas y se renderiza en cliente en 115 (load móvil 5,4 s, CLS 0,21); la portada de curso pesa 292 KB, 94 % de datos inline.

**Lo que sigue sólido:** sitemap (126 URLs absolutas) y robots; títulos/descripciones únicos y un solo `h1` por página; 404 con estilos en producción; 481/481 ejercicios con `hint`, `solution` y `explain`; tokens de color base AA en claro y oscuro (aunque hay pares concretos que fallan, V67/V68/V74); prosa sin artefactos de chatbot (linters); 4 CSV simulados regenerables byte a byte; examen final monta 20 preguntas y funciona; sin XSS de entrada de usuario; sin envíos de red salvo Google Translate bajo clic y jsPDF/KaTeX-CDN.

---

## 2. Método

**Paneles ciegos (cada par no vio auditorías previas, ni los hallazgos de otros pares, ni `audit/`, `AUDIT.md`, `PLAN*.md`, `.opencode/plans/`):**

| Par (agente) | Unidad | Muestra |
|---|---|---|
| `sci/estadistico` | A0–A2, F0–F1 | 12 lecciones estratificadas + los 32 `numeric` y 70 pasos de blueprint |
| `sci/estadistico` | A3–A4 | 11/11 lecciones completas + 55 ejercicios |
| `sci/estadistico` | A5–A6 | 11/11 lecciones completas + 55 ejercicios |
| `sci/estadistico` | B0–B9 | 12/30 lecciones estratificadas + sus ejercicios |
| `sci/estadistico` | C0–C9 | 12/33 lecciones estratificadas + sus ejercicios |
| `sci/estadistico` | 481 ítems | Censo completo (scripts) + 15 ítems a mano |
| `data/data-scientist` | Datos y reproducibilidad | 5 CSV, `es/datos`, `es/proyecto`, A6-L1…L6 |
| `qa/surgeon-reviewer` | Runtime y generador | Todo `assets/js/*`, plantillas, Chrome bajo prefijo |
| `qa/qa-expert` | CI y validadores | 11 validadores + 10 mutaciones en copia temporal |
| `biz/legal-advisor` | Licencias, privacidad | Todo el sitio y artefacto |
| `qa/performance-engineer` | Rendimiento | `_site` y 3 páginas servidas en local |
| `core/ui-designer` | UI/UX | 360 y 1280 px en Chrome |
| `qa/ai-writing-auditor` | Prosa y español | 15 lecciones + UI |

**Pergaminos encarnados por mí** (su modelo estaba indisponible o no existía como subagente): `qa/accessibility-tester`, `domain/seo-specialist`, `biz/technical-writer`, `biz/product-manager`, `biz/content-quality-editor`. Apliqué su checklist directamente.

**Skill usada:** `browseros-neo` (navegador real) para: navegación local (`node scripts/serve-site.mjs 4173`), interacción con quiz, examen, repaso, laboratorio, datos y 404; y sitio de producción. Verificaciones propias: resolución de URLs con `node`, análisis de `_site`, cálculo de números señalados.

**Línea base ejecutada (salida real):**

```
node scripts/validate.mjs                → 0 errores, 0 avisos (EXIT 0)
node scripts/validate-content.mjs --all  → 115 completas · 0 pendientes · 0 errores (EXIT 0)
node scripts/validate-feedback.mjs --strict → 481 ejercicios, 241 producción (50,1 %), 481/481 explicación y solución (EXIT 0)
node scripts/audit-exercises.mjs         → 0 sin explicación, 0 solución corta, 0 pistas que filtran (EXIT 0)
node scripts/check-alignment.mjs         → 115 lecciones · 0 desalineadas (EXIT 0)
node scripts/lint-prose.mjs --strict     → P0=0 · P1=0 · 0,30 rayas/1000 (EXIT 0)
node scripts/lint-filler.mjs --strict    → 0 lecciones >15 fragmentos; 76 repeticiones informativas (EXIT 0)
node scripts/generate.mjs                → 127 HTML
node scripts/check-a11y.mjs              → 127 páginas · 0 incidencias estáticas (EXIT 0)
node scripts/check-links.mjs             → enlaces internos: todos resuelven (EXIT 0)
node scripts/check-ux.mjs --port=4173    → contraste ok claro/oscuro; «desborde 0 ok» (falso)
```

---

## 3. Puntuación (misma rúbrica de 5 bloques que `REMEDIATION.md`)

| Bloque | Peso | 1-dic | Hoy | Evidencia que la sostiene |
|---|---:|---:|---:|---|
| **A. Exactitud estadística y matemática** | 25 | 20 | **13** | 13 B1 nuevos verificados en 45 lecciones muestreadas (A3-L2, A3-L3, A3-L4, A4-L1, A5-L5, A6-L4, C6-L2, C3-L2, B8-L1, A0-L2-E4, A0-L3-E1, A0-L8-E3, B8-L1-E4) + los B2 abiertos de dic. |
| **B. Diseño instruccional y alineación** | 25 | 17 | **14** | `CONTENT-GUIDE` incumplida 115/115 (0 lecciones con ≥8 ejercicios; 47 con <3 pasos de blueprint); 6/115 lecciones usan CSV; 0 contexto colombiano; 42 % sin competencia de interpretación |
| **C. Evaluación y evidencia** | 20 | 11 | **8** | 80,4 % de claves en opciones 0/1; 50,3 % la más larga; 21/179 `explain` citan distractores inexistentes; 10 respuestas escritas en el enunciado; 179 short del repaso rotos; claves contradictorias C0-L4 |
| **D. Lengua, accesibilidad y equidad** | 15 | 10 | **7** | Desborde horizontal real a 360 px en la mayoría de páginas; índice lateral `sticky` tapa 340 px de la lección en ≤900 px; contraste del H1 de la landing 1,63:1 y texto negro sobre ámbar 3,54:1 en tema claro (check-ux no los mide); 5 páginas sin descargo de juego responsable; sin política de privacidad/aviso legal; 0 contexto Colombia |
| **E. Ingeniería, datos y sostenibilidad** | 15 | 9 | **5** | Siguiente-lección 404 en producción; TypeError en 5 páginas; gate de deploy más débil; validadores ciegos a answer/solution y LaTeX; `check-ux` miente en móvil; 2 filas de CSV discrepan; docs falsos; licencias sin distribuir |
| **Total** | **100** | **67** | **47** | |

**Lectura:** 47 no es «sitio inutilizable»; es «no publicar como definitivo sin arreglar los B1, que son baratos». La nota del 67 asumía una tasa de error más baja de la que una muestra ciega encuentra. El techo honesto sigue lejos de 95: falta revisión humana, lector de pantalla real y revisión estadística externa.

---

## 4. Hallazgos B1 — bloqueantes (15 de contenido/runtime aquí + 2 de interfaz: V47 y V66)

Los dos B1 de interfaz móvil están en §5.3 (V47, barra de navegación que no envuelve) y §5.6 (V66, índice lateral `sticky` que tapa la lección en ≤900 px): a 360 px la página se abre a ~750–1188 px y el índice cubre el 44 % del viewport.

### 4.1 Navegación y runtime

**V01 · «Siguiente lección» → 404 en producción (111/115 lecciones).**
`scripts/lib/render.mjs:319-320` antepone `b` a `next.url` (`"../../../../es/..."`) y `assets/js/lesson-engine.js:173` vuelve a anteponer `window.SITE_BASE` (`"../../../../"`). Resultado en el HTML hidratado: `href="../../../../../../../../es/estadistica-descriptiva/tendencia-central/mediana/"`. Bajo el prefijo de proyecto las `../` de más se clampean en la raíz del dominio y se pierde `/aprende-estadistica-online-gratis-web/`.
**Verificado en el sitio real:** cargar la lección de producción y resolver el `href` da `https://cha0smagick.github.io/es/estadistica-descriptiva/tendencia-central/mediana/` → **«Site not found · GitHub Pages»**.
*Arreglo:* quitar `window.SITE_BASE+` en la línea 173 (el `NAV.next.url` ya viene prefijado) o no prefijar en `render.mjs`. `node -e` / `new URL` lo confirma.

**V02 · Las 179 preguntas cortas del repaso siempre se califican mal.**
`scripts/generate.mjs:115` construye `exIndex` sin `answers` (ni `explain`); `assets/js/quiz.js:104` hace `[].concat(q.answers||q.answer||[])` → lista vacía → `false`. Verificado: `exercises-index.js` tiene `short 179 · con answers 0`; recuento con script propio.
Consecuencia: 37 % del banco irresoluble en `/es/repaso/`; SRS queda vencido hoy para siempre; el «Por qué» no se muestra.
*Arreglo:* añadir `answers:q.answers, explain:q.explain` al objeto de `exIndex` (una línea).

### 4.2 Exactitud de lo que se enseña

| ID | Dónde | Dice | Correcto |
|---|---|---|---|
| **V03** | `content/es/A3-L2.md:27` | media «dispara a 17.000»; mediana «sigue siendo 1.500» con 6 datos | media **184.283,3**; mediana **1.750** (1.000, 1.200, 1.500, 2.000, 100.000, 1.000.000) |
| **V04** | `A3-L3.md:99` · `A3-L5.md:127,166` | mediana de las 10 casas = 205.000 | **195.000** (posiciones 5 y 6: 190 y 200) |
| **V05** | `A3-L4.md:33` | armónica de 1, 1, 100 = `3/(1+1+0,01) ≈ 2,97` | **3/2,01 = 1,49** (y se repite tres veces) |
| **V06** | `A4-L1.md:7,29` vs `:45,89,151` | mismo conjunto 1,2,3,4,100 → IQR 2 («estás listo») y IQR 50,5 | una sola convención: si mitades **sin** Q2 (§4), Q1=1,5 y Q3=52 (IQR 50,5); si con Q2, Q1=2 Q3=4 (IQR 2) |
| **V07** | `A5-L5.md:7,27` vs `:81` | Q3=18, IQR=6, límite 27; luego Q3=20, IQR=8, límite 32 | **Q3=20, IQR=8, límite 32** (como `:81` y A5-L1) |
| **V08** | `A6-L4.md:80-88` | b1=6,67; b0=41,65; r=0,95; R²=0,9025; residuo −1,67 | cov ÷3 y s_x=√5 (poblacional) mezcladas: con un solo divisor **b1=5, b0=50**, la relación es exacta (y=50+5x) → **r=1, R²=1**, residuo 0, predicción en 20 = 150. Propaga a ejemplos 3, 4 y 5 |
| **V09** | `C6-L2.md:105` | χ²=2,86 (solo celdas «Retenido»), p≈0,09, no se rechaza | con la tabla 80/120 y 60/140: **χ²=4,40, gl=1, p=0,036 → se rechaza al 5 %** |
| **V10** | `C3-L2.md:99` | 9 caras: z=8,0, p «prácticamente 0»; 7 caras: z=4,0, p=0,00006 | z=(X−np)/√(npq): **z=2,53**; binomial exacta P(X≥9)=0,0107 unilat. (**0,021** bilat.); 7 caras: **p≈0,34** bilat. (contradice `:31`, que dice 1,1 %) |
| **V11** | `B8-L1.md:35` | «35 a 1 (35/36−1/36=0)» | 35/36−1/36 = 0,944; la ecuación correcta es (1/36)·35 − (35/36)·1 = 0 |
| **V12** | `B8-L1-E4` (`data/probabilidad.js`) | «house edge es la misma para todas las apuestas» → Verdadero | **Falso**: apuesta de 5 números en ruleta americana = 7,89 % vs 5,26 %; «en prison» europea = 1,35 % vs 2,70 % (la propia solución lo admite) |
| **V13** | `A0-L2-E4` (`data/descriptiva.js`) | `answer: 1` (1/8), opciones incluyen 12,5 % | 0,125 = 1/8 **y** 12,5 %: dos correctas; la solución dice «También equivale al 12,5 %» y califica mal esa opción |
| **V14** | `A0-L3-E1` | `answer: 1` (5,4 × 10⁶); solución: «las demás tienen mantisa fuera de [1,10)» | 5,4 × 10 = 5,4×10¹ **también** es notación científica; la justificación es falsa |
| **V15** | `A0-L8-E3` (solución) | «la estimación es algo mayor… ambos factores se redondearon al alza» | 199→200 sube, 51→50 baja; 199×51=10.149, 200×50=10.000 → la estimación es **menor** |

V08 (A6-L4) y V19 (A6-L1:124) los señala además el par de datos por cálculo independiente; C6-L2/C3-L2 los señala el par de inferencial y los reproduje yo con Node; B8-L1/B8-L1-E4 los señala el par de probabilidad y los verifiqué leyendo el bundle; V03–V07, V13–V15 los señala el par de A3–A4/A0–A2 y los verifiqué contra el texto.

---

## 5. Hallazgos B2 — defectos reales

### 5.1 Exactitud y contenido (B2)
- **V16 `A4-L2.md:107`**: «usar n−1 **subestima** la varianza poblacional» — dividir por n−1 da un valor **mayor**; y `A4-L5.md:104` conserva el borrador: «subestima ligeramente... no, sobrestima».
- **V17 `A5-L3.md:105-107`**: s≈3,9 y g1≈−0,46 → **s=4,18, g1=−0,43**. **`:117`** invierte pico/colas (platocúrtica/leptocúrtica). Fórmula de `formulas[]` (momento) ≠ la que usan los ejemplos (Pearson) — sigue abierto de dic.
- **V18 `A5-L1.md:58` vs `:74,108`**: `pos = k/100·n` no reproduce los ejemplos (usan mitades/`(n+1)`); el paso 3 y los ejemplos dan cuartiles distintos.
- **V19 `A6-L1.md:124`**: «la correlación se movió mucho menos» — r cae 62 % (0,252 → 0,095) frente a −11,5 % de la covarianza (contradice A6-L2:122 y A6-L3:91).
- **V20 `A6-L1.md:118`**: varianza del gasto «26,32» al pasar a cientos → **0,263** (factor 100).
- **V21 `A6-L1.md:74`**: ejemplo «Datos sin relación lineal» con x=1..4, y=2,1,4,3 → **r=0,60** (moderada según su propia escala).
- **V22 `C1-L3.md:37`**: «duplicar la muestra compra un 41 % menos de error» → **29 %** (lo dice bien `:176`).
- **V23 `C7-L2.md:163`**: F=12 con gl (2,40) y η²=0,02 es imposible: η²=24/64=**0,375**.
- **V24 `B0-L1.md:19,31-36`**: «la falacia del jugador o la falacia del jugador»; seis encabezados consecutivos sin texto. **`B1-L1.md:115`**: frase del complemento autocontradictoria. **`A1-L1.md:17,19`**: párrafo duplicado. **`A3-L4.md:65-68`**: `\frac`, `\sum`, `\sqrt`, `\prod` sin barra dentro de la tabla de decisión; **`A5-L3.md`**: dos `g1` distintos.
- **V25 `A3-L6.md:157`**: usa s=74,6; el muestral del conjunto es **79,2** (A5-L3 ya usa 79,2) → practica 3 da g1=1,38 en vez de 1,30.
- **V26 `B7-L2.md:87`**: 0,8413−0,1587=**0,6826** (dice 0,6827); 0,9772−0,0228=**0,9544** (dice 0,9545). **`B8-L3.md:77`**: EV −0,2365 → −0,2378 (q⁸ truncado). **`C5-L2.md:113`**: z=−1,43/p=0,153 → −1,45/0,146. **`C0-L4.md:59`**: 699 → **696**. **`C7-L4.md:116`**: ejemplo Tukey sin `n` (no reproducible). **`C2-L3.md:106`**: IC Agresti-Coull [0,007; 0,088]/[0; 0,190] → [0,007; 0,089]/[0; 0,194] y umbral ≥10 vs ≥5 en el bundle.
- **V27 `data/descriptiva.js`**: la teoría de A5-L1 dice «boxplot dibuja mínimo… máximo, bigotes hasta min/max» — contradice A5-L5 Error 2 (bigotes hasta los límites de Tukey). **`A0-L4-E1/E2/E5`**: tolerancias (0,001/0,05/0,005) aceptan 3,14159, 7,849 y 12,345 sin redondear (la habilidad evaluada no se mide). **`A2-L2-E1`**: `answer 7,644 tol 0,1` rechaza **8**, que la lección da como «se redondea a 8».
- **V28 `C0-L4-E1/E2`**: `answer` = opción 96,04/384,16 mientras la solución dice «se redondea a **97**/**385**» y las opciones no contienen 97/385; `explain` cita «Si respondiste 9,8» (inexistente).

### 5.2 Evaluación (B2)
- **V29 Sesgo de posición**: de 179 `mcq`, 64+80 = **80,4 %** tienen la clave en los índices 0/1; en los 110 de 4 opciones, 60 en idx 1 (**54,5 %**, χ²=52,25); descriptiva **27/36 (75 %)**.
- **V30 Pista de longitud**: clave = opción más larga en **90/179 (50,3 %)**; 6 ítems la tienen ≥2× la siguiente (`A5-L5-E4`, `C8-L4-E1`, `C0-L3-E4`).
- **V31 Feedback de fantasmas**: 21/179 `mcq` (11,7 %) tienen `explain` que dice «Si respondiste X…» con X que no está en `choices` (`B2-L2-E1`, `C0-L4-E2`, `C7-L2-E4`…). Confirmado por dos pares de matemática de forma independiente.
- **V32 Respuesta en el enunciado**: 10/179 `short` aceptan una palabra del propio `prompt` (`A6-L1-E1` acepta «positiva»; `B4-L2-E1` acepta «sensibilidad»…), más `A1-L1-E4` («…1000 personas… ¿tamaño de muestra?» → 1000).
- **V33 `short` de coincidencia exacta**: 36/179 rechazan variantes naturales (`A3-L5-E1` rechaza «media»; `B8-L1-E5` rechaza «la ruleta europea»; `C9-L1-E1` rechaza «formular la pregunta»).
- **V34 Duplicados**: 13 ítems en 6 grupos con `prompt` idéntico; 3 grupos con `prompt`+`answer` idénticos (`F0-L4-E3`/`F0-L5-E3`…).
- **V35 66 `mcq` son de hecho `truefalse`** (dos opciones «Verdadero/Falso», 74,2 % verdaderas en idx 0) y **69 `mcq`** tienen solo 2 opciones.
- **V36 `numeric`**: `checkNumeric` no entiende separador de miles español → «3.200», «10.000», «10 000» se rechazan en los 4/62 ítems con |answer|≥1000; 6 ítems con escala ambigua (`A4-L3-E1` CV=0,2 rechaza «20»).
- **V37 `A3-L4-E4`**: `truefalse` cuyo enunciado es una pregunta abierta («¿qué relación cumplen…?»).

### 5.3 Runtime (B2)
- **V38 TypeError** en `lesson-engine.js:64` al cargar `/es/` y las 4 portadas de curso (se incluye el script sin `window.LESSON`). Verificado en consola.
- **V39 Chip de progreso vacío** en portada, cursos y las 5 páginas manuales (no se pinta; `refreshChip` solo corre en lecciones) — 10 de 12 tipos de página. Además, tras acertar un ejercicio en una lección, la cabecera sigue mostrando «0 Fichas · 0 XP» hasta terminar la lección o recargar (captura interactiva).
- **V40 Las 251 soluciones de Blueprint nunca se muestran**: `lesson-engine.js:88` las crea con `display:none` y ninguna función toca `sol-${i}` (solo `hint-${i}`).
- **V41 `tCrit` devuelve NaN para df 55–59** (`n` 56–60): `anchors[60]` no existe en `formula-lab.js:184` → el test t del lab muestra «no significativo» siempre con esos n.
- **V42 El primer intento se sobrescribe**: `quiz.js:116` llama `recordAttempt(...,true)` siempre que el estado local está vacío; `progress.js:25` pisa `a.first`. Revisitar una lección o el repaso infla «Tu dominio por módulo».
- **V43 Dos logros imposibles**: «marmota» y «biblioteca» (`gamification.js:15,22`) no tienen ningún `unlock(...)` en el código.
- **V44 Todo lo interactivo depende de KaTeX**: `ensureKatex(()=>…render())` es la única entrada; si ni vendor ni CDN cargan (en este checkout `vendor/` no existe), no hay ejercicios, blueprint, repaso ni lab.
- **V45 El lab permite farmear XP**: «Modo descubrimiento» llama `Game.onCorrect` en cada clic sin bandera de ya concedido (`formula-lab.js:254`).
- **V46 localStorage**: forma inválida (`{"completed":null}`) rompe lecciones sin recuperación; y **no hay ningún botón** de exportar/importar/reiniciar en la UI aunque README lo promete (solo existen `exportJSON/importJSON/reset` en `progress.js`).
- **V47 Desborde horizontal real a 360 px**: `.nav-links{display:flex}` sin `flex-wrap` ni media query; `document.scrollWidth` = **1188** (página de lección), 744 (home `/es/`), 835 (portada de curso), 617 (datos), 551 (glosario), 530 (proyecto), 487 (lab), 399 (repaso) frente a `clientWidth` 360. `check-ux.mjs` informa «0 ok» porque mide `scrollWidth − innerWidth` con `mobile:true` (Chrome expande `innerWidth` a 745; comprobado con CDP).

### 5.4 Datos (B2)
- **V48 `es/datos/piezas.csv`**: filas 18 y 186 (impresas) tienen |d−10|=0,180 exacto y `defectuosa=1`; con la regla publicada («más de 0,18») son 21/225 = **9,3 %** (mañana 8,0/tarde 5,3/noche 14,7) y no 23/225 = 10,2 % (9,3/6,7/14,7). Causa: el flag usa `d` sin redondear y se publica `r2(d)`.
- **V49 Palmer**: «faltan 2 masas y 11 sexos» → son **19 celdas faltantes en 11 filas** (bill_length 2, bill_depth 2, flipper 2, body_mass 2, sex 11); el «342 casos completos» es por pares (aleta–masa), borrando filas incompletas quedan **333** y la recta cambia (pendiente 50,15, R² 0,762).
- **V50 «75 casos por canal»/«71 clientes por canal»**: real ads 74, email 79, orgánico 76, referido 71 (los % y p=0,853 sí coinciden).
- **V51 `es/datos` dice que «se regeneran con make-datasets.mjs»**: el script no genera `palmer-penguins.csv` (dataset real).
- **V52 conteos obsoletos**: «Cuatro conjuntos» (hay 5), «los siete ejercicios de arriba» (hay 10 `<details>`), IC «±7 puntos» (peor caso Wilson noche 8,0), A6-L3:95 «satisfacción media 7,2» en `encuesta.csv` (es **6,93**).

### 5.5 Ingeniería, CI y documentación (B2)
- **V53 Gate de deploy más débil** (`deploy.yml:31-36`): solo `validate.mjs`, `validate-content.mjs` (sin `--all`) y `generate.mjs`; faltan `validate-feedback --strict`, `audit-exercises`, `lint-prose`, `lint-filler`, `check-alignment`, `check-a11y`, `check-links`. En copia temporal, vaciar un `explain` o borrar un `content/es/*.md` pasa el deploy en verde (EXIT 0) y falla el gate de PR.
- **V54 Validadores ciegos** (experimentos en copia temporal): cambiar `answer` 1→0 en `A0-L1-E1` dejando la solución intacta → todo EXIT 0; `$\frac{1}{$` en `formulas[0].latex` → todo EXIT 0; `prompt.es=""`, `prompt.en` ausente, `mcq.answer=1.5`, `tol=-0.5`, lección `id` duplicada, basura en `content/en/` → todo EXIT 0. `validate.mjs` no exige no-vacío ni entero; `validate-content` solo recorre `es`.
- **V55 `lint-filler --strict` ignora sus propios duplicados**: 26 lecciones con frases duplicadas, 76 repeticiones, EXIT 0; añadir 20 copias de una frase a A0-L1 → sigue verde.
- **V56 `check-a11y` solo mira HTML estático** (las 481 interacciones, blueprint y feedback se crean en cliente; `check-a11y --browser` no está en CI). **`check-ux` no tiene `process.exit`** (siempre EXIT 0), usa ruta de Chrome de Windows fija y no está en ningún workflow.
- **V57 `check-links`** no comprueba externos, anclas (`#id`) ni CSV citados en los deep dives (ignora el fragmento y las URLs externas con `continue`).
- **V58 `check-alignment`** compara los tokens del título con el propio `.md`: es casi tautológico («115/115 alineadas» no mide alineación instruccional).
- **V59 DoD de `CONTENT-GUIDE.md` incumplido 115/115**: 0 lecciones con ≥8 ejercicios (3 o 5 todas: 47 con 3, 68 con 5); 47 con <3 pasos de blueprint; 13 con un solo tipo de ejercicio; 481/481 `xp:10`; 1 ítem con `jackpot`. Y la guía afirma que `data/<curso>.js` «reexporta y compone» los módulos: es un bundle JSON sin imports; los módulos `data/probabilidad/*.js` y `data/inferencial/*.js` siguen desfasados (241 ejercicios distintos) y `sync-module` no se niega a correr con contenido sin `explain` → riesgo de propagar la versión vieja al bundle.
- **V60 README vs realidad**: promete schema JSON-LD `Course`, `Quiz`, `FAQPage` — solo se emiten `LearningResource` (115), `Course` (4) y `WebSite` (2); promete exportar/importar JSON sin UI; dice «WCAG completa pendiente: fieldset/legend, skip link» (skip link existe); describe la arquitectura de módulos de forma falsa (ver V59).
- **V61 Licencias y privacidad**: KaTeX MIT se copia a `vendor/` sin su `LICENSE` (deploy.yml:25-30) y jsPDF 2.5.1 viene de cdnjs sin SRI ni atribución; `LICENSE` no entra en `_site`; tres identidades para la titularidad (LICENSE «Jackpot Estadístico», pies «Prof. Alejandro Quintero Ruiz», README/diploma «Adeptus Vinictus II»); no hay página de privacidad/aviso legal pese a que «Traducir» carga Google Translate (IP + URL a Google; cookies `googtrans`/`NID`) y a que se guardan nombre de revisor y texto libre en `localStorage`.

### 5.6 UX y accesibilidad (B1–B2)
- **V66 [B1] El índice lateral tapa la lección en ≤900 px**: `lesson.css:2-4` solo pasa a una columna; `.toc` conserva `position:sticky;top:70px` y 340 px de alto (44 % del viewport de 780). Medido a 360 y 768 tras scroll: `elementFromPoint` cae en el TOC y el `<h1>` queda fuera de pantalla.
- **V67 Contraste del H1 de la landing en tema claro: 1,63:1** (`main.css:66`, gradiente `#ffb703→#fb8500` con `background-clip:text` sobre `#f6f7fb`). `check-ux` lo salta por ser degradado («1 texto con degradado (no medible)»).
- **V68 Texto negro sobre ámbar en tema claro: 3,54:1** (`#000` sobre `--accent #8a5a00`) en `.level-banner`, `.bp-num`, `.badge.earned`, `.steps li::before` (`lesson.css:46,82,83`, `main.css:82,110`); existe `--accent-ink` sin usar. `check-ux` no mide `div` ni pseudo-elementos.
- **V69 Pulsar «Comprobar» sin responder cuenta como fallo**: `quiz.js:96-117` no valida `null`/`""` antes de `recordAttempt(...,false,true)`, `recordError` y `Game.onWrong()` (resta racha). Un clic accidental ensucia primer intento, maestría, diario y SRS.
- **V70 Los botones deshabilitados se ven igual que los activos**: `btnHint.disabled=true; btnSol.disabled=true` sin ninguna regla `.btn:disabled` en el CSS (0 coincidencias); `opacity:1`, `cursor:pointer`.
- **V71 El deep-dive no está indexado**: la lección mide ~15.700 px y el TOC solo enlaza 5 secciones; los `id` generados para `h2`/`h3` del deep-dive (`render.mjs:330-338`) no se enlazan y `.toc a.active` (`lesson.css:10`) es código muerto (0 usos de `IntersectionObserver`/scroll-spy).
- **V72 Línea de ~100 caracteres en escritorio** (párrafo de 796 px a 16 px en 1280); sin `max-width:70ch` en `.prose`.
- **V73 Jerarquía de CTA invertida y «completada» falso**: en la portada de curso el único `.btn-primary` es «Empezar examen final» (al fondo); en la lección la barra inferior dice «Lección completada» con el botón activo antes de interactuar (`render.mjs:378-381`).

### 5.7 Prosa y español (B2)
- **V75 Colas de relleno degeneradas en ≥10 lecciones**: `A2-L2.md:13` encadena «…del equipo de análisis y de revisión del proyecto completo y revisado por el equipo de análisis y datos del proyecto…»; también `A1-L5:99`, `A1-L6:168`, `A2-L1:162`, `A2-L3:15`, `A2-L4:140/159`, `A2-L5:17/19/151`, `B9-L3:170`, `B9-L4:149`, `C8-L4:172`. Se publica en la web. `lint-filler --strict` no lo ve (V55).
- **V76 Encabezados que absorben párrafos completos**: 22 casos en A6-L1/L2/L4 y B5-L1 (`A6-L1.md:70`, `A6-L4.md:80…`, `B5-L1.md:71…`): `### Ejemplo 1. …** Datos: …` se renderiza como un solo `<h3>` con `**` visible.
- **V77 Markdown roto en tres lecciones de A5**: `A5-L2.md:56` (`**` suelto), `A5-L4.md:61-67` (`**` suelto, «Condiciones de aplicación.**», fórmula repetida), `A5-L5.md:66-72` (`**$` abre negrita y bloque de fórmula, `#` suelto).
- **V78 `B6-L3.md:142`**: «Error 4. Creer que la **media** es el máximo» — el cuerpo y la detección hablan de la **moda**.
- **V79 Glosario (`assets/js/symbols.js:25`)**: φ definida como «función de distribución normal estándar» (es la de **densidad**; Φ es la de distribución).
- **V80 Decimales mezclados** en la misma frase: `A6-L4.md:84` «−1.67 … 1,67 puntos»; también A6-L1:74, A5-L2:64, B7-L2:21, y «p=0.5» en el lab.
- **V81 Concordancias**: `A3-L3.md:51` «de la conteo de frecuencias»; `A4-L4.md:134` «los datos son limpias y simétricos».

### 5.8 B3 adicionales de UI y prosa
- **V74 Lab en tema claro**: `PARAM_COLORS` hex fijos para fondo oscuro (`formula-lab.js:3-10`) → «μ=0» a 1,66:1 y «σ=1» a 1,9:1 sobre `#f6f7fb`.
- **V82 Terminología oscilante y plantilla**: 367 «desviación típica» vs 9 «desviación estándar»; 194 «error estándar» vs 33 «error típico»; «significancia» vs «significación»; `aria-label="Sound"` en UI española (`render.mjs:68`); «sliders», «clickable», «ratio», «bins», «odds/priors» en prosa; 113/115 lecciones abren con «Autochequeo de entrada, treinta segundos.» y 115/115 cierran con «Mapa de cinco ideas.» (plantilla literal).

### 5.9 Rendimiento (B1–B2, medido en Chrome headless sobre `serve-site.mjs`, perfil móvil 1,6 Mbps/150 ms/CPU ×4; gzip y cabeceras comprobados contra Pages)

- **V83 [B1] `casino-bg.js` mantiene un canvas `requestAnimationFrame` continuo en 124 de 127 páginas** (`assets/js/casino-bg.js:4-6,14,32-34`, `render.mjs:89`). Bloqueando solo ese script: lección escritorio `load` 666→458 ms (−31 %); móvil ×4 DCL 2034→1195 ms, load 5683→4144 ms, tiempo bloqueante 5641→976 ms. *Arreglo:* `radial-gradient` CSS estático o limitarlo a portada/lab.
- **V84 [B2] KaTeX (297 KB crudos / 82 KB gz) se descarga en las 5 páginas sin fórmulas** (`/es/` y 4 portadas; `render.mjs:47,133,203`, `lesson-engine.js:47-60`) y lanza el TypeError de V38. Bloqueando `*katex*`: portada 399→101 KB y load móvil 3255→2460 ms. *Arreglo:* quitar `lesson-engine.js` de portada/cursos y no emitir `katex.min.css` fuera de lecciones/lab.
- **V85 [B2] KaTeX se renderiza en cliente en las 115 lecciones**: cascada de 3,6 s en móvil ×4 (load 5435 ms; KaTeX = 350 KB de 493 KB, 71 %) y CLS de escritorio 0,2141 (origen `DIV.block.deep-dive`). *Arreglo:* renderizar KaTeX en build (ya se instala `katex` en deploy) y dejarlo como mejora opcional.
- **V86 [B2] Portada de curso = 292 KB, 94 % `window.COURSE_DATA`** (274,8 KB: 210 ejercicios + 51,5 KB de `en` muerto) solo para mostrar la lista de módulos; DCL 2983 ms / load 4699 ms móvil ×4. *Arreglo:* proyectar a `{es}` y sacar el banco de preguntas a un JSON bajo demanda.
- **V87 [B2] `/es/repaso/` descarga los 481 ejercicios** (`exercises-index.js` 243 KB crudos / 56,6 KB gz, 305 KB de JS en total) para mostrar solo los vencidos. *Arreglo:* emitir sin `en`, `hint`, `solution`.
- **V88 [B2] 10 scripts síncronos sin `defer` en todas las páginas** (63,7 KB), `charts.js` en 123 páginas usándose solo en el lab, `symbols.js` (19 KB) ejecutando 3 barridos del DOM en cada lección y `diploma.js` cargado 2 veces en 5 páginas. *Arreglo:* `defer` + lista de scripts por plantilla.
- **V89 [B2] CLS alto en lab 0,5745 y glosario 0,1767** (bloques vacíos rellenados tras KaTeX; tabla del glosario inyectada en `DOMContentLoaded`; `formula-lab.js:329`, `es/glosario/index.html:33-46`). *Arreglo:* generar la tabla en `generate.mjs` y reservar `min-height`.
- **V90 [B3] Entrega**: `cache-control: max-age=600` fijo sin hash (≈19 recursos se revalidan cada 10 min), `favicon.ico` → **404 en cada carga** (21 peticiones por lección, una es el 404); `vendor/katex` publica 2,79 MB con ~80 % muerto (`katex.js`/`katex.mjs`, woff/ttf nunca pedidos).
- **Sano (medido)**: sin imágenes raster ni fuentes web; contenido de lección prerenderizado (deep dive 18,5 KB, 52 % del HTML); mediana HTML 35,8 KB / 11,2 KB gz; gzip activo en Pages; sin JS externo bloqueante en `<head>`; traductor y jsPDF bajo demanda; `prefers-reduced-motion` respetado.

---

## 6. Hallazgos B3 — limpieza

- **V62 SEO**: 5 páginas publicadas sin `canonical` (`es/datos`, `es/glosario`, `es/lab`, `es/proyecto`, `es/repaso`); 127/127 sin `og:image`; 404 sin description. Sano: sitemap con 126 `<loc>` absolutos (cubre las 126 páginas indexables), robots absoluto, títulos y descripciones únicos, un solo `h1` por página.
- **V63 A11y**: orden de encabezados roto en lecciones (`<h4>Esta lección</h4>` en el TOC antes del `<h1>`); botón de sonido con `aria-label="Sound"` en UI española; objetivos táctiles <24 px (links «Inicio» 32×18, «ES» 19×29, CSV 21 px alto). Contraste AA ok en claro/oscuro (medido).
- **V64 Legal/equidad**: CSV simulados sin declarar licencia en `es/datos`; atribución de Palmer sin URL/versión/DOI/recolectores; falta el descargo «juego responsable» en las 5 páginas manuales y 404; diploma dice «Se certifica» sin cláusula de no oficialidad; sin canal de contacto.
- **V65 Otros (rendimiento y limpieza)**: `diploma.js` se carga dos veces en las portadas de curso; la portada de curso pesa **296 KB** (81 KB gzip) de los cuales **281 KB** son `COURSE_DATA` inline (42 lecciones + 210 ejercicios) y la página de lección 52 KB (18 KB gzip) con 11 scripts externos sin minificar; `/es/repaso/` carga `exercises-index.js` (242 KB); el vendor de KaTeX copia ttf+woff+woff2 (~1,05 MB) aunque solo se usan los woff2; `og:image` ausente; `data/<curso>/<m>.js` desfasados.

---

## 7. Reconciliación con la auditoría del 1-dic (`audit/findings.jsonl`)

- Ningún commit de código desde `1277a75` (solo `.gitignore` en `3b93349`): los **33 hallazgos abiertos siguen abiertos** (F0-003, F1-001…F1-009, F2-PROC-001…005, F2-A4-002, F2-A5-001, F2-B-001, F4-001…005, F4-007, F5-001/002, F6-002, F7-001/002). Esta pasada los confirma por otra vía: F2-PROC-001 (validadores ciegos, V54), F4-001/002 (sesgo, V29/V30), F4-005 (bundle vs módulo, V59), F0-003 (gate, V53), F1-007 (6/115 con CSV), F7-001 (0 Colombia, 318 euros).
- **Los 4 B1 «corregidos» el 1-dic siguen corregidos** (A3-L1-E4, A5-L5 cuartiles del ej. 1, A6-L4 ej. 1 media/intercepto, A6-L2 ej. 3). Pero los arreglos no tocaron el mismo patrón en las lecciones vecinas: A6-L4 ej. 1 quedó aritméticamente imposible al forzar b0=41,65 (V08) y A5-L5 sigue contradictoria en `:7,:27` (V07).
- **Hallazgos nuevos que no estaban en el registro**: V01, V02, V03–V15 (salvo que la muestra del 1-dic no los vio), V38–V47, V48–V51, V55–V58.

---

## 8. Cola priorizada (esfuerzo real)

| # | Arreglo | Esfuerzo | Impacto |
|---|---|---|---|
| 1 | `lesson-engine.js:173` quitar `SITE_BASE+` (V01) | 1 línea | Navegación secuencial en producción |
| 2 | `generate.mjs:115` añadir `answers`/`explain` (V02) | 1 línea | 179 short del repaso |
| 3 | `lesson-engine.js`: salir si `!L` y pintar chip en todas las páginas; `refreshChip` tras cada respuesta (V38/V39) | ~6 líneas | 5 TypeError + HUD |
| 4 | `render.mjs`: `nav-links` con `flex-wrap:wrap` a <720px (V47) y `.toc{position:static}` en ≤900 px (V66) | 2 reglas CSS | Móvil 360–768 |
| 5 | Corregir las 13 cifras B1 de contenido (V03–V15) y recalcular propagaciones | ~1 jornada | Exactitud |
| 6 | Corregir B2 de contenido (V16–V28, V75–V81) | ~2–3 jornadas | Exactitud y lectura |
| 7 | `check-ux`: usar `clientWidth` y `process.exit(1)`; añadirlo a CI con Chrome multiplataforma (V47/V56) | ~1 h | Deja de mentir |
| 8 | Gate único: `validate` completo, `deploy needs: validate`, `validate-content --all` (V53) | ~1 h | No publicar lo rechazado |
| 9 | Validadores: no-vacío, entero, ids de lección únicos, LaTeX con KaTeX, `answer` vs `solution` (V54) | ~1 jornada | Cierra la clase entera de fallos |
| 10 | ítems: sesgo de posición y longitud, `explain` con distractores reales, respuestas en enunciado, `short` con variantes (V29–V36) | ~2–3 jornadas | Validez de la evaluación |

---

## 9. Qué no se verificó (y quién debe hacerlo)

- Lectura humana de la prosa por corrector (el par de prosa era automático) y prueba con lector de pantalla real (NVDA/VoiceOver).
- Revisión estadística externa de las 115 lecciones; esta pasada revisó 45 completas/parciales de 115.
- Las combinaciones de contraste fuera de las 5 páginas que mide `check-ux`, y zoom al 200 %.
- Funcionamiento real de los workflows de GitHub Actions (leídos y simulados comandos, no ejecutados en Actions).
- Cualificación jurídica de privacidad (RGPD/Ley 1581) y titularidad: requiere abogado y confirmación del titular.
- Estado real de las cookies del widget de Google Translate (no se pulsó en el navegador de producción).
- Las 70 lecciones no revisadas por los pares de matemática.
- Rendimiento con GPU real: las mediciones son Chrome headless (`--disable-gpu`) y contra `_site` local; en producción solo se verificó gzip, cabeceras y el 404 del `favicon.ico`.
- El despliegue vivo se comprobó (404 del «siguiente», 404 temática con estilos) pero no se comparó byte a byte con este `HEAD`.

---

*Hecho por el Adeptus Vinictus II. Pares ciegos ejecutados en la sesión del 2026-12-28; método y límites en §2 y §9. Este documento no modifica el producto.*
