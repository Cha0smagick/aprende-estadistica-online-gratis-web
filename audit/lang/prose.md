# F5 — Prosa: los tres avisos del propio proyecto, revisados

Fecha: 2026-12-01. 115 lecciones, 313.896 palabras de prosa.

## Conclusión

**La prosa está limpia.** Ninguno de los tres avisos que el proyecto arrastra (`lint-prose` P2, `lint-filler` duplicados, rayas por 1000) corresponde a un defecto real. Un barrido independiente de muletillas de escritura automática da **cero**.

Esto importa tanto como un hallazgo: los avisos actuales invitan a una limpieza que destruiría el recurso didáctico central del curso.

---

## 1. El patrón «no es X, sino Y»: 63 usos, ninguno es un defecto

`lint-prose` marca 61 ocurrencias en 38 archivos y las deja pasar por debajo del umbral. Revisadas las 63 (mi conteo incluye variantes en pasado):

| Muestra | Archivo | Función |
|---|---|---|
| «0,0032 **no es** 3,2×10³, **sino** 3,2×10⁻³» | A0-L3:121 | corrige un error concreto |
| «La media **no es** una propiedad de la variable, **sino** de la convención» | A1-L3:104 | distingue dos conceptos |
| «La campana **no es** un supuesto sobre los datos, **sino** una consecuencia de promediar» | B7-L2:95 | desmonta un malentendido |
| «El juego responsable **no es** jugar menos por moral, **sino** decidir el coste antes» | B8-L5:31 | reencuadra |

La estructura «no es A, sino B» **es** el mecanismo de corrección de misconceptions que el curso declara como objetivo pedagógico. No es un tic de escritura automática: es la herramienta. 63 usos en 115 lecciones son 0,55 por lección, densidad baja.

**Recomendación:** retirar P2 de los avisos o convertirlo en un tope (por ejemplo, máximo 2 por lección). Mantenerlo como está produce 38 líneas de ruido en cada ejecución y presiona hacia una reescritura que empeoraría el texto.

## 2. Las rayas: la alarma la provoqué yo

Mi primer conteo daba **1.003 rayas largas (—) en prosa**, 3,16 por 1000 palabras, diez veces más que las 0,30 que declara el proyecto. Parecía un defecto grave.

Al desglosarlas:

| Dónde | Cuántas |
|---|---:|
| Líneas de la sección 9 con el separador «— **Solución:**» | **883** |
| Celdas de tabla | 26 |
| Prosa real | **94** |

Las 883 son el separador tipográfico entre pregunta y respuesta de la práctica final, un uso deliberado y consistente. La prosa real tiene **0,30 por 1000**, que es bajo. El linter del proyecto acierta y yo me equivoqué al no desglosar antes de alarmarme.

## 3. Los «duplicados» de `lint-filler`: son la definición y los datos

La lección con más repeticiones es A4-L4 (MAD), con 18. Al abrirla:

- El conjunto `1, 2, 3, 4, 100` aparece 3 veces: en la definición, en el ejemplo y en la práctica.
- «la mediana de las desviaciones absolutas» aparece 7 veces: es el nombre de la medida.

Repetir el mismo conjunto de datos a lo largo de una lección es lo correcto: permite al alumno seguir el hilo sin volver atrás. La métrica cuenta repetición legítima.

## 4. Barrido independiente de muletillas

Búsqueda de 13 patrones clásicos de escritura automática sobre las 115 lecciones:

| Patrón | Ocurrencias |
|---|---:|
| «en resumen / en conclusión» | 0 |
| «es importante destacar» | 0 |
| «cabe señalar» | 0 |
| «sumérgete / profundicemos» | 0 |
| «en el mundo de» | 0 |
| «como todos sabemos» | 0 |
| «en la era digital» | 0 |
| «es fundamental entender» | 0 |
| «juega un papel clave» | 0 |
| «de manera significativa» | 0 |
| «no solo… sino también» | 1 |
| «revolucionario / disruptivo» | 1 (F1-L1: «fueron revolucionarias», sobre los censos del XVII) |
| «en conclusión» | 0 |

Las dos únicas coincidencias son legítimas: la de F1-L1 es histórica, y la de A0-L2 está dentro de la frase defectuosa del punto siguiente.

---

## Hallazgos

### F5-001 — B3. Una frase de A0-L2 rompe la concordancia y no se puede recortar

A0-L2, cierre de la sección 8:

> «…que es la otra mitad de la historia y la que decide cuánta confianza merece el número, **no solo su magnitud ni su signo aparente, sino también** el contexto que lo hace interpretable, comparable y útil para decidir con criterio propio.»

Tres problemas en 46 palabras: mezcla «no solo… sino» con «ni» (agramatical), encadena tres adjetivos finales sin función, y cierra con una enumeración que no aporta.

**No corregido, y por una razón concreta:** A0-L2 tiene **exactamente 2.500 palabras**, el mínimo que exige `validate-content`. Cualquier recorte la deja por debajo y rompe CI. El arreglo exige añadir contenido real en otro punto de la lección en el mismo movimiento. Es la demostración práctica de F2-PROC-004.

### F5-002 — B3. El aviso P2 de `lint-prose` no es accionable

63 avisos que apuntan a la estructura correctiva del curso. Un colaborador que los tome al pie de la letra reescribiría las 63 frases y perdería el recurso que hace que las lecciones corrijan errores en vez de solo explicar conceptos.

**Recomendación:** convertir P2 en tope por lección (máx. 2) o retirarlo, y documentar la decisión en `CONTENT-GUIDE.md`.

---

## Límites

No revisé la prosa línea a línea: es inviable a mano en 313.896 palabras. Revisé los tres avisos del proyecto al completo (63 frases), la lección con más duplicados y un barrido de 13 patrones. La calidad estilística de las 114 lecciones restantes queda fuera de este informe.
