// Repara la sección 6 de A5-L5: cuartiles correctos y markdown limpio.
import fs from "node:fs";

const p = "content/es/A5-L5.md";
const lines = fs.readFileSync(p, "utf8").split(/\r?\n/);
const start = lines.findIndex((l) => /^##\s+6\./.test(l));
const end = lines.findIndex((l, i) => i > start && /^##\s+7\./.test(l));
if (start < 0 || end < 0) throw new Error("no encontré la sección 6");

const nueva = `## 6. Ejemplos resueltos

### Ejemplo 1. Boxplot de una lista pequeña

Datos: 10, 12, 14, 16, 18, 20, 100. Ordenados ya están. Mediana Q2 = 16. Mitad inferior: {10, 12, 14}, Q1 = 12. Mitad superior: {18, 20, 100}, Q3 = 20. IQR: $20 - 12 = 8$. Límite inferior de Tukey: $12 - 1,5\\times8 = 0$. Límite superior: $20 + 1,5\\times8 = 32$. El valor 100 supera 32, así que es un outlier. El boxplot tiene caja de 12 a 20, línea en 16, bigote inferior hasta 10, bigote superior hasta 20, y un punto en 100.

### Ejemplo 2. Dos clases lado a lado

Clase A: notas 70, 72, 74, 76, 78, 80, 82. Clase B: notas 60, 70, 75, 80, 85, 90, 100.

- Clase A: mediana 76, Q1 72, Q3 80, IQR 8. Bigotes de 70 a 82. Sin outliers.
- Clase B: mediana 80, Q1 70, Q3 90, IQR 20. Bigotes de 60 a 100. Sin outliers.

La clase B tiene mediana más alta (80 frente a 76) pero también es más dispersa (IQR 20 frente a 8). La clase A es más consistente; la clase B tiene más variabilidad pero también notas más altas.

### Ejemplo 3. Outliers en datos de sueldos

Sueldos (miles de euros): 20, 22, 24, 26, 28, 30, 200. Mediana 26, Q1 22, Q3 30, IQR 8. Límite superior: $30 + 1,5\\times8 = 42$. El 200 es un outlier claro. El boxplot muestra la caja de 22 a 30, mediana 26, bigote superior hasta 30, y un punto en 200. La mediana (26) describe mejor al empleado típico que la media, que se dispara por el 200.

### Ejemplo 4. La caja no cubre el 95 %

Datos: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 100. Mediana 6, Q1 3, Q3 9, IQR 6. La caja va de 3 a 9, cubriendo el 50 % central. El rango es de 1 a 100, pero la caja solo cubre de 3 a 9. Un error común es pensar que la caja representa «la mayoría de los datos»; en realidad representa solo la mitad central.

| Elemento | Qué representa | Qué nos dice |
|---|---|---|
| Caja | Q1 a Q3 | El 50 % central de los datos |
| Línea dentro de la caja | Mediana | El valor central |
| Bigote inferior | De Q1 al menor valor dentro del límite | Rango del cuerpo inferior |
| Bigote superior | De Q3 al mayor valor dentro del límite | Rango del cuerpo superior |
| Puntos fuera | Valores fuera de Tukey | Outliers o casos excepcionales |

### Ejemplo 5. Comparar dos distribuciones con la misma mediana

Grupo A: 5, 10, 15, 20, 25. Grupo B: 13, 14, 15, 16, 17. Ambos tienen mediana 15. El grupo A tiene Q1 = 7,5, Q3 = 22,5 e IQR = 15; el grupo B tiene Q1 = 14, Q3 = 16 e IQR = 2. El boxplot muestra inmediatamente que B es mucho más consistente que A, aunque tengan la misma mediana.

`;
lines.splice(start, end - start, ...nueva.split("\n"));
fs.writeFileSync(p, lines.join("\n"), "utf8");
console.log("A5-L5 sección 6 reescrita", start + 1, "a", end);
