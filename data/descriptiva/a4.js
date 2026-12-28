export default {
  "id": "A4",
  "slug": "dispersion",
  "title": {
    "es": "A4 — Dispersión",
    "en": "A4 — Dispersion"
  },
  "summary": {
    "es": "Rango, IQR, varianza, desviación estándar y coeficiente de variación.",
    "en": "Range, IQR, variance, standard deviation and coefficient of variation."
  },
  "lessons": [
    {
      "id": "A4-L1",
      "slug": "rango-e-iqr",
      "minutes": 10,
      "title": {
        "es": "Rango e IQR",
        "en": "Range and IQR"
      },
      "hook": {
        "es": "La media te dice dónde están los datos; la dispersión te dice cuán esparcidos están.",
        "en": "The mean tells you where data are; dispersion tells you how spread out."
      },
      "theory": {
        "es": "**Rango**: $R = \\max - \\min$. Simple pero sensible a outliers.\n**IQR (rango intercuartílico)**: $IQR = Q_3 - Q_1$. Robusto (ignora el 25 % extremo de cada lado).\n\n**Regla de Tukey para outliers**: un valor es atípico si está por debajo de $Q_1 - 1,5\\cdot IQR$ o por encima de $Q_3 + 1,5\\cdot IQR$.",
        "en": "**Range**: $R = \\max - \\min$. Simple but sensitive to outliers.\n**IQR (interquartile range)**: $IQR = Q_3 - Q_1$. Robust (ignores extreme 25% on each side).\n\n**Tukey's rule for outliers**: a value is an outlier if below $Q_1 - 1.5\\cdot IQR$ or above $Q_3 + 1.5\\cdot IQR$."
      },
      "formulas": [
        {
          "latex": "$IQR = Q_3 - Q_1$",
          "name": {
            "es": "Rango intercuartílico",
            "en": "Interquartile range"
          }
        },
        {
          "latex": "$Q_1-1,5\\cdot IQR \\; ; \\; Q_3+1,5\\cdot IQR$",
          "name": {
            "es": "Límites de Tukey",
            "en": "Tukey fences"
          }
        }
      ],
      "example": {
        "es": "Datos: 1,2,3,4,100 (mitades excluyentes): rango = 99; Q1 = 1,5, Q3 = 52, IQR = 50,5. Con Tukey (límites −74,25 y 127,75) el 100 no se marca con solo cinco datos; con 1..9 y 100, Q1 = 3, Q3 = 8, IQR = 5 y límite superior 15,5: el 100 sí es atípico.",
        "en": "Data: 1,2,3,4,100 (exclusive halves): range = 99; Q1 = 1.5, Q3 = 52, IQR = 50.5. With Tukey (limits −74.25 and 127.75) the 100 is not flagged with only five points; with 1..9 and 100, Q1 = 3, Q3 = 8, IQR = 5 and upper limit 15.5: the 100 is an outlier."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Rango de 5, 9, 12.",
            "en": "Range of 5, 9, 12."
          },
          "answer": 1,
          "tol": 0.01,
          "hint": {
            "es": "12-5.",
            "en": "12-5."
          },
          "solution": {
            "es": "7.",
            "en": "7."
          },
          "choices": [
            {
              "es": "14",
              "en": "14"
            },
            {
              "es": "7",
              "en": "7"
            },
            {
              "es": "6",
              "en": "6"
            },
            {
              "es": "8",
              "en": "8"
            }
          ]
        },
        {
          "prompt": {
            "es": "Q1=4, Q3=10: IQR.",
            "en": "Q1=4, Q3=10: IQR."
          },
          "answer": 2,
          "tol": 0.01,
          "hint": {
            "es": "10-4.",
            "en": "10-4."
          },
          "solution": {
            "es": "6.",
            "en": "6."
          },
          "choices": [
            {
              "es": "7",
              "en": "7"
            },
            {
              "es": "5",
              "en": "5"
            },
            {
              "es": "6",
              "en": "6"
            },
            {
              "es": "12",
              "en": "12"
            }
          ]
        },
        {
          "prompt": {
            "es": "Con IQR=4, límite superior de Tukey es Q3 + ?",
            "en": "With IQR=4, Tukey upper fence is Q3 + ?"
          },
          "answer": 3,
          "tol": 0.01,
          "hint": {
            "es": "1,5 × 4.",
            "en": "1.5 × 4."
          },
          "solution": {
            "es": "6.",
            "en": "6."
          },
          "choices": [
            {
              "es": "5",
              "en": "5"
            },
            {
              "es": "7",
              "en": "7"
            },
            {
              "es": "12",
              "en": "12"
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
          "es": "**Error común:** usar el rango como única medida de dispersión. Un solo outlier lo destruye.",
          "en": "**Common mistake:** using range as the only spread measure. A single outlier destroys it."
        }
      ],
      "exercises": [
        {
          "id": "A4-L1-E1",
          "type": "numeric",
          "prompt": {
            "es": "Rango de 3, 8, 15.",
            "en": "Range of 3, 8, 15."
          },
          "answer": 12,
          "tol": 0.01,
          "hint": {
            "es": "Resta el menor valor al mayor."
          },
          "solution": {
            "es": "El máximo es 15 y el mínimo 3, así que el rango es 12. Es la medida de dispersión más simple y también la más sensible a los extremos."
          },
          "explain": {
            "es": "Si respondiste 8 o 5, has restado valores intermedios. El rango usa solo los dos extremos: máximo menos mínimo. Por eso dos conjuntos con el mismo rango pueden tener dispersiones muy distintas, y por eso conviene acompañarlo de otras medidas."
          },
          "xp": 10
        },
        {
          "id": "A4-L1-E2",
          "type": "numeric",
          "prompt": {
            "es": "Q1=2, Q3=8: IQR.",
            "en": "Q1=2, Q3=8: IQR."
          },
          "answer": 6,
          "tol": 0.01,
          "hint": {
            "es": "Resta el primer cuartil al tercero."
          },
          "solution": {
            "es": "El rango intercuartílico es 8 menos 2, es decir, 6. Contiene el 50 % central de los datos y por eso no se ve afectado por los valores extremos."
          },
          "explain": {
            "es": "Si respondiste 10, has sumado en lugar de restar. El IQR mide la anchura del bloque central: desde el cuartil uno hasta el tres. Su utilidad es que ignora las colas, y esa propiedad lo hace robusto frente a outliers."
          },
          "xp": 10
        },
        {
          "id": "A4-L1-E3",
          "type": "numeric",
          "prompt": {
            "es": "IQR=5, Q3=12: límite superior de Tukey.",
            "en": "IQR=5, Q3=12: Tukey upper fence."
          },
          "answer": 19.5,
          "tol": 0.01,
          "hint": {
            "es": "Suma al tercer cuartil una vez y media el IQR."
          },
          "solution": {
            "es": "El límite es 12 más 1,5 por 5, es decir, 12 más 7,5, que da 19,5. Los valores por encima de esa valla se consideran candidatos a atípicos."
          },
          "explain": {
            "es": "Si respondiste 14,5, sumaste solo medio IQR. La regla de Tukey usa 1,5 veces el rango intercuartílico por encima del tercer cuartil y por debajo del primero. Es una convención, no una prueba: señala candidatos que conviene revisar. Conviene dibujar el diagrama de caja para ver esos candidatos en su contexto."
          },
          "xp": 10
        },
        {
          "id": "A4-L1-E4",
          "type": "truefalse",
          "prompt": {
            "es": "El IQR es robusto a outliers.",
            "en": "IQR is robust to outliers."
          },
          "answer": true,
          "hint": {
            "es": "Piensa qué parte de los datos usa el IQR."
          },
          "solution": {
            "es": "Verdadero: el IQR es robusto a los outliers porque se calcula con los cuartiles y no con los extremos. Mover un valor muy alto apenas cambia los cuartiles."
          },
          "explain": {
            "es": "Si respondiste «falso», conviene compararlo con el rango. El rango depende solo del máximo y del mínimo, así que un dato extremo lo dispara. El IQR mira el centro de la distribución y por eso resiste mejor esos valores. Es la medida preferida cuando la distribución tiene colas o valores extremos."
          },
          "xp": 10
        },
        {
          "id": "A4-L1-E5",
          "type": "short",
          "prompt": {
            "es": "El rango es sensible a:",
            "en": "Range is sensitive to:"
          },
          "answers": [
            "los outliers",
            "outliers",
            "valores atipicos",
            "los valores atipicos"
          ],
          "hint": {
            "es": "Su cálculo depende solo de los dos valores extremos."
          },
          "solution": {
            "es": "El rango es sensible a los valores atípicos porque se calcula con el máximo y el mínimo: basta un dato extremo para que cambie por completo."
          },
          "explain": {
            "es": "Si respondiste «la mediana», has elegido una medida robusta por definición. El rango no usa el centro sino los extremos, de modo que cualquier valor alejado lo altera. Esa fragilidad explica por qué se reporta junto al IQR y no en solitario."
          },
          "xp": 10
        }
      ]
    },
    {
      "id": "A4-L2",
      "slug": "varianza-y-desviacion",
      "minutes": 12,
      "title": {
        "es": "Varianza y desviación estándar",
        "en": "Variance and standard deviation"
      },
      "hook": {
        "es": "La desviación estándar es la 'distancia típica' a la media. Si es 0, todos los datos son iguales.",
        "en": "Standard deviation is the 'typical distance' to the mean. If it's 0, all data are equal."
      },
      "theory": {
        "es": "**Varianza poblacional**: $\\sigma^2 = \\frac{1}{N}\\sum (x_i-\\mu)^2$.\n**Varianza muestral**: $s^2 = \\frac{1}{n-1}\\sum (x_i-\\bar x)^2$ (divisor $n-1$ = corrección de Bessel).\n**Desviación estándar**: $s = \\sqrt{s^2}$ (mismas unidades que los datos).\n\nLa desviación estándar es la raíz de la varianza para volver a las unidades originales.",
        "en": "**Population variance**: $\\sigma^2 = \\frac{1}{N}\\sum (x_i-\\mu)^2$.\n**Sample variance**: $s^2 = \\frac{1}{n-1}\\sum (x_i-\\bar x)^2$ (divisor $n-1$ = Bessel correction).\n**Standard deviation**: $s = \\sqrt{s^2}$ (same units as data).\n\nStandard deviation is the square root of variance to return to original units."
      },
      "formulas": [
        {
          "latex": "$s^2 = \\frac{\\sum (x_i-\\bar x)^2}{n-1}$",
          "name": {
            "es": "Varianza muestral",
            "en": "Sample variance"
          }
        },
        {
          "latex": "$s = \\sqrt{s^2}$",
          "name": {
            "es": "Desviación estándar",
            "en": "Standard deviation"
          }
        }
      ],
      "example": {
        "es": "Datos: 2, 4, 6. Media = 4. Desviaciones: -2, 0, 2. Cuadrados: 4, 0, 4. Suma = 8. Varianza muestral = 8/(3-1) = 4. Desviación = √4 = 2.",
        "en": "Data: 2, 4, 6. Mean = 4. Deviations: -2, 0, 2. Squares: 4, 0, 4. Sum = 8. Sample variance = 8/(3-1) = 4. SD = √4 = 2."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Varianza muestral de 2, 4, 6.",
            "en": "Sample variance of 2, 4, 6."
          },
          "answer": 1,
          "tol": 0.01,
          "hint": {
            "es": "Σ(x-x̄)²/(n-1).",
            "en": "Σ(x-x̄)²/(n-1)."
          },
          "solution": {
            "es": "8/2 = 4.",
            "en": "8/2 = 4."
          },
          "choices": [
            {
              "es": "8",
              "en": "8"
            },
            {
              "es": "4",
              "en": "4"
            },
            {
              "es": "5",
              "en": "5"
            },
            {
              "es": "3",
              "en": "3"
            }
          ]
        },
        {
          "prompt": {
            "es": "Desviación estándar si la varianza es 9.",
            "en": "SD if variance is 9."
          },
          "answer": 3,
          "tol": 0.01,
          "hint": {
            "es": "√9.",
            "en": "√9."
          },
          "solution": {
            "es": "3.",
            "en": "3."
          },
          "choices": [
            {
              "es": "2",
              "en": "2"
            },
            {
              "es": "6",
              "en": "6"
            },
            {
              "es": "4",
              "en": "4"
            },
            {
              "es": "3",
              "en": "3"
            }
          ]
        },
        {
          "prompt": {
            "es": "¿Por qué n-1 en la varianza muestral?",
            "en": "Why n-1 in sample variance?"
          },
          "answer": 0,
          "hint": {
            "es": "Corrección de Bessel.",
            "en": "Bessel correction."
          },
          "solution": {
            "es": "Corrección de Bessel: reduce el sesgo.",
            "en": "Bessel correction: reduces bias."
          },
          "choices": [
            {
              "es": "bessel",
              "en": "bessel"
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
          "es": "**Error común:** usar $n$ en vez de $n-1$ para muestras. Con $n$ la varianza queda sesgada (subestima). En población se usa $N$.",
          "en": "**Common mistake:** using $n$ instead of $n-1$ for samples. With $n$ variance is biased (underestimates). For population use $N$."
        }
      ],
      "exercises": [
        {
          "id": "A4-L2-E1",
          "type": "numeric",
          "prompt": {
            "es": "Varianza muestral de 1, 3, 5.",
            "en": "Sample variance of 1, 3, 5."
          },
          "answer": 4,
          "tol": 0.01,
          "hint": {
            "es": "Calcula la media, resta, eleva al cuadrado y divide entre n menos uno."
          },
          "solution": {
            "es": "La media es 3; las desviaciones son menos 2, 0 y 2; sus cuadrados suman 8. Dividido entre 2 (n menos uno) da 4, que es la varianza muestral."
          },
          "explain": {
            "es": "Si dividiste entre 3, has calculado la varianza poblacional. Con una muestra, el divisor es n menos uno para corregir el sesgo que introduce estimar la media con los mismos datos. La diferencia importa con muestras pequeñas y se vuelve despreciable con muchas observaciones."
          },
          "xp": 10
        },
        {
          "id": "A4-L2-E2",
          "type": "numeric",
          "prompt": {
            "es": "Desviación estándar si la varianza es 16.",
            "en": "SD if variance is 16."
          },
          "answer": 4,
          "tol": 0.01,
          "hint": {
            "es": "La desviación es la raíz cuadrada de la varianza."
          },
          "solution": {
            "es": "La raíz cuadrada de 16 es 4, así que la desviación estándar es 4. Esa cifra vuelve a la escala original de los datos."
          },
          "explain": {
            "es": "Si respondiste 256, has elevado al cuadrado en lugar de extraer la raíz. La varianza está en unidades al cuadrado y la desviación la devuelve a las unidades originales. Por eso la desviación es más fácil de interpretar y se reporta junto a la media."
          },
          "xp": 10
        },
        {
          "id": "A4-L2-E3",
          "type": "short",
          "prompt": {
            "es": "La desviación estándar tiene:",
            "en": "Standard deviation has:"
          },
          "answers": [
            "las mismas unidades que los datos",
            "mismas unidades",
            "las mismas unidades"
          ],
          "hint": {
            "es": "Es la raíz de una cantidad con unidades al cuadrado."
          },
          "solution": {
            "es": "La desviación estándar tiene las mismas unidades que los datos, porque es la raíz cuadrada de la varianza. Esa propiedad permite compararla directamente con la media."
          },
          "explain": {
            "es": "Si respondiste «unidades al cuadrado», has descrito la varianza. Elevar al cuadrado es un paso intermedio que facilita los cálculos, pero deja la medida en una escala que no se puede comparar con los datos. La raíz deshace ese cambio y devuelve la interpretación."
          },
          "xp": 10
        },
        {
          "id": "A4-L2-E4",
          "type": "truefalse",
          "prompt": {
            "es": "Para muestras se divide entre n-1.",
            "en": "For samples divide by n-1."
          },
          "answer": true,
          "hint": {
            "es": "Piensa en la corrección de Bessel."
          },
          "solution": {
            "es": "Verdadero: en una muestra se divide entre n menos uno para obtener un estimador insesgado de la varianza poblacional. El divisor n produciría una subestimación sistemática."
          },
          "explain": {
            "es": "Si respondiste «falso», conviene recordar que la media muestral se calcula con los mismos datos, así que las desviaciones respecto a ella son algo menores que respecto a la media real. Dividir entre n menos uno compensa esa reducción y elimina el sesgo."
          },
          "xp": 10
        },
        {
          "id": "A4-L2-E5",
          "type": "numeric",
          "prompt": {
            "es": "Varianza muestral de 10, 10, 10.",
            "en": "Sample variance of 10, 10, 10."
          },
          "answer": 0,
          "tol": 0.01,
          "hint": {
            "es": "Si todos los valores coinciden, no hay desviación."
          },
          "solution": {
            "es": "La varianza es 0 porque todas las observaciones son iguales a la media y no hay desviaciones. Una dispersión nula indica ausencia total de variabilidad."
          },
          "explain": {
            "es": "Si dudaste, comprueba las desviaciones: 10 menos 10 es cero en los tres casos. Al elevar al cuadrado y sumar, el total es cero, y cero dividido entre cualquier divisor sigue siendo cero. Es el único caso en que la varianza se anula."
          },
          "xp": 10
        }
      ]
    },
    {
      "id": "A4-L3",
      "slug": "coeficiente-de-variacion",
      "minutes": 10,
      "title": {
        "es": "Coeficiente de variación",
        "en": "Coefficient of variation"
      },
      "hook": {
        "es": "¿Qué es más variable: la altura (sd=5 cm) o el peso (sd=8 kg)? No se puede comparar directamente. El CV sí.",
        "en": "What's more variable: height (sd=5 cm) or weight (sd=8 kg)? Can't compare directly. CV can."
      },
      "theory": {
        "es": "**Coeficiente de variación**: $CV = \\frac{s}{\\bar x}$ (a veces ×100 para %). Adimensional: permite comparar dispersión entre variables con distintas unidades o medias.\n\n$CV$ alto → más variabilidad relativa. $CV$ bajo → más homogéneo.\n\nÚtil para comparar, por ejemplo, la variabilidad del precio de dos productos.",
        "en": "**Coefficient of variation**: $CV = \\frac{s}{\\bar x}$ (sometimes ×100 for %). Dimensionless: lets you compare spread across variables with different units or means.\n\nHigh $CV$ → more relative variability. Low $CV$ → more homogeneous.\n\nUseful to compare, e.g., price variability of two products."
      },
      "formulas": [
        {
          "latex": "$CV = \\frac{s}{\\bar x}$",
          "name": {
            "es": "Coeficiente de variación",
            "en": "Coefficient of variation"
          }
        }
      ],
      "example": {
        "es": "Altura: media 170 cm, sd 5 cm → CV = 5/170 = 0,029 (2,9 %). Peso: media 70 kg, sd 8 kg → CV = 8/70 = 0,114 (11,4 %). El peso es relativamente más variable.",
        "en": "Height: mean 170 cm, sd 5 cm → CV = 5/170 = 0.029 (2.9%). Weight: mean 70 kg, sd 8 kg → CV = 8/70 = 0.114 (11.4%). Weight is relatively more variable."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "CV si s=4 y media=20.",
            "en": "CV if s=4 and mean=20."
          },
          "answer": 3,
          "tol": 0.001,
          "hint": {
            "es": "4/20.",
            "en": "4/20."
          },
          "solution": {
            "es": "0,20.",
            "en": "0.20."
          },
          "choices": [
            {
              "es": "-0.8",
              "en": "-0.8"
            },
            {
              "es": "0.4",
              "en": "0.4"
            },
            {
              "es": "1.2",
              "en": "1.2"
            },
            {
              "es": "0.2",
              "en": "0.2"
            }
          ]
        },
        {
          "prompt": {
            "es": "CV es adimensional: verdadero o falso.",
            "en": "CV is dimensionless: true or false."
          },
          "answer": 0,
          "hint": {
            "es": "Sí.",
            "en": "Yes."
          },
          "solution": {
            "es": "Verdadero.",
            "en": "True."
          },
          "choices": [
            {
              "es": "verdadero",
              "en": "verdadero"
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
            "es": "Si CV es alto, la variable es...",
            "en": "If CV is high, the variable is..."
          },
          "answer": 0,
          "hint": {
            "es": "Más variabilidad relativa.",
            "en": "More relative variability."
          },
          "solution": {
            "es": "Más variable relativamente.",
            "en": "More relatively variable."
          },
          "choices": [
            {
              "es": "más variable",
              "en": "más variable"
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
          "es": "**Error común:** comparar desviaciones estándar de variables con unidades distintas o medias muy diferentes. Usa el CV.",
          "en": "**Common mistake:** comparing standard deviations of variables with different units or very different means. Use CV."
        }
      ],
      "exercises": [
        {
          "id": "A4-L3-E1",
          "type": "numeric",
          "prompt": {
            "es": "Coeficiente de variación (en tanto por uno, no en %): s=6, media=30.",
            "en": "CV: s=6, mean=30."
          },
          "answer": 0.2,
          "tol": 0.001,
          "hint": {
            "es": "Divide la desviación entre la media."
          },
          "solution": {
            "es": "6 entre 30 es 0,20, así que el coeficiente de variación es 0,20, equivalente al 20 %. Es una medida relativa y no tiene unidades."
          },
          "explain": {
            "es": "Si respondiste 5, has restado en lugar de dividir. El CV es un cociente: expresa la desviación como fracción de la media. Al no tener unidades, permite comparar la variabilidad de variables medidas en escalas distintas, como peso y altura."
          },
          "xp": 10
        },
        {
          "id": "A4-L3-E2",
          "type": "numeric",
          "prompt": {
            "es": "CV en %: s=5, media=25.",
            "en": "CV in %: s=5, mean=25."
          },
          "answer": 20,
          "tol": 0.01,
          "hint": {
            "es": "Calcula el cociente y multiplica por cien."
          },
          "solution": {
            "es": "5 entre 25 es 0,20, y multiplicado por 100 da 20 %. El CV indica que la desviación equivale al 20 % de la media."
          },
          "explain": {
            "es": "Si respondiste 0,2, has dado el coeficiente en escala unitaria. Ambas formas son correctas si se declara la escala; el porcentaje se lee mejor en informes. Lo que no cambia es la interpretación: una quinta parte de la media. Declarar la escala evita comparar un coeficiente unitario con un porcentaje."
          },
          "xp": 10
        },
        {
          "id": "A4-L3-E3",
          "type": "truefalse",
          "prompt": {
            "es": "El CV permite comparar dispersión entre variables con distintas unidades.",
            "en": "CV lets you compare spread across variables with different units."
          },
          "answer": true,
          "hint": {
            "es": "Piensa qué ocurre con las unidades al dividir."
          },
          "solution": {
            "es": "Verdadero: el CV permite comparar dispersión entre variables con distintas unidades porque es adimensional. Al dividir dos magnitudes con la misma unidad, el resultado no tiene unidad."
          },
          "explain": {
            "es": "Si respondiste «falso», conviene ver un ejemplo: comparar la dispersión de pesos en kilos con la de alturas en centímetros es imposible con desviaciones, pero posible con CV. Esa propiedad lo hace útil, siempre que la media sea positiva y no cercana a cero."
          },
          "xp": 10
        },
        {
          "id": "A4-L3-E4",
          "type": "short",
          "prompt": {
            "es": "Un CV alto indica:",
            "en": "A high CV indicates:"
          },
          "answers": [
            "mas variabilidad relativa",
            "variabilidad relativa",
            "mayor variabilidad relativa"
          ],
          "hint": {
            "es": "El coeficiente compara la desviación con la media."
          },
          "solution": {
            "es": "Un CV alto indica más variabilidad relativa: la desviación es grande en proporción a la media. Eso sugiere un conjunto menos homogéneo en términos relativos."
          },
          "explain": {
            "es": "Si respondiste «homogeneidad», has invertido la lectura. Un CV bajo indica homogeneidad; uno alto, dispersión. Como es una medida relativa, un CV alto en una variable muy estable puede deberse a una media pequeña, así que conviene mirar también los valores absolutos."
          },
          "xp": 10
        },
        {
          "id": "A4-L3-E5",
          "type": "numeric",
          "prompt": {
            "es": "Si media=100 y CV=0,05, ¿sd?",
            "en": "If mean=100 and CV=0.05, sd?"
          },
          "answer": 5,
          "tol": 0.01,
          "hint": {
            "es": "Despeja la desviación de la fórmula del coeficiente."
          },
          "solution": {
            "es": "Si el CV es 0,05 y la media 100, la desviación es 5, porque el coeficiente es la desviación dividida entre la media. La variabilidad relativa es del 5 %."
          },
          "explain": {
            "es": "Si respondiste 2000, has multiplicado al revés. El CV se define como desviación entre media, así que para recuperar la desviación se multiplica el coeficiente por la media. Esa operación inversa sirve para traducir un indicador relativo a la escala original."
          },
          "xp": 10
        }
      ]
    },
    {
      "id": "A4-L4",
      "slug": "desviacion-absoluta-mediana",
      "minutes": 9,
      "title": {
        "es": "Desviación absoluta mediana (MAD",
        "en": "Median absolute deviation (MAD)"
      },
      "hook": {
        "es": "Si la desviación estándar es sensible a outliers, la MAD es su versión robusta.",
        "en": "If standard deviation is sensitive to outliers, MAD is its robust version."
      },
      "theory": {
        "es": "**MAD**: $MAD = \\text{mediana}(|x_i - \\tilde x|)$. Mide dispersión alrededor de la mediana usando desviaciones absolutas.\n\nRobusta: un outlier no la dispara. A veces se multiplica por 1,4826 para compararla con la desviación estándar (en distribuciones normales).",
        "en": "**MAD**: $MAD = \\text{median}(|x_i - \\tilde x|)$. Measures spread around the median using absolute deviations.\n\nRobust: an outlier doesn't spike it. Sometimes multiplied by 1.4826 to compare with standard deviation (in normal distributions)."
      },
      "formulas": [
        {
          "latex": "$MAD = \\text{mediana}(|x_i-\\tilde x|)$",
          "name": {
            "es": "MAD",
            "en": "MAD"
          }
        }
      ],
      "example": {
        "es": "Datos: 1, 2, 3, 4, 100. Mediana = 3. Desviaciones absolutas: 2,1,0,1,97. Mediana de {0,1,1,2,97} = 1. MAD = 1. La sd habría sido ~44.",
        "en": "Data: 1, 2, 3, 4, 100. Median = 3. Absolute deviations: 2,1,0,1,97. Median of {0,1,1,2,97} = 1. MAD = 1. SD would have been ~44."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Mediana de 2, 4, 6 es 4. Desviaciones absolutas:",
            "en": "Median of 2, 4, 6 is 4. Absolute deviations:"
          },
          "answer": 0,
          "hint": {
            "es": "|2-4|, |4-4|, |6-4|.",
            "en": "|2-4|, |4-4|, |6-4|."
          },
          "solution": {
            "es": "2, 0, 2.",
            "en": "2, 0, 2."
          },
          "choices": [
            {
              "es": "2,0,2",
              "en": "2,0,2"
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
            "es": "MAD de {2,0,2} es...",
            "en": "MAD of {2,0,2} is..."
          },
          "answer": 3,
          "tol": 0.01,
          "hint": {
            "es": "Mediana.",
            "en": "Median."
          },
          "solution": {
            "es": "2.",
            "en": "2."
          },
          "choices": [
            {
              "es": "3",
              "en": "3"
            },
            {
              "es": "4",
              "en": "4"
            },
            {
              "es": "1",
              "en": "1"
            },
            {
              "es": "2",
              "en": "2"
            }
          ]
        },
        {
          "prompt": {
            "es": "¿La MAD es robusta a outliers?",
            "en": "Is MAD robust to outliers?"
          },
          "answer": 0,
          "hint": {
            "es": "Sí.",
            "en": "Yes."
          },
          "solution": {
            "es": "Sí.",
            "en": "Yes."
          },
          "choices": [
            {
              "es": "sí",
              "en": "sí"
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
          "es": "**Error común:** usar solo la desviación estándar en datos con outliers. Reporta también MAD o IQR.",
          "en": "**Common mistake:** using only standard deviation on data with outliers. Also report MAD or IQR."
        }
      ],
      "exercises": [
        {
          "id": "A4-L4-E1",
          "type": "mcq",
          "prompt": {
            "es": "La MAD es robusta a:",
            "en": "MAD is robust to:"
          },
          "choices": [
            {
              "es": "Outliers",
              "en": "Outliers"
            },
            {
              "es": "La media",
              "en": "The mean"
            },
            {
              "es": "La moda",
              "en": "The mode"
            },
            {
              "es": "Nada",
              "en": "Nothing"
            }
          ],
          "answer": 0,
          "hint": {
            "es": "Piensa qué medida central usa como referencia."
          },
          "solution": {
            "es": "La MAD es robusta a los outliers porque se calcula alrededor de la mediana y usa desviaciones absolutas. Un valor extremo apenas la modifica."
          },
          "explain": {
            "es": "Has confundido la referencia con la propiedad. La MAD toma la mediana como centro y mide distancias absolutas, sin elevar al cuadrado. Esa combinación la hace resistente a valores alejados, a diferencia de la desviación estándar. La MAD se lee en las mismas unidades que los datos, como la desviación típica."
          },
          "xp": 10
        },
        {
          "id": "A4-L4-E2",
          "type": "truefalse",
          "prompt": {
            "es": "La MAD se calcula alrededor de la mediana.",
            "en": "MAD is computed around the median."
          },
          "answer": true,
          "hint": {
            "es": "Su nombre lo indica: desviación absoluta mediana."
          },
          "solution": {
            "es": "Verdadero: la MAD se calcula tomando la mediana de las desviaciones absolutas respecto a la mediana. Esa doble referencia a la mediana es lo que le da robustez."
          },
          "explain": {
            "es": "Si respondiste «falso», conviene revisar el procedimiento: primero se obtiene la mediana, luego se calculan las distancias de cada dato a esa mediana, y finalmente se toma la mediana de esas distancias. Cualquier paso intermedio con medias arruinaría la propiedad de robustez."
          },
          "xp": 10
        },
        {
          "id": "A4-L4-E3",
          "type": "short",
          "prompt": {
            "es": "La MAD usa desviaciones:",
            "en": "MAD uses deviations:"
          },
          "answers": [
            "absolutas",
            "desviaciones absolutas"
          ],
          "hint": {
            "es": "No se elevan al cuadrado ni se elevan a otra potencia."
          },
          "solution": {
            "es": "La MAD usa desviaciones absolutas, es decir, el valor de cada distancia sin signo. Por eso no amplifica los valores extremos como hace el cuadrado en la varianza."
          },
          "explain": {
            "es": "Si respondiste «al cuadrado», has descrito la varianza. Elevar al cuadrado da más peso a las desviaciones grandes, lo que hace la medida sensible a los atípicos. La MAD evita ese efecto tomando el valor absoluto, y por eso es la opción robusta."
          },
          "xp": 10
        },
        {
          "id": "A4-L4-E4",
          "type": "numeric",
          "prompt": {
            "es": "Datos 1,2,3: mediana 2, desviaciones abs 1,0,1, MAD.",
            "en": "Data 1,2,3: median 2, abs devs 1,0,1, MAD."
          },
          "answer": 1,
          "tol": 0.01,
          "hint": {
            "es": "Calcula la mediana de las tres distancias absolutas."
          },
          "solution": {
            "es": "Las distancias a la mediana son 1, 0 y 1; ordenadas son 0, 1 y 1, y su mediana es 1. Por tanto, la MAD es 1."
          },
          "explain": {
            "es": "Si respondiste 0, has tomado el dato central en lugar de la mediana de las desviaciones. La MAD no es la desviación del valor central: es la mediana de todas las distancias. Ese detalle cambia el resultado y es la fuente habitual de error."
          },
          "xp": 10
        },
        {
          "id": "A4-L4-E5",
          "type": "truefalse",
          "prompt": {
            "es": "La MAD suele ser mayor que la desviación estándar.",
            "en": "MAD is usually larger than standard deviation."
          },
          "answer": false,
          "hint": {
            "es": "Compara con el caso de una distribución normal."
          },
          "solution": {
            "es": "Falso: la MAD suele ser menor que la desviación estándar, porque no eleva al cuadrado las desviaciones grandes. En una normal, la MAD es aproximadamente 0,67 veces la desviación."
          },
          "explain": {
            "es": "Si respondiste «verdadero», has supuesto que una medida robusta debe ser mayor. Ocurre al contrario: al no amplificar los valores extremos, la MAD queda por debajo de la desviación estándar en la mayoría de las distribuciones. Comparar ambas cifras es una forma rápida de detectar valores atípicos."
          },
          "xp": 10
        }
      ]
    },
    {
      "id": "A4-L5",
      "slug": "varianza-poblacional-muestral",
      "minutes": 10,
      "title": {
        "es": "Varianza poblacional vs muestral",
        "en": "Population vs sample variance"
      },
      "hook": {
        "es": "La misma fórmula con un divisor distinto. Saber cuándo usar N y cuándo n-1 evita sesgos.",
        "en": "Same formula, different divisor. Knowing when to use N vs n-1 avoids bias."
      },
      "theory": {
        "es": "- **Población completa** (conoces a todos): divisor $N$. $\\sigma^2 = \\frac{\\sum(x_i-\\mu)^2}{N}$.\n- **Muestra** (estimas la población): divisor $n-1$. $s^2 = \\frac{\\sum(x_i-\\bar x)^2}{n-1}$.\n\nLa corrección $n-1$ compensa que usamos $\\bar x$ (estimado) en vez de $\\mu$ (desconocido), lo que reduce la dispersión aparente.",
        "en": "- **Whole population** (you know everyone): divisor $N$. $\\sigma^2 = \\frac{\\sum(x_i-\\mu)^2}{N}$.\n- **Sample** (estimating population): divisor $n-1$. $s^2 = \\frac{\\sum(x_i-\\bar x)^2}{n-1}$.\n\nThe $n-1$ correction compensates for using $\\bar x$ (estimated) instead of $\\mu$ (unknown), which reduces apparent spread."
      },
      "formulas": [
        {
          "latex": "$\\sigma^2 = \\frac{\\sum(x_i-\\mu)^2}{N}$",
          "name": {
            "es": "Varianza poblacional",
            "en": "Population variance"
          }
        },
        {
          "latex": "$s^2 = \\frac{\\sum(x_i-\\bar x)^2}{n-1}$",
          "name": {
            "es": "Varianza muestral",
            "en": "Sample variance"
          }
        }
      ],
      "example": {
        "es": "Si mides a TODOS los alumnos de tu clase (población), usa N. Si mides a 30 de 200 (muestra), usa n-1.",
        "en": "If you measure ALL students in your class (population), use N. If you measure 30 of 200 (sample), use n-1."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Tienes datos de TODA la población: divisor...",
            "en": "You have data for the WHOLE population: divisor..."
          },
          "answer": 0,
          "hint": {
            "es": "N.",
            "en": "N."
          },
          "solution": {
            "es": "N.",
            "en": "N."
          },
          "choices": [
            {
              "es": "N",
              "en": "N"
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
            "es": "Tienes una muestra: divisor...",
            "en": "You have a sample: divisor..."
          },
          "answer": 0,
          "hint": {
            "es": "n-1.",
            "en": "n-1."
          },
          "solution": {
            "es": "n-1.",
            "en": "n-1."
          },
          "choices": [
            {
              "es": "n-1",
              "en": "n-1"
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
            "es": "La corrección n-1 compensa usar...",
            "en": "The n-1 correction compensates for using..."
          },
          "answer": 0,
          "hint": {
            "es": "x̄ estimado.",
            "en": "Estimated x̄."
          },
          "solution": {
            "es": "La media muestral estimada (x̄).",
            "en": "The estimated sample mean (x̄)."
          },
          "choices": [
            {
              "es": "media muestral",
              "en": "media muestral"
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
          "es": "**Error común:** usar n-1 cuando tienes toda la población, o N cuando tienes muestra. Recuerda: ¿conoces a todos (N) o estimas (n-1)?",
          "en": "**Common mistake:** using n-1 for whole population or N for sample. Remember: do you know everyone (N) or estimate (n-1)?"
        }
      ],
      "exercises": [
        {
          "id": "A4-L5-E1",
          "type": "mcq",
          "prompt": {
            "es": "Tienes todos los datos de tu clase (población): divisor:",
            "en": "You have all data of your class (population): divisor:"
          },
          "choices": [
            {
              "es": "n-1",
              "en": "n-1"
            },
            {
              "es": "N",
              "en": "N"
            },
            {
              "es": "n",
              "en": "n"
            },
            {
              "es": "√n",
              "en": "√n"
            }
          ],
          "answer": 1,
          "hint": {
            "es": "Si tienes todos los casos, no hay que estimar nada."
          },
          "solution": {
            "es": "Con todos los datos de la población, el divisor es N, porque no se estima la media: se calcula exactamente. No hace falta la corrección de Bessel."
          },
          "explain": {
            "es": "Has aplicado la corrección de muestra a una población completa. El divisor n menos uno compensa el sesgo de estimar la media; cuando la media es la real, ese sesgo no existe y la fórmula poblacional es la correcta. Si tienes todos los datos, divides entre N; si tienes una muestra, entre n−1."
          },
          "xp": 10
        },
        {
          "id": "A4-L5-E2",
          "type": "short",
          "prompt": {
            "es": "Tienes una muestra de 30 de 200: divisor:",
            "en": "You have a sample of 30 of 200: divisor:"
          },
          "answers": [
            "n-1",
            "n menos 1",
            "29"
          ],
          "hint": {
            "es": "Es una muestra: hay que estimar la media con los mismos datos."
          },
          "solution": {
            "es": "Con una muestra de 30, el divisor es n menos uno, es decir, 29. Esa corrección hace que la varianza muestral sea un estimador insesgado de la poblacional."
          },
          "explain": {
            "es": "Si respondiste 30, has usado el divisor poblacional. En una muestra, la media se estima con los mismos datos y las desviaciones quedan algo reducidas; dividir entre 29 compensa ese efecto. La diferencia es pequeña con muestras grandes, pero importa con muestras pequeñas."
          },
          "xp": 10
        },
        {
          "id": "A4-L5-E3",
          "type": "truefalse",
          "prompt": {
            "es": "La corrección n-1 reduce el sesgo de la varianza muestral.",
            "en": "The n-1 correction reduces bias in sample variance."
          },
          "answer": true,
          "hint": {
            "es": "Piensa qué pasaría si se dividiera entre n."
          },
          "solution": {
            "es": "Verdadero: la corrección n menos uno reduce el sesgo de la varianza muestral, que con divisor n subestima sistemáticamente la varianza poblacional."
          },
          "explain": {
            "es": "Si respondiste «falso», conviene ver el mecanismo: al usar la media muestral, las desviaciones son menores que respecto a la media real, así que el promedio de sus cuadrados queda corto. Dividir entre n menos uno agranda ligeramente el resultado y elimina ese sesgo."
          },
          "xp": 10
        },
        {
          "id": "A4-L5-E4",
          "type": "mcq",
          "prompt": {
            "es": "Si el tamaño muestral es grande, la diferencia entre dividir entre n y entre n-1 es:",
            "en": "If N is large, the difference between N and n-1 is:"
          },
          "choices": [
            {
              "es": "Enorme",
              "en": "Huge"
            },
            {
              "es": "Despreciable",
              "en": "Negligible"
            },
            {
              "es": "Infinita",
              "en": "Infinite"
            },
            {
              "es": "Cero",
              "en": "Zero"
            }
          ],
          "answer": 1,
          "hint": {
            "es": "Compara 200 con 199, o 10 000 con 9999."
          },
          "solution": {
            "es": "Si el tamaño es grande, la diferencia entre dividir entre n y entre n menos uno es despreciable. La corrección solo resulta relevante en muestras pequeñas."
          },
          "explain": {
            "es": "Has sobreestimado el efecto de la corrección. Con 10 000 observaciones, la diferencia entre ambos divisores es de una diezmilésima. Por eso los manuales usan la fórmula muestral siempre: se aproxima a la poblacional cuando el tamaño crece. Con muestras grandes la diferencia entre n y n−1 es despreciable."
          },
          "xp": 10
        },
        {
          "id": "A4-L5-E5",
          "type": "truefalse",
          "prompt": {
            "es": "Para una población completa se usa n-1.",
            "en": "For a whole population use n-1."
          },
          "answer": false,
          "hint": {
            "es": "Para la población completa no se estima la media."
          },
          "solution": {
            "es": "Falso: para una población completa se divide entre N, no entre n menos uno. La corrección solo se aplica cuando los datos son una muestra y la media se estima."
          },
          "explain": {
            "es": "Si respondiste «verdadero», has generalizado la fórmula muestral. La distinción no es un capricho: con todos los datos, la media calculada es la real y no hay sesgo que corregir. Aplicar n menos uno en una población da una varianza ligeramente mayor que la verdadera."
          },
          "xp": 10
        }
      ]
    }
  ]
};
