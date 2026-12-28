export default {
  "id": "C7",
  "slug": "anova",
  "title": {
    "es": "C7 — ANOVA",
    "en": "C7 — ANOVA"
  },
  "summary": {
    "es": "Análisis de varianza de un factor.",
    "en": "One-way analysis of variance."
  },
  "lessons": [
    {
      "id": "C7-L1",
      "slug": "concepto-anova",
      "minutes": 11,
      "title": {
        "es": "Concepto de ANOVA",
        "en": "ANOVA concept"
      },
      "hook": {
        "es": "'¿Hay diferencia entre 3 o más grupos?' La ANOVA responde con una sola prueba, no con múltiples t-tests.",
        "en": "'Is there a difference among 3 or more groups?' ANOVA answers with a single test, not multiple t-tests."
      },
      "theory": {
        "es": "**ANOVA** (Análisis de Varianza): compara las medias de $k \\ge 3$ grupos.\n\nEn lugar de hacer $\\binom{k}{2}$ pruebas t (que inflan el error tipo I), ANOVA hace una sola prueba F.\n\nH0: todas las medias son iguales ($\\mu_1 = \\mu_2 = ... = \\mu_k$).\nH1: al menos una media difiere.",
        "en": "**ANOVA** (Analysis of Variance): compares means of $k \\ge 3$ groups.\n\nInstead of $\\binom{k}{2}$ t-tests (which inflate type I error), ANOVA does a single F test.\n\nH0: all means equal ($\\mu_1 = \\mu_2 = ... = \\mu_k$).\nH1: at least one mean differs."
      },
      "formulas": [
        {
          "latex": "$H_0: \\mu_1 = \\mu_2 = ... = \\mu_k$",
          "name": {
            "es": "Hipótesis ANOVA",
            "en": "ANOVA hypotheses"
          }
        }
      ],
      "example": {
        "es": "Comparar las notas de 3 clases. En lugar de 3 pruebas t (A vs B, A vs C, B vs C), una ANOVA prueba si hay alguna diferencia.",
        "en": "Compare grades of 3 classes. Instead of 3 t-tests (A vs B, A vs C, B vs C), one ANOVA tests if there's any difference."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "ANOVA compara...",
            "en": "ANOVA compares..."
          },
          "answer": 0,
          "hint": {
            "es": "Medias de ≥3 grupos.",
            "en": "Means of ≥3 groups."
          },
          "solution": {
            "es": "Medias de k ≥ 3 grupos.",
            "en": "Means of k ≥ 3 groups."
          },
          "choices": [
            {
              "es": "medias de ≥3 grupos",
              "en": "medias de ≥3 grupos"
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
            "es": "H0 en ANOVA:",
            "en": "H0 in ANOVA:"
          },
          "answer": 0,
          "hint": {
            "es": "Todas iguales.",
            "en": "All equal."
          },
          "solution": {
            "es": "Todas las medias son iguales.",
            "en": "All means are equal."
          },
          "choices": [
            {
              "es": "todas las medias iguales",
              "en": "todas las medias iguales"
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
            "es": "ANOVA evita inflar el error tipo I al hacer...",
            "en": "ANOVA avoids inflating type I error by doing..."
          },
          "answer": 0,
          "hint": {
            "es": "Una sola prueba F.",
            "en": "A single F test."
          },
          "solution": {
            "es": "Una sola prueba F.",
            "en": "A single F test."
          },
          "choices": [
            {
              "es": "una sola prueba",
              "en": "una sola prueba"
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
          "es": "**Error común:** hacer múltiples pruebas t para comparar 3+ grupos. Eso infla el error tipo I (probabilidad de falso positivo).",
          "en": "**Common mistake:** running multiple t-tests to compare 3+ groups. That inflates type I error (false positive probability)."
        }
      ],
      "exercises": [
        {
          "id": "C7-L1-E1",
          "type": "short",
          "prompt": {
            "es": "ANOVA se usa para comparar:",
            "en": "ANOVA is used to compare:"
          },
          "hint": {
            "es": "Con dos grupos basta una prueba t."
          },
          "solution": {
            "es": "La ANOVA se usa para comparar las medias de tres o más grupos, porque una sola prueba global evita la acumulación de errores de las comparaciones por pares."
          },
          "xp": 10,
          "answers": [
            "3 o mas grupos",
            "tres o mas grupos",
            "varios grupos"
          ],
          "explain": {
            "es": "Si respondiste «2 grupos», has elegido la herramienta más simple: con dos grupos, la prueba t y la ANOVA son equivalentes. La ventaja aparece con tres o más, cuando comparar por pares multiplica la probabilidad de al menos un falso positivo."
          }
        },
        {
          "id": "C7-L1-E2",
          "type": "short",
          "prompt": {
            "es": "H0 en ANOVA:",
            "en": "H0 in ANOVA:"
          },
          "hint": {
            "es": "La nula siempre afirma ausencia de diferencia global."
          },
          "solution": {
            "es": "La hipótesis nula de la ANOVA afirma que todas las medias poblacionales son iguales. La alternativa sostiene que al menos una difiere, sin especificar cuál."
          },
          "xp": 10,
          "answers": [
            "todas las medias son iguales",
            "las medias son iguales",
            "igualdad de medias"
          ],
          "explain": {
            "es": "Si respondiste «al menos una media difiere», has descrito la alternativa. La nula es la igualdad global, y se pone a prueba porque permite calcular una distribución de referencia. El rechazo no identifica el grupo responsable: para eso hacen falta comparaciones posteriores."
          }
        },
        {
          "id": "C7-L1-E3",
          "type": "mcq",
          "prompt": {
            "es": "Hacer múltiples t-tests infla el error tipo I.",
            "en": "Multiple t-tests inflate type I error."
          },
          "answer": 0,
          "hint": {
            "es": "Cada prueba adicional es otra oportunidad de falso positivo."
          },
          "solution": {
            "es": "Verdadero: hacer múltiples pruebas t sobre los mismos datos infla el error de tipo I, porque cada contraste añade una oportunidad de rechazar por azar. La ANOVA evita esa acumulación con una sola prueba global."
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
            "es": "Si respondiste «falso», conviene calcularlo: con cuatro grupos hay seis comparaciones y, si todas las medias fueran iguales, la probabilidad de al menos un falso positivo al 5 % supera el 26 %. Ese efecto es la razón por la que la secuencia correcta es ANOVA primero y post-hoc después."
          }
        },
        {
          "id": "C7-L1-E4",
          "type": "mcq",
          "prompt": {
            "es": "ANOVA usa el estadístico:",
            "en": "ANOVA uses the statistic:"
          },
          "choices": [
            {
              "es": "t",
              "en": "t"
            },
            {
              "es": "z",
              "en": "z"
            },
            {
              "es": "F",
              "en": "F"
            },
            {
              "es": "χ²",
              "en": "χ²"
            }
          ],
          "answer": 2,
          "hint": {
            "es": "Es el cociente de dos varianzas."
          },
          "solution": {
            "es": "La ANOVA usa el estadístico F, que es el cociente entre la variabilidad de las medias de grupo y la variabilidad dentro de los grupos. Su distribución depende de dos juegos de grados de libertad."
          },
          "xp": 10,
          "explain": {
            "es": "Si respondiste t, has pensado en la comparación de dos grupos. El estadístico F generaliza esa idea: en lugar de comparar medias por pares, compara la varianza entre grupos con la varianza interna. Su valor esperado bajo la nula es aproximadamente uno."
          }
        },
        {
          "id": "C7-L1-E5",
          "type": "short",
          "prompt": {
            "es": "ANOVA compara:",
            "en": "ANOVA compares:"
          },
          "hint": {
            "es": "La varianza es el medio, no el objeto de comparación."
          },
          "solution": {
            "es": "La ANOVA compara medias, aunque lo haga analizando varianzas. Descompone la variabilidad total para decidir si las diferencias entre medias son mayores de lo que el azar explicaría."
          },
          "xp": 10,
          "answers": [
            "medias",
            "las medias"
          ],
          "explain": {
            "es": "Si respondiste «varianzas», has confundido el instrumento con el objetivo. La prueba se llama análisis de la varianza porque usa la descomposición de la variabilidad, pero la pregunta es sobre las medias. Esa confusión es frecuente por el nombre y conviene deshacerla."
          }
        }
      ]
    },
    {
      "id": "C7-L2",
      "slug": "estadistico-f",
      "minutes": 11,
      "title": {
        "es": "El estadístico F",
        "en": "The F statistic"
      },
      "hook": {
        "es": "F es el cociente entre la variabilidad entre grupos y la variabilidad dentro de los grupos. Si F es grande, hay diferencias.",
        "en": "F is the ratio of between-group variability to within-group variability. If F is large, there are differences."
      },
      "theory": {
        "es": "**Estadístico F**:\n$$F = \\frac{MS_{\\text{entre}}}{MS_{\\text{dentro}}}$$\n\n- $MS_{\\text{entre}}$: varianza entre medias de grupo (cuánto difieren los grupos).\n- $MS_{\\text{dentro}}$: varianza dentro de los grupos (ruido).\n\nSi $F \\approx 1$, no hay diferencias (la variabilidad entre grupos es comparable al ruido). Si $F \\gg 1$, hay diferencias.\n\nGrados de libertad: $gl_1 = k-1$ (entre), $gl_2 = N-k$ (dentro).",
        "en": "**F statistic**:\n$$F = \\frac{MS_{\\text{between}}}{MS_{\\text{within}}}$$\n\n- $MS_{\\text{between}}$: variance between group means (how much groups differ).\n- $MS_{\\text{within}}$: variance within groups (noise).\n\nIf $F \\approx 1$, no differences (between-group variability comparable to noise). If $F \\gg 1$, there are differences.\n\nDegrees of freedom: $df_1 = k-1$ (between), $df_2 = N-k$ (within)."
      },
      "formulas": [
        {
          "latex": "$F = \\frac{MS_{\\text{entre}}}{MS_{\\text{dentro}}}$",
          "name": {
            "es": "Estadístico F",
            "en": "F statistic"
          }
        },
        {
          "latex": "$gl_1 = k-1,\\; gl_2 = N-k$",
          "name": {
            "es": "Grados de libertad",
            "en": "Degrees of freedom"
          }
        }
      ],
      "example": {
        "es": "3 grupos, 10 por grupo (N=30). gl1 = 2, gl2 = 27. Si F = 4,5, se compara con F_{0,05, 2, 27} ≈ 3,35. 4,5 > 3,35 → rechaza H0.",
        "en": "3 groups, 10 per group (N=30). df1 = 2, df2 = 27. If F = 4.5, compare with F_{0.05, 2, 27} ≈ 3.35. 4.5 > 3.35 → reject H0."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "F = MS_entre /",
            "en": "F = MS_between /"
          },
          "answer": 0,
          "hint": {
            "es": "MS_dentro.",
            "en": "MS_within."
          },
          "solution": {
            "es": "MS_dentro (dentro de los grupos).",
            "en": "MS_within (within groups)."
          },
          "choices": [
            {
              "es": "MS_dentro",
              "en": "MS_dentro"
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
            "es": "Si F ≈ 1, concluimos...",
            "en": "If F ≈ 1, we conclude..."
          },
          "answer": 0,
          "hint": {
            "es": "No hay diferencias.",
            "en": "No differences."
          },
          "solution": {
            "es": "No hay diferencias significativas.",
            "en": "No significant differences."
          },
          "choices": [
            {
              "es": "no hay diferencias",
              "en": "no hay diferencias"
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
            "es": "gl1 = k -",
            "en": "df1 = k -"
          },
          "answer": 3,
          "tol": 0.001,
          "hint": {
            "es": "1.",
            "en": "1."
          },
          "solution": {
            "es": "1.",
            "en": "1."
          },
          "choices": [
            {
              "es": "2",
              "en": "2"
            },
            {
              "es": "0.5",
              "en": "0.5"
            },
            {
              "es": "0",
              "en": "0"
            },
            {
              "es": "1",
              "en": "1"
            }
          ]
        }
      ],
      "misconceptions": [
        {
          "es": "**Error común:** pensar que F grande 'garantiza' diferencias. Hay que comparar con el valor crítico o calcular el p-valor.",
          "en": "**Common mistake:** thinking large F 'guarantees' differences. You must compare with critical value or compute p-value."
        }
      ],
      "exercises": [
        {
          "id": "C7-L2-E1",
          "type": "short",
          "prompt": {
            "es": "F = MS_entre /",
            "en": "F = MS_between /"
          },
          "hint": {
            "es": "La señal se divide por el ruido interno."
          },
          "solution": {
            "es": "El estadístico F es la media cuadrática entre grupos dividida por la media cuadrática dentro de los grupos. Ese cociente compara la señal con el ruido."
          },
          "xp": 10,
          "answers": [
            "ms dentro",
            "ms_within",
            "media cuadratica dentro"
          ],
          "explain": {
            "es": "Si respondiste n o k, has puesto en el denominador un tamaño en lugar de una varianza. La F es un cociente de dos estimaciones de varianza, y por eso su valor de referencia es uno. Cualquier otra cantidad en el denominador rompe la interpretación."
          }
        },
        {
          "id": "C7-L2-E2",
          "type": "short",
          "prompt": {
            "es": "Si F ≈ 1:",
            "en": "If F ≈ 1:"
          },
          "hint": {
            "es": "Señal y ruido son del mismo tamaño."
          },
          "solution": {
            "es": "Si F es aproximadamente uno, no hay evidencia de diferencias entre las medias, porque la variabilidad entre grupos es similar a la variabilidad interna."
          },
          "xp": 10,
          "answers": [
            "no hay diferencias",
            "no hay evidencia de diferencias",
            "compatible con la igualdad"
          ],
          "explain": {
            "es": "Si respondiste «hay diferencias», has invertido la lectura. Un cociente cercano a uno indica que la separación de las medias es la esperable por azar. Valores muy superiores a uno son los que sugieren que la señal supera al ruido."
          }
        },
        {
          "id": "C7-L2-E3",
          "type": "mcq",
          "prompt": {
            "es": "gl1 si k=4.",
            "en": "df1 if k=4."
          },
          "answer": 2,
          "tol": 0.001,
          "hint": {
            "es": "Se estima una media por grupo menos la global."
          },
          "solution": {
            "es": "Con cuatro grupos, los grados de libertad del numerador son 3, porque se calculan cuatro medias y una media global. El resultado es k menos uno."
          },
          "xp": 10,
          "choices": [
            {
              "es": "2",
              "en": "2"
            },
            {
              "es": "4",
              "en": "4"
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
            "es": "Si respondiste 4, has usado el número de grupos sin restar la media global. Los grados de libertad reflejan cuánta información independiente queda tras estimar los parámetros. Ese valor determina la distribución F y, con ella, el valor crítico. Ese número también se llama grados de libertad del numerador."
          }
        },
        {
          "id": "C7-L2-E4",
          "type": "mcq",
          "prompt": {
            "es": "gl2 si N=30, k=3.",
            "en": "df2 if N=30, k=3."
          },
          "answer": 0,
          "tol": 0.001,
          "hint": {
            "es": "Cada grupo consume un grado de libertad."
          },
          "solution": {
            "es": "Con 30 observaciones y 3 grupos, los grados de libertad del denominador son 27, es decir, N menos k. Esa cifra mide la información disponible para estimar la variabilidad interna."
          },
          "xp": 10,
          "choices": [
            {
              "es": "27",
              "en": "27"
            },
            {
              "es": "26",
              "en": "26"
            },
            {
              "es": "28",
              "en": "28"
            },
            {
              "es": "54",
              "en": "54"
            }
          ],
          "explain": {
            "es": "Si respondiste 29, has restado solo uno. El denominador de la ANOVA estima la variabilidad dentro de cada grupo, y cada grupo requiere su propia media. Por eso se restan tantos grados como grupos, no solo uno. Con grupos muy desiguales, ese reparto cambia y conviene revisarlo."
          }
        },
        {
          "id": "C7-L2-E5",
          "type": "short",
          "prompt": {
            "es": "F mide:",
            "en": "F measures:"
          },
          "hint": {
            "es": "Es un cociente de dos varianzas."
          },
          "solution": {
            "es": "El estadístico F mide la variabilidad entre grupos dividida por la variabilidad dentro de los grupos. Si el cociente es grande, las medias se separan más de lo que el azar explicaría."
          },
          "xp": 10,
          "answers": [
            "variabilidad entre grupos / dentro de grupos",
            "cociente de varianzas",
            "entre y dentro"
          ],
          "explain": {
            "es": "Si respondiste «la media», has descrito lo que se compara, no la medida. F no es una media: es un cociente adimensional de dos varianzas. Esa forma permite comparar problemas con escalas distintas y explica por qué su valor de referencia es uno."
          }
        }
      ]
    },
    {
      "id": "C7-L3",
      "slug": "supuestos-anova",
      "minutes": 10,
      "title": {
        "es": "Supuestos de ANOVA",
        "en": "ANOVA assumptions"
      },
      "hook": {
        "es": "La ANOVA tiene supuestos. Si no se cumplen, los resultados son poco fiables.",
        "en": "ANOVA has assumptions. If not met, results are unreliable."
      },
      "theory": {
        "es": "**Supuestos**:\n1. **Independencia**: las observaciones son independientes.\n2. **Normalidad**: los residuos son normales (o n grande por grupo).\n3. **Homocedasticidad**: varianzas iguales entre grupos ($\\sigma_1^2 = ... = \\sigma_k^2$).\n\n**Verificación**:\n- Normalidad: Q-Q plot, Shapiro-Wilk.\n- Homocedasticidad: test de Levene o Bartlett.\n\nSi se violan: ANOVA de Welch (no asume varianzas iguales) o Kruskal-Wallis (no paramétrico).",
        "en": "**Assumptions**:\n1. **Independence**: observations are independent.\n2. **Normality**: residuals are normal (or large n per group).\n3. **Homoscedasticity**: equal variances across groups ($\\sigma_1^2 = ... = \\sigma_k^2$).\n\n**Verification**:\n- Normality: Q-Q plot, Shapiro-Wilk.\n- Homoscedasticity: Levene or Bartlett test.\n\nIf violated: Welch ANOVA (doesn't assume equal variances) or Kruskal-Wallis (non-parametric)."
      },
      "formulas": [],
      "example": {
        "es": "Si el test de Levene da p < 0,05, las varianzas son distintas. Usa ANOVA de Welch en lugar de la estándar.",
        "en": "If Levene's test gives p < 0.05, variances differ. Use Welch ANOVA instead of standard."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "ANOVA asume varianzas...",
            "en": "ANOVA assumes variances..."
          },
          "answer": 0,
          "hint": {
            "es": "Iguales.",
            "en": "Equal."
          },
          "solution": {
            "es": "Iguales (homocedasticidad).",
            "en": "Equal (homoscedasticity)."
          },
          "choices": [
            {
              "es": "iguales",
              "en": "iguales"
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
            "es": "Si las varianzas son distintas, usa...",
            "en": "If variances differ, use..."
          },
          "answer": 0,
          "hint": {
            "es": "Welch.",
            "en": "Welch."
          },
          "solution": {
            "es": "ANOVA de Welch.",
            "en": "Welch ANOVA."
          },
          "choices": [
            {
              "es": "ANOVA de Welch",
              "en": "ANOVA de Welch"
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
            "es": "Si los datos no son normales, usa...",
            "en": "If data aren't normal, use..."
          },
          "answer": 0,
          "hint": {
            "es": "Kruskal-Wallis.",
            "en": "Kruskal-Wallis."
          },
          "solution": {
            "es": "Kruskal-Wallis (no paramétrico).",
            "en": "Kruskal-Wallis (non-parametric)."
          },
          "choices": [
            {
              "es": "Kruskal-Wallis",
              "en": "Kruskal-Wallis"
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
          "es": "**Error común:** usar ANOVA sin verificar los supuestos. Con varianzas distintas o datos no normales, los resultados son poco fiables.",
          "en": "**Common mistake:** using ANOVA without checking assumptions. With unequal variances or non-normal data, results are unreliable."
        }
      ],
      "exercises": [
        {
          "id": "C7-L3-E1",
          "type": "short",
          "prompt": {
            "es": "ANOVA asume:",
            "en": "ANOVA assumes:"
          },
          "hint": {
            "es": "Son tres: diseño, forma y varianza."
          },
          "solution": {
            "es": "La ANOVA asume independencia de las observaciones, normalidad de los residuos y homocedasticidad, es decir, varianzas similares entre grupos."
          },
          "xp": 10,
          "answers": [
            "independencia, normalidad y homocedasticidad",
            "los tres supuestos",
            "independencia normalidad homocedasticidad"
          ],
          "explain": {
            "es": "Si respondiste «solo normalidad», has olvidado dos supuestos. La independencia se garantiza con el diseño y es el más crítico; la homocedasticidad tiene correcciones como Welch; la normalidad importa sobre todo con muestras pequeñas. Ordenar esa jerarquía evita dedicar esfuerzo a lo secundario."
          }
        },
        {
          "id": "C7-L3-E2",
          "type": "short",
          "prompt": {
            "es": "Si las varianzas son distintas, usa:",
            "en": "If variances differ, use:"
          },
          "hint": {
            "es": "Es la versión que no supone varianzas iguales."
          },
          "solution": {
            "es": "Si las varianzas son distintas se usa la ANOVA de Welch, que estima cada varianza por separado y ajusta los grados de libertad. Es la opción robusta por defecto."
          },
          "xp": 10,
          "answers": [
            "anova de welch",
            "welch"
          ],
          "explain": {
            "es": "Si respondiste «ANOVA estándar», has aplicado una prueba cuya suposición acaba de fallar. Con varianzas desiguales, el denominador común no representa bien a todos los grupos y el valor p puede ser engañoso. Welch corrige ese problema con un coste mínimo de potencia."
          }
        },
        {
          "id": "C7-L3-E3",
          "type": "short",
          "prompt": {
            "es": "Para verificar homocedasticidad se usa:",
            "en": "To check homoscedasticity use:"
          },
          "hint": {
            "es": "Es robusta frente a la falta de normalidad."
          },
          "solution": {
            "es": "Para verificar la homocedasticidad se usa la prueba de Levene, que contrasta la igualdad de varianzas y es robusta frente a desviaciones de la normalidad. Bartlett es más potente pero exige normalidad."
          },
          "xp": 10,
          "answers": [
            "levene",
            "prueba de levene",
            "test de levene"
          ],
          "explain": {
            "es": "Si respondiste Shapiro-Wilk, has comprobado normalidad, no varianzas. Ambas pruebas se usan en el diagnóstico, pero responden a preguntas distintas. Elegir la equivocada deja sin comprobar el supuesto que realmente amenaza la validez de la ANOVA. Si Levene da un valor p bajo, la igualdad de varianzas queda en duda."
          }
        },
        {
          "id": "C7-L3-E4",
          "type": "short",
          "prompt": {
            "es": "Si los datos no son normales, alternativa no paramétrica:",
            "en": "If data aren't normal, non-parametric alternative:"
          },
          "hint": {
            "es": "Compara rangos en lugar de medias."
          },
          "solution": {
            "es": "Si los datos no son normales, la alternativa no paramétrica a la ANOVA es la prueba de Kruskal-Wallis, que compara rangos y no supone una forma concreta de la distribución."
          },
          "xp": 10,
          "answers": [
            "kruskal-wallis",
            "kruskal wallis"
          ],
          "explain": {
            "es": "Si respondiste «ANOVA estándar», has insistido en un supuesto que falla. Kruskal-Wallis responde a una pregunta parecida, sobre la tendencia central, usando posiciones en lugar de valores. Su interpretación es menos directa: no compara medias exactas, sino distribuciones. Con grupos pequeños y distribuciones muy distintas, su potencia baja."
          }
        },
        {
          "id": "C7-L3-E5",
          "type": "mcq",
          "prompt": {
            "es": "La ANOVA es robusta a violaciones leves de normalidad.",
            "en": "ANOVA is robust to mild normality violations."
          },
          "answer": 0,
          "hint": {
            "es": "La normalidad de los residuos, no de los datos, es lo que se supone."
          },
          "solution": {
            "es": "Verdadero: la ANOVA es razonablemente robusta a violaciones leves de normalidad, sobre todo con grupos equilibrados y tamaños moderados. El problema aparece con muestras pequeñas y valores extremos."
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
            "es": "Si respondiste «falso», conviene recordar que el teorema central del límite también actúa sobre las medias de grupo. Con tamaños razonables, la distribución de F se aproxima a la teórica aunque los datos no sean perfectamente normales. La homocedasticidad y la independencia son más críticas."
          }
        }
      ]
    },
    {
      "id": "C7-L4",
      "slug": "post-hoc",
      "minutes": 10,
      "title": {
        "es": "Comparaciones post-hoc",
        "en": "Post-hoc comparisons"
      },
      "hook": {
        "es": "Si ANOVA rechaza H0, sabes que hay diferencias, pero no cuáles. Las comparaciones post-hoc las identifican.",
        "en": "If ANOVA rejects H0, you know there are differences, but not which. Post-hoc comparisons identify them."
      },
      "theory": {
        "es": "**Post-hoc**: comparaciones por pares después de un ANOVA significativo. Corrigen el error tipo I por múltiples comparaciones.\n\n- **Tukey HSD**: para comparaciones por pares (todas las combinaciones). Controla la tasa de error familiar (FWER).\n- **Bonferroni**: divide α por el número de comparaciones.\n- **Dunnett**: compara cada grupo con un control.\n\nSolo se hacen si ANOVA es significativa.",
        "en": "**Post-hoc**: pairwise comparisons after a significant ANOVA. Correct for type I error from multiple comparisons.\n\n- **Tukey HSD**: for pairwise comparisons (all combinations). Controls family-wise error rate (FWER).\n- **Bonferroni**: divides α by number of comparisons.\n- **Dunnett**: compares each group to a control.\n\nOnly done if ANOVA is significant."
      },
      "formulas": [
        {
          "latex": "$\\alpha_{\\text{Bonferroni}} = \\alpha / m$",
          "name": {
            "es": "Bonferroni",
            "en": "Bonferroni"
          }
        }
      ],
      "example": {
        "es": "ANOVA significativa con 3 grupos → 3 comparaciones por pares. Tukey HSD ajusta los p-valores para que la tasa de error familiar sea 0,05.",
        "en": "Significant ANOVA with 3 groups → 3 pairwise comparisons. Tukey HSD adjusts p-values so family-wise error rate is 0.05."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Post-hoc se hace solo si ANOVA es...",
            "en": "Post-hoc is done only if ANOVA is..."
          },
          "answer": 0,
          "hint": {
            "es": "Significativa.",
            "en": "Significant."
          },
          "solution": {
            "es": "Significativa.",
            "en": "Significant."
          },
          "choices": [
            {
              "es": "significativa",
              "en": "significativa"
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
            "es": "Tukey HSD controla la tasa de error...",
            "en": "Tukey HSD controls the ... error rate."
          },
          "answer": 0,
          "hint": {
            "es": "Familiar.",
            "en": "Family-wise."
          },
          "solution": {
            "es": "Familiar (FWER).",
            "en": "Family-wise (FWER)."
          },
          "choices": [
            {
              "es": "familiar",
              "en": "familiar"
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
            "es": "Bonferroni divide α por el número de...",
            "en": "Bonferroni divides α by the number of..."
          },
          "answer": 0,
          "hint": {
            "es": "Comparaciones.",
            "en": "Comparisons."
          },
          "solution": {
            "es": "Comparaciones.",
            "en": "Comparisons."
          },
          "choices": [
            {
              "es": "comparaciones",
              "en": "comparaciones"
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
          "es": "**Error común:** hacer comparaciones por pares sin corrección (pruebas t sin ajuste). Eso infla el error tipo I.",
          "en": "**Common mistake:** doing pairwise comparisons without correction (unadjusted t-tests). That inflates type I error."
        }
      ],
      "exercises": [
        {
          "id": "C7-L4-E1",
          "type": "short",
          "prompt": {
            "es": "Post-hoc se hace si:",
            "en": "Post-hoc is done if:"
          },
          "hint": {
            "es": "Solo tiene sentido buscar diferencias si la prueba global las detectó."
          },
          "solution": {
            "es": "El análisis post-hoc se hace si la ANOVA es significativa, porque solo entonces tiene sentido investigar qué grupos difieren. Si la prueba global no rechaza, las comparaciones por pares carecen de justificación."
          },
          "xp": 10,
          "answers": [
            "anova es significativa",
            "si la anova es significativa",
            "hay rechazo"
          ],
          "explain": {
            "es": "Si respondiste «si la ANOVA no es significativa», has invertido la secuencia. Comparar pares sin un rechazo previo multiplica los falsos positivos y convierte el análisis en una búsqueda. La secuencia correcta protege la interpretación global. Hacerlo antes convierte el análisis en una búsqueda de diferencias."
          }
        },
        {
          "id": "C7-L4-E2",
          "type": "short",
          "prompt": {
            "es": "Tukey HSD se usa para:",
            "en": "Tukey HSD is used for:"
          },
          "hint": {
            "es": "Controla el error de la familia completa."
          },
          "solution": {
            "es": "Tukey HSD se usa para comparar todos los pares de grupos manteniendo el error de la familia bajo control. Es menos conservador que Bonferroni en ese escenario."
          },
          "xp": 10,
          "answers": [
            "comparar todos los pares",
            "todos los pares",
            "comparaciones por pares"
          ],
          "explain": {
            "es": "Si respondiste «comparar con un control», has descrito Dunnett. La diferencia importa: Tukey diseña el conjunto de comparaciones entre todos los pares, mientras Dunnett solo compara cada grupo con una referencia. Elegir el método cambia la potencia del análisis. El método devuelve intervalos simultáneos, no comparaciones aisladas."
          }
        },
        {
          "id": "C7-L4-E3",
          "type": "short",
          "prompt": {
            "es": "Bonferroni corrige por:",
            "en": "Bonferroni corrects for:"
          },
          "hint": {
            "es": "Cada contraste adicional infla el error global."
          },
          "solution": {
            "es": "Bonferroni corrige por múltiples comparaciones dividiendo el nivel de significación entre el número de contrastes. Es sencillo y conservador."
          },
          "xp": 10,
          "answers": [
            "multiples comparaciones",
            "las comparaciones multiples",
            "multiplicidad"
          ],
          "explain": {
            "es": "Si respondiste «la varianza», has buscado una corrección estadística donde hay una corrección de nivel. Bonferroni no cambia las varianzas ni los datos: cambia el umbral con el que se declara significación. Su coste es la pérdida de potencia cuando hay muchas comparaciones."
          }
        },
        {
          "id": "C7-L4-E4",
          "type": "mcq",
          "prompt": {
            "es": "Bonferroni: α=0,05, 4 comparaciones → α por comparación.",
            "en": "Bonferroni: α=0.05, 4 comparisons → α per comparison."
          },
          "answer": 0,
          "tol": 0.0001,
          "hint": {
            "es": "Divide el nivel entre el número de comparaciones."
          },
          "solution": {
            "es": "0,05 entre 4 es 0,0125, así que cada comparación se evalúa con ese nivel ajustado. El resultado es más exigente que el 5 % original."
          },
          "xp": 10,
          "choices": [
            {
              "es": "0.0125",
              "en": "0.0125"
            },
            {
              "es": "0.025",
              "en": "0.025"
            },
            {
              "es": "-0.9875",
              "en": "-0.9875"
            },
            {
              "es": "1.0125",
              "en": "1.0125"
            }
          ],
          "explain": {
            "es": "Si respondiste 0,2, has invertido el cociente. Bonferroni reparte el presupuesto de error entre las comparaciones, de modo que el nivel por contraste baja al aumentar el número. Ese reparto garantiza que el error global no supere el nivel original."
          }
        },
        {
          "id": "C7-L4-E5",
          "type": "mcq",
          "prompt": {
            "es": "Hacer pruebas t sin corrección infla el error tipo I.",
            "en": "Unadjusted t-tests inflate type I error."
          },
          "answer": 0,
          "hint": {
            "es": "Cada prueba extra añade una oportunidad de rechazo falso."
          },
          "solution": {
            "es": "Verdadero: hacer pruebas t sin corrección infla el error de tipo I cuando se comparan varios grupos. La corrección de Bonferroni o el uso de Tukey mantienen el error global bajo control."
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
            "es": "Si respondiste «falso», conviene cuantificarlo: con cinco comparaciones al 5 %, la probabilidad de al menos un falso positivo supera el 22 % si todas las hipótesis son nulas. El resultado global deja de tener el nivel que aparenta, y por eso el ajuste no es opcional."
          }
        }
      ]
    }
  ]
};
