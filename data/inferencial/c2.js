export default {
  "id": "C2",
  "slug": "intervalos-de-confianza",
  "title": {
    "es": "C2 - Intervalos de confianza",
    "en": "C2 - Confidence intervals"
  },
  "summary": {
    "es": "IC para media, proporcion y diferencia; margen de error.",
    "en": "CI for mean, proportion and difference; margin of error."
  },
  "lessons": [
    {
      "id": "C2-L1",
      "slug": "concepto-de-ic",
      "minutes": 11,
      "title": {
        "es": "Concepto de intervalo de confianza",
        "en": "Confidence interval concept"
      },
      "hook": {
        "es": "Estoy 95% seguro de que la media esta entre 10 y 14. Eso es un IC. Pero que significa 95% seguro?",
        "en": "I am 95% sure the mean is between 10 and 14. That is a CI. But what does 95% sure mean?"
      },
      "theory": {
        "es": "Intervalo de confianza (IC): rango de valores plausibles para el parametro, con nivel de confianza 1-alpha.\n\nInterpretacion correcta: si repitieras el muestreo muchas veces, el (1-alpha)% de los ICs contendria el parametro verdadero.\n\nInterpretacion incorrecta: la probabilidad de que el parametro este en este IC es 95%. El parametro es fijo; el IC es aleatorio.",
        "en": "Confidence interval (CI): range of plausible values for the parameter, with confidence level 1-alpha.\n\nCorrect interpretation: if you repeated sampling many times, (1-alpha)% of the CIs would contain the true parameter.\n\nIncorrect interpretation: probability the parameter is in this CI is 95%. The parameter is fixed; the CI is random."
      },
      "formulas": [
        {
          "latex": "$IC = estimador \\pm margen de error$",
          "name": {
            "es": "IC generico",
            "en": "Generic CI"
          }
        }
      ],
      "example": {
        "es": "Si el IC del 95% para la media es (10, 14), significa: si repitiera este muestreo 100 veces, ~95 de los ICs contendrian mu.",
        "en": "If the 95% CI for the mean is (10, 14), it means: if I repeated this sampling 100 times, ~95 of the CIs would contain mu."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Nivel de confianza tipico:",
            "en": "Typical confidence level:"
          },
          "answer": 0,
          "hint": {
            "es": "95%.",
            "en": "95%."
          },
          "solution": {
            "es": "95% (alpha=0.05).",
            "en": "95% (alpha=0.05)."
          },
          "choices": [
            {
              "es": "95%",
              "en": "95%"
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
          "es": "Error comun: interpretar el IC como probabilidad de que el parametro este en el IC.",
          "en": "Common mistake: interpreting CI as probability parameter is in CI."
        }
      ],
      "exercises": [
        {
          "id": "C2-L1-E1",
          "type": "short",
          "prompt": {
            "es": "Interpretacion correcta del IC 95%:",
            "en": "Correct interpretation of 95% CI:"
          },
          "hint": {
            "es": "La probabilidad describe el procedimiento, no este intervalo concreto."
          },
          "solution": {
            "es": "La interpretación correcta es que el 95 % de los intervalos construidos con ese procedimiento contienen el parámetro. No es correcto decir que hay un 95 % de probabilidad de que el parámetro esté dentro de este intervalo."
          },
          "xp": 10,
          "answers": [
            "el 95 % de los intervalos asi construidos contienen el parametro",
            "el procedimiento acierta el 95 %",
            "cobertura del 95 %"
          ],
          "explain": {
            "es": "Si respondiste que la probabilidad de que el parámetro esté dentro es del 95 %, has asignado probabilidad a un valor fijo. En la interpretación frecuentista, el parámetro no tiene distribución: lo que varía es el intervalo, según la muestra. La confianza describe la tasa de acierto del procedimiento a largo plazo."
          }
        },
        {
          "id": "C2-L1-E2",
          "type": "mcq",
          "prompt": {
            "es": "El parametro es aleatorio.",
            "en": "The parameter is random."
          },
          "answer": 1,
          "hint": {
            "es": "Su valor no cambia al repetir el estudio."
          },
          "solution": {
            "es": "Falso: el parámetro es fijo, no aleatorio. Lo que varía de una muestra a otra es el estadístico y, con él, el intervalo que se construye a su alrededor."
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
            "es": "Si respondiste «verdadero», has trasladado la aleatoriedad del estimador al parámetro. La media poblacional es un número concreto, aunque desconocido; la media muestral cambia. Esa asimetría es la que hace necesario el intervalo: la incertidumbre está en la estimación, no en el valor real."
          }
        },
        {
          "id": "C2-L1-E3",
          "type": "short",
          "prompt": {
            "es": "Nivel de confianza tipico:",
            "en": "Typical confidence level:"
          },
          "hint": {
            "es": "Es el nivel convencional en la mayoría de los informes."
          },
          "solution": {
            "es": "El nivel de confianza típico es el 95 %, que corresponde a un factor de 1,96 en la distribución normal. Niveles más altos producen intervalos más anchos."
          },
          "xp": 10,
          "answers": [
            "95%",
            "95 %",
            "0,95"
          ],
          "explain": {
            "es": "Si respondiste 50 %, has descrito una apuesta sin utilidad práctica. El 95 % es una convención que equilibra confianza y precisión: subir al 99 % ensancha el intervalo y exige más muestra para el mismo margen. Su valor es histórico y práctico, no una ley matemática."
          }
        }
      ]
    },
    {
      "id": "C2-L2",
      "slug": "ic-media",
      "minutes": 12,
      "title": {
        "es": "IC para la media",
        "en": "CI for the mean"
      },
      "hook": {
        "es": "La media esta entre 10 y 14 con un 95% de confianza. Como se calcula depende de si conoces sigma o no.",
        "en": "The mean is between 10 and 14 with 95% confidence. How you compute it depends on whether you know sigma."
      },
      "theory": {
        "es": "sigma conocida: IC = xbar +/- z_{alpha/2} * sigma/sqrt(n).\nsigma desconocida (caso real): IC = xbar +/- t_{alpha/2, n-1} * s/sqrt(n).\n\nLa t de Student tiene colas mas pesadas que la normal. Con n grande, t approx z.\n\nMargen de error: ME = critico x SE.",
        "en": "sigma known: CI = xbar +/- z_{alpha/2} * sigma/sqrt(n).\nsigma unknown (real case): CI = xbar +/- t_{alpha/2, n-1} * s/sqrt(n).\n\nStudent t has heavier tails than normal. With large n, t approx z.\n\nMargin of error: ME = critical x SE."
      },
      "formulas": [
        {
          "latex": "$IC = \\bar x \\pm z_{\\alpha/2}\\frac{\\sigma}{\\sqrt{n}}$ (sigma conocida)",
          "name": {
            "es": "IC media (z)",
            "en": "CI mean (z)"
          }
        },
        {
          "latex": "$IC = \\bar x \\pm t_{\\alpha/2,n-1}\\frac{s}{\\sqrt{n}}$ (sigma desconocida)",
          "name": {
            "es": "IC media (t)",
            "en": "CI mean (t)"
          }
        }
      ],
      "example": {
        "es": "n=25, xbar=100, s=10, 95% confianza. t=2.064. ME = 2.064x10/5 = 4.128. IC = (95.87; 104.13).",
        "en": "n=25, xbar=100, s=10, 95% confidence. t=2.064. ME = 2.064x10/5 = 4.128. CI = (95.87; 104.13)."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Si sigma es desconocida, se usa la distribucion...",
            "en": "If sigma unknown, use distribution..."
          },
          "answer": 0,
          "hint": {
            "es": "t de Student.",
            "en": "Student t."
          },
          "solution": {
            "es": "t de Student.",
            "en": "Student t."
          },
          "choices": [
            {
              "es": "t de Student",
              "en": "t de Student"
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
          "es": "Error comun: usar z cuando sigma es desconocida y n es pequeno.",
          "en": "Common mistake: using z when sigma is unknown and n is small."
        }
      ],
      "exercises": [
        {
          "id": "C2-L2-E1",
          "type": "short",
          "prompt": {
            "es": "Si sigma es desconocida, se usa:",
            "en": "If sigma is unknown, use:"
          },
          "hint": {
            "es": "Al estimar la desviación aparece una incertidumbre adicional."
          },
          "solution": {
            "es": "Si la desviación poblacional es desconocida se usa la t de Student, que tiene colas más gruesas para compensar la estimación de sigma con los mismos datos."
          },
          "xp": 10,
          "answers": [
            "t de student",
            "t",
            "la t"
          ],
          "explain": {
            "es": "Si respondiste «z», has supuesto conocida una desviación que en la práctica se estima. La t añade la incertidumbre de esa estimación, y su efecto es mayor con muestras pequeñas. Con n grande ambas coinciden, y por eso la diferencia pasa desapercibida en muchos informes."
          }
        },
        {
          "id": "C2-L2-E2",
          "type": "mcq",
          "prompt": {
            "es": "Con n grande, t approx z.",
            "en": "With large n, t approx z."
          },
          "answer": 0,
          "hint": {
            "es": "La corrección pierde importancia al crecer la muestra."
          },
          "solution": {
            "es": "Verdadero: con n grande, la t de Student se aproxima a la normal estándar, porque la estimación de la desviación se vuelve muy precisa. La diferencia entre ambas es despreciable a partir de unos cien casos."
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
            "es": "Si respondiste «falso», conviene recordar que la t tiene colas más gruesas precisamente porque sigma se estima. Al aumentar n, esa estimación mejora y las colas se acercan a las de la normal. La convergencia es gradual: con 10 casos la diferencia importa, con 100 apenas."
          }
        },
        {
          "id": "C2-L2-E3",
          "type": "mcq",
          "prompt": {
            "es": "ME = 2 x SE, si SE=3.",
            "en": "ME = 2 x SE, if SE=3."
          },
          "answer": 1,
          "tol": 0.001,
          "hint": {
            "es": "Multiplica el factor por el error estándar."
          },
          "solution": {
            "es": "El margen de error es 2 por 3, es decir, 6. Ese valor se suma y se resta a la estimación para construir el intervalo."
          },
          "xp": 10,
          "choices": [
            {
              "es": "7",
              "en": "7"
            },
            {
              "es": "6",
              "en": "6"
            },
            {
              "es": "5",
              "en": "5"
            },
            {
              "es": "12",
              "en": "12"
            }
          ],
          "explain": {
            "es": "Si respondiste 1,5, has dividido en lugar de multiplicar. El margen es el producto del factor de cobertura por el error estándar: el factor depende del nivel de confianza y el error estándar de la muestra. Separar ambos componentes ayuda a interpretar de dónde viene el ancho del intervalo."
          }
        }
      ]
    },
    {
      "id": "C2-L3",
      "slug": "ic-proporcion",
      "minutes": 10,
      "title": {
        "es": "IC para una proporcion",
        "en": "CI for a proportion"
      },
      "hook": {
        "es": "Entre el 45% y el 55% de los votantes apoyan al candidato. Eso es un IC para una proporcion.",
        "en": "Between 45% and 55% of voters support the candidate. That is a CI for a proportion."
      },
      "theory": {
        "es": "IC para proporcion:\nphat +/- z_{alpha/2} sqrt(phat(1-phat)/n)\n\nCondicion: n*phat >= 5 y n(1-phat) >= 5.\n\nCorreccion de Wilson: mejor para proporciones cercanas a 0 o 1 o muestras pequenas.",
        "en": "CI for proportion:\nphat +/- z_{alpha/2} sqrt(phat(1-phat)/n)\n\nCondition: n*phat >= 5 and n(1-phat) >= 5.\n\nWilson correction: better for proportions near 0 or 1 or small samples."
      },
      "formulas": [
        {
          "latex": "$\\hat p \\pm z_{\\alpha/2}\\sqrt{\\frac{\\hat p(1-\\hat p)}{n}}$",
          "name": {
            "es": "IC para proporcion",
            "en": "CI for proportion"
          }
        }
      ],
      "example": {
        "es": "Encuesta: 520 de 1000. phat=0.52. IC 95% = 0.52 +/- 1.96x0.0158 = (0.489; 0.551).",
        "en": "Poll: 520 of 1000. phat=0.52. 95% CI = 0.52 +/- 1.96x0.0158 = (0.489; 0.551)."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Si el IC no incluye p0, se...",
            "en": "If CI does not include p0, you..."
          },
          "answer": 0,
          "hint": {
            "es": "Rechaza H0.",
            "en": "Reject H0."
          },
          "solution": {
            "es": "Rechaza H0: p = p0.",
            "en": "Reject H0: p = p0."
          },
          "choices": [
            {
              "es": "rechaza H0",
              "en": "rechaza H0"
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
          "es": "Error comun: usar la formula normal cuando n*phat < 5.",
          "en": "Common mistake: using normal formula when n*phat < 5."
        }
      ],
      "exercises": [
        {
          "id": "C2-L3-E1",
          "type": "mcq",
          "prompt": {
            "es": "phat=0.5, n=100: SE.",
            "en": "phat=0.5, n=100: SE."
          },
          "answer": 3,
          "tol": 0.001,
          "hint": {
            "es": "Multiplica p por uno menos p y divide entre n."
          },
          "solution": {
            "es": "El error estándar es la raíz de 0,25 dividido entre 100, es decir, 0,05. Corresponde al caso de máxima varianza, con p igual a 0,5."
          },
          "xp": 10,
          "choices": [
            {
              "es": "-0.95",
              "en": "-0.95"
            },
            {
              "es": "0.1",
              "en": "0.1"
            },
            {
              "es": "1.05",
              "en": "1.05"
            },
            {
              "es": "0.05",
              "en": "0.05"
            }
          ],
          "explain": {
            "es": "Si respondiste 0,005, has olvidado la raíz. La varianza de la proporción es p por uno menos p entre n, y el error estándar es su raíz. Con p igual a 0,5 y cien casos, el margen al 95 % ronda los diez puntos porcentuales."
          }
        },
        {
          "id": "C2-L3-E2",
          "type": "mcq",
          "prompt": {
            "es": "Si n*phat < 5, la aproximacion normal es valida.",
            "en": "If n*phat < 5, normal approximation is valid."
          },
          "answer": 1,
          "hint": {
            "es": "La aproximación exige suficientes éxitos y suficientes fracasos esperados."
          },
          "solution": {
            "es": "Falso: si n por p hat es menor que 5, la aproximación normal no es válida y conviene usar un método exacto o la corrección de Wilson. La distribución es demasiado asimétrica y discreta."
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
            "es": "Si respondiste «verdadero», has aplicado una regla sin comprobar su condición. La normal supone simetría, y con pocos éxitos esperados la distribución se concentra cerca de cero. En esos casos el intervalo de Wald puede dar límites imposibles, como proporciones negativas."
          }
        },
        {
          "id": "C2-L3-E3",
          "type": "short",
          "prompt": {
            "es": "Para proporciones extremas se usa:",
            "en": "For extreme proportions use:"
          },
          "hint": {
            "es": "Es un intervalo que respeta los límites cero y uno."
          },
          "solution": {
            "es": "Para proporciones extremas se usa la corrección de Wilson, que respeta los límites entre cero y uno y mantiene una cobertura adecuada. También es válida la solución exacta de Clopper-Pearson."
          },
          "xp": 10,
          "answers": [
            "correccion de wilson",
            "wilson"
          ],
          "explain": {
            "es": "Si respondiste «t de Student», has aplicado una distribución pensada para medias a un problema de proporciones. La t no resuelve la asimetría cerca de los extremos. Wilson ajusta el centro y el ancho del intervalo, y por eso evita los límites imposibles del método clásico."
          }
        }
      ]
    }
  ]
};
