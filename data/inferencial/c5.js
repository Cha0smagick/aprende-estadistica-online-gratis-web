export default {
  "id": "C5",
  "slug": "proporciones",
  "title": {
    "es": "C5 - Proporciones",
    "en": "C5 - Proportions"
  },
  "summary": {
    "es": "Prueba z para una y dos proporciones.",
    "en": "z-test for one and two proportions."
  },
  "lessons": [
    {
      "id": "C5-L1",
      "slug": "prueba-z-proporcion",
      "minutes": 11,
      "title": {
        "es": "Prueba z para una proporcion",
        "en": "z-test for one proportion"
      },
      "hook": {
        "es": "Es la proporcion de defectuosos mayor que el 5%? La prueba z para proporciones responde.",
        "en": "Is the proportion of defectives greater than 5%? The z-test for proportions answers."
      },
      "theory": {
        "es": "Prueba z para proporcion:\nz = (phat - p0) / sqrt(p0(1-p0)/n)\n\nSupuestos: n*p0 >= 5 y n(1-p0) >= 5.\n\nEl denominador usa p0 (hipotetico), no phat.",
        "en": "z-test for proportion:\nz = (phat - p0) / sqrt(p0(1-p0)/n)\n\nAssumptions: n*p0 >= 5 and n(1-p0) >= 5.\n\nDenominator uses p0 (hypothesized), not phat."
      },
      "formulas": [
        {
          "latex": "$z = \\frac{\\hat p - p_0}{\\sqrt{p_0(1-p_0)/n}}$",
          "name": {
            "es": "z para proporcion",
            "en": "z for proportion"
          }
        }
      ],
      "example": {
        "es": "H0: p=0.05. Muestra: 12 defectuosos en 200. phat = 0.06. z = (0.06-0.05)/sqrt(0.05x0.95/200) = 0.65. No rechaza H0.",
        "en": "H0: p=0.05. Sample: 12 defectives in 200. phat = 0.06. z = (0.06-0.05)/sqrt(0.05x0.95/200) = 0.65. Do not reject H0."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "El denominador usa...",
            "en": "The denominator uses..."
          },
          "answer": 0,
          "hint": {
            "es": "p0.",
            "en": "p0."
          },
          "solution": {
            "es": "p0 (valor hipotetico).",
            "en": "p0 (hypothesized value)."
          },
          "choices": [
            {
              "es": "p0",
              "en": "p0"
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
          "es": "Error comun: usar phat en el denominador. La formula del test usa p0.",
          "en": "Common mistake: using phat in denominator. Test formula uses p0."
        }
      ],
      "exercises": [
        {
          "id": "C5-L1-E1",
          "type": "mcq",
          "prompt": {
            "es": "z: phat=0.06, p0=0.05, n=200.",
            "en": "z: phat=0.06, p0=0.05, n=200."
          },
          "answer": 1,
          "tol": 0.01,
          "hint": {
            "es": "Resta la proporción nula y divide por el error estándar bajo esa nula."
          },
          "solution": {
            "es": "El error estándar es la raíz de 0,05 por 0,95 entre 200, aproximadamente 0,0154; la diferencia es 0,01 y el cociente ronda 0,65. El resultado es muy compatible con la proporción nula."
          },
          "xp": 10,
          "choices": [
            {
              "es": "1.648",
              "en": "1.648"
            },
            {
              "es": "0.648",
              "en": "0.648"
            },
            {
              "es": "-0.352",
              "en": "-0.352"
            },
            {
              "es": "1.296",
              "en": "1.296"
            }
          ],
          "explain": {
            "es": "Si respondiste 0,01, has dado la diferencia sin estandarizar. La prueba divide por la variabilidad esperada bajo la nula, y esa división es la que permite comparar con una distribución conocida. Sin ella, el número depende de la escala y no se puede interpretar."
          }
        },
        {
          "id": "C5-L1-E2",
          "type": "short",
          "prompt": {
            "es": "El denominador de la prueba z para proporcion usa:",
            "en": "Denominator of z-test for proportion uses:"
          },
          "hint": {
            "es": "Se calcula bajo la hipótesis, no con lo observado."
          },
          "solution": {
            "es": "El denominador de la prueba z para una proporción usa p0, la proporción nula, porque el estadístico se calcula suponiendo que esa hipótesis es cierta. El intervalo usa la observada."
          },
          "xp": 10,
          "answers": [
            "p0",
            "la proporcion nula",
            "proporcion nula"
          ],
          "explain": {
            "es": "Si respondiste p hat, has usado la fórmula del intervalo. La diferencia es sutil pero decisiva: la prueba evalúa una hipótesis concreta y calcula la varianza bajo ella; el intervalo describe la incertidumbre sin suponer un valor. Confundirlos cambia el estadístico y el valor p."
          }
        },
        {
          "id": "C5-L1-E3",
          "type": "mcq",
          "prompt": {
            "es": "La condicion n*p0 >= 5 debe cumplirse.",
            "en": "Condition n*p0 >= 5 must hold."
          },
          "answer": 0,
          "hint": {
            "es": "La aproximación normal exige suficientes éxitos y fracasos esperados."
          },
          "solution": {
            "es": "Verdadero: la condición de que n por p0 sea al menos 5, y lo mismo para los fracasos, debe cumplirse para que la aproximación normal sea fiable. Si falla, se usa la prueba exacta."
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
            "es": "Si respondiste «falso», conviene ver por qué: con pocos éxitos esperados, la distribución de la proporción es discreta y asimétrica, y la campana no la representa. Aplicar la fórmula en ese caso produce valores p incorrectos, sobre todo en las colas."
          }
        }
      ]
    },
    {
      "id": "C5-L2",
      "slug": "prueba-dos-proporciones",
      "minutes": 11,
      "title": {
        "es": "Prueba z para dos proporciones",
        "en": "z-test for two proportions"
      },
      "hook": {
        "es": "Es la tasa de conversion de A mayor que la de B? La prueba z de dos proporciones responde.",
        "en": "Is conversion rate of A higher than B? The two-proportion z-test answers."
      },
      "theory": {
        "es": "Dos proporciones:\nz = (phat1 - phat2) / sqrt(phat(1-phat)(1/n1 + 1/n2))\n\nDonde phat = (x1+x2)/(n1+n2) es la proporcion agrupada (pooled).\n\nSupuestos: n_i*phat_i >= 5 y n_i*(1-phat_i) >= 5.",
        "en": "Two proportions:\nz = (phat1 - phat2) / sqrt(phat(1-phat)(1/n1 + 1/n2))\n\nWhere phat = (x1+x2)/(n1+n2) is the pooled proportion.\n\nAssumptions: n_i*phat_i >= 5 and n_i*(1-phat_i) >= 5."
      },
      "formulas": [
        {
          "latex": "$z = \\frac{\\hat p_1-\\hat p_2}{\\sqrt{\\hat p(1-\\hat p)(1/n_1+1/n_2)}}$",
          "name": {
            "es": "z para dos proporciones",
            "en": "z for two proportions"
          }
        }
      ],
      "example": {
        "es": "A: 45/100=0.45; B: 30/100=0.30. phat = 75/200 = 0.375. z = 0.15/sqrt(0.375x0.625x0.02) = 2.19. Significativo al 5%.",
        "en": "A: 45/100=0.45; B: 30/100=0.30. phat = 75/200 = 0.375. z = 0.15/sqrt(0.375x0.625x0.02) = 2.19. Significant at 5%."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "La proporcion agrupada phat = (x1+x2)/",
            "en": "Pooled proportion phat = (x1+x2)/"
          },
          "answer": 0,
          "hint": {
            "es": "n1+n2.",
            "en": "n1+n2."
          },
          "solution": {
            "es": "n1+n2.",
            "en": "n1+n2."
          },
          "choices": [
            {
              "es": "n1+n2",
              "en": "n1+n2"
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
          "es": "Error comun: usar la formula de una proporcion para dos grupos.",
          "en": "Common mistake: using one-proportion formula for two groups."
        }
      ],
      "exercises": [
        {
          "id": "C5-L2-E1",
          "type": "short",
          "prompt": {
            "es": "La proporcion agrupada se calcula como:",
            "en": "Pooled proportion is computed as:"
          },
          "hint": {
            "es": "Bajo la nula, ambas proporciones son iguales y se combinan."
          },
          "solution": {
            "es": "La proporción agrupada se calcula sumando los éxitos y dividiendo entre la suma de tamaños. Esa combinación estima la proporción común que supone la hipótesis nula."
          },
          "xp": 10,
          "answers": [
            "(x1+x2)/(n1+n2)",
            "suma de exitos entre suma de tamanos"
          ],
          "explain": {
            "es": "Si respondiste promediando las dos proporciones, has ignorado los tamaños. Promediar sin ponderar da el mismo peso a un grupo de 20 y a uno de 2.000, lo que distorsiona la estimación común. La suma de recuentos respeta automáticamente el peso de cada grupo."
          }
        },
        {
          "id": "C5-L2-E2",
          "type": "short",
          "prompt": {
            "es": "El denominador usa:",
            "en": "The denominator uses:"
          },
          "hint": {
            "es": "Es la estimación común bajo la hipótesis de igualdad."
          },
          "solution": {
            "es": "El denominador de la prueba de dos proporciones usa la proporción agrupada, porque bajo la nula ambas son iguales y se estima un único valor común. El intervalo, en cambio, usa las proporciones separadas."
          },
          "xp": 10,
          "answers": [
            "la proporcion agrupada",
            "la agrupada",
            "proporcion agrupada"
          ],
          "explain": {
            "es": "Si respondiste que usa las proporciones separadas, has descrito el intervalo de la diferencia. La prueba parte de la suposición de igualdad y por eso combina los datos para estimar la varianza. Esa coherencia entre hipótesis y cálculo es la que da validez al valor p."
          }
        },
        {
          "id": "C5-L2-E3",
          "type": "mcq",
          "prompt": {
            "es": "La prueba z para dos proporciones compara p1 y p2.",
            "en": "Two-proportion z-test compares p1 and p2."
          },
          "answer": 0,
          "hint": {
            "es": "La nula afirma que ambas proporciones son iguales."
          },
          "solution": {
            "es": "Verdadero: la prueba z para dos proporciones compara p1 y p2 bajo la hipótesis de que son iguales. El estadístico mide cuántos errores estándar separan las proporciones observadas."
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
            "es": "Si respondiste «falso», conviene recordar el planteamiento: la nula es la igualdad de proporciones, y la alternativa es que difieran. El contraste no compara con un valor externo, sino que evalúa si la diferencia observada es compatible con el azar del muestreo."
          }
        }
      ]
    }
  ]
};
