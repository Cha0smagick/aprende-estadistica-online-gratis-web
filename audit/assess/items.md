# F4 — Auditoría de los 481 ítems

Fecha: 2026-12-01.

- **Parte 1 (F4.1):** construcción de los 179 `mcq`.
- **Parte 2 (F4.2/F4.4):** los 179 `short`, los 61 `truefalse` y la divergencia bundle/módulo.

---

# Parte 1 — Los 179 `mcq` son adivinables

| Curso | mcq | índice 0 | índice 1 | índice 2 | índice 3 | correcta = más larga | mcq de 2 opciones |
|---|---:|---:|---:|---:|---:|---:|---:|
| fundamentos | 0 | — | — | — | — | — | — |
| descriptiva | 36 | 4 (11 %) | **27 (75 %)** | 5 (14 %) | 0 (0 %) | 55,6 % | 0 |
| probabilidad | 73 | 27 (37 %) | 25 (34 %) | 8 (11 %) | 13 (18 %) | 41,1 % | 29 |
| inferencial | 70 | 33 (47 %) | 28 (40 %) | 8 (11 %) | **1 (1 %)** | 57,1 % | 40 |
| **Total** | **179** | 64 (36 %) | 80 (45 %) | 21 (12 %) | 14 (8 %) | **50,3 %** | **69** |

Azar esperado en cuatro opciones: 25 % por posición y 25 % por longitud.

### F4-001 — B2. Sesgo de posición: 80 % de las respuestas en las dos primeras

Marcar siempre la segunda opción acierta el **45 %**; la primera, el 36 %. El extremo es **descriptiva: 27 de 36 en la posición 1 y ninguna en la 3**. El curso que introduce la materia es el más fácil de aprobar a ciegas.

### F4-002 — B2. La correcta es la más larga en la mitad de los ítems

**90 de 179 (50,3 %)**. Causa: el distractor se abrevia («n−1») y la correcta se explica («N, porque tienes todos los datos»). «Elegir la más larga» acierta el doble que el azar. Peores: A3-L3-E4 (40 caracteres frente a 4), A2-L5-E1 (32 frente a 4), A5-L5-E4 (27 frente a 4).

### F4-003 — B3. 69 `mcq` de dos opciones duplican el tipo `truefalse`

29 en probabilidad y 40 en inferencia. El tipo `truefalse` ya existe y tiene 61 ítems.

### Falsos positivos de mi propio detector

- **A4-L5-E1 «opciones duplicadas»**: son `n−1`, `N`, `n`, `√n`, y mi comparación ignoraba mayúsculas. Con comparación exacta: **cero duplicados**.
- **Tres de las cuatro «negaciones»**: son aclaraciones entre paréntesis («el parámetro es fijo (no aleatorio)»).

### Por qué no se arregló mecánicamente

Repartir las posiciones de las respuestas bajaría el sesgo a cero en una tarde y no mejoraría ningún ítem: el 50 % seguiría acertando por longitud. El arreglo real son 90 ítems reescritos con distractores de la misma plantilla sintáctica. Reordenar sería maquillar la medición.

---

# Parte 2 — `short`, `truefalse` y la divergencia bundle/módulo

## 2.1 Los 179 `short` están bien construidos

Contra lo esperado, es el tipo más sano del banco:

| Indicador | Valor |
|---|---|
| Enunciado realmente abierto («por qué», «explica», «justifica») | **1** de 179 (0,6 %) |
| Respuesta aceptada de 4+ palabras con ≤2 variantes | **7** (3,9 %) |
| Una sola variante aceptada | 4, todas de una palabra: «tendencia», «negativa», «rangos», «spearman» |

El motor normaliza minúsculas, tildes, puntuación y espacios antes de comparar (`assets/js/quiz.js:7`), así que «Se suman.» contra `["suman","se suman"]` acierta.

### F4-006 — B2. El único `short` frágil

C8-L3-E1 («LINE significa:») aceptaba solo dos cadenas exactas. Quien escribiera «linealidad, independencia, normalidad y **homocedasticidad**» —la palabra que usa el propio temario en C8-L3— recibía error.

**Corregido:** 6 variantes aceptadas, con «y» y con «homocedasticidad».

## 2.2 `truefalse`: 61 ítems

### F4-007 — B3. 61 % de respuestas verdaderas

37 verdaderas frente a 24 falsas. Marcar siempre «verdadero» acierta el 60 %. Es el mismo defecto que F4-001, mucho más leve. Solo hay **1** enunciado con negación (A6-L3-E3) y no es una trampa.

## 2.3 El hallazgo grave: dos bancos de ítems, uno congelado en octubre

### F4-005 — B2. Los módulos de probabilidad e inferencia están obsoletos y `sync-module` los propaga

Comparación de los 481 ejercicios publicados con los de los módulos que el README presenta como fuente:

```
idénticos: 240 · distintos: 241 · ausentes: 0
cambios de tipo: 55 numeric→mcq · 66 truefalse→mcq · 98 mcq→short · 22 mcq→mcq
```

Ejercicios sin el campo `explain` (añadido en fase 5 y obligatorio para `validate-feedback --strict`):

| Curso | Estado de los módulos |
|---|---|
| fundamentos | actuales (F0 0/15, F1 0/15 sin explain) |
| descriptiva | actuales (A0–A6, 0 sin explain) |
| probabilidad | **obsoletos** (B0–B9, todos sin explain) |
| inferencial | **obsoletos** (C0–C9, todos sin explain) |

Los 20 módulos de B y C son el andamiaje del 22 de octubre. Los bundles se reescribieron hasta el 14 de noviembre; los módulos no.

**Consecuencia:** `scripts/sync-module.mjs` copia del módulo al bundle. Ejecutarlo sobre un módulo de B o C reemplaza los ítems publicados por la versión de octubre: sin `explain`, con otros tipos y sin el trabajo de la fase 5. La CI lo detectaría, pero el contenido habría que recuperarlo de git.

**Corrección a un hallazgo mío anterior:** el banco de octubre **sí tenía 55 ítems `numeric`** en probabilidad e inferencia. La reescritura de noviembre los convirtió en `mcq`. Mi F2-B-001 decía «no hay ítems de cálculo»; lo correcto es que **los hubo y se sustituyeron por reconocimiento**. El cálculo existió en el diseño y se retiró en la ejecución, que es una decisión más deliberada y más discutible.

## 2.4 Verificación

```
validate.mjs               -> 0 errores
validate-feedback --strict -> 481, 100 % con explicación, 0 pistas que filtran
```

## Límites

No revisé el contenido de los 179 `short` ni de los 61 `truefalse` uno a uno: comprobé forma, tolerancia y equilibrio. La exactitud de cada enunciado queda para F4.3.
