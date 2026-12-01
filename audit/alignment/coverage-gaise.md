# Cobertura GAISE 2016 — por curso

Generado en F1.3 el 2026-12-01.
**Norma:** *Guidelines for Assessment and Instruction in Statistics Education (GAISE), College Report*, ASA, 2016. Seis recomendaciones, verificadas contra la publicación (`amstat.org/asa/files/pdfs/GAISE/GaiseCollege_Full.pdf`).

Se juzga **por curso**, no por lección: GAISE describe el diseño de un curso introductorio, no de una lección suelta.

Escala: **cubierto** · **parcial** · **ausente**.

---

## Tabla de veredictos

| # | Recomendación GAISE | Fundamentos | Descriptiva | Probabilidad | Inferencial | Evidencia medida |
|---|---|:--:|:--:|:--:|:--:|---|
| 1 | Enseñar **pensamiento estadístico** como proceso de investigación; dar experiencia en **pensamiento multivariable** | parcial | parcial | ausente | cubierto | Proceso investigativo: C9-L1 (plan), C0-L1…C0-L4 (diseño). Multivariable: solo C8-L4, un caso en 115 lecciones |
| 2 | Enfocarse en **comprensión conceptual**, no en mecánica | cubierto | cubierto | parcial | cubierto | A3-L1 demuestra la propiedad de mínimo; A4-L5 explica el divisor n−1; B2-L2 exige aplicar la fórmula sin derivar el porqué |
| 3 | Integrar **datos reales con contexto y propósito** | ausente | parcial | ausente | parcial | Solo 6 de 115 lecciones citan un CSV del curso (A6-L1…L6). El dataset CC0 (Palmer) no aparece en ninguna lección: 0 coincidencias |
| 4 | Fomentar **aprendizaje activo** | parcial | cubierto | cubierto | cubierto | 481 ejercicios interactivos, blueprint con andamiaje en las 115. Sin actividad entre pares ni discusión: no hay mecanismo en el sitio |
| 5 | Usar **tecnología para explorar** y analizar datos | parcial | parcial | parcial | parcial | 3 lecciones mencionan Python/R (A0-L8, A1-L5, A4-L1). No hay entorno ejecutable; sí laboratorio de fórmulas y gráficos SVG |
| 6 | Usar **evaluación para mejorar y evaluar** el aprendizaje | cubierto | cubierto | cubierto | cubierto | 481/481 con explicación ≥40 palabras y solución ≥60; examen final por curso con umbral 80 % |

---

## Lo que la tabla dice de verdad

- **La recomendación 6 es la más fuerte** y está medida, no estimada: `validate-feedback.mjs` da 100 % en los tres criterios.
- **La recomendación 3 es la más débil** y contradice la autoevaluación vigente. `AUDITORIA-FINAL.md` puntúa «datos reales» con 88/100; la medición dice que el 94,8 % de las lecciones no toca un dato real del propio curso.
- **GAISE-1 exige pensamiento multivariable** (énfasis nuevo de la edición 2016). El curso lo tiene en una sola lección (C8-L4), al final del último curso.
- **GAISE-4 exige aprendizaje activo**, y el sitio lo da en solitario: ejercicios, no discusión. Es una limitación del medio, no un descuido; se declara.

---

## Hallazgos derivados

- **F1-007 (B2).** GAISE-3: 109 de 115 lecciones no usan ningún dataset del curso. El conjunto Palmer (CC0) existe en `es/datos/` y no se cita en ninguna lección.
- **F1-008 (B2).** GAISE-1: pensamiento multivariable reducido a C8-L4. Ningún módulo anterior introduce dos predictores a la vez.
- **F1-009 (B3).** GAISE-5: no hay entorno ejecutable. Tres lecciones nombran herramientas; ninguna obliga a usarlas.

---

## Límites de esta tabla

- Juzga el curso, no la calidad de cada explicación: eso es F2 y F3.
- «Aprendizaje activo» se evalúa por lo que el sitio ofrece, no por lo que un docente haría con él.
- No se comparó contra GAISE PreK-12 ni contra el borrador de la edición de ciencia de datos: no son el estándar declarado.
