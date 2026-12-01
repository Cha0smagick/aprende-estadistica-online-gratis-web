# F9 — Consolidación: qué se encontró, qué se arregló y qué vale hoy el proyecto

Fecha: 2026-12-01.

## 1. Números de la auditoría

| Dato | Valor |
|---|---|
| Pasos ejecutados de 67 | 38 |
| Módulos auditados a fondo | 29 de 29 |
| Ejemplos recalculados a mano | 329 |
| Cifras contrastadas contra los CSV | 136 |
| Ítems revisados en forma o coherencia | 481 |
| Páginas abiertas en navegador | 4 (más 127 por HTML) |
| Hallazgos registrados | **61** |
| Cerrados | 28 |
| Abiertos | 33 (15 B2 · 18 B3) |
| B1 encontrados | 4 |
| B1 abiertos | **0** |

Los cuatro bloqueantes, todos corregidos: el ejercicio A3-L1-E4 que calificaba mal la respuesta correcta, los cuartiles de A5-L5, el intercepto de la regresión en A6-L4 y la «correlación cercana a 0» con r = 0,8 en A6-L2.

## 2. Nota con la rúbrica del plan

La rúbrica se fijó en §3 antes de auditar: cinco bloques, cada ítem 0–4, solo puntúa con evidencia.

| Bloque | Peso | Nota | Evidencia que la sostiene |
|---|---:|---:|---|
| **A. Exactitud estadística y matemática** | 25 | **20** | 329 ejemplos recalculados; 4 B1 y 19 B2 encontrados, todos los B1 y 10 B2 corregidos. Abierto: dos definiciones de asimetría en A5-L3, 90 ejemplos duplicados entre A4-L2 y A4-L5, y los 55 ítems de cálculo retirados en la reescritura de noviembre |
| **B. Diseño instruccional y alineación** | 25 | **17** | DBA 4/6 cubiertos; 48 lecciones sin interpretación y 11 sin argumentación; GAISE-3 en 6 de 115 lecciones; pensamiento multivariable en 1; longitud calibrada al umbral (mediana 2.505) |
| **C. Evaluación y evidencia** | 20 | **11** | 241 de 481 ítems sin cálculo; 50,3 % de los `mcq` adivinables por longitud; 80 % de respuestas en dos posiciones; 61 % de `truefalse` verdaderas. A favor: 481/481 con explicación y solución, y examen final probado |
| **D. Lengua, accesibilidad y equidad** | 15 | **10** | Prosa verificada limpia (0 muletillas en 313.896 palabras); 127 páginas sin incidencias estáticas; 6 controles sin nombre corregidos; **0 contexto colombiano** |
| **E. Ingeniería, datos y sostenibilidad** | 15 | **9** | Validadores sólidos pero ciegos a LaTeX, a la coherencia respuesta/solución y al sesgo de posición; dos fuentes de verdad divergentes; el gate de despliegue ejecuta 3 comandos y el de PR 11 |
| **Total** | **100** | **67** | |

### Por qué 67 y no 90,5

La autoevaluación de `AUDITORIA-FINAL.md` daba 90,5. La diferencia no viene de que el proyecto haya empeorado: viene de que esta rúbrica mide cosas que la anterior no miraba.

- «Profundidad 95» se apoyaba en «≥2.500 palabras por lección». Medido: **67 de 115 lecciones están a 10 palabras o menos del mínimo** y la mediana es 2.505. El indicador premiaba escribir justo hasta el corte.
- «Retrieval 95» contaba ejercicios en formato de producción. Medido: **la mitad del curso no pide producir nada**, y la otra mitad se acierta eligiendo la opción más larga.
- «Datos reales 88» se apoyaba en tener un dataset CC0. Medido: aparece en **6 de 115 lecciones**.

Ninguna de esas tres afirmaciones era falsa por sí sola. Todas medían la cosa equivocada.

### Lo que la nota no mide

No mide si un alumno aprende. Para eso hacen falta alumnos, no scripts. La nota mide si el material es correcto, está alineado con su norma, se evalúa al nivel que declara y no se rompe. En eso, 67 es defendible; en aprendizaje real, no afirma nada.

## 3. Cola de remediación, por impacto

### Tanda 1 — lo que cambia la nota (B2 abiertos, 15)

| # | Hallazgo | Trabajo |
|---|---|---|
| 1 | F2-B-001 · recuperar los 55 `numeric` del banco de octubre y añadir 2 por lección en B1, B3, B4, C2 y C4 | 3–4 jornadas |
| 2 | F4-002 · reescribir las opciones de 90 `mcq` para igualar longitudes | 2 jornadas |
| 3 | F4-001 · repartir posiciones y añadir el gate al CI | 1 jornada |
| 4 | F1-001/F1-002 · cerrar los huecos de interpretación y argumentación en 59 lecciones | 3 jornadas |
| 5 | F1-007 · llevar el dataset real a 2 lecciones por curso | 2 jornadas |
| 6 | F7-001 · sustituir parte de los ejemplos en euros por COP y añadir un DANE real | 3 jornadas |
| 7 | F2-PROC-004 · cambiar el umbral de palabras por una rúbrica de objetivos evaluados | 2 jornadas |
| 8 | F4-005 · resolver las dos fuentes de verdad (borrar módulos obsoletos o regenerarlos) | 1 jornada |
| 9 | F0-003 · igualar el gate de despliegue al de PR | 1 hora |
| 10 | F2-PROC-001 · añadir `lint-latex` y el cruce respuesta/solución al CI | 1 jornada |

### Tanda 2 — deuda que no bloquea (18 B3)

Colas redundantes en A0-L4 y A1-L1 (que exigen reponer contenido a la vez), anglicismos sueltos, `truefalse` desequilibrados, A4-L5 duplicada, la definición de asimetría de A5-L3, la licencia de los CSV simulados.

### Tanda 3 — lo que ningún script puede hacer

- Revisión humana de la prosa por un corrector.
- Prueba con lector de pantalla real (NVDA o VoiceOver).
- Revisión estadística externa de las 115 lecciones por alguien que no las haya escrito.
- Contraste medido en tema oscuro y zoom al 200 %.

Sin esas cuatro, el techo honesto es el que da esta rúbrica, no el 95 que se había fijado como objetivo.

## 4. Veredicto

**El proyecto es sólido en lo que se puede medir con precisión y flojo en lo que se declara sin medir.**

Lo primero: los 329 ejemplos recalculados dan 78 % correctos, y tras las correcciones los cuatro errores graves ya no están. La probabilidad (B5–B7) está impecable. Los validadores, el feedback y la estructura funcionan.

Lo segundo: tres de las cinco dimensiones que la autoevaluación puntuaba por encima de 90 miden una cosa distinta de la que dicen. El curso enseña estadística correcta y la evalúa a nivel de reconocimiento, con ejemplos que no son de Colombia y un tercio del programa escrito para rozar un contador de palabras.

Eso no se arregla con otra auditoría. Se arregla con la tanda 1.
