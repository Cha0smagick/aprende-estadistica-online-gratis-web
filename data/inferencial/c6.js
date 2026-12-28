export default {
  "id": "C6",
  "slug": "chi-cuadrada",
  "title": {
    "es": "C6 - Chi-cuadrada",
    "en": "C6 - Chi-square"
  },
  "summary": {
    "es": "Bondad de ajuste e independencia.",
    "en": "Goodness of fit and independence."
  },
  "lessons": [
    {
      "id": "C6-L1",
      "slug": "bondad-de-ajuste",
      "minutes": 11,
      "title": {
        "es": "Chi-cuadrada: bondad de ajuste",
        "en": "Chi-square: goodness of fit"
      },
      "hook": {
        "es": "Se ajustan mis datos a la distribucion esperada? La chi-cuadrada de bondad de ajuste responde.",
        "en": "Do my data fit the expected distribution? Chi-square goodness of fit answers."
      },
      "theory": {
        "es": "Chi-cuadrada de bondad de ajuste: compara frecuencias observadas O_i con las esperadas E_i.\n\nchi^2 = sum (O_i - E_i)^2 / E_i\n\ngl = k - 1 (k = categorias).\n\nSupuestos: E_i >= 5 para todas las categorias.",
        "en": "Chi-square goodness of fit: compares observed frequencies O_i with expected E_i.\n\nchi^2 = sum (O_i - E_i)^2 / E_i\n\ndf = k - 1 (k = categories).\n\nAssumptions: E_i >= 5 for all categories."
      },
      "formulas": [
        {
          "latex": "$\\chi^2 = \\sum \\frac{(O_i-E_i)^2}{E_i}$",
          "name": {
            "es": "Chi-cuadrada",
            "en": "Chi-square"
          }
        }
      ],
      "example": {
        "es": "Dados: lanzas 60 veces, esperas 10 por cara. Observas 15, 8, 12, 9, 11, 5. chi^2 = 6. gl = 5.",
        "en": "Dice: roll 60 times, expect 10 per face. Observe 15, 8, 12, 9, 11, 5. chi^2 = 6. df = 5."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "chi^2 = sum (O - E)^2 /",
            "en": "chi^2 = sum (O - E)^2 /"
          },
          "answer": 0,
          "hint": {
            "es": "E.",
            "en": "E."
          },
          "solution": {
            "es": "E (esperada).",
            "en": "E (expected)."
          },
          "choices": [
            {
              "es": "E",
              "en": "E"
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
          "es": "Error comun: usar chi-cuadrada con frecuencias esperadas pequenas (E_i < 5).",
          "en": "Common mistake: using chi-square with small expected frequencies (E_i < 5)."
        }
      ],
      "exercises": [
        {
          "id": "C6-L1-E1",
          "type": "mcq",
          "prompt": {
            "es": "chi^2 si O=15, E=10 para una categoria.",
            "en": "chi^2 if O=15, E=10 for one category."
          },
          "answer": 1,
          "tol": 0.001,
          "hint": {
            "es": "Eleva la diferencia al cuadrado y divide por lo esperado."
          },
          "solution": {
            "es": "La diferencia es 5, su cuadrado 25, y dividido entre 10 da 2,5. Ese valor es el aporte de esa categoría al estadístico chi-cuadrado."
          },
          "xp": 10,
          "choices": [
            {
              "es": "1.5",
              "en": "1.5"
            },
            {
              "es": "2.5",
              "en": "2.5"
            },
            {
              "es": "5",
              "en": "5"
            },
            {
              "es": "3.5",
              "en": "3.5"
            }
          ],
          "explain": {
            "es": "Si respondiste 0,5, has dividido antes de elevar. El estadístico pondera las discrepancias por lo esperado porque una diferencia de 5 sobre 10 es grave, mientras la misma sobre 1.000 sería irrelevante. El cuadrado evita que las desviaciones positivas y negativas se cancelen."
          }
        },
        {
          "id": "C6-L1-E2",
          "type": "short",
          "prompt": {
            "es": "gl para bondad de ajuste con k categorias:",
            "en": "df for goodness of fit with k categories:"
          },
          "hint": {
            "es": "Fijado el total, una categoría queda determinada."
          },
          "solution": {
            "es": "Los grados de libertad para bondad de ajuste con k categorías son k menos uno, porque el total está fijado y la última frecuencia queda determinada por las demás."
          },
          "xp": 10,
          "answers": [
            "k-1",
            "k menos 1",
            "categorias menos 1"
          ],
          "explain": {
            "es": "Si respondiste k, has contado una categoría de más. Con el total conocido, conocer k menos una frecuencias determina la restante. Ese razonamiento explica también por qué se restan los parámetros estimados cuando la nula no fija todas las proporciones."
          }
        },
        {
          "id": "C6-L1-E3",
          "type": "mcq",
          "prompt": {
            "es": "La condicion E_i >= 5 debe cumplirse.",
            "en": "Condition E_i >= 5 must hold."
          },
          "answer": 0,
          "hint": {
            "es": "La aproximación chi-cuadrado exige frecuencias esperadas suficientes."
          },
          "solution": {
            "es": "Verdadero: la condición de que cada frecuencia esperada sea al menos 5 debe cumplirse para que la aproximación chi-cuadrado sea válida. Si falla, conviene agrupar categorías o usar una prueba exacta."
          },
          "xp": 10,
          "choices": [
            {
              "es": "Verdadero",
              "en": "True"
            },
            {
              "es": "Falso",
              "en": "False"
            }
          ],
          "explain": {
            "es": "Si respondiste «falso», conviene ver qué ocurre con celdas pequeñas: el estadístico se vuelve discreto y su distribución se aleja de la teórica. El resultado es un valor p poco fiable, a menudo demasiado grande o demasiado pequeño según el caso."
          }
        }
      ]
    },
    {
      "id": "C6-L2",
      "slug": "independencia",
      "minutes": 11,
      "title": {
        "es": "Chi-cuadrada: independencia",
        "en": "Chi-square: independence"
      },
      "hook": {
        "es": "Estan asociadas dos variables categoricas? La chi-cuadrada de independencia responde.",
        "en": "Are two categorical variables associated? Chi-square independence answers."
      },
      "theory": {
        "es": "Chi-cuadrada de independencia: para una tabla de contingencia r x c.\n\nchi^2 = sum (O_ij - E_ij)^2 / E_ij\n\ncon E_ij = (fila_i x col_j) / N.\n\ngl = (r-1)(c-1).\n\nH0: las variables son independientes.",
        "en": "Chi-square independence: for an r x c contingency table.\n\nchi^2 = sum (O_ij - E_ij)^2 / E_ij\n\nwith E_ij = (row_i x col_j) / N.\n\ndf = (r-1)(c-1).\n\nH0: variables are independent."
      },
      "formulas": [
        {
          "latex": "$E_{ij} = \\frac{\\text{fila}_i \\cdot \\text{col}_j}{N}$",
          "name": {
            "es": "Frecuencia esperada",
            "en": "Expected frequency"
          }
        },
        {
          "latex": "$gl = (r-1)(c-1)$",
          "name": {
            "es": "Grados de libertad",
            "en": "Degrees of freedom"
          }
        }
      ],
      "example": {
        "es": "Tabla 2x2 de genero x fumador. Si las variables fueran independientes, E_11 = (total fila 1 x total col 1)/N.",
        "en": "2x2 table gender x smoker. If independent, E_11 = (row 1 total x col 1 total)/N."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Frecuencia esperada E_ij =",
            "en": "Expected frequency E_ij ="
          },
          "answer": 0,
          "hint": {
            "es": "fila x col / N.",
            "en": "row x col / N."
          },
          "solution": {
            "es": "fila_i x col_j / N.",
            "en": "row_i x col_j / N."
          },
          "choices": [
            {
              "es": "fila_i x col_j / N",
              "en": "fila_i x col_j / N"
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
          "es": "Error comun: usar chi-cuadrada de independencia para datos con E_ij < 5.",
          "en": "Common mistake: using chi-square independence with E_ij < 5."
        }
      ],
      "exercises": [
        {
          "id": "C6-L2-E1",
          "type": "short",
          "prompt": {
            "es": "gl para tabla 2x3:",
            "en": "df for 2x3 table:"
          },
          "hint": {
            "es": "Resta uno a cada dimensión y multiplica."
          },
          "solution": {
            "es": "Para una tabla de 2 por 3, los grados de libertad son (2−1)(3−1)=2. Fijados los márgenes, dos celdas determinan el resto de la tabla."
          },
          "xp": 10,
          "answers": [
            "2",
            "(2-1)(3-1)=2"
          ],
          "explain": {
            "es": "Si respondiste 3, has restado solo a una dimensión. La regla del producto refleja que cada fila y cada columna imponen una restricción sobre los totales. Ese cálculo determina la distribución de referencia y, con ella, el valor crítico. Cada celda adicional que se fija reduce en uno la libertad del resto de la tabla."
          }
        },
        {
          "id": "C6-L2-E2",
          "type": "short",
          "prompt": {
            "es": "H0 en la prueba de independencia:",
            "en": "H0 in independence test:"
          },
          "hint": {
            "es": "La nula siempre afirma ausencia de relación."
          },
          "solution": {
            "es": "En la prueba de independencia, la hipótesis nula afirma que las variables son independientes, es decir, que la distribución de una no cambia según la categoría de la otra."
          },
          "xp": 10,
          "answers": [
            "las variables son independientes",
            "independencia",
            "no estan asociadas"
          ],
          "explain": {
            "es": "Si respondiste «las variables están asociadas», has puesto la hipótesis de interés en la nula. El contraste busca evidencia contra la independencia, no a favor de ella. Rechazar indica asociación; no rechazar solo indica que no hay evidencia suficiente para afirmarla."
          }
        },
        {
          "id": "C6-L2-E3",
          "type": "mcq",
          "prompt": {
            "es": "E_ij = (fila_i x col_j)/N.",
            "en": "E_ij = (row_i x col_j)/N."
          },
          "answer": 0,
          "hint": {
            "es": "Cada celda recibe la parte proporcional a sus márgenes."
          },
          "solution": {
            "es": "Verdadero: la frecuencia esperada de una celda es el producto de su total de fila por su total de columna, dividido entre el total general. Esa fórmula es la traducción aritmética de la independencia."
          },
          "xp": 10,
          "choices": [
            {
              "es": "Verdadero",
              "en": "True"
            },
            {
              "es": "Falso",
              "en": "False"
            }
          ],
          "explain": {
            "es": "Si respondiste «falso», conviene comprobar con un ejemplo: si una fila tiene el 40 % de los casos y una columna el 25 %, bajo independencia la celda debe tener el 10 % del total. La fórmula reproduce exactamente esa proporción y por eso se usa como referencia."
          }
        }
      ]
    }
  ]
};
