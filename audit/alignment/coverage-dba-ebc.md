# Cobertura DBA y EBC — Jackpot Estadístico

Generado en F1.2 el 2026-12-01. Fuente primaria descargada y citada, no de memoria.

**Documento:** *Derechos Básicos de Aprendizaje — Matemáticas, V.2* (MEN, Colombia).
**Origen:** `https://www.colombiaaprende.edu.co/sites/default/files/files_public/2022-06/DBA_Matematicas-min.pdf`
**SHA-256 del PDF descargado:** `72F23359840F31D59B15057B8022A7872EF0B1CD9B50E3AA98D70A29B30D56CA`
**Texto extraído:** `audit/work/dba-matematicas.txt` (las referencias de línea apuntan a ese archivo). El PDF no se conserva por peso; el hash permite reobtenerlo y verificarlo.

**EBC:** *Estándares Básicos de Competencias en Matemáticas* (MEN, 2006), `mineducacion.gov.co/1621/articles-340021_recurso_1.pdf`.

Escala de cobertura: **cubierto** = hay módulo que lo enseña y lo evalúa; **parcial** = aparece de forma incompleta o sin evaluación; **ausente** = no hay lección que lo trabaje.

---

## 1. Anclas DBA verificadas

| ID | Enunciado literal | Lecciones que lo cubren | Veredicto |
|---|---|---|---|
| G11-DBA9 | «Plantea y resuelve situaciones problemáticas del contexto real y/o matemático que implican la exploración de posibles asociaciones o correlaciones entre las variables estudiadas.» (txt:6018) | A6-L1…A6-L6, C8-L1…C8-L4, C9-L1, C9-L2 | **cubierto** |
| G11-DBA10 | «Plantea y resuelve problemas en los que se reconoce cuándo dos eventos son o no independientes y usa la probabilidad condicional para comprobarlo.» (txt:6051) | B1-L2, B3-L1, B3-L2 | **cubierto** |
| G10-DBA8 | «Selecciona muestras aleatorias en poblaciones grandes para inferir el comportamiento de las variables en estudio. Interpreta, valora y analiza críticamente los resultados y las inferencias presentadas en estudios estadísticos.» (txt:5393) | C0-L1…C0-L4, C1-L1…C1-L3, C2-L1 | **cubierto** |
| G10-DBA9 | «Comprende y explica el carácter relativo de las medidas de tendencias central y de dispersión […] y la necesidad de complementar una medida con otra para obtener mejores lecturas de los datos.» (txt:5464) | A3-L5, A3-L6, A4-L3, A5-L3 | **cubierto** |
| G10-DBA10 | «Propone y realiza experimentos aleatorios en contextos de las ciencias naturales o sociales y predice la ocurrencia de eventos, en casos para los cuales el espacio muestral es indeterminado.» (txt:5551) | B0-L1, B1-L1 | **parcial** |
| G9-DBA10 | «Propone un diseño estadístico adecuado para resolver una pregunta que indaga por la comparación sobre las distribuciones de dos grupos de datos, para lo cual usa comprensivamente diagramas de caja, medidas de tendencia central, de variación y de localización.» (txt:4963) | A5-L5, A4-L1, C4-L3 | **parcial** |

**Lectura:** el curso cubre de forma verificable **4 de 6** anclas por completo. Las dos parciales fallan por motivos concretos, no por estilo:

- **G10-DBA10** exige «espacio muestral indeterminado». B0-L1 trabaja espacio muestral finito enumerable; no hay lección que trate espacios no enumerables ni predicción de ocurrencia en ese caso.
- **G9-DBA10** exige *diseño estadístico* para comparar dos grupos. El curso enseña el test (C4-L3) y el boxplot (A5-L5), pero el diseño —definir pregunta, población, tamaño y método antes de medir— solo se formaliza en C9-L1, al final.

---

## 2. Los cinco procesos generales de la EBC

Cita literal (EBC 2006, sección «Los cinco procesos generales de la actividad matemática»): «formular y resolver problemas; modelar procesos y fenómenos de la realidad; comunicar; razonar, y formular comparar y ejercitar procedimientos y algoritmos».

| Proceso | Evidencia en el curso | Veredicto |
|---|---|---|
| Formular y resolver problemas | Toda lección abre con una situación; C0-L4, C9-L1 y C9-L2 lo hacen explícito | **cubierto** |
| Modelar procesos y fenómenos | A6-L4, B4-L2 (test diagnóstico), B7-L2, C8-L4 | **parcial**: no hay lección de modelado; el modelo aparece como fórmula a aplicar |
| Comunicar | A2-L2…A2-L6, C9-L2 («la comunicación») | **parcial**: no hay lección que enseñe a escribir un informe; el informe modelo vive en `es/proyecto/` como material aparte |
| Razonar | 147 puntos de AR en `coverage-icfes.md`; sin embargo 11 lecciones marcan AR = 0 | **parcial** |
| Formular, comparar y ejercitar procedimientos | 162 puntos de FE, el más alto del curso | **cubierto** |

---

## 3. Lo que el curso enseña más allá del DBA

No es un defecto: el DBA llega hasta grado 11 y el curso continúa en inferencia. Pero conviene declararlo para no venderlo como «currículo escolar completo»:

- Intervalos de confianza y pruebas de hipótesis (C2–C5): fuera del alcance DBA.
- ANOVA y comparaciones múltiples (C7): fuera.
- Regresión inferencial y diagnóstico de supuestos (C8): solo el modelo lineal descriptivo está en G11-DBA9.
- Entropía y teoría de la información (B9-L3, B9-L4): fuera de todo referente escolar colombiano.

---

## 4. Hallazgos derivados

- **F1-004 (B3).** G10-DBA10 parcial: falta espacio muestral no enumerable y predicción de ocurrencia en ese régimen.
- **F1-005 (B3).** El proceso EBC «comunicar» no tiene lección propia. La comunicación de resultados se evalúa en C9-L2 y en el proyecto, pero no se enseña.
- **F1-006 (B3).** G9-DBA10 parcial: el diseño estadístico se enseña después del análisis, no antes. El orden es C4 (test) → C9-L1 (plan). Para el DBA, el plan va primero.

---

## 5. Lo que esta tabla no afirma

- No afirma equivalencia con un programa escolar colombiano: un DBA no es un currículo.
- No puntúa calidad docente: mide presencia y evaluación del aprendizaje declarado.
- No cubre los DBA de grados 1 a 8, que este curso no pretende.
