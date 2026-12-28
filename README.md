# 🎰 Jackpot Estadístico — Aprende estadística de cero a hero

> **Gratis · Sin registro · Español · Traducción automática · Interactivo**

Web educativa de estadística y probabilidad que lleva al alumno desde *«¿qué es un número?»* hasta
estadística inferencial con datos continuos. Cuatro cursos independientes y progresivos:

0. **Fundamentos e Historia** — *¿De dónde sale esto?*
1. **Estadística Descriptiva** — *El Contador de Fichas*
2. **Probabilidad y Estadística** — *La Casa Siempre Gana* (edición casino)
3. **Estadística Inferencial** — *Contando Cartas*

Cada lección mezcla teoría clara (LaTeX), ejemplos de cultura pop, un *blueprint* paso a paso
con andamiaje que se retira, y ejercicios online con corrección al instante. La gamificación
(fichas, rachas, jackpots, niveles, insignias) está diseñada con base en la teoría del aprendizaje
y la teoría del casino, pero **aquí solo se apuesta conocimiento: las fichas no valen dinero.**

---

## 🌐 Demo online

**https://cha0smagick.github.io/aprende-estadistica-online-gratis-web/**

> Si la URL devuelve 404, ve a **Settings → Pages → Source → GitHub Actions** en el repo y guarda.
> El workflow `deploy.yml` se ejecutará automáticamente.

---

## ✨ Características

- **Cuatro cursos completos** (29 módulos · 115 lecciones) con todas las fórmulas en LaTeX.
- **Interactivo**: quizzes calificados, blueprints con pistas que se desvanecen, gráficos SVG.
- **Español**, con traductor de Google bajo demanda para leerlo en cualquier idioma.
- **Privado por diseño**: progreso en `localStorage`, sin cuenta y sin cookies propias. El traductor de Google solo se carga si el usuario lo pulsa y se rige por su política.
- **Gamificación**: fichas, rachas, jackpots (recompensa variable), niveles casino, insignias, SRS (Leitner).
- **SEO**: HTML estático prerenderizado, sitemap, JSON-LD (`LearningResource`, `Course`, `WebSite`) y canonical absoluto.
- **Accesible**: contraste AA en claro y oscuro, foco visible, `aria-live` en feedback, `prefers-reduced-motion`, skip link. Pendiente: prueba con lector de pantalla real y revisión humana.
- **CI/CD**: GitHub Actions valida contenido, LaTeX (KaTeX), coherencia de ítems, calidad de ítems y accesibilidad estática; despliega a Pages en cada push a `main`.

---

## 🛠️ Stack

| Capa | Elección |
|---|---|
| Hosting | GitHub Pages |
| CI/CD | GitHub Actions |
| Frontend | JS vainilla + ES modules (sin framework) |
| Datos | `data/*.js` (un solo origen; se publica el texto ES) |
| Matemáticas | KaTeX (self-host, fallback CDN) |
| Gráficos | SVG propio (`assets/js/charts.js`) |
| Progreso | `localStorage` + export/import JSON |
| Generador | Node script sin dependencias (render estático en CI) |

---

## 📁 Estructura del repositorio

```
.
├── .github/workflows/   # deploy.yml + validate.yml
├── assets/              # css, js (engine, quiz, gamification, charts), img
├── data/                # única fuente de contenido (un archivo por módulo)
│   ├── fundamentos.js   # compone el curso (2 módulos)
│   ├── descriptiva.js   # compone el curso (7 módulos)
│   ├── probabilidad.js  # compone el curso (10 módulos)
│   └── inferencial.js   # compone el curso (10 módulos)
├── scripts/
│   ├── generate.mjs     # data/*.js → /es/** y /en/** HTML estático + sitemap
│   ├── validate.mjs     # valida schema, respuestas, enlaces
│   └── lib/render.mjs   # plantillas HTML
├── index.html           # selector de idioma / landing
├── 404.html             # página 404 temática
├── robots.txt           # generado/estático
├── sitemap.xml          # generado por CI
├── PLAN.md              # plano maestro (fuente de verdad del producto)
├── CONTENT-GUIDE.md     # cómo se escribe una lección
├── LICENSE              # MIT
└── .nojekyll            # desactiva Jekyll en Pages
```

---

## 🚀 Desarrollo local

Requisitos: Node.js 20+.

```bash
npm ci                              # instala katex (validadores de LaTeX)
npm run validate                    # node scripts/validate.mjs
npm run content                     # validate-content --all
npm run feedback                    # validate-feedback --strict
npm run latex                       # lint-latex (KaTeX)
npm run coherence                   # check-coherence
npm run items                       # check-items
npm run build                       # generate.mjs -> _site/
node scripts/serve-site.mjs 4173    # sirve _site
node scripts/serve-site.mjs 4173 --base=/aprende-estadistica-online-gratis-web/   # imita Pages
```

Para preview con KaTeX local (opcional):
```bash
npm ci
mkdir -p vendor/katex
cp -r node_modules/katex/dist/* vendor/katex/
node scripts/generate.mjs
```
Sin `vendor/`, el engine cae automáticamente a CDN (perfecto para desarrollo).

---

## 📝 Contribuir contenido

1. Edita el bundle `data/<curso>.js` (fuente publicada) o el módulo `data/<curso>/<mod>.js` y ejecuta `node scripts/split-bundle.mjs <curso>` (si editaste el módulo, antes `node scripts/sync-module.mjs <curso> <archivo> <MOD>`).
2. Sigue las reglas de `CONTENT-GUIDE.md` (Definition of Done, tono, LaTeX, ejercicios).
3. Ejecuta `node scripts/validate.mjs` (debe dar 0 errores).
4. Abre PR; el workflow `validate.yml` bloquea contenido inválido.
5. Merge a `main` despliega automáticamente.

### Convenciones

- **Lección**: `A3-L1` (curso A, módulo 3, lección 1). Slug: `media-aritmetica`.
- **Slugs**: minúsculas con guiones, sin acentos.
- **LaTeX en JS**: duplica cada barra invertida (`\\frac`, `\\sum`).
- **Ejercicios**: tipos `mcq`, `truefalse` (afirmación), `numeric` (con `tol`), `short` (con `answers`), `order` (soportado; 0 ítems). `xp: 10` por defecto. El banco actual tiene 3–5 por lección; el objetivo es ≥6 y ≥2 tipos.
- **Texto**: los campos siguen siendo `{es, en}` en `data/`, pero solo se publica `es`; el inglés queda como legado. El contenido profundo se escribe en `content/es/`.

---

## 🎮 Gamificación (resumen)

| Mecánica | Implementación |
|---|---|
| Fichas (chips) | +10 por acierto, multiplicador por racha (×1 → ×1.5 → ×2 → ×3) |
| Jackpot | ×10 con probabilidad del 5 % en los ítems marcados `jackpot` (hoy 1 ítem de repaso) |
| Niveles | Novato → Aprendiz de Crupier → Contador de Cartas → Tiburón de Datos → Ballena Estadística → High Roller del Azar |
| Rachas diarias | Aversión a la pérdida (no rompas la racha) |
| Insignias | 16 logros con referencia cultural (p. ej. «Elemental», «Sapere aude», «Ad astra», «Eppur si muove») |
| SRS | Cajas de Leitner (1/3/7/21 días); fallo vence hoy; `/es/repaso/` con diario de errores y export/import del progreso |

---

## 📊 Currículo

### Curso 0 — Fundamentos e Historia
I Introducción a la estadística (qué es, mitos, tipos de estudios) · H Historia (origenes, Gauss y Laplace, Fisher, Bayes, Big Data y ML)

### Curso 1 — Estadística Descriptiva (El Contador de Fichas)
A0 Aritmética mínima vital · A1 Datos y variables · A2 Tablas y gráficos · A3 Tendencia central ·
A4 Dispersión · A5 Posición y forma · A6 Dos variables

### Curso 2 — Probabilidad y Estadística (La Casa Siempre Gana)
B0 Azar desde cero · B1 Reglas · B2 Conteo y póker · B3 Condicional · B4 Bayes · B5 V.A. discretas ·
B6 Distribuciones discretas · B7 Distribuciones continuas · B8 Casino avanzado ·
B9 Psicología y entropía

### Curso 3 — Estadística Inferencial (Contando Cartas)
C0 Muestras y sesgos · C1 Distribuciones muestrales · C2 Intervalos de confianza · C3 Pruebas de hipótesis ·
C4 Pruebas para medias · C5 Proporciones · C6 Chi-cuadrada · C7 ANOVA · C8 Regresión inferencial · C9 Cierre hero

---

## 🔐 Privacidad

- Sin cookies propias, sin cuentas, sin tracking.
- Progreso en `localStorage` con exportar/importar JSON como copia de seguridad.
- El traductor de Google no se carga hasta que el usuario lo pide; a partir de ahí se aplica la política de privacidad de Google.

---

## ⚖️ Licencia

MIT. Ver [LICENSE](LICENSE).

---

## 🙏 Créditos

Hecho por el **Adeptus Vinictus II**. Plan maestro en [`PLAN.md`](PLAN.md). Guía de contenido en [`CONTENT-GUIDE.md`](CONTENT-GUIDE.md).
