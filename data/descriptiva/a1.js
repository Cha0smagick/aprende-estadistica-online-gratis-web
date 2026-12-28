export default {
  "id": "A1",
  "slug": "datos-y-variables",
  "title": {
    "es": "A1 — Datos y variables",
    "en": "A1 — Data and variables"
  },
  "summary": {
    "es": "Población, muestra, tipos de variables y escalas de medición.",
    "en": "Population, sample, variable types and measurement scales."
  },
  "lessons": [
    {
      "id": "A1-L1",
      "slug": "poblacion-y-muestra",
      "minutes": 11,
      "title": {
        "es": "Población y muestra",
        "en": "Population and sample"
      },
      "hook": {
        "es": "No puedes preguntar a todos los habitantes del planeta. Con 1000 bien elegidos basta — si son representativos.",
        "en": "You can't ask everyone on the planet. 1000 well-chosen suffice — if representative."
      },
      "theory": {
        "es": "**Población**: conjunto completo que nos interesa (todos los estudiantes de un país).\n**Muestra**: subconjunto que observamos.\n**Parámetro**: número que describe la población (μ, p).\n**Estadístico**: número que describe la muestra (x̄, p̂).\n\nLa inferencia (Curso C) consiste en usar el estadístico para adivinar el parámetro. La calidad de la muestra (aleatoria, sin sesgo) vale más que su tamaño.",
        "en": "**Population**: the whole set of interest (all students in a country).\n**Sample**: the subset we observe.\n**Parameter**: number describing the population (μ, p).\n**Statistic**: number describing the sample (x̄, p̂).\n\nInference (Course C) means using the statistic to guess the parameter. Sample quality (random, unbiased) matters more than size."
      },
      "formulas": [
        {
          "latex": "$\\mu$ (población) vs $\\bar x$ (muestra",
          "name": {
            "es": "Parámetro vs estadístico",
            "en": "Parameter vs statistic"
          }
        }
      ],
      "example": {
        "es": "Quieres saber la altura media de los estudiantes de tu universidad (población = todos). Mides 200 elegidos al azar (muestra). x̄ = 171 cm estima μ.",
        "en": "You want the mean height of your university students (population = all). You measure 200 chosen at random (sample). x̄ = 171 cm estimates μ."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "¿Quién es la población si estudias las notas de tu clase?",
            "en": "Who is the population if studying your class grades?"
          },
          "answer": 0,
          "hint": {
            "es": "El conjunto completo de interés.",
            "en": "The whole set of interest."
          },
          "solution": {
            "es": "Todos los alumnos de tu clase.",
            "en": "All students in your class."
          },
          "choices": [
            {
              "es": "la clase",
              "en": "la clase"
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
            "es": "Si mides a 50 de ellos, eso es la...",
            "en": "If you measure 50 of them, that is the..."
          },
          "answer": 0,
          "hint": {
            "es": "Subconjunto observado.",
            "en": "Observed subset."
          },
          "solution": {
            "es": "Muestra.",
            "en": "Sample."
          },
          "choices": [
            {
              "es": "muestra",
              "en": "muestra"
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
            "es": "La media de esos 50 es un...",
            "en": "The mean of those 50 is a..."
          },
          "answer": 0,
          "hint": {
            "es": "Describe la muestra.",
            "en": "Describes the sample."
          },
          "solution": {
            "es": "Estadístico (x̄).",
            "en": "Statistic (x̄)."
          },
          "choices": [
            {
              "es": "estadístico",
              "en": "estadístico"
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
          "es": "**Error común:** creer que una muestra grande arregla un sesgo. No: 10 000 personas mal elegidas siguen sesgadas. La aleatoriedad importa más que el tamaño.",
          "en": "**Common mistake:** thinking a large sample fixes bias. No: 10,000 badly chosen people are still biased. Randomness matters more than size."
        }
      ],
      "exercises": [
        {
          "id": "A1-L1-E1",
          "type": "short",
          "prompt": {
            "es": "¿Qué nombre recibe el todo que se quiere describir?",
            "en": "What is the whole you want to describe called?"
          },
          "answers": [
            "el conjunto completo de interes",
            "conjunto completo de interes",
            "la poblacion",
            "toda la poblacion",
            "el conjunto completo"
          ],
          "hint": {
            "es": "Es el todo sobre el que se quiere concluir, no la parte medida."
          },
          "solution": {
            "es": "La población es el conjunto completo de unidades sobre el que se quiere concluir, con sus criterios de inclusión y exclusión. La muestra es el subconjunto que se observa para estimar características de esa población."
          },
          "explain": {
            "es": "Si respondiste «el subconjunto observado», has descrito la muestra y no la población. La distinción importa porque las conclusiones se refieren a la población, mientras que los datos proceden siempre de la muestra. Confundirlas lleva a presentar un dato muestral como si describiera a todo el colectivo."
          },
          "xp": 10
        },
        {
          "id": "A1-L1-E2",
          "type": "truefalse",
          "prompt": {
            "es": "Un parámetro describe la muestra.",
            "en": "A parameter describes the sample."
          },
          "answer": false,
          "hint": {
            "es": "Piensa qué conjunto describe cada palabra y con qué letra se simboliza."
          },
          "solution": {
            "es": "Falso: el parámetro describe la población y suele ser desconocido; el estadístico describe la muestra y se calcula con los datos. El parámetro se estima, el estadístico se obtiene."
          },
          "explain": {
            "es": "Si respondiste «verdadero», has invertido los términos. El parámetro es un número fijo de la población, como la media real de todos los usuarios; el estadístico es el valor que sale de la muestra y cambia si se repite el estudio. Esa diferencia es la base de toda la inferencia."
          },
          "xp": 10
        },
        {
          "id": "A1-L1-E3",
          "type": "short",
          "prompt": {
            "es": "¿Qué importa más para una buena muestra?",
            "en": "What matters most for a good sample?"
          },
          "answers": [
            "aleatoria y sin sesgo",
            "que sea aleatoria",
            "aleatoria",
            "sin sesgo",
            "aleatoriedad"
          ],
          "hint": {
            "es": "Un millón de voluntarios sigue siendo una muestra de voluntarios."
          },
          "solution": {
            "es": "Lo que más importa es que la muestra sea aleatoria y sin sesgo, porque la representatividad depende del procedimiento de selección y no del tamaño. Una muestra grande mal elegida reproduce el sesgo con más precisión."
          },
          "explain": {
            "es": "Si respondiste «que sea grande», has confundido precisión con representatividad. El tamaño reduce la variabilidad del estimador, pero no corrige un sesgo de selección: una encuesta voluntaria de un millón de personas sigue describiendo solo a los voluntarios. La aleatoriedad es la condición que permite generalizar."
          },
          "xp": 10
        },
        {
          "id": "A1-L1-E4",
          "type": "numeric",
          "prompt": {
            "es": "En una encuesta a 1.000 personas elegidas al azar, 60 no responden. ¿Cuántas observaciones quedan en la muestra final?",
            "en": "In a survey of 1,000 randomly chosen people, 60 do not respond. How many observations remain in the final sample?"
          },
          "answer": 940,
          "tol": 0.01,
          "hint": {
            "es": "El tamaño de muestra es el número de unidades observadas."
          },
          "solution": {
            "es": "Quedan 940 observaciones: 1.000 menos 60 que no respondieron. Ese es el tamaño de muestra con el que se trabaja y el que hay que declarar; las no respuestas también se documentan.",
            "en": "940 observations remain: 1,000 minus 60 non-respondents."
          },
          "explain": {
            "es": "Si respondiste 1.000, has contado también a quienes no respondieron: la muestra final es la que tiene dato. El tamaño de la muestra es n, el número de observaciones con dato, no el número de personas a las que se invitó; declarar ambos evita confusiones al leer el margen de error. Si la no respuesta es grande o no es aleatoria, puede sesgar el resultado y conviene analizarlo antes de generalizar."
          },
          "xp": 10
        },
        {
          "id": "A1-L1-E5",
          "type": "truefalse",
          "prompt": {
            "es": "La inferencia usa el estadístico para estimar el parámetro.",
            "en": "Inference uses the statistic to estimate the parameter."
          },
          "answer": true,
          "hint": {
            "es": "Recuerda qué se estima y con qué se estima."
          },
          "solution": {
            "es": "Verdadero: la inferencia usa el estadístico calculado en la muestra para estimar el parámetro poblacional, añadiendo un margen que cuantifica la incertidumbre del muestreo."
          },
          "explain": {
            "es": "Si respondiste «falso», conviene repasar la dirección del razonamiento: el estadístico es lo que se conoce y el parámetro lo que se quiere conocer. La inferencia recorre ese camino con herramientas como el error estándar y los intervalos de confianza."
          },
          "xp": 10
        }
      ]
    },
    {
      "id": "A1-L2",
      "slug": "tipos-de-variables",
      "minutes": 12,
      "title": {
        "es": "Tipos de variables",
        "en": "Types of variables"
      },
      "hook": {
        "es": "¿La nota 'A/B/C' es un número? No. ¿Los minutos jugados? Sí. Saber qué tipo de dato tienes decide qué puedes calcular.",
        "en": "Is grade 'A/B/C' a number? No. Minutes played? Yes. Knowing your data type decides what you can compute."
      },
      "theory": {
        "es": "**Cualitativa (categórica)**: categorías. Nominal (sin orden: color, género) u ordinal (con orden: talla S/M/L, nota A/B/C).\n**Cuantitativa (numérica)**: números. Discreta (contable: nº de goles) o continua (medible: altura, tiempo).\n\nRegla: con cualitativas no puedes hacer medias (la media de 'rojo y azul' no existe). Con cuantitativas sí.",
        "en": "**Qualitative (categorical)**: categories. Nominal (no order: color, gender) or ordinal (ordered: size S/M/L, grade A/B/C).\n**Quantitative (numeric)**: numbers. Discrete (countable: goals) or continuous (measurable: height, time).\n\nRule: with qualitative you can't compute means (mean of 'red and blue' doesn't exist). With quantitative you can."
      },
      "formulas": [],
      "example": {
        "es": "En FIFA: 'posición' (POR/DEF/MED/DEL) es nominal; 'estrellas de skill' (1-5) es ordinal; 'goles' es discreta; 'altura' es continua.",
        "en": "In FIFA: 'position' (GK/DEF/MID/FWD) is nominal; 'skill stars' (1-5) is ordinal; 'goals' is discrete; 'height' is continuous."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "'Color de ojos' es variable...",
            "en": "'Eye color' is a variable..."
          },
          "answer": 0,
          "hint": {
            "es": "Categoría sin orden.",
            "en": "Category without order."
          },
          "solution": {
            "es": "Cualitativa nominal.",
            "en": "Qualitative nominal."
          },
          "choices": [
            {
              "es": "cualitativa",
              "en": "cualitativa"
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
            "es": "'Número de hermanos' es...",
            "en": "'Number of siblings' is..."
          },
          "answer": 0,
          "hint": {
            "es": "Contable.",
            "en": "Countable."
          },
          "solution": {
            "es": "Cuantitativa discreta.",
            "en": "Quantitative discrete."
          },
          "choices": [
            {
              "es": "cuantitativa discreta",
              "en": "cuantitativa discreta"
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
            "es": "'Tiempo de carrera' es...",
            "en": "'Race time' is..."
          },
          "answer": 0,
          "hint": {
            "es": "Medible.",
            "en": "Measurable."
          },
          "solution": {
            "es": "Cuantitativa continua.",
            "en": "Quantitative continuous."
          },
          "choices": [
            {
              "es": "cuantitativa continua",
              "en": "cuantitativa continua"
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
          "es": "**Error común:** tratar códigos como números (género: 1=H, 2=M) y calcular la media. El código es etiqueta, no cantidad.",
          "en": "**Common mistake:** treating codes as numbers (gender: 1=M, 2=F) and averaging. The code is a label, not a quantity."
        }
      ],
      "exercises": [
        {
          "id": "A1-L2-E1",
          "type": "short",
          "prompt": {
            "es": "'Código postal' es:",
            "en": "'ZIP code' is:"
          },
          "answers": [
            "cualitativa nominal",
            "nominal",
            "cualitativa"
          ],
          "hint": {
            "es": "Identifica una etiqueta sin orden ni magnitud."
          },
          "solution": {
            "es": "El código postal es una variable cualitativa nominal: identifica una zona mediante una etiqueta, sin orden ni distancia significativa entre códigos. Sumarlos o promediarlos no tiene sentido."
          },
          "explain": {
            "es": "Si respondiste «cuantitativa», has confundido un número con una cantidad. Aunque el código se escriba con dígitos, no mide magnitud: es una etiqueta que identifica. Esa distinción evita calcular medias de teléfonos, códigos o dorsales, operaciones sin significado. Por eso los códigos se tratan como etiquetas y nunca como cantidades sumables."
          },
          "xp": 10
        },
        {
          "id": "A1-L2-E2",
          "type": "short",
          "prompt": {
            "es": "'Nota A/B/C/D' es:",
            "en": "'Grade A/B/C/D' is:"
          },
          "answers": [
            "ordinal",
            "cualitativa ordinal"
          ],
          "hint": {
            "es": "Las categorías se pueden ordenar de mejor a peor."
          },
          "solution": {
            "es": "La nota A/B/C/D es una variable cualitativa ordinal, porque sus categorías tienen un orden natural de mejor a peor, aunque la distancia entre categorías no sea necesariamente igual."
          },
          "explain": {
            "es": "Si respondiste «nominal», has ignorado el orden. La diferencia es práctica: con una ordinal se puede hablar de mediana y de posición, mientras que con una nominal solo se pueden contar frecuencias. Aun así, no conviene tratarla como una escala numérica sin justificarlo."
          },
          "xp": 10
        },
        {
          "id": "A1-L2-E3",
          "type": "truefalse",
          "prompt": {
            "es": "La media de códigos postales tiene sentido.",
            "en": "The mean of ZIP codes makes sense."
          },
          "answer": false,
          "hint": {
            "es": "Piensa si el resultado de promediar códigos describe algo real."
          },
          "solution": {
            "es": "Falso: la media de códigos postales no tiene sentido porque son etiquetas nominales, no cantidades. Promediarlas produce un número sin interpretación posible."
          },
          "explain": {
            "es": "Si respondiste «verdadero», has aplicado una operación aritmética a una etiqueta. La media exige que los valores representen magnitudes y que las diferencias sean comparables; en un código postal, la diferencia entre dos números no describe ninguna distancia real. El tipo de variable determina qué operaciones son válidas."
          },
          "xp": 10
        },
        {
          "id": "A1-L2-E4",
          "type": "short",
          "prompt": {
            "es": "'Altura en cm' es:",
            "en": "'Height in cm' is:"
          },
          "answers": [
            "continua",
            "cuantitativa continua"
          ],
          "hint": {
            "es": "Entre dos alturas siempre cabe otra medida."
          },
          "solution": {
            "es": "La altura en centímetros es una variable cuantitativa continua, porque puede tomar cualquier valor dentro de un rango y entre dos medidas siempre cabe otra. Se modela con números reales."
          },
          "explain": {
            "es": "Si respondiste «discreta», has supuesto que solo existen valores separados. La altura se mide, no se cuenta, y la precisión del instrumento decide cuántos decimales se registran. Esa diferencia importa al elegir gráficos y modelos. La precisión del instrumento decide cuántos decimales se registran, no la naturaleza de la variable."
          },
          "xp": 10
        },
        {
          "id": "A1-L2-E5",
          "type": "short",
          "prompt": {
            "es": "'Nº de kills en una partida' es:",
            "en": "'Kills in a match' is:"
          },
          "answers": [
            "discreta",
            "cuantitativa discreta"
          ],
          "hint": {
            "es": "Se cuenta, no se mide con decimales."
          },
          "solution": {
            "es": "El número de bajas en una partida es una variable cuantitativa discreta, porque se cuenta y solo admite valores enteros. Entre dos valores consecutivos no existe un valor intermedio posible."
          },
          "explain": {
            "es": "Si respondiste «continua», has tratado un recuento como una medida. Las variables discretas toman valores separados y se representan con barras; las continuas admiten cualquier valor intermedio y se representan con histogramas. La distinción guía el análisis. Esa diferencia guía el gráfico: barras para recuentos, histograma para medidas."
          },
          "xp": 10
        }
      ]
    },
    {
      "id": "A1-L3",
      "slug": "escalas-de-medicion",
      "minutes": 12,
      "title": {
        "es": "Escalas de medición",
        "en": "Measurement scales"
      },
      "hook": {
        "es": "No todas las operaciones sirven para todos los datos. Sumar nombres no tiene sentido; sumar alturas sí.",
        "en": "Not all operations work on all data. Summing names makes no sense; summing heights does."
      },
      "theory": {
        "es": "Cuatro escalas (Stevens):\n- **Nominal**: categorías sin orden (color, género). Solo igualdad.\n- **Ordinal**: orden sin distancias (talla, ranking). Mediana OK, media NO.\n- **Intervalo**: distancias iguales, cero arbitrario (temperatura °C, año). Suma/resta OK; ratio NO (20 °C no es 'el doble' que 10 °C).\n- **Razón**: cero verdadero (altura, peso, Kelvin). Todo vale, incluidos ratios (20 kg es el doble de 10 kg).",
        "en": "Four scales (Stevens):\n- **Nominal**: categories without order (color, gender). Only equality.\n- **Ordinal**: order without distances (size, ranking). Median OK, mean NO.\n- **Interval**: equal distances, arbitrary zero (°C, year). Add/subtract OK; ratios NO (20 °C is not 'twice' 10 °C).\n- **Ratio**: true zero (height, weight, Kelvin). Everything works, including ratios (20 kg is twice 10 kg)."
      },
      "formulas": [],
      "example": {
        "es": "Temperatura: 20 °C no es 'el doble de calor' que 10 °C (en Kelvin: 293 K vs 283 K, ratio ≈ 1,035). Pero 20 kg sí es el doble de 10 kg.",
        "en": "Temperature: 20 °C is not 'twice as hot' as 10 °C (in Kelvin: 293 K vs 283 K, ratio ≈ 1.035). But 20 kg is twice 10 kg."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "¿Qué escala permite decir 'el doble'?",
            "en": "Which scale allows saying 'twice as much'?"
          },
          "answer": 0,
          "hint": {
            "es": "Cero verdadero.",
            "en": "True zero."
          },
          "solution": {
            "es": "Razón.",
            "en": "Ratio."
          },
          "choices": [
            {
              "es": "razón",
              "en": "razón"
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
            "es": "La temperatura en °C es escala...",
            "en": "Temperature in °C is scale..."
          },
          "answer": 0,
          "hint": {
            "es": "Cero arbitrario.",
            "en": "Arbitrary zero."
          },
          "solution": {
            "es": "Intervalo.",
            "en": "Interval."
          },
          "choices": [
            {
              "es": "intervalo",
              "en": "intervalo"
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
            "es": "El ranking de una carrera es escala...",
            "en": "A race ranking is scale..."
          },
          "answer": 0,
          "hint": {
            "es": "Orden sin distancia.",
            "en": "Order without distance."
          },
          "solution": {
            "es": "Ordinal.",
            "en": "Ordinal."
          },
          "choices": [
            {
              "es": "ordinal",
              "en": "ordinal"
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
          "es": "**Error común:** calcular la media de datos ordinales (ej. satisfacción 1-5) y tratarla como intervalo. Es una práctica extendida pero técnicamente incorrecta; mejor usar mediana o modas.",
          "en": "**Common mistake:** averaging ordinal data (e.g. satisfaction 1-5) and treating it as interval. Common practice but technically wrong; better use median or modes."
        }
      ],
      "exercises": [
        {
          "id": "A1-L3-E1",
          "type": "short",
          "prompt": {
            "es": "'Género' es escala:",
            "en": "'Gender' is scale:"
          },
          "answers": [
            "nominal",
            "escala nominal"
          ],
          "hint": {
            "es": "Las categorías no tienen orden jerárquico."
          },
          "solution": {
            "es": "El género se mide en escala nominal: sus categorías identifican grupos sin orden ni distancia. Solo permiten contar frecuencias y comparar proporciones entre categorías."
          },
          "explain": {
            "es": "Si respondiste «ordinal», has atribuido un orden que las categorías no tienen. La escala nominal es la más débil: no admite ordenaciones ni operaciones aritméticas, solo recuentos y porcentajes. Reconocerla evita interpretaciones sin sentido. Reconocer la escala nominal evita promedios y diferencias que no significan nada."
          },
          "xp": 10
        },
        {
          "id": "A1-L3-E2",
          "type": "short",
          "prompt": {
            "es": "'Año de nacimiento' es escala:",
            "en": "'Birth year' is scale:"
          },
          "answers": [
            "intervalo",
            "escala de intervalo",
            "de intervalo"
          ],
          "hint": {
            "es": "El año cero es una convención, no una ausencia de tiempo."
          },
          "solution": {
            "es": "El año de nacimiento se mide en escala de intervalo: las diferencias son interpretables, pero el cero es arbitrario. Por eso se puede decir que hay veinte años de diferencia, pero no que una fecha sea el doble de otra."
          },
          "explain": {
            "es": "Si respondiste «razón», has supuesto un cero absoluto que no existe en el calendario. En una escala de intervalo, las distancias tienen sentido y los cocientes no: la diferencia entre 1980 y 2000 es de veinte años, pero 2000 no es el doble de 1000 en ningún sentido físico."
          },
          "xp": 10
        },
        {
          "id": "A1-L3-E3",
          "type": "short",
          "prompt": {
            "es": "'Peso en kg' es escala:",
            "en": "'Weight in kg' is scale:"
          },
          "answers": [
            "razon",
            "escala de razon",
            "de razon"
          ],
          "hint": {
            "es": "El cero indica ausencia real de peso."
          },
          "solution": {
            "es": "El peso en kilogramos se mide en escala de razón: tiene un cero verdadero que significa ausencia de masa, y por eso los cocientes son interpretables. Veinte kilos son el doble de diez kilos."
          },
          "explain": {
            "es": "Si respondiste «intervalo», has dudado del cero. En el peso, el cero no es una convención: significa que no hay masa. Esa propiedad es la que permite decir que un objeto pesa el doble que otro, algo que no se puede afirmar con temperaturas en grados Celsius."
          },
          "xp": 10
        },
        {
          "id": "A1-L3-E4",
          "type": "truefalse",
          "prompt": {
            "es": "20 °C es el doble de 10 °C.",
            "en": "20 °C is twice 10 °C."
          },
          "answer": false,
          "hint": {
            "es": "Compara el cero de la escala Celsius con la ausencia de temperatura."
          },
          "solution": {
            "es": "Falso: en grados Celsius, 20 no es el doble de 10 porque el cero es arbitrario y no indica ausencia de temperatura. Para comparar cocientes hay que usar una escala con cero absoluto, como Kelvin."
          },
          "explain": {
            "es": "Si respondiste «verdadero», has aplicado una razón a una escala de intervalo. El cero Celsius se eligió por conveniencia histórica y no representa ausencia de energía térmica. Convertir a Kelvin muestra que la relación entre esas temperaturas no es de dos a uno."
          },
          "xp": 10
        },
        {
          "id": "A1-L3-E5",
          "type": "truefalse",
          "prompt": {
            "es": "20 kg es el doble de 10 kg.",
            "en": "20 kg is twice 10 kg."
          },
          "answer": true,
          "hint": {
            "es": "El cero de masa significa ausencia de masa."
          },
          "solution": {
            "es": "Verdadero: 20 kilogramos son el doble de 10 kilogramos, porque la escala tiene un cero verdadero y los cocientes son interpretables. Esa propiedad distingue las escalas de razón de las de intervalo."
          },
          "explain": {
            "es": "Si respondiste «falso», has generalizado el caso de la temperatura. Cada escala tiene sus propiedades: en masa, longitud y tiempo el cero indica ausencia y los cocientes tienen sentido. Confundir escalas lleva a comparaciones incorrectas entre magnitudes distintas. Distinguir ambas escalas es lo que permite comparar magnitudes sin cometer errores de interpretación."
          },
          "xp": 10
        }
      ]
    },
    {
      "id": "A1-L4",
      "slug": "fuentes-de-datos",
      "minutes": 10,
      "title": {
        "es": "Fuentes de datos",
        "en": "Data sources"
      },
      "hook": {
        "es": "Un dato mal recogido da una respuesta precisa a la pregunta equivocada.",
        "en": "Badly collected data gives a precise answer to the wrong question."
      },
      "theory": {
        "es": "**Primarias**: tú las recoges (encuesta, experimento, sensor).\n**Secundarias**: ya existen (INE, Kaggle, APIs).\n\n**Sesgos comunes**:\n- **De selección**: la muestra no representa a la población.\n- **De no respuesta**: los que no responden difieren.\n- **De superviviente**: solo vemos a los que 'sobrevivieron' (empresas que siguen abiertas).\n- **De recuerdo**: la gente olvida o miente.",
        "en": "**Primary**: you collect them (survey, experiment, sensor).\n**Secondary**: already exist (INE, Kaggle, APIs).\n\n**Common biases**:\n- **Selection**: sample not representative.\n- **Non-response**: non-respondents differ.\n- **Survivorship**: we only see those who 'survived' (still-open businesses).\n- **Recall**: people forget or lie."
      },
      "formulas": [],
      "example": {
        "es": "Spotify Wrapped es secundario (Spotify lo genera) y tiene sesgo de superviviente: solo cuenta lo que escuchaste, no lo que dejaste de escuchar.",
        "en": "Spotify Wrapped is secondary (Spotify generates it) with survivorship bias: it only counts what you played, not what you skipped."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Encuestar solo a tus amigos es sesgo de...",
            "en": "Surveying only your friends is bias of..."
          },
          "answer": 0,
          "hint": {
            "es": "Muestra no representativa.",
            "en": "Non-representative sample."
          },
          "solution": {
            "es": "Selección.",
            "en": "Selection."
          },
          "choices": [
            {
              "es": "selección",
              "en": "selección"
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
            "es": "Estudiar solo empresas que siguen abiertas es sesgo de...",
            "en": "Studying only still-open businesses is bias of..."
          },
          "answer": 0,
          "hint": {
            "es": "Solo los 'supervivientes'.",
            "en": "Only the 'survivors'."
          },
          "solution": {
            "es": "Superviviente.",
            "en": "Survivorship."
          },
          "choices": [
            {
              "es": "superviviente",
              "en": "superviviente"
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
            "es": "Los que no responden a una encuesta pueden...",
            "en": "Non-respondents may..."
          },
          "answer": 0,
          "hint": {
            "es": "Sesgo de no respuesta.",
            "en": "Non-response bias."
          },
          "solution": {
            "es": "Diferir del resto (sesgo de no respuesta).",
            "en": "Differ from the rest (non-response bias)."
          },
          "choices": [
            {
              "es": "diferir",
              "en": "diferir"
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
          "es": "**Error común:** asumir que 'datos masivos' = representativos. Millones de datos de una app solo representan a los usuarios de esa app.",
          "en": "**Common mistake:** assuming 'big data' = representative. Millions of records from an app only represent that app's users."
        }
      ],
      "exercises": [
        {
          "id": "A1-L4-E1",
          "type": "short",
          "prompt": {
            "es": "Los datos del INE son:",
            "en": "INE data are:"
          },
          "answers": [
            "secundarios",
            "datos secundarios"
          ],
          "hint": {
            "es": "Ya estaban recogidos antes de tu estudio."
          },
          "solution": {
            "es": "Los datos del INE son secundarios: los recoge y publica otra institución, y el analista los reutiliza. Los primarios serían los que el propio investigador obtiene con su diseño y sus instrumentos."
          },
          "explain": {
            "es": "Si respondiste «primarios», has confundido la fuente con el uso. El criterio no es quién los analiza, sino quién los recoge: si ya existían antes del estudio, son secundarios. Esa distinción importa porque el analista no controla su definición, su cobertura ni su calidad."
          },
          "xp": 10
        },
        {
          "id": "A1-L4-E2",
          "type": "short",
          "prompt": {
            "es": "Estudiar solo a los que compraron un producto para medir satisfacción general es sesgo de:",
            "en": "Studying only buyers to measure general satisfaction is bias of:"
          },
          "answers": [
            "seleccion",
            "sesgo de seleccion"
          ],
          "hint": {
            "es": "El grupo observado se eligió por una característica relacionada con lo que se mide."
          },
          "solution": {
            "es": "Es sesgo de selección: la muestra se forma solo con quienes compraron, y ese grupo no representa a todos los clientes. La satisfacción de los compradores suele ser distinta de la de quienes no compraron."
          },
          "explain": {
            "es": "Si respondiste «no respuesta», has descrito otro mecanismo. La no respuesta ocurre cuando algunos invitados no contestan; aquí el problema es anterior, porque el marco excluye por diseño a un grupo entero. El sesgo de selección se corrige ampliando el marco, no insistiendo a los mismos."
          },
          "xp": 10
        },
        {
          "id": "A1-L4-E3",
          "type": "truefalse",
          "prompt": {
            "es": "Los datos masivos son automáticamente representativos.",
            "en": "Big data are automatically representative."
          },
          "answer": false,
          "hint": {
            "es": "Pregunta qué parte de la realidad queda fuera de esos datos."
          },
          "solution": {
            "es": "Falso: los datos masivos no son automáticamente representativos, porque reflejan a quienes los generan. Si un servicio registra solo a sus usuarios, el conjunto puede ser enorme y describir únicamente a ese grupo."
          },
          "explain": {
            "es": "Si respondiste «verdadero», has confundido volumen con representatividad. Un registro con millones de filas puede tener un sesgo de cobertura enorme si excluye a quienes no usan el sistema. La representatividad depende de cómo se genera el dato, no de cuántos registros contiene."
          },
          "xp": 10
        },
        {
          "id": "A1-L4-E4",
          "type": "mcq",
          "prompt": {
            "es": "Una encuesta online voluntaria sufre sobre todo de:",
            "en": "A voluntary online survey mainly suffers from:"
          },
          "choices": [
            {
              "es": "Sesgo de selección",
              "en": "Selection bias"
            },
            {
              "es": "Error de cálculo",
              "en": "Calculation error"
            },
            {
              "es": "Redondeo",
              "en": "Rounding"
            },
            {
              "es": "Sesgo de recuerdo leve",
              "en": "Mild recall bias"
            }
          ],
          "answer": 0,
          "hint": {
            "es": "Responde quien quiere, no quien es elegido."
          },
          "solution": {
            "es": "Una encuesta online voluntaria sufre sobre todo de sesgo de selección, porque participan quienes se sienten motivados por el tema. Ese grupo suele tener opiniones más intensas que la población general."
          },
          "explain": {
            "es": "Si respondiste «error de cálculo», el problema no está en la aritmética sino en quién entra. La autoselección hace que la muestra dependa de la motivación, y la motivación se relaciona con la opinión medida. Aumentar el número de respuestas no corrige ese mecanismo."
          },
          "xp": 10
        },
        {
          "id": "A1-L4-E5",
          "type": "truefalse",
          "prompt": {
            "es": "Los datos primarios los recoge el investigador.",
            "en": "Primary data are collected by the researcher."
          },
          "answer": true,
          "hint": {
            "es": "Piensa en el origen del dato, no en su análisis."
          },
          "solution": {
            "es": "Verdadero: los datos primarios los recoge el investigador para su propio estudio, con instrumentos y definiciones que controla. Los secundarios proceden de fuentes ya existentes."
          },
          "explain": {
            "es": "Si respondiste «falso», conviene recordar el criterio: primario no significa mejor, sino recogido por quien investiga. La ventaja es el control sobre el diseño; la desventaja, el coste. Los secundarios son más baratos y suelen tener definiciones que no se pueden cambiar."
          },
          "xp": 10
        }
      ]
    },
    {
      "id": "A1-L5",
      "slug": "hoja-de-datos-limpia",
      "minutes": 10,
      "title": {
        "es": "Hoja de datos limpia",
        "en": "Tidy data"
      },
      "hook": {
        "es": "El 80 % del tiempo de un analista se va en limpiar datos. Una hoja bien estructurada ahorra la mitad.",
        "en": "80% of an analyst's time goes to cleaning data. A well-structured sheet saves half."
      },
      "theory": {
        "es": "**Datos ordenados (tidy)**: cada fila = una observación; cada columna = una variable; cada celda = un valor. Nada más.\n\n**Problemas típicos**: variables en columnas mezcladas, varias variables en una celda (\"Madrid, 28°C\"), duplicados, valores faltantes codificados como 0 o -1, unidades mezcladas.\n\n**Regla**: un dataset ordenado permite agrupar, filtrar y calcular sin transformaciones extra.",
        "en": "**Tidy data**: each row = one observation; each column = one variable; each cell = one value. Nothing else.\n\n**Typical problems**: mixed columns, multiple variables in one cell (\"Madrid, 28°C\"), duplicates, missing values coded as 0 or -1, mixed units.\n\n**Rule**: tidy data lets you group, filter and compute without extra transformations."
      },
      "formulas": [],
      "example": {
        "es": "Mal: una columna 'ciudad_temperatura' con 'Madrid_28'. Bien: dos columnas 'ciudad' y 'temperatura'.",
        "en": "Bad: a 'city_temperature' column with 'Madrid_28'. Good: two columns 'city' and 'temperature'."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "En datos ordenados, cada fila es...",
            "en": "In tidy data, each row is..."
          },
          "answer": 0,
          "hint": {
            "es": "Una observación.",
            "en": "One observation."
          },
          "solution": {
            "es": "Una observación (caso).",
            "en": "One observation (case)."
          },
          "choices": [
            {
              "es": "una observación",
              "en": "una observación"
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
            "es": "En datos ordenados, cada columna es...",
            "en": "In tidy data, each column is..."
          },
          "answer": 0,
          "hint": {
            "es": "Una variable.",
            "en": "One variable."
          },
          "solution": {
            "es": "Una variable.",
            "en": "One variable."
          },
          "choices": [
            {
              "es": "una variable",
              "en": "una variable"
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
            "es": "Codificar un valor faltante como 0 es...",
            "en": "Coding a missing value as 0 is..."
          },
          "answer": 0,
          "hint": {
            "es": "0 es un valor real.",
            "en": "0 is a real value."
          },
          "solution": {
            "es": "Un error: 0 parece un dato real.",
            "en": "An error: 0 looks like real data."
          },
          "choices": [
            {
              "es": "un error",
              "en": "un error"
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
          "es": "**Error común:** pensar que 'más columnas' = más información. A veces una columna con texto mezclado esconde 3 variables; hay que separarlas.",
          "en": "**Common mistake:** thinking 'more columns' = more info. Sometimes one mixed-text column hides 3 variables; split them."
        }
      ],
      "exercises": [
        {
          "id": "A1-L5-E1",
          "type": "short",
          "prompt": {
            "es": "En datos ordenados, cada celda contiene:",
            "en": "In tidy data, each cell contains:"
          },
          "answers": [
            "un solo valor",
            "un valor",
            "solo un valor"
          ],
          "hint": {
            "es": "Si hay dos datos en una celda, algo se ha mezclado."
          },
          "solution": {
            "es": "En datos ordenados, cada celda contiene un solo valor. Esa regla permite que cada columna sea una variable y cada fila una observación, y es la condición para poder agrupar, filtrar y calcular sin ambigüedad."
          },
          "explain": {
            "es": "Si respondiste «varias variables», has descrito una hoja de cálculo desordenada. Cuando una celda mezcla dos datos, el software no puede interpretarla como número ni como categoría. La disciplina de un valor por celda parece formal, pero evita la mayor parte de los errores de análisis."
          },
          "xp": 10
        },
        {
          "id": "A1-L5-E2",
          "type": "truefalse",
          "prompt": {
            "es": "Codificar los faltantes como 0 es buena práctica.",
            "en": "Coding missing values as 0 is good practice."
          },
          "answer": false,
          "hint": {
            "es": "Piensa qué ocurre al calcular una media con ese valor."
          },
          "solution": {
            "es": "Falso: codificar los faltantes como cero es mala práctica porque cero es un valor posible y arrastra la media hacia abajo. Los faltantes deben marcarse como ausentes y tratarse explícitamente."
          },
          "explain": {
            "es": "Si respondiste «verdadero», has convertido una ausencia en un dato. Un peso de cero kilos o una temperatura de cero grados son valores reales, y confundirlos con «no medido» distorsiona todos los resúmenes. Lo correcto es usar un código de ausencia y declarar su tratamiento."
          },
          "xp": 10
        },
        {
          "id": "A1-L5-E3",
          "type": "short",
          "prompt": {
            "es": "'ciudad,temperatura' en una sola columna viola:",
            "en": "'city,temperature' in one column violates:"
          },
          "answers": [
            "un valor por celda",
            "un solo valor por celda",
            "un valor"
          ],
          "hint": {
            "es": "Dos datos conviven en el mismo campo."
          },
          "solution": {
            "es": "La columna «ciudad,temperatura» viola la regla de un valor por celda, porque mezcla dos variables en un mismo campo. Separarlas en dos columnas permite analizarlas y evita errores de interpretación."
          },
          "explain": {
            "es": "Si respondiste «una columna = una variable», estás cerca: la regla violada es la que exige un valor por celda, y de ella se deriva que cada columna contenga una sola variable. Al separar los datos, ambas condiciones se cumplen y el análisis se vuelve posible."
          },
          "xp": 10
        },
        {
          "id": "A1-L5-E4",
          "type": "truefalse",
          "prompt": {
            "es": "Datos ordenados facilitan agrupar y filtrar.",
            "en": "Tidy data makes grouping and filtering easier."
          },
          "answer": true,
          "hint": {
            "es": "Piensa en cómo se selecciona una columna para filtrar."
          },
          "solution": {
            "es": "Verdadero: los datos ordenados facilitan agrupar y filtrar porque cada columna tiene una sola variable y un tipo homogéneo. Esa estructura permite operar sin conversiones manuales."
          },
          "explain": {
            "es": "Si respondiste «falso», conviene imaginar el caso contrario: una columna con texto y números mezclados obliga a limpiar antes de cualquier operación. La estructura ordenada no es estética, es la condición práctica para que las herramientas funcionen. Ordenar no es un lujo: es lo que permite que una herramienta entienda los datos sin instrucciones adicionales."
          },
          "xp": 10
        },
        {
          "id": "A1-L5-E5",
          "type": "mcq",
          "prompt": {
            "es": "El 80 % del tiempo de un analista se va en:",
            "en": "80% of an analyst's time goes to:"
          },
          "choices": [
            {
              "es": "Modelar",
              "en": "Modeling"
            },
            {
              "es": "Limpiar datos",
              "en": "Cleaning data"
            },
            {
              "es": "Presentar",
              "en": "Presenting"
            },
            {
              "es": "Programar",
              "en": "Coding"
            }
          ],
          "answer": 1,
          "hint": {
            "es": "La mayor parte del trabajo ocurre antes del análisis."
          },
          "solution": {
            "es": "La limpieza de datos consume la mayor parte del tiempo de un analista, muy por encima del modelado o la presentación. Detectar duplicados, unificar formatos y tratar faltantes es trabajo previo imprescindible."
          },
          "explain": {
            "es": "Si respondiste «modelar», has idealizado el oficio. En la práctica, los datos llegan incompletos y con definiciones inconsistentes, y sin limpieza cualquier modelo produce resultados engañosos. Reconocerlo ayuda a planificar el tiempo real de un proyecto. Planificar ese trabajo previo evita prometer plazos que la calidad del dato no permite cumplir."
          },
          "xp": 10
        }
      ]
    },
    {
      "id": "A1-L6",
      "slug": "representatividad",
      "minutes": 10,
      "title": {
        "es": "Representatividad",
        "en": "Representativeness"
      },
      "hook": {
        "es": "Una muestra puede ser enorme y estar mal. 10 000 encuestados en Twitter no representan al país.",
        "en": "A sample can be huge and still wrong. 10,000 Twitter respondents don't represent the country."
      },
      "theory": {
        "es": "**Representativa** = la muestra reproduce las proporciones de la población en las variables clave.\n\n**Muestreo aleatorio simple (MAS)**: cada individuo tiene la misma probabilidad de ser elegido. Es la base.\n\n**Muestreo estratificado**: divide la población en estratos (edad, región) y muestrea dentro de cada uno. Mejora la precisión.\n\n**Muestreo por conglomerados**: elige grupos (colegios, barrios) y mide a todos dentro. Más barato.\n\n**Muestreo sistemático**: cada k-ésimo (cada 10º de una lista). Cuidado con patrones periódicos.",
        "en": "**Representative** = the sample reproduces population proportions on key variables.\n\n**Simple random sampling (SRS)**: each individual has equal chance. The base.\n\n**Stratified sampling**: split population into strata (age, region) and sample within each. Improves precision.\n\n**Cluster sampling**: pick groups (schools, neighborhoods) and measure everyone inside. Cheaper.\n\n**Systematic sampling**: every k-th (every 10th in a list). Beware of periodic patterns."
      },
      "formulas": [],
      "example": {
        "es": "Para estimar la intención de voto, un muestreo estratificado por edad y región da mejor precisión que uno simple del mismo tamaño.",
        "en": "To estimate voting intention, stratified sampling by age and region gives better precision than simple random of the same size."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Muestreo donde cada individuo tiene igual probabilidad:",
            "en": "Sampling where each individual has equal probability:"
          },
          "answer": 0,
          "hint": {
            "es": "MAS.",
            "en": "SRS."
          },
          "solution": {
            "es": "Muestreo aleatorio simple.",
            "en": "Simple random sampling."
          },
          "choices": [
            {
              "es": "aleatorio simple",
              "en": "aleatorio simple"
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
            "es": "Dividir la población en estratos y muestrear dentro es:",
            "en": "Splitting population into strata and sampling within is:"
          },
          "answer": 0,
          "hint": {
            "es": "Estratificado.",
            "en": "Stratified."
          },
          "solution": {
            "es": "Muestreo estratificado.",
            "en": "Stratified sampling."
          },
          "choices": [
            {
              "es": "estratificado",
              "en": "estratificado"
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
            "es": "Muestrear cada k-ésimo de una lista es:",
            "en": "Sampling every k-th from a list is:"
          },
          "answer": 0,
          "hint": {
            "es": "Sistemático.",
            "en": "Systematic."
          },
          "solution": {
            "es": "Muestreo sistemático.",
            "en": "Systematic sampling."
          },
          "choices": [
            {
              "es": "sistemático",
              "en": "sistemático"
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
          "es": "**Error común:** confundir estratificado con conglomerados. Estratificado muestrea *dentro de todos* los estratos; conglomerados muestrea *solo algunos* grupos enteros.",
          "en": "**Common mistake:** confusing stratified with cluster. Stratified samples *within all* strata; cluster samples *only some* whole groups."
        }
      ],
      "exercises": [
        {
          "id": "A1-L6-E1",
          "type": "short",
          "prompt": {
            "es": "El muestreo aleatorio simple garantiza:",
            "en": "Simple random sampling guarantees:"
          },
          "answers": [
            "igual probabilidad",
            "igual probabilidad para cada individuo",
            "la misma probabilidad"
          ],
          "hint": {
            "es": "No promete representación perfecta: define cómo se elige."
          },
          "solution": {
            "es": "El muestreo aleatorio simple garantiza que cada individuo tenga la misma probabilidad de ser elegido, no que la muestra sea perfectamente representativa. La representatividad es probable, no segura."
          },
          "explain": {
            "es": "Si respondiste «representatividad perfecta», has convertido una garantía probabilística en una certeza. Incluso con sorteo, una muestra concreta puede desviarse por azar. Lo que el método asegura es el procedimiento, y de él se derivan los márgenes de error conocidos."
          },
          "xp": 10
        },
        {
          "id": "A1-L6-E2",
          "type": "short",
          "prompt": {
            "es": "Para mejorar precisión por subgrupos, usa:",
            "en": "To improve precision by subgroups, use:"
          },
          "answers": [
            "estratificado",
            "muestreo estratificado"
          ],
          "hint": {
            "es": "Divide la población en grupos homogéneos y muestrea en cada uno."
          },
          "solution": {
            "es": "Para mejorar la precisión por subgrupos conviene el muestreo estratificado, que divide la población en estratos y toma muestra de cada uno. Así se garantiza representación de todos los grupos relevantes."
          },
          "explain": {
            "es": "Si respondiste «conglomerados», has elegido la opción que abarata el trabajo de campo, no la que mejora la precisión. El estratificado exige conocer los estratos y muestrear dentro de todos; su ventaja es que reduce la variabilidad cuando los grupos difieren entre sí."
          },
          "xp": 10
        },
        {
          "id": "A1-L6-E3",
          "type": "truefalse",
          "prompt": {
            "es": "Un muestreo por conglomerados es más barato que uno simple del mismo tamaño.",
            "en": "Cluster sampling is cheaper than simple random of the same size."
          },
          "answer": true,
          "hint": {
            "es": "Piensa en el coste de desplazarse frente a medir unidades dispersas."
          },
          "solution": {
            "es": "Verdadero: el muestreo por conglomerados suele ser más barato porque concentra el trabajo de campo en grupos enteros, aunque pierde precisión por la correlación dentro del grupo."
          },
          "explain": {
            "es": "Si respondiste «falso», has ignorado el coste logístico. Visitar veinte barrios y medir a todos sus habitantes es más barato que localizar a la misma cantidad de personas dispersas. El precio estadístico es el efecto de diseño, que aumenta el error estándar."
          },
          "xp": 10
        },
        {
          "id": "A1-L6-E4",
          "type": "mcq",
          "prompt": {
            "es": "El muestreo sistemático puede fallar si la lista tiene:",
            "en": "Systematic sampling can fail if the list has:"
          },
          "choices": [
            {
              "es": "Nombres ordenados alfabéticamente",
              "en": "Alphabetical names"
            },
            {
              "es": "Un patrón periódico",
              "en": "A periodic pattern"
            },
            {
              "es": "Números",
              "en": "Numbers"
            },
            {
              "es": "Fechas",
              "en": "Dates"
            }
          ],
          "answer": 1,
          "hint": {
            "es": "Si el intervalo coincide con un ciclo de la lista, la muestra se sesga."
          },
          "solution": {
            "es": "El muestreo sistemático puede fallar si la lista tiene un patrón periódico, porque el intervalo de selección puede coincidir con el ciclo y elegir siempre el mismo tipo de unidad. Ordenar al azar evita ese problema."
          },
          "explain": {
            "es": "Si respondiste «nombres ordenados alfabéticamente», el orden alfabético no genera periodicidad relevante. El riesgo aparece cuando la lista sigue un ciclo, como turnos que se repiten cada tres filas. En ese caso, el sistema selecciona siempre el mismo turno. Reordenar la lista al azar o cambiar el intervalo son las dos soluciones habituales a ese problema."
          },
          "xp": 10
        },
        {
          "id": "A1-L6-E5",
          "type": "truefalse",
          "prompt": {
            "es": "Una muestra de 10 000 mal elegida puede ser menos representativa que una de 500 bien elegida.",
            "en": "A poorly chosen 10,000 sample can be less representative than a well-chosen 500."
          },
          "answer": true,
          "hint": {
            "es": "Compara un sesgo sistemático con un error aleatorio."
          },
          "solution": {
            "es": "Verdadero: una muestra de 10 000 mal elegida puede ser menos representativa que una de 500 bien elegida, porque el sesgo no se corrige con tamaño. La segunda tiene margen de error; la primera, un sesgo que no desaparece."
          },
          "explain": {
            "es": "Si respondiste «falso», has confiado en el volumen. El tamaño reduce la variabilidad aleatoria, pero un sesgo de selección persiste y se reproduce con más precisión al crecer la muestra. Por eso la calidad del procedimiento manda sobre la cantidad de casos."
          },
          "xp": 10
        }
      ]
    }
  ]
};
