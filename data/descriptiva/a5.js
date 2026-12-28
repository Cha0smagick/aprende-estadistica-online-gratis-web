export default {
  "id": "A5",
  "slug": "posicion-y-forma",
  "title": {
    "es": "A5 — Posición y forma",
    "en": "A5 — Position and shape"
  },
  "summary": {
    "es": "Cuartiles, percentiles, z-scores, boxplots y asimetría/curtosis.",
    "en": "Quartiles, percentiles, z-scores, boxplots and skewness/kurtosis."
  },
  "lessons": [
    {
      "id": "A5-L1",
      "slug": "cuartiles-y-percentiles",
      "minutes": 11,
      "title": {
        "es": "Cuartiles y percentiles",
        "en": "Quartiles and percentiles"
      },
      "hook": {
        "es": "'Estás en el percentil 90' significa que superas al 90 % de la gente. Los percentiles son la base de los rankings.",
        "en": "'You're at the 90th percentile' means you beat 90% of people. Percentiles are the basis of rankings."
      },
      "theory": {
        "es": "**Cuartiles**: $Q_1$ (percentil 25), $Q_2$ = mediana (percentil 50), $Q_3$ (percentil 75).\n**Percentil $p$**: valor por debajo del cual está el $p$ % de los datos.\n\n**Boxplot (diagrama de caja)**: caja de $Q_1$ a $Q_3$ con línea en la mediana; los bigotes llegan hasta el último valor dentro de los límites de Tukey ($Q_1-1{,}5\\,IQR$, $Q_3+1{,}5\\,IQR$) y los valores fuera se dibujan como puntos. Resume la distribución en 5 números más los atípicos.",
        "en": "**Quartiles**: $Q_1$ (25th percentile), $Q_2$ = median (50th), $Q_3$ (75th).\n**Percentile $p$**: value below which $p$% of data lies.\n\n**Boxplot (box-and-whisker)**: draws min, $Q_1$, median, $Q_3$, max (and outliers as points). Summarizes distribution in 5 numbers."
      },
      "formulas": [
        {
          "latex": "$IQR = Q_3 - Q_1$",
          "name": {
            "es": "IQR",
            "en": "IQR"
          }
        }
      ],
      "example": {
        "es": "Alturas: Q1=165, mediana=170, Q3=175. Boxplot: caja de 165 a 175, línea en 170, bigotes hasta los valores no atípicos (aquí, mínimo y máximo: los límites de Tukey son 150 y 190).",
        "en": "Heights: Q1=165, median=170, Q3=175. Boxplot: box 165-175, line at 170, whiskers to min/max."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Q2 es lo mismo que...",
            "en": "Q2 is the same as..."
          },
          "answer": 0,
          "hint": {
            "es": "Mediana.",
            "en": "Median."
          },
          "solution": {
            "es": "La mediana.",
            "en": "The median."
          },
          "choices": [
            {
              "es": "mediana",
              "en": "mediana"
            },
            {
              "es": "No aplica",
              "en": "Not applicable"
            },
            {
              "es": "Ninguno",
              "en": "None"
            },
            {
              "es": "Otro",
              "en": "Other"
            }
          ]
        },
        {
          "prompt": {
            "es": "Percentil 75 es lo mismo que...",
            "en": "75th percentile is the same as..."
          },
          "answer": 0,
          "hint": {
            "es": "Q3.",
            "en": "Q3."
          },
          "solution": {
            "es": "Q3.",
            "en": "Q3."
          },
          "choices": [
            {
              "es": "Q3",
              "en": "Q3"
            },
            {
              "es": "No aplica",
              "en": "Not applicable"
            },
            {
              "es": "Ninguno",
              "en": "None"
            },
            {
              "es": "Otro",
              "en": "Other"
            }
          ]
        },
        {
          "prompt": {
            "es": "Un boxplot resume la distribución en ___ números.",
            "en": "A boxplot summarizes the distribution in ___ numbers."
          },
          "answer": 0,
          "tol": 0.01,
          "hint": {
            "es": "Min, Q1, mediana, Q3, max.",
            "en": "Min, Q1, median, Q3, max."
          },
          "solution": {
            "es": "5 números.",
            "en": "5 numbers."
          },
          "choices": [
            {
              "es": "5",
              "en": "5"
            },
            {
              "es": "4",
              "en": "4"
            },
            {
              "es": "10",
              "en": "10"
            },
            {
              "es": "6",
              "en": "6"
            }
          ]
        }
      ],
      "misconceptions": [
        {
          "es": "**Error común:** confundir percentil con porcentaje. Percentil 90 no es '90 %' de algo; es la posición en la distribución.",
          "en": "**Common mistake:** confusing percentile with percentage. 90th percentile isn't '90%' of something; it's a position in the distribution."
        }
      ],
      "exercises": [
        {
          "id": "A5-L1-E1",
          "type": "short",
          "prompt": {
            "es": "Q2 coincide con:",
            "en": "Q2 equals:"
          },
          "answers": [
            "la mediana",
            "mediana"
          ],
          "hint": {
            "es": "Divide los datos en dos mitades iguales."
          },
          "solution": {
            "es": "El segundo cuartil coincide con la mediana, porque ambos dejan el 50 % de los datos por debajo. Los cuartiles dividen la distribución en cuatro partes y el segundo es el punto medio."
          },
          "explain": {
            "es": "Si respondiste «la media», has confundido el centro de posición con el centro de gravedad. La mediana depende del orden y la media de la suma; solo coinciden cuando la distribución es simétrica. En una distribución asimétrica, el segundo cuartil sigue siendo la mediana, no la media."
          },
          "xp": 10
        },
        {
          "id": "A5-L1-E2",
          "type": "short",
          "prompt": {
            "es": "El percentil 25 es:",
            "en": "The 25th percentile is:"
          },
          "answers": [
            "q1",
            "primer cuartil",
            "el primer cuartil"
          ],
          "hint": {
            "es": "Deja una cuarta parte por debajo."
          },
          "solution": {
            "es": "El percentil 25 es el primer cuartil, porque deja el 25 % de los datos por debajo. Percentiles y cuartiles son dos formas de nombrar los mismos puntos de corte."
          },
          "explain": {
            "es": "Si respondiste Q2, has confundido la cuarta parte con la mitad. El percentil 25 corta al 25 %, el 50 corta a la mitad y el 75 al 75 %. Identificar esa correspondencia evita errores al leer tablas que usan ambas notaciones."
          },
          "xp": 10
        },
        {
          "id": "A5-L1-E3",
          "type": "truefalse",
          "prompt": {
            "es": "Un boxplot muestra outliers como puntos.",
            "en": "A boxplot shows outliers as points."
          },
          "answer": true,
          "hint": {
            "es": "Piensa qué elementos quedan fuera de los bigotes."
          },
          "solution": {
            "es": "Verdadero: un boxplot muestra los valores atípicos como puntos individuales situados más allá de los bigotes. Esos puntos se identifican con la regla de Tukey."
          },
          "explain": {
            "es": "Si respondiste «falso», conviene recordar que el boxplot resume cinco posiciones y deja fuera los extremos anómalos. Precisamente por eso los dibuja aparte: para que el lector vea que existen sin que deformen la caja. Esa es una de sus ventajas frente al histograma."
          },
          "xp": 10
        },
        {
          "id": "A5-L1-E4",
          "type": "mcq",
          "prompt": {
            "es": "El percentil 50 es:",
            "en": "The 50th percentile is:"
          },
          "choices": [
            {
              "es": "Q1",
              "en": "Q1"
            },
            {
              "es": "La mediana",
              "en": "The median"
            },
            {
              "es": "Q3",
              "en": "Q3"
            },
            {
              "es": "La moda",
              "en": "The mode"
            }
          ],
          "answer": 1,
          "hint": {
            "es": "Es el punto que deja la mitad de los datos a cada lado."
          },
          "solution": {
            "es": "El percentil 50 es la mediana, porque deja el 50 % de las observaciones por debajo. Coincide también con el segundo cuartil."
          },
          "explain": {
            "es": "Has elegido un cuarto en lugar de la mitad. La equivalencia entre percentil 50, segundo cuartil y mediana es una de las pocas que conviene memorizar: aparece en casi todos los informes y en las etiquetas de los gráficos. El percentil 50, el segundo cuartil y la mediana son el mismo valor."
          },
          "xp": 10
        },
        {
          "id": "A5-L1-E5",
          "type": "numeric",
          "prompt": {
            "es": "Si Q1=10 y Q3=20, IQR.",
            "en": "If Q1=10 and Q3=20, IQR."
          },
          "answer": 10,
          "tol": 0.01,
          "hint": {
            "es": "Resta el primer cuartil al tercero."
          },
          "solution": {
            "es": "El rango intercuartílico es 20 menos 10, es decir, 10. Contiene el 50 % central de los datos y sirve para construir los límites de Tukey."
          },
          "explain": {
            "es": "Si respondiste 30, has sumado en lugar de restar. El IQR mide la anchura del bloque central y siempre es positivo; si sale negativo, los cuartiles están invertidos. Esa comprobación de signo detecta errores de cálculo de inmediato. Un cuartil mal calculado arrastra el IQR y, con él, toda la detección de atípicos."
          },
          "xp": 10
        }
      ]
    },
    {
      "id": "A5-L2",
      "slug": "z-scores",
      "minutes": 11,
      "title": {
        "es": "Puntuación z",
        "en": "Z-scores"
      },
      "hook": {
        "es": "'Saqué 80' no dice nada si la media era 90. La z-score te dice cuántas desviaciones estás por encima o por debajo.",
        "en": "'I scored 80' says nothing if the mean was 90. The z-score tells you how many standard deviations above or below you are."
      },
      "theory": {
        "es": "**Puntuación z**: $z = \\frac{x - \\mu}{\\sigma}$ (población) o $z = \\frac{x - \\bar x}{s}$ (muestra).\n\n- $z=0$: en la media.\n- $z>0$: por encima de la media.\n- $z<0$: por debajo.\n- $|z|>2$: valor inusual (en distribuciones normales, ~5 % de los datos).\n\nLa z-score **estandariza**: convierte cualquier variable a una escala común (media 0, sd 1).",
        "en": "**Z-score**: $z = \\frac{x - \\mu}{\\sigma}$ (population) or $z = \\frac{x - \\bar x}{s}$ (sample).\n\n- $z=0$: at the mean.\n- $z>0$: above the mean.\n- $z<0$: below.\n- $|z|>2$: unusual value (in normal distributions, ~5% of data).\n\nThe z-score **standardizes**: converts any variable to a common scale (mean 0, sd 1)."
      },
      "formulas": [
        {
          "latex": "$z = \\frac{x-\\mu}{\\sigma}$",
          "name": {
            "es": "Z-score (población",
            "en": "Z-score (population)"
          }
        }
      ],
      "example": {
        "es": "Nota 85, media 70, sd 10: z = (85-70)/10 = 1,5. Estás 1,5 sd por encima de la media. Nota 55: z = (55-70)/10 = -1,5.",
        "en": "Score 85, mean 70, sd 10: z = (85-70)/10 = 1.5. You're 1.5 sd above the mean. Score 55: z = (55-70)/10 = -1.5."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "x=12, μ=10, σ=2: z.",
            "en": "x=12, μ=10, σ=2: z."
          },
          "answer": 1,
          "tol": 0.01,
          "hint": {
            "es": "(12-10)/2.",
            "en": "(12-10)/2."
          },
          "solution": {
            "es": "1.",
            "en": "1."
          },
          "choices": [
            {
              "es": "0.5",
              "en": "0.5"
            },
            {
              "es": "1",
              "en": "1"
            },
            {
              "es": "0",
              "en": "0"
            },
            {
              "es": "2",
              "en": "2"
            }
          ]
        },
        {
          "prompt": {
            "es": "z=2 significa:",
            "en": "z=2 means:"
          },
          "answer": 0,
          "hint": {
            "es": "Por encima de la media.",
            "en": "Above the mean."
          },
          "solution": {
            "es": "2 sd por encima de la media.",
            "en": "2 sd above the mean."
          },
          "choices": [
            {
              "es": "2 sd por encima",
              "en": "2 sd por encima"
            },
            {
              "es": "No aplica",
              "en": "Not applicable"
            },
            {
              "es": "Ninguno",
              "en": "None"
            },
            {
              "es": "Otro",
              "en": "Other"
            }
          ]
        },
        {
          "prompt": {
            "es": "z negativo significa:",
            "en": "Negative z means:"
          },
          "answer": 0,
          "hint": {
            "es": "Por debajo.",
            "en": "Below."
          },
          "solution": {
            "es": "Por debajo de la media.",
            "en": "Below the mean."
          },
          "choices": [
            {
              "es": "por debajo de la media",
              "en": "por debajo de la media"
            },
            {
              "es": "No aplica",
              "en": "Not applicable"
            },
            {
              "es": "Ninguno",
              "en": "None"
            },
            {
              "es": "Otro",
              "en": "Other"
            }
          ]
        }
      ],
      "misconceptions": [
        {
          "es": "**Error común:** comparar valores de variables distintas sin estandarizar. 'Saqué 80 en mates y 75 en inglés' no es comparable; las z-scores sí.",
          "en": "**Common mistake:** comparing values of different variables without standardizing. 'I scored 80 in math and 75 in English' isn't comparable; z-scores are."
        }
      ],
      "exercises": [
        {
          "id": "A5-L2-E1",
          "type": "numeric",
          "prompt": {
            "es": "x=50, μ=40, σ=5: z.",
            "en": "x=50, μ=40, σ=5: z."
          },
          "answer": 2,
          "tol": 0.01,
          "hint": {
            "es": "Resta la media y divide entre la desviación."
          },
          "solution": {
            "es": "50 menos 40 es 10, y 10 entre 5 es 2. La puntuación z indica que el valor está dos desviaciones por encima de la media."
          },
          "explain": {
            "es": "Si respondiste 10, has dado la diferencia sin estandarizar. La z mide distancias en unidades de desviación, y por eso permite comparar valores de escalas distintas. Un z de 2 significa lo mismo en una prueba de 100 puntos que en una de 10."
          },
          "xp": 10
        },
        {
          "id": "A5-L2-E2",
          "type": "numeric",
          "prompt": {
            "es": "x=30, μ=40, σ=5: z.",
            "en": "x=30, μ=40, σ=5: z."
          },
          "answer": -2,
          "tol": 0.01,
          "hint": {
            "es": "El valor está por debajo de la media."
          },
          "solution": {
            "es": "30 menos 40 es menos 10, y menos 10 entre 5 es menos 2. El signo negativo indica que el valor está dos desviaciones por debajo de la media."
          },
          "explain": {
            "es": "Si respondiste 2, has perdido el signo. La z conserva la dirección: positiva por encima de la media y negativa por debajo. Ese signo es información, no un detalle, porque indica en qué lado de la distribución se sitúa el valor."
          },
          "xp": 10
        },
        {
          "id": "A5-L2-E3",
          "type": "short",
          "prompt": {
            "es": "|z|>2 suele indicar:",
            "en": "|z|>2 usually indicates:"
          },
          "answers": [
            "valor inusual",
            "inusual",
            "un valor inusual"
          ],
          "hint": {
            "es": "En una normal, estar tan lejos es poco frecuente, pero posible."
          },
          "solution": {
            "es": "Un valor con z mayor que 2 en valor absoluto suele considerarse inusual, porque se aleja más de dos desviaciones de la media. No es necesariamente un error ni un atípico confirmado."
          },
          "explain": {
            "es": "Si respondiste «outlier seguro», has convertido una señal en un veredicto. En una distribución normal, aproximadamente el 5 % de los valores supera ese umbral por puro azar. El z avisa de que conviene revisar el dato, no de que haya que eliminarlo."
          },
          "xp": 10
        },
        {
          "id": "A5-L2-E4",
          "type": "truefalse",
          "prompt": {
            "es": "La z-score estandariza a media 0 y sd 1.",
            "en": "Z-score standardizes to mean 0 and sd 1."
          },
          "answer": true,
          "hint": {
            "es": "Piensa qué ocurre al restar la media y dividir por la desviación."
          },
          "solution": {
            "es": "Verdadero: la estandarización transforma los datos a una escala con media 0 y desviación 1. Esa operación permite comparar valores de variables distintas."
          },
          "explain": {
            "es": "Si respondiste «falso», conviene comprobar el efecto: restar la media centra la distribución en cero, y dividir por la desviación la escala a una unidad. La forma se conserva, así que una distribución asimétrica sigue siendo asimétrica después de estandarizar."
          },
          "xp": 10
        },
        {
          "id": "A5-L2-E5",
          "type": "numeric",
          "prompt": {
            "es": "Si z=1,5, μ=60, σ=8: x.",
            "en": "If z=1.5, μ=60, σ=8: x."
          },
          "answer": 72,
          "tol": 0.01,
          "hint": {
            "es": "Despeja el valor original de la fórmula de z."
          },
          "solution": {
            "es": "El valor es 60 más 1,5 por 8, es decir, 60 más 12, que da 72. La operación invierte la estandarización y devuelve el valor a su escala original."
          },
          "explain": {
            "es": "Si respondiste 61,5, has sumado la z sin multiplicarla por la desviación. La z está en unidades de desviación, así que hay que multiplicarla por s antes de sumarla a la media. Ese paso es el que traduce la posición relativa a la escala del problema."
          },
          "xp": 10
        }
      ]
    },
    {
      "id": "A5-L3",
      "slug": "asimetria-y-curtosis",
      "minutes": 11,
      "title": {
        "es": "Asimetría y curtosis",
        "en": "Skewness and kurtosis"
      },
      "hook": {
        "es": "La media y la desviación no bastan: dos distribuciones pueden tener la misma media y sd pero formas muy distintas.",
        "en": "Mean and sd aren't enough: two distributions can have the same mean and sd but very different shapes."
      },
      "theory": {
        "es": "**Asimetría (skewness)** $g_1$: mide la cola. 0 = simétrica; >0 = cola derecha; <0 = cola izquierda.\n**Curtosis** $g_2$: mide las 'colas pesadas' vs normal. 0 (exceso) = mesocúrtica (normal). >0 = leptocúrtica (colas pesadas, pico agudo). <0 = platicúrtica (colas ligeras, pico plano).\n\nEn finanzas, la curtosis importa: colas pesadas = más crisis extremas de las que predice la normal.",
        "en": "**Skewness** $g_1$: measures the tail. 0 = symmetric; >0 = right tail; <0 = left tail.\n**Kurtosis** $g_2$: measures 'heavy tails' vs normal. 0 (excess) = mesokurtic (normal). >0 = leptokurtic (heavy tails, sharp peak). <0 = platykurtic (light tails, flat peak).\n\nIn finance, kurtosis matters: heavy tails = more extreme crises than normal predicts."
      },
      "formulas": [
        {
          "latex": "$g_1 = \\frac{3(\\bar x - \\text{mediana})}{s}$",
          "name": {
            "es": "Asimetría (índice de Pearson)",
            "en": "Skewness"
          }
        },
        {
          "latex": "$g_2 = \\frac{\\frac{1}{n}\\sum(x_i-\\bar x)^4}{s^4}-3$",
          "name": {
            "es": "Curtosis (exceso",
            "en": "Kurtosis (excess)"
          }
        }
      ],
      "example": {
        "es": "Distribución de ingresos: asimetría positiva (cola de ricos). Distribución de notas de un examen fácil: asimetría negativa (cola de suspensos).",
        "en": "Income distribution: positive skewness (rich tail). Easy exam grades: negative skewness (failing tail)."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Asimetría positiva significa cola a la...",
            "en": "Positive skewness means tail to the..."
          },
          "answer": 0,
          "hint": {
            "es": "Derecha.",
            "en": "Right."
          },
          "solution": {
            "es": "Derecha.",
            "en": "Right."
          },
          "choices": [
            {
              "es": "derecha",
              "en": "derecha"
            },
            {
              "es": "No aplica",
              "en": "Not applicable"
            },
            {
              "es": "Ninguno",
              "en": "None"
            },
            {
              "es": "Otro",
              "en": "Other"
            }
          ]
        },
        {
          "prompt": {
            "es": "Curtosis positiva (exceso) indica colas...",
            "en": "Positive kurtosis (excess) indicates tails..."
          },
          "answer": 0,
          "hint": {
            "es": "Pesadas.",
            "en": "Heavy."
          },
          "solution": {
            "es": "Pesadas (leptocúrtica).",
            "en": "Heavy (leptokurtic)."
          },
          "choices": [
            {
              "es": "pesadas",
              "en": "pesadas"
            },
            {
              "es": "No aplica",
              "en": "Not applicable"
            },
            {
              "es": "Ninguno",
              "en": "None"
            },
            {
              "es": "Otro",
              "en": "Other"
            }
          ]
        },
        {
          "prompt": {
            "es": "Distribución normal: asimetría y curtosis (exceso) son...",
            "en": "Normal distribution: skewness and kurtosis (excess) are..."
          },
          "answer": 0,
          "hint": {
            "es": "0 y 0.",
            "en": "0 and 0."
          },
          "solution": {
            "es": "0 y 0.",
            "en": "0 and 0."
          },
          "choices": [
            {
              "es": "0",
              "en": "0"
            },
            {
              "es": "No aplica",
              "en": "Not applicable"
            },
            {
              "es": "Ninguno",
              "en": "None"
            },
            {
              "es": "Otro",
              "en": "Other"
            }
          ]
        }
      ],
      "misconceptions": [
        {
          "es": "**Error común:** confundir curtosis con 'pico alto'. La curtosis mide las colas, no el pico (aunque a menudo van juntos).",
          "en": "**Common mistake:** confusing kurtosis with 'high peak'. Kurtosis measures tails, not the peak (though they often go together)."
        }
      ],
      "exercises": [
        {
          "id": "A5-L3-E1",
          "type": "short",
          "prompt": {
            "es": "Asimetría positiva: cola a la:",
            "en": "Positive skewness: tail to the:"
          },
          "answers": [
            "derecha",
            "a la derecha",
            "la derecha"
          ],
          "hint": {
            "es": "La cola larga apunta hacia los valores altos."
          },
          "solution": {
            "es": "La asimetría positiva tiene la cola hacia la derecha, porque hay pocos valores muy altos que estiran la distribución en esa dirección. La media queda por encima de la mediana."
          },
          "explain": {
            "es": "Si respondiste «izquierda», has invertido el signo. La convención es clara: asimetría positiva significa cola derecha, y negativa, cola izquierda. Una forma de recordarlo es que la cola tira de la media hacia su lado, de modo que media mayor que mediana indica cola derecha."
          },
          "xp": 10
        },
        {
          "id": "A5-L3-E2",
          "type": "mcq",
          "prompt": {
            "es": "Curtosis positiva (exceso) indica:",
            "en": "Positive kurtosis (excess) indicates:"
          },
          "choices": [
            {
              "es": "Colas ligeras",
              "en": "Light tails"
            },
            {
              "es": "Colas pesadas",
              "en": "Heavy tails"
            },
            {
              "es": "Simetría",
              "en": "Symmetry"
            },
            {
              "es": "Bimodalidad",
              "en": "Bimodality"
            }
          ],
          "answer": 1,
          "hint": {
            "es": "El exceso de curtosis compara las colas con la normal."
          },
          "solution": {
            "es": "Una curtosis positiva, medida como exceso, indica colas más pesadas que la normal: hay más probabilidad de valores extremos. La distribución tiene un pico más alto y colas largas."
          },
          "explain": {
            "es": "Has invertido la relación. La curtosis describe el peso de las colas más que la altura del pico: una distribución leptocúrtica concentra más casos en el centro y también más en los extremos. Ese detalle importa al evaluar riesgos. Una curtosis positiva indica colas más pesadas que la normal; una negativa, más ligeras."
          },
          "xp": 10
        },
        {
          "id": "A5-L3-E3",
          "type": "truefalse",
          "prompt": {
            "es": "La distribución normal tiene asimetría 0 y curtosis (exceso) 0.",
            "en": "Normal distribution has skewness 0 and kurtosis (excess) 0."
          },
          "answer": true,
          "hint": {
            "es": "Es la distribución de referencia para ambas medidas."
          },
          "solution": {
            "es": "Verdadero: la normal tiene asimetría 0 y curtosis en exceso 0, porque es simétrica y sus colas se toman como referencia. Por eso el exceso de curtosis se mide respecto a ella."
          },
          "explain": {
            "es": "Si respondiste «falso», conviene recordar que la curtosis bruta de una normal vale 3. Al restar 3 se obtiene el exceso, que vale 0. Esa convención permite decir de inmediato si una distribución tiene colas más pesadas o más ligeras que la normal."
          },
          "xp": 10
        },
        {
          "id": "A5-L3-E4",
          "type": "mcq",
          "prompt": {
            "es": "Ingresos suelen tener asimetría:",
            "en": "Incomes usually have skewness:"
          },
          "choices": [
            {
              "es": "Negativa",
              "en": "Negative"
            },
            {
              "es": "Positiva",
              "en": "Positive"
            },
            {
              "es": "Cero",
              "en": "Zero"
            },
            {
              "es": "Bimodal",
              "en": "Bimodal"
            }
          ],
          "answer": 1,
          "hint": {
            "es": "Piensa dónde está el límite superior de los ingresos."
          },
          "solution": {
            "es": "Los ingresos suelen tener asimetría positiva, porque la mayoría se concentra en valores medios y bajos mientras unos pocos muy altos forman una cola larga a la derecha."
          },
          "explain": {
            "es": "Has imaginado una cola de ingresos extremadamente bajos. En la práctica el mínimo está acotado y el máximo no, de modo que la cola se extiende hacia arriba. Esa forma explica por qué la mediana describe mejor el ingreso típico."
          },
          "xp": 10
        },
        {
          "id": "A5-L3-E5",
          "type": "mcq",
          "prompt": {
            "es": "La curtosis mide principalmente:",
            "en": "Kurtosis mainly measures:"
          },
          "choices": [
            {
              "es": "El pico",
              "en": "The peak"
            },
            {
              "es": "Las colas",
              "en": "The tails"
            },
            {
              "es": "La media",
              "en": "The mean"
            },
            {
              "es": "La mediana",
              "en": "The median"
            }
          ],
          "answer": 1,
          "hint": {
            "es": "Dos distribuciones con el mismo pico pueden diferir en los extremos."
          },
          "solution": {
            "es": "La curtosis mide principalmente el peso de las colas, es decir, la probabilidad de valores extremos, más que la altura del pico. Un pico alto suele acompañarse de colas pesadas, pero no siempre."
          },
          "explain": {
            "es": "Has recogido la interpretación popular pero imprecisa. Dos distribuciones pueden tener picos parecidos y colas muy distintas, y esa diferencia es la que importa en riesgo y en valores atípicos. Por eso los textos modernos describen la curtosis como una medida de colas."
          },
          "xp": 10
        }
      ]
    },
    {
      "id": "A5-L4",
      "slug": "regla-empirica",
      "minutes": 10,
      "title": {
        "es": "Regla empírica (68-95-99,7",
        "en": "Empirical rule (68-95-99.7)"
      },
      "hook": {
        "es": "Si tus datos son normales, el 95 % cae a ±2 desviaciones de la media. Una regla de oro para detectar rarezas.",
        "en": "If your data is normal, 95% falls within ±2 standard deviations of the mean. A golden rule to spot rarities."
      },
      "theory": {
        "es": "Para distribuciones **normales** (campana de Gauss):\n- $\\mu \\pm 1\\sigma$: ≈ 68 % de los datos.\n- $\\mu \\pm 2\\sigma$: ≈ 95 %.\n- $\\mu \\pm 3\\sigma$: ≈ 99,7 %.\n\nFuera de $\\pm 3\\sigma$: valores muy raros (≈ 0,3 %).",
        "en": "For **normal** distributions (Gaussian bell):\n- $\\mu \\pm 1\\sigma$: ≈ 68% of data.\n- $\\mu \\pm 2\\sigma$: ≈ 95%.\n- $\\mu \\pm 3\\sigma$: ≈ 99.7%.\n\nOutside $\\pm 3\\sigma$: very rare values (≈ 0.3%)."
      },
      "formulas": [
        {
          "latex": "$\\mu\\pm 1\\sigma\\;(68\\%)$, $\\mu\\pm 2\\sigma\\;(95\\%)$, $\\mu\\pm 3\\sigma\\;(99,7\\%)$",
          "name": {
            "es": "Regla empírica",
            "en": "Empirical rule"
          }
        }
      ],
      "example": {
        "es": "Alturas normales: media 170, sd 5. El 95 % está entre 160 y 180 cm. Alguien de 190 cm está a +4 sd: muy raro.",
        "en": "Normal heights: mean 170, sd 5. 95% between 160 and 180 cm. Someone 190 cm is +4 sd: very rare."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "En una normal, % dentro de ±1σ.",
            "en": "In a normal, % within ±1σ."
          },
          "answer": 3,
          "tol": 1,
          "hint": {
            "es": "68 %.",
            "en": "68%."
          },
          "solution": {
            "es": "≈ 68 %.",
            "en": "≈ 68%."
          },
          "choices": [
            {
              "es": "136",
              "en": "136"
            },
            {
              "es": "67",
              "en": "67"
            },
            {
              "es": "69",
              "en": "69"
            },
            {
              "es": "68",
              "en": "68"
            }
          ]
        },
        {
          "prompt": {
            "es": "En una normal, % dentro de ±2σ.",
            "en": "In a normal, % within ±2σ."
          },
          "answer": 0,
          "tol": 1,
          "hint": {
            "es": "95 %.",
            "en": "95%."
          },
          "solution": {
            "es": "≈ 95 %.",
            "en": "≈ 95%."
          },
          "choices": [
            {
              "es": "95",
              "en": "95"
            },
            {
              "es": "190",
              "en": "190"
            },
            {
              "es": "94",
              "en": "94"
            },
            {
              "es": "96",
              "en": "96"
            }
          ]
        },
        {
          "prompt": {
            "es": "En una normal, % dentro de ±3σ.",
            "en": "In a normal, % within ±3σ."
          },
          "answer": 1,
          "tol": 0.5,
          "hint": {
            "es": "99,7 %.",
            "en": "99.7%."
          },
          "solution": {
            "es": "≈ 99,7 %.",
            "en": "≈ 99.7%."
          },
          "choices": [
            {
              "es": "100.7",
              "en": "100.7"
            },
            {
              "es": "99.7",
              "en": "99.7"
            },
            {
              "es": "199.4",
              "en": "199.4"
            },
            {
              "es": "98.7",
              "en": "98.7"
            }
          ]
        }
      ],
      "misconceptions": [
        {
          "es": "**Error común:** aplicar la regla empírica a datos no normales. Si la distribución es asimétrica, los porcentajes cambian.",
          "en": "**Common mistake:** applying the empirical rule to non-normal data. If skewed, percentages change."
        }
      ],
      "exercises": [
        {
          "id": "A5-L4-E1",
          "type": "numeric",
          "prompt": {
            "es": "% dentro de ±1σ en una normal.",
            "en": "% within ±1σ in a normal."
          },
          "answer": 68,
          "tol": 1,
          "hint": {
            "es": "Es el porcentaje clásico de la regla empírica para una desviación."
          },
          "solution": {
            "es": "Aproximadamente el 68 % de los valores cae dentro de una desviación estándar de la media en una distribución normal. Es el primer tramo de la regla empírica."
          },
          "explain": {
            "es": "Si respondiste 95, has saltado al segundo tramo. La regla empírica escalona la cobertura: 68 % a una desviación, 95 % a dos y 99,7 % a tres. Memorizar esa escalera permite estimar proporciones sin calcular integrales. Conviene recordarla junto a la desviación típica al describir cualquier variable aproximadamente normal."
          },
          "xp": 10
        },
        {
          "id": "A5-L4-E2",
          "type": "numeric",
          "prompt": {
            "es": "% dentro de ±2σ en una normal.",
            "en": "% within ±2σ in a normal."
          },
          "answer": 95,
          "tol": 1,
          "hint": {
            "es": "Es el segundo tramo de la regla empírica."
          },
          "solution": {
            "es": "Alrededor del 95 % de los valores cae dentro de dos desviaciones estándar de la media en una normal. Es el tramo que se usa para intervalos aproximados."
          },
          "explain": {
            "es": "Si respondiste 68, has usado una desviación en lugar de dos. La relación no es lineal: pasar de una a dos desviaciones añade mucho más que duplicar la cobertura, porque la campana se concentra en el centro. Esa acumulación explica por qué tres desviaciones ya cubren casi todo."
          },
          "xp": 10
        },
        {
          "id": "A5-L4-E3",
          "type": "numeric",
          "prompt": {
            "es": "% dentro de ±3σ en una normal.",
            "en": "% within ±3σ in a normal."
          },
          "answer": 99.7,
          "tol": 0.5,
          "hint": {
            "es": "Es el último tramo, casi la totalidad."
          },
          "solution": {
            "es": "Aproximadamente el 99,7 % de los valores cae dentro de tres desviaciones estándar de la media. Solo un 0,3 % queda fuera de ese rango."
          },
          "explain": {
            "es": "Si respondiste 100, has redondeado una aproximación a una certeza. La normal tiene colas infinitas, así que ningún rango finito cubre el 100 % de los casos, aunque la probabilidad fuera de tres desviaciones sea muy pequeña. Esa distinción importa en gestión de riesgo."
          },
          "xp": 10
        },
        {
          "id": "A5-L4-E4",
          "type": "truefalse",
          "prompt": {
            "es": "La regla empírica solo vale para distribuciones normales.",
            "en": "The empirical rule only holds for normal distributions."
          },
          "answer": true,
          "hint": {
            "es": "Los porcentajes 68-95-99,7 salen de una distribución concreta."
          },
          "solution": {
            "es": "Verdadero: la regla empírica solo vale para distribuciones normales, porque los porcentajes 68, 95 y 99,7 se derivan de esa forma. En otras distribuciones los porcentajes son distintos."
          },
          "explain": {
            "es": "Si respondiste «falso», conviene probarlo con una distribución asimétrica: en los ingresos, dos desviaciones por encima de la media pueden abarcar mucho más o menos del 95 %. Aplicar la regla sin comprobar la forma es una fuente habitual de estimaciones equivocadas."
          },
          "xp": 10
        },
        {
          "id": "A5-L4-E5",
          "type": "mcq",
          "prompt": {
            "es": "Fuera de ±3σ en una normal, la probabilidad es aprox.:",
            "en": "Outside ±3σ in a normal, probability is approx.:"
          },
          "choices": [
            {
              "es": "5 %",
              "en": "5%"
            },
            {
              "es": "0,3 %",
              "en": "0.3%"
            },
            {
              "es": "32 %",
              "en": "32%"
            },
            {
              "es": "95 %",
              "en": "95%"
            }
          ],
          "answer": 1,
          "hint": {
            "es": "Es el complemento del 99,7 %."
          },
          "solution": {
            "es": "Fuera de tres desviaciones queda aproximadamente el 0,3 % de los valores, porque dentro cae el 99,7 %. Es una probabilidad muy baja, aunque no nula."
          },
          "explain": {
            "es": "Has mezclado el tramo de dos desviaciones. Fuera de dos desviaciones queda alrededor del 5 %; fuera de tres, solo tres décimas. Confundir ambos umbrales cambia por completo la evaluación de un suceso extremo. En control de calidad, ese 0,3 % justifica los límites de aviso de los gráficos de control."
          },
          "xp": 10
        }
      ]
    },
    {
      "id": "A5-L5",
      "slug": "boxplots",
      "minutes": 10,
      "title": {
        "es": "Diagramas de caja (boxplots",
        "en": "Boxplots"
      },
      "hook": {
        "es": "Un boxplot resume una distribución en 5 números y muestra los outliers de un vistazo.",
        "en": "A boxplot summarizes a distribution in 5 numbers and shows outliers at a glance."
      },
      "theory": {
        "es": "**Boxplot**: caja desde $Q_1$ a $Q_3$, línea en la mediana, bigotes hasta el último valor dentro de los límites de Tukey ($Q_1-1,5 IQR$, $Q_3+1,5 IQR$). Los valores fuera son outliers (puntos).\n\n**Comparar boxplots lado a lado**: excelente para comparar grupos (notas por clase, sueldos por sector).",
        "en": "**Boxplot**: box from $Q_1$ to $Q_3$, line at median, whiskers to last value within Tukey fences ($Q_1-1.5 IQR$, $Q_3+1.5 IQR$). Values outside are outliers (points).\n\n**Side-by-side boxplots**: great for comparing groups (grades by class, salaries by sector)."
      },
      "formulas": [],
      "example": {
        "es": "Dos clases: A tiene caja estrecha (homogénea), B caja ancha (dispersa). Si la mediana de A está por encima de B, A rinde mejor en general.",
        "en": "Two classes: A has narrow box (homogeneous), B wide box (spread). If A's median is above B's, A generally performs better."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "La caja va de Q1 a...",
            "en": "The box goes from Q1 to..."
          },
          "answer": 0,
          "hint": {
            "es": "Q3.",
            "en": "Q3."
          },
          "solution": {
            "es": "Q3.",
            "en": "Q3."
          },
          "choices": [
            {
              "es": "Q3",
              "en": "Q3"
            },
            {
              "es": "No aplica",
              "en": "Not applicable"
            },
            {
              "es": "Ninguno",
              "en": "None"
            },
            {
              "es": "Otro",
              "en": "Other"
            }
          ]
        },
        {
          "prompt": {
            "es": "La línea dentro de la caja es la...",
            "en": "The line inside the box is the..."
          },
          "answer": 0,
          "hint": {
            "es": "Mediana.",
            "en": "Median."
          },
          "solution": {
            "es": "Mediana.",
            "en": "Median."
          },
          "choices": [
            {
              "es": "mediana",
              "en": "mediana"
            },
            {
              "es": "No aplica",
              "en": "Not applicable"
            },
            {
              "es": "Ninguno",
              "en": "None"
            },
            {
              "es": "Otro",
              "en": "Other"
            }
          ]
        },
        {
          "prompt": {
            "es": "Los valores fuera de los bigotes son...",
            "en": "Values beyond the whiskers are..."
          },
          "answer": 0,
          "hint": {
            "es": "Outliers.",
            "en": "Outliers."
          },
          "solution": {
            "es": "Outliers (atípicos).",
            "en": "Outliers."
          },
          "choices": [
            {
              "es": "outliers",
              "en": "outliers"
            },
            {
              "es": "No aplica",
              "en": "Not applicable"
            },
            {
              "es": "Ninguno",
              "en": "None"
            },
            {
              "es": "Otro",
              "en": "Other"
            }
          ]
        }
      ],
      "misconceptions": [
        {
          "es": "**Error común:** leer el boxplot como si la caja fuera el 'rango típico' de los datos individuales. La caja cubre el 50 % central, no el 95 %.",
          "en": "**Common mistake:** reading the boxplot as if the box were the 'typical range' of individual data. The box covers the central 50%, not 95%."
        }
      ],
      "exercises": [
        {
          "id": "A5-L5-E1",
          "type": "short",
          "prompt": {
            "es": "La caja del boxplot va de:",
            "en": "The boxplot box goes from:"
          },
          "answers": [
            "q1 a q3",
            "de q1 a q3",
            "primer y tercer cuartil",
            "entre q1 y q3"
          ],
          "hint": {
            "es": "Contiene la mitad central de los datos."
          },
          "solution": {
            "es": "La caja del boxplot va del primer al tercer cuartil, es decir, cubre el 50 % central de los datos. Su altura o anchura refleja el rango intercuartílico."
          },
          "explain": {
            "es": "Si respondiste «mínimo a máximo», has descrito el rango completo, no la caja. El boxplot separa el bloque central de los extremos: la caja contiene la mitad de los datos y los bigotes se extienden hasta los valores no atípicos. Esa separación permite comparar grupos sin que los extremos dominen."
          },
          "xp": 10
        },
        {
          "id": "A5-L5-E2",
          "type": "short",
          "prompt": {
            "es": "La línea dentro de la caja es:",
            "en": "The line inside the box is:"
          },
          "answers": [
            "la mediana",
            "mediana"
          ],
          "hint": {
            "es": "Divide el conjunto en dos mitades."
          },
          "solution": {
            "es": "La línea dentro de la caja representa la mediana, que divide los datos en dos mitades. Algunos boxplots añaden una marca para la media, pero la línea central es la mediana."
          },
          "explain": {
            "es": "Si respondiste «la media», has confundido las dos marcas. La mediana es la referencia habitual porque es robusta, y el boxplot se construye con cuartiles, no con medias. En distribuciones asimétricas, la distancia entre la mediana y la media se ve como un desplazamiento de la línea respecto al centro de la caja."
          },
          "xp": 10
        },
        {
          "id": "A5-L5-E3",
          "type": "truefalse",
          "prompt": {
            "es": "Los boxplots son buenos para comparar grupos.",
            "en": "Boxplots are good for comparing groups."
          },
          "answer": true,
          "hint": {
            "es": "Piensa en varios boxplots uno al lado del otro."
          },
          "solution": {
            "es": "Verdadero: los boxplots son buenos para comparar grupos porque alinean medianas, cuartiles y atípicos en un espacio compacto. Permiten ver de un vistazo qué grupo es más alto y cuál más disperso."
          },
          "explain": {
            "es": "Si respondiste «falso», conviene imaginar tres tratamientos representados lado a lado: el desplazamiento de las cajas y la longitud de los bigotes comunican diferencias que una tabla numérica tarda en mostrar. Su límite es la pérdida de detalle de la forma de la distribución."
          },
          "xp": 10
        },
        {
          "id": "A5-L5-E4",
          "type": "mcq",
          "prompt": {
            "es": "Los bigotes llegan hasta:",
            "en": "Whiskers reach:"
          },
          "choices": [
            {
              "es": "Min y max siempre",
              "en": "Min and max always"
            },
            {
              "es": "Los últimos valores dentro de los límites de Tukey",
              "en": "Last values within Tukey fences"
            },
            {
              "es": "Q1 y Q3",
              "en": "Q1 and Q3"
            },
            {
              "es": "La media ± 2sd",
              "en": "Mean ± 2sd"
            }
          ],
          "answer": 1,
          "hint": {
            "es": "Se detienen antes de los valores atípicos."
          },
          "solution": {
            "es": "Los bigotes llegan hasta el último valor que queda dentro de los límites de Tukey, no hasta el mínimo y el máximo absolutos. Los valores que superan esos límites se dibujan como puntos."
          },
          "explain": {
            "es": "Has descrito un gráfico de rango, no un boxplot estándar. La convención de Tukey protege la lectura: si los bigotes llegaran siempre a los extremos, un solo valor anómalo estiraría el gráfico y aplastaría la caja. Los bigotes llegan al último dato dentro de los límites de Tukey, no a los extremos."
          },
          "xp": 10
        },
        {
          "id": "A5-L5-E5",
          "type": "truefalse",
          "prompt": {
            "es": "La caja cubre el 50 % central de los datos.",
            "en": "The box covers the central 50% of data."
          },
          "answer": true,
          "hint": {
            "es": "Cuenta qué proporción queda entre Q1 y Q3."
          },
          "solution": {
            "es": "Verdadero: la caja cubre el 50 % central de los datos, desde el primer cuartil hasta el tercero. Un cuarto queda por debajo y otro cuarto por encima, repartidos en los bigotes y los atípicos."
          },
          "explain": {
            "es": "Si respondiste «falso», conviene recordar la definición de los cuartiles: cada uno deja un 25 % a un lado. Entre el primero y el tercero quedan dos cuartos, es decir, la mitad central. Esa es la razón por la que la caja es el elemento más informativo del gráfico."
          },
          "xp": 10
        }
      ]
    }
  ]
};
