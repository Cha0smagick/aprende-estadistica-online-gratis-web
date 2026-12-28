export default {
  "id": "C8",
  "slug": "regresion-inferencial",
  "title": {
    "es": "C8 — Regresión inferencial y datos continuos",
    "en": "C8 — Inferential regression and continuous data"
  },
  "summary": {
    "es": "Inferencia sobre la pendiente, intervalos de predicción y supuestos.",
    "en": "Inference on slope, prediction intervals and assumptions."
  },
  "lessons": [
    {
      "id": "C8-L1",
      "slug": "inferencia-sobre-pendiente",
      "minutes": 12,
      "title": {
        "es": "Inferencia sobre la pendiente",
        "en": "Inference on the slope"
      },
      "hook": {
        "es": "'¿La relación entre X e Y es significativa?' La prueba t sobre la pendiente responde.",
        "en": "'Is the relationship between X and Y significant?' The t-test on the slope answers."
      },
      "theory": {
        "es": "**Prueba t para la pendiente** $\\beta_1$:\n$$t = \\frac{b_1}{SE_{b_1}}$$\ncon $gl = n-2$.\n\nH0: $\\beta_1 = 0$ (no hay relación lineal).\nH1: $\\beta_1 \\neq 0$ (hay relación lineal).\n\n**IC para la pendiente**: $b_1 \\pm t_{\\alpha/2, n-2} \\cdot SE_{b_1}$.\n\nSi el IC no incluye 0, la pendiente es significativa.",
        "en": "**t-test for slope** $\\beta_1$:\n$$t = \\frac{b_1}{SE_{b_1}}$$\nwith $df = n-2$.\n\nH0: $\\beta_1 = 0$ (no linear relation).\nH1: $\\beta_1 \\neq 0$ (linear relation exists).\n\n**CI for slope**: $b_1 \\pm t_{\\alpha/2, n-2} \\cdot SE_{b_1}$.\n\nIf CI doesn't include 0, slope is significant."
      },
      "formulas": [
        {
          "latex": "$t = \\frac{b_1}{SE_{b_1}}$",
          "name": {
            "es": "t para pendiente",
            "en": "t for slope"
          }
        },
        {
          "latex": "$gl = n-2$",
          "name": {
            "es": "Grados de libertad",
            "en": "Degrees of freedom"
          }
        }
      ],
      "example": {
        "es": "Regresión horas de estudio vs nota: b1 = 2, SE = 0,5, n = 20. t = 2/0,5 = 4. gl = 18. Crítico (bilateral, α=0,05) ≈ 2,10. 4 > 2,10 → relación significativa.",
        "en": "Regression study hours vs grade: b1 = 2, SE = 0.5, n = 20. t = 2/0.5 = 4. df = 18. Critical (two-tailed, α=0.05) ≈ 2.10. 4 > 2.10 → significant relation."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "gl para inferencia en regresión:",
            "en": "df for regression inference:"
          },
          "answer": 0,
          "hint": {
            "es": "n-2.",
            "en": "n-2."
          },
          "solution": {
            "es": "n-2.",
            "en": "n-2."
          },
          "choices": [
            {
              "es": "n-2",
              "en": "n-2"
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
            "es": "H0 para la pendiente:",
            "en": "H0 for slope:"
          },
          "answer": 0,
          "hint": {
            "es": "β1 = 0.",
            "en": "β1 = 0."
          },
          "solution": {
            "es": "β1 = 0 (no hay relación lineal).",
            "en": "β1 = 0 (no linear relation)."
          },
          "choices": [
            {
              "es": "β1 = 0",
              "en": "β1 = 0"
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
            "es": "Si el IC de la pendiente incluye 0:",
            "en": "If CI for slope includes 0:"
          },
          "answer": 0,
          "hint": {
            "es": "No significativa.",
            "en": "Not significant."
          },
          "solution": {
            "es": "Pendiente no significativa.",
            "en": "Slope not significant."
          },
          "choices": [
            {
              "es": "pendiente no significativa",
              "en": "pendiente no significativa"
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
          "es": "**Error común:** confundir significancia de la pendiente con significancia de la correlación. Son equivalentes (mismo p-valor), pero conceptualmente distintos.",
          "en": "**Common mistake:** confusing slope significance with correlation significance. They're equivalent (same p-value), but conceptually distinct."
        }
      ],
      "exercises": [
        {
          "id": "C8-L1-E1",
          "type": "mcq",
          "prompt": {
            "es": "t para pendiente: b1=3, SE=1.",
            "en": "t for slope: b1=3, SE=1."
          },
          "answer": 2,
          "tol": 0.001,
          "hint": {
            "es": "Divide la pendiente entre su error estándar."
          },
          "solution": {
            "es": "El estadístico es 3 entre 1, es decir, 3. Con los grados de libertad del modelo, ese valor se compara con la distribución t para obtener el valor p."
          },
          "xp": 10,
          "choices": [
            {
              "es": "4",
              "en": "4"
            },
            {
              "es": "2",
              "en": "2"
            },
            {
              "es": "3",
              "en": "3"
            },
            {
              "es": "6",
              "en": "6"
            }
          ],
          "explain": {
            "es": "Si respondiste 0,33, has invertido el cociente. El contraste de la pendiente estandariza la estimación por su error, igual que en una prueba de medias. Un valor de 3 indica que la pendiente está tres errores estándar lejos de cero, lo que sugiere una relación clara."
          }
        },
        {
          "id": "C8-L1-E2",
          "type": "mcq",
          "prompt": {
            "es": "gl si n=15.",
            "en": "df if n=15."
          },
          "answer": 1,
          "tol": 0.001,
          "hint": {
            "es": "Se estiman dos parámetros con los mismos datos."
          },
          "solution": {
            "es": "Con 15 observaciones, los grados de libertad son 13, porque se estiman el intercepto y la pendiente. Cada parámetro consume una pieza de información."
          },
          "xp": 10,
          "choices": [
            {
              "es": "12",
              "en": "12"
            },
            {
              "es": "13",
              "en": "13"
            },
            {
              "es": "26",
              "en": "26"
            },
            {
              "es": "14",
              "en": "14"
            }
          ],
          "explain": {
            "es": "Si respondiste 14, has restado solo uno. En una regresión simple se estiman dos parámetros, así que la pérdida es de dos grados. Ese valor determina el valor crítico y el ancho del intervalo de la pendiente. Esa pérdida explica por qué el intervalo es más ancho con muestras pequeñas."
          }
        },
        {
          "id": "C8-L1-E3",
          "type": "short",
          "prompt": {
            "es": "H0 para la pendiente es:",
            "en": "H0 for slope is:"
          },
          "hint": {
            "es": "La nula afirma ausencia de relación lineal."
          },
          "solution": {
            "es": "La hipótesis nula para la pendiente es que vale cero, es decir, que no hay relación lineal entre el predictor y la respuesta. La alternativa es que sea distinta de cero o mayor o menor, según el planteamiento."
          },
          "xp": 10,
          "answers": [
            "b1 = 0",
            "la pendiente es 0",
            "pendiente cero"
          ],
          "explain": {
            "es": "Si respondiste una desigualdad, has descrito la alternativa. La nula siempre contiene la igualdad porque permite calcular la distribución del estadístico bajo un valor concreto. Con pendiente cero, el predictor no aporta información lineal sobre la respuesta. Cualquier otro valor nulo convertiría el contraste en un problema distinto."
          }
        },
        {
          "id": "C8-L1-E4",
          "type": "mcq",
          "prompt": {
            "es": "Si el IC de la pendiente incluye 0, la pendiente es significativa.",
            "en": "If CI for slope includes 0, slope is significant."
          },
          "answer": 1,
          "hint": {
            "es": "El intervalo contiene los valores compatibles con los datos."
          },
          "solution": {
            "es": "Falso: si el intervalo de la pendiente incluye cero, la pendiente no es significativa al nivel usado, porque cero es un valor compatible con los datos. La significación exige que todo el intervalo quede de un lado."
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
            "es": "Si respondiste «verdadero», has invertido la equivalencia entre intervalo y contraste. Un intervalo que cruza el cero indica que la evidencia no descarta la ausencia de relación lineal. La misma información aparece en el valor p: sería mayor que el nivel."
          }
        },
        {
          "id": "C8-L1-E5",
          "type": "short",
          "prompt": {
            "es": "gl para inferencia en regresión:",
            "en": "df for regression inference:"
          },
          "hint": {
            "es": "Dos parámetros estimados."
          },
          "solution": {
            "es": "Los grados de libertad para la inferencia en una regresión simple son n menos dos, porque se estiman intercepto y pendiente. En una regresión múltiple se resta uno más por cada predictor adicional."
          },
          "xp": 10,
          "answers": [
            "n-2",
            "n menos 2"
          ],
          "explain": {
            "es": "Si respondiste n, has ignorado los parámetros estimados. Cada coeficiente consume un grado de libertad, y ese consumo se refleja en la distribución t del modelo. Confundirlo cambia el valor crítico y puede alterar la conclusión en los casos límite."
          }
        }
      ]
    },
    {
      "id": "C8-L2",
      "slug": "intervalos-de-prediccion",
      "minutes": 11,
      "title": {
        "es": "Intervalos de predicción",
        "en": "Prediction intervals"
      },
      "hook": {
        "es": "'¿En qué rango caerá la nota de un estudiante que estudia 5 horas?' El intervalo de predicción responde, y es más ancho que el IC.",
        "en": "'What range will a student's grade fall in if they study 5 hours?' The prediction interval answers, and it's wider than the CI."
      },
      "theory": {
        "es": "**IC para la media** de Y dado X=x: rango para la media de todos los Y con ese X.\n**Intervalo de predicción**: rango para un **individuo** Y con ese X.\n\nEl intervalo de predicción es siempre más ancho porque incluye la variabilidad individual (residuo) además de la incertidumbre de la media.\n\n$$\\hat y \\pm t^* \\cdot s_e \\sqrt{1 + \\frac{1}{n} + \\frac{(x-\\bar x)^2}{\\sum(x_i-\\bar x)^2}}$$",
        "en": "**CI for the mean** of Y given X=x: range for the mean of all Y with that X.\n**Prediction interval**: range for an **individual** Y with that X.\n\nPrediction interval is always wider because it includes individual variability (residual) plus mean uncertainty.\n\n$$\\hat y \\pm t^* \\cdot s_e \\sqrt{1 + \\frac{1}{n} + \\frac{(x-\\bar x)^2}{\\sum(x_i-\\bar x)^2}}$$"
      },
      "formulas": [
        {
          "latex": "$\\hat y \\pm t^* s_e \\sqrt{1+\\frac1n+\\frac{(x-\\bar x)^2}{\\sum(x_i-\\bar x)^2}}$",
          "name": {
            "es": "Intervalo de predicción",
            "en": "Prediction interval"
          }
        }
      ],
      "example": {
        "es": "Para X=5 horas, ŷ=60. El IC para la media puede ser (58, 62), pero el intervalo de predicción puede ser (48, 72) (más ancho por la variabilidad individual).",
        "en": "For X=5 hours, ŷ=60. CI for mean might be (58, 62), but prediction interval might be (48, 72) (wider due to individual variability)."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "El intervalo de predicción es para un...",
            "en": "Prediction interval is for an..."
          },
          "answer": 0,
          "hint": {
            "es": "Individuo.",
            "en": "Individual."
          },
          "solution": {
            "es": "Un individuo (no la media).",
            "en": "An individual (not the mean)."
          },
          "choices": [
            {
              "es": "individuo",
              "en": "individuo"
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
            "es": "El intervalo de predicción es siempre más... que el IC.",
            "en": "Prediction interval is always ... than CI."
          },
          "answer": 0,
          "hint": {
            "es": "Ancho.",
            "en": "Wider."
          },
          "solution": {
            "es": "Ancho (incluye variabilidad individual).",
            "en": "Wider (includes individual variability)."
          },
          "choices": [
            {
              "es": "ancho",
              "en": "ancho"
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
            "es": "El IC para la media es para la...",
            "en": "CI for mean is for the..."
          },
          "answer": 0,
          "hint": {
            "es": "Media.",
            "en": "Mean."
          },
          "solution": {
            "es": "La media de todos los Y con ese X.",
            "en": "Mean of all Y with that X."
          },
          "choices": [
            {
              "es": "media",
              "en": "media"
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
          "es": "**Error común:** confundir IC para la media con intervalo de predicción. El primero es para la media; el segundo, para un individuo.",
          "en": "**Common mistake:** confusing CI for mean with prediction interval. Former is for mean; latter for an individual."
        }
      ],
      "exercises": [
        {
          "id": "C8-L2-E1",
          "type": "short",
          "prompt": {
            "es": "El intervalo de predicción es para:",
            "en": "Prediction interval is for:"
          },
          "hint": {
            "es": "Incluye la variabilidad del caso, no solo la de la recta."
          },
          "solution": {
            "es": "El intervalo de predicción es para un individuo: estima el rango de valores de una nueva observación. El intervalo de confianza, en cambio, es para la media de la respuesta en ese valor del predictor."
          },
          "xp": 10,
          "answers": [
            "un individuo",
            "una observacion individual",
            "un valor individual"
          ],
          "explain": {
            "es": "Si respondiste «la media», has descrito el intervalo de confianza. La diferencia práctica es grande: el de predicción es siempre más ancho porque añade la variabilidad del propio caso. Confundirlos promete una precisión que el modelo no tiene para predecir individuos."
          }
        },
        {
          "id": "C8-L2-E2",
          "type": "short",
          "prompt": {
            "es": "El intervalo de predicción es más ancho que el IC porque:",
            "en": "Prediction interval is wider than CI because:"
          },
          "hint": {
            "es": "Además de la incertidumbre de la recta, hay dispersión de los casos."
          },
          "solution": {
            "es": "El intervalo de predicción es más ancho que el de confianza porque incluye la variabilidad individual alrededor de la recta, además de la incertidumbre sobre la posición de la recta."
          },
          "xp": 10,
          "answers": [
            "incluye variabilidad individual",
            "la variabilidad del individuo",
            "variabilidad individual"
          ],
          "explain": {
            "es": "Si respondiste que usa z en lugar de t, has buscado una diferencia de distribución donde hay una diferencia de fuentes de error. La recta se conoce con cierta precisión, pero cada observación se desvía de ella. Esa segunda fuente es la que ensancha el intervalo de predicción."
          }
        },
        {
          "id": "C8-L2-E3",
          "type": "short",
          "prompt": {
            "es": "El IC para la media es para:",
            "en": "CI for mean is for:"
          },
          "hint": {
            "es": "No describe un caso, sino el promedio en ese valor del predictor."
          },
          "solution": {
            "es": "El intervalo de confianza para la media describe el rango de valores plausibles para la respuesta media cuando el predictor toma un valor concreto. No describe a un individuo."
          },
          "xp": 10,
          "answers": [
            "la media de todos los casos con ese x",
            "la media",
            "la respuesta media"
          ],
          "explain": {
            "es": "Si respondiste «un individuo», has confundido los dos intervalos. El de confianza se estrecha con más datos y se centra en el valor esperado; el de predicción mantiene un ancho mínimo por la dispersión residual. Usar el primero para predecir casos produce promesas incumplidas."
          }
        },
        {
          "id": "C8-L2-E4",
          "type": "mcq",
          "prompt": {
            "es": "El intervalo de predicción siempre es más ancho que el IC.",
            "en": "Prediction interval is always wider than CI."
          },
          "answer": 0,
          "hint": {
            "es": "El de predicción añade un término dentro de la raíz."
          },
          "solution": {
            "es": "Verdadero: el intervalo de predicción es siempre más ancho que el de confianza, porque su error incluye el término de variabilidad individual además de la incertidumbre de la recta."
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
            "es": "Si respondiste «falso», conviene comparar las fórmulas: la del intervalo de predicción añade un uno dentro de la raíz. Ese término nunca desaparece, ni siquiera con muestras enormes. Por eso la predicción de individuos tiene un límite de precisión que no depende del tamaño."
          }
        },
        {
          "id": "C8-L2-E5",
          "type": "short",
          "prompt": {
            "es": "Para predecir un valor individual, se usa:",
            "en": "To predict an individual value, use:"
          },
          "hint": {
            "es": "Se quiere cubrir una observación futura, no un promedio."
          },
          "solution": {
            "es": "Para predecir un valor individual se usa el intervalo de predicción, que incluye la variabilidad del caso. El intervalo de confianza solo cubre la media esperada."
          },
          "xp": 10,
          "answers": [
            "intervalo de prediccion",
            "prediccion",
            "el de prediccion"
          ],
          "explain": {
            "es": "Si respondiste «el intervalo de confianza», has prometido una precisión excesiva. El de confianza se refiere al promedio y es más estrecho; usarlo para un caso concreto subestima la incertidumbre. En previsiones operativas, esa diferencia se traduce en roturas de stock o excesos."
          }
        }
      ]
    },
    {
      "id": "C8-L3",
      "slug": "supuestos-regresion",
      "minutes": 11,
      "title": {
        "es": "Supuestos de la regresión",
        "en": "Regression assumptions"
      },
      "hook": {
        "es": "La regresión lineal tiene supuestos. Si no se cumplen, las inferencias son inválidas.",
        "en": "Linear regression has assumptions. If not met, inferences are invalid."
      },
      "theory": {
        "es": "**Supuestos (LINE)**:\n1. **L**inealidad: la relación es lineal.\n2. **I**ndependencia: los residuos son independientes.\n3. **N**ormalidad: los residuos son normales.\n4. **E**qual variance (homocedasticidad): varianza constante de los residuos.\n\n**Verificación**:\n- Linealidad y homocedasticidad: gráfico de residuos vs ajustados.\n- Normalidad: Q-Q plot de residuos.\n- Independencia: diseño del estudio.\n\nSi se violan: transformaciones (log, sqrt), regresión robusta, o modelos no lineales.",
        "en": "**Assumptions (LINE)**:\n1. **L**inearity: relation is linear.\n2. **I**ndependence: residuals are independent.\n3. **N**ormality: residuals are normal.\n4. **E**qual variance (homoscedasticity): constant residual variance.\n\n**Verification**:\n- Linearity and homoscedasticity: residual vs fitted plot.\n- Normality: Q-Q plot of residuals.\n- Independence: study design.\n\nIf violated: transformations (log, sqrt), robust regression, or nonlinear models."
      },
      "formulas": [],
      "example": {
        "es": "Si los residuos forman un embudo (más dispersos a la derecha), hay heterocedasticidad. Transforma Y con log y vuelve a ajustar.",
        "en": "If residuals form a funnel (more spread to the right), there's heteroscedasticity. Transform Y with log and refit."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "LINE significa:",
            "en": "LINE stands for:"
          },
          "answer": 0,
          "hint": {
            "es": "L, I, N, E.",
            "en": "L, I, N, E."
          },
          "solution": {
            "es": "Linealidad, Independencia, Normalidad, Equal variance.",
            "en": "Linearity, Independence, Normality, Equal variance."
          },
          "choices": [
            {
              "es": "Linealidad, Independencia, Normalidad, Equal variance",
              "en": "Linealidad, Independencia, Normalidad, Equal variance"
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
            "es": "La homocedasticidad se verifica con:",
            "en": "Homoscedasticity is checked with:"
          },
          "answer": 0,
          "hint": {
            "es": "Gráfico de residuos vs ajustados.",
            "en": "Residual vs fitted plot."
          },
          "solution": {
            "es": "Gráfico de residuos vs ajustados.",
            "en": "Residual vs fitted plot."
          },
          "choices": [
            {
              "es": "residuos vs ajustados",
              "en": "residuos vs ajustados"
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
            "es": "La normalidad de residuos se verifica con:",
            "en": "Residual normality is checked with:"
          },
          "answer": 0,
          "hint": {
            "es": "Q-Q plot.",
            "en": "Q-Q plot."
          },
          "solution": {
            "es": "Q-Q plot de residuos.",
            "en": "Q-Q plot of residuals."
          },
          "choices": [
            {
              "es": "Q-Q plot",
              "en": "Q-Q plot"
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
          "es": "**Error común:** asumir que los supuestos se cumplen sin verificar. Siempre revisa los residuos.",
          "en": "**Common mistake:** assuming assumptions hold without checking. Always review residuals."
        }
      ],
      "exercises": [
        {
          "id": "C8-L3-E1",
          "type": "short",
          "prompt": {
            "es": "LINE significa:",
            "en": "LINE stands for:"
          },
          "hint": {
            "es": "Es un acrónimo en inglés de cuatro supuestos."
          },
          "solution": {
            "es": "LINE resume los cuatro supuestos de la regresión lineal: linealidad, independencia de los errores, normalidad de los residuos y varianza constante, es decir, homocedasticidad."
          },
          "xp": 10,
          "answers": [
            "linealidad independencia normalidad varianza igual",
            "linealidad, independencia, normalidad, varianza constante",
            "linealidad independencia normalidad homocedasticidad",
            "linealidad independencia normalidad y homocedasticidad",
            "linealidad independencia normalidad y varianza constante",
            "linealidad independencia de los errores normalidad varianza constante"
          ],
          "explain": {
            "es": "Si respondiste otra combinación, has olvidado alguno de los cuatro. El acrónimo es una ayuda mnemotécnica, no una teoría: cada supuesto se comprueba con un gráfico distinto. La independencia se garantiza con el diseño; los otros tres se diagnostican con residuos."
          }
        },
        {
          "id": "C8-L3-E2",
          "type": "short",
          "prompt": {
            "es": "La homocedasticidad se verifica con:",
            "en": "Homoscedasticity is checked with:"
          },
          "hint": {
            "es": "Se busca un patrón de embudo."
          },
          "solution": {
            "es": "La homocedasticidad se verifica con un gráfico de residuos frente a valores ajustados, buscando un patrón de embudo o de dispersión cambiante. Las pruebas formales complementan la inspección visual."
          },
          "xp": 10,
          "answers": [
            "residuos vs ajustados",
            "grafico de residuos",
            "residuos frente a ajustados"
          ],
          "explain": {
            "es": "Si respondiste «Q-Q plot», has comprobado normalidad. El gráfico de cuantiles evalúa la forma de los residuos, no su dispersión. Confundir ambos diagnósticos lleva a transformar datos por el motivo equivocado o a ignorar una heterocedasticidad evidente. Si el embudo aparece, la varianza no es constante y hay que corregir."
          }
        },
        {
          "id": "C8-L3-E3",
          "type": "short",
          "prompt": {
            "es": "La normalidad de residuos se verifica con:",
            "en": "Residual normality is checked with:"
          },
          "hint": {
            "es": "Compara los cuantiles de los residuos con los de una normal."
          },
          "solution": {
            "es": "La normalidad de los residuos se verifica con un gráfico Q-Q, que compara los cuantiles observados con los esperados de una normal. Una desviación sistemática en los extremos indica colas distintas."
          },
          "xp": 10,
          "answers": [
            "q-q plot",
            "grafico q-q",
            "cuantiles"
          ],
          "explain": {
            "es": "Si respondiste «residuos vs ajustados», has evaluado linealidad y varianza, no forma. El Q-Q responde a otra pregunta: si la distribución de los errores se parece a una campana. Con muestras grandes, las pruebas formales detectan desviaciones triviales, así que el gráfico informa mejor."
          }
        },
        {
          "id": "C8-L3-E4",
          "type": "mcq",
          "prompt": {
            "es": "Si los residuos forman un embudo, hay heterocedasticidad.",
            "en": "If residuals form a funnel, there's heteroscedasticity."
          },
          "answer": 0,
          "hint": {
            "es": "La dispersión crece con el valor ajustado."
          },
          "solution": {
            "es": "Verdadero: si los residuos forman un embudo, hay heterocedasticidad, porque la varianza del error cambia con el nivel de la respuesta. Eso invalida los errores estándar calculados con varianza constante."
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
            "es": "Si respondiste «falso», conviene ver el efecto: los intervalos serán demasiado estrechos en una zona y demasiado anchos en otra. La solución es transformar la respuesta, usar errores robustos o modelar la varianza. Ignorar el patrón produce conclusiones con precisión falsa."
          }
        },
        {
          "id": "C8-L3-E5",
          "type": "mcq",
          "prompt": {
            "es": "Si se violan los supuestos, se puede:",
            "en": "If assumptions are violated, you can:"
          },
          "choices": [
            {
              "es": "Ignorarlos",
              "en": "Ignore them"
            },
            {
              "es": "Transformar variables",
              "en": "Transform variables"
            },
            {
              "es": "Usar más datos",
              "en": "Use more data"
            },
            {
              "es": "Cambiar α",
              "en": "Change α"
            }
          ],
          "answer": 1,
          "hint": {
            "es": "Hay alternativas antes de descartar el análisis."
          },
          "solution": {
            "es": "Si se violan los supuestos se puede transformar la variable, usar errores estándar robustos, añadir términos al modelo o cambiar de enfoque. Lo que no es aceptable es ignorarlos sin declararlo."
          },
          "xp": 10,
          "explain": {
            "es": "Si respondiste «ignorarlos», has elegido la opción que produce conclusiones frágiles. Cada violación tiene su remedio: la no linealidad pide un término adicional, la heterocedasticidad pide errores robustos, la dependencia pide un modelo distinto. Lo importante es que la corrección responda al diagnóstico."
          }
        }
      ]
    },
    {
      "id": "C8-L4",
      "slug": "regresion-multiple-intro",
      "minutes": 10,
      "title": {
        "es": "Regresión múltiple (intro",
        "en": "Multiple regression (intro)"
      },
      "hook": {
        "es": "Con una variable predictora puedes predecir; con varias, controlas por confusores y mejoras la predicción.",
        "en": "With one predictor you can predict; with several, you control for confounders and improve prediction."
      },
      "theory": {
        "es": "**Regresión múltiple**: $\\hat y = b_0 + b_1 x_1 + b_2 x_2 + ... + b_k x_k$.\n\nCada $b_j$ es el efecto de $x_j$ **manteniendo las demás constantes** (ceteris paribus).\n\n**$R^2$ ajustado**: penaliza por el número de predictores. $\\bar R^2 = 1 - (1-R^2)\\frac{n-1}{n-k-1}$.\n\n**Multicolinealidad**: si los predictores están muy correlacionados, los coeficientes son inestables.",
        "en": "**Multiple regression**: $\\hat y = b_0 + b_1 x_1 + b_2 x_2 + ... + b_k x_k$.\n\nEach $b_j$ is the effect of $x_j$ **holding others constant** (ceteris paribus).\n\n**Adjusted $R^2$**: penalizes for number of predictors. $\\bar R^2 = 1 - (1-R^2)\\frac{n-1}{n-k-1}$.\n\n**Multicollinearity**: if predictors are highly correlated, coefficients are unstable."
      },
      "formulas": [
        {
          "latex": "$\\hat y = b_0 + b_1 x_1 + ... + b_k x_k$",
          "name": {
            "es": "Regresión múltiple",
            "en": "Multiple regression"
          }
        },
        {
          "latex": "$\\bar R^2 = 1 - (1-R^2)\\frac{n-1}{n-k-1}$",
          "name": {
            "es": "R² ajustado",
            "en": "Adjusted R²"
          }
        }
      ],
      "example": {
        "es": "Predecir precio de casa: precio = b0 + b1·m² + b2·habitaciones + b3·edad. b1 es el efecto de cada m² adicional, manteniendo habitaciones y edad constantes.",
        "en": "Predict house price: price = b0 + b1·m² + b2·rooms + b3·age. b1 is the effect of each additional m², holding rooms and age constant."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "En regresión múltiple, cada coeficiente mide el efecto manteniendo las demás...",
            "en": "In multiple regression, each coefficient measures the effect holding others..."
          },
          "answer": 0,
          "hint": {
            "es": "Constantes.",
            "en": "Constant."
          },
          "solution": {
            "es": "Constantes (ceteris paribus).",
            "en": "Constant (ceteris paribus)."
          },
          "choices": [
            {
              "es": "constantes",
              "en": "constantes"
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
            "es": "R² ajustado penaliza por...",
            "en": "Adjusted R² penalizes for..."
          },
          "answer": 0,
          "hint": {
            "es": "Nº de predictores.",
            "en": "Number of predictors."
          },
          "solution": {
            "es": "Número de predictores.",
            "en": "Number of predictors."
          },
          "choices": [
            {
              "es": "número de predictores",
              "en": "número de predictores"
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
            "es": "Multicolinealidad ocurre cuando los predictores están...",
            "en": "Multicollinearity occurs when predictors are..."
          },
          "answer": 0,
          "hint": {
            "es": "Muy correlacionados.",
            "en": "Highly correlated."
          },
          "solution": {
            "es": "Muy correlacionados.",
            "en": "Highly correlated."
          },
          "choices": [
            {
              "es": "muy correlacionados",
              "en": "muy correlacionados"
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
          "es": "**Error común:** usar R² (no ajustado) para comparar modelos con distinto número de predictores. Usa R² ajustado.",
          "en": "**Common mistake:** using R² (not adjusted) to compare models with different numbers of predictors. Use adjusted R²."
        }
      ],
      "exercises": [
        {
          "id": "C8-L4-E1",
          "type": "mcq",
          "prompt": {
            "es": "En regresión múltiple, cada coeficiente mide:",
            "en": "In multiple regression, each coefficient measures:"
          },
          "choices": [
            {
              "es": "El efecto total",
              "en": "Total effect"
            },
            {
              "es": "El efecto manteniendo las demás constantes",
              "en": "Effect holding others constant"
            },
            {
              "es": "La correlación",
              "en": "Correlation"
            },
            {
              "es": "La media",
              "en": "The mean"
            }
          ],
          "answer": 1,
          "hint": {
            "es": "Se mantienen constantes las demás variables del modelo."
          },
          "solution": {
            "es": "En una regresión múltiple, cada coeficiente mide el cambio en la respuesta por unidad de su predictor, manteniendo las demás variables constantes. Esa es la interpretación condicional."
          },
          "xp": 10,
          "explain": {
            "es": "Si respondiste que mide el efecto total, has ignorado la condición. El coeficiente compara unidades que comparten el resto de variables, y esa comparación puede corresponder a pocos casos. Su lectura correcta exige declarar qué se mantiene fijo y comprobar que existen casos con esas características."
          }
        },
        {
          "id": "C8-L4-E2",
          "type": "short",
          "prompt": {
            "es": "R² ajustado se usa para:",
            "en": "Adjusted R² is used for:"
          },
          "hint": {
            "es": "El R² bruto siempre sube al añadir variables."
          },
          "solution": {
            "es": "El coeficiente de determinación ajustado se usa para comparar modelos con distinto número de predictores, porque penaliza la inclusión de variables que no aportan información suficiente."
          },
          "xp": 10,
          "answers": [
            "comparar modelos con distinto numero de predictores",
            "comparar modelos",
            "penalizar predictores"
          ],
          "explain": {
            "es": "Si respondiste que sirve para calcular la pendiente, has confundido una medida de ajuste con un parámetro. El ajustado corrige el optimismo del bruto, que crece al añadir variables aunque sean ruido. Por eso es el criterio habitual al comparar modelos anidados."
          }
        },
        {
          "id": "C8-L4-E3",
          "type": "mcq",
          "prompt": {
            "es": "La multicolinealidad hace los coeficientes inestables.",
            "en": "Multicollinearity makes coefficients unstable."
          },
          "answer": 0,
          "hint": {
            "es": "Dos predictores casi redundantes reparten su efecto."
          },
          "solution": {
            "es": "Verdadero: la multicolinealidad hace los coeficientes inestables, porque el modelo no puede separar el efecto de predictores muy correlacionados. Los errores estándar crecen y los signos pueden cambiar."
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
            "es": "Si respondiste «falso», conviene imaginar dos variables casi idénticas: el modelo reparte su efecto de forma arbitraria y pequeños cambios en los datos alteran los coeficientes. La predicción puede seguir siendo buena, pero la interpretación individual deja de ser fiable."
          }
        },
        {
          "id": "C8-L4-E4",
          "type": "short",
          "prompt": {
            "es": "La multicolinealidad ocurre cuando:",
            "en": "Multicollinearity occurs when:"
          },
          "hint": {
            "es": "Dos variables aportan casi la misma información."
          },
          "solution": {
            "es": "La multicolinealidad ocurre cuando los predictores están muy correlacionados entre sí, de modo que aportan información redundante y el modelo no puede separar sus efectos."
          },
          "xp": 10,
          "answers": [
            "los predictores estan muy correlacionados",
            "predictores correlacionados",
            "alta correlacion entre predictores"
          ],
          "explain": {
            "es": "Si respondiste que los predictores son independientes, has descrito la situación ideal. La multicolinealidad es lo contrario: solapamiento. Se detecta con factores de inflación de la varianza y se corrige eliminando variables, combinándolas o usando regularización. El factor de inflación de la varianza cuantifica ese solapamiento."
          }
        },
        {
          "id": "C8-L4-E5",
          "type": "mcq",
          "prompt": {
            "es": "R² ajustado penaliza por el número de predictores.",
            "en": "Adjusted R² penalizes for number of predictors."
          },
          "answer": 0,
          "hint": {
            "es": "El bruto no descuenta los predictores inútiles."
          },
          "solution": {
            "es": "Verdadero: el coeficiente de determinación ajustado penaliza por el número de predictores, de modo que solo sube si la nueva variable aporta más de lo que cuesta en complejidad."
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
            "es": "Si respondiste «falso», conviene recordar que el bruto nunca baja al añadir variables, aunque sean ruido puro. El ajustado introduce una corrección por grados de libertad y por eso puede disminuir. Esa propiedad lo hace útil para elegir entre modelos de distinto tamaño."
          }
        }
      ]
    }
  ]
};
