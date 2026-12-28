export default {
  "id": "A6",
  "slug": "dos-variables",
  "title": {
    "es": "A6 — Dos variables",
    "en": "A6 — Two variables"
  },
  "summary": {
    "es": "Covarianza, correlación de Pearson y Spearman, regresión lineal simple.",
    "en": "Covariance, Pearson and Spearman correlation, simple linear regression."
  },
  "lessons": [
    {
      "id": "A6-L1",
      "slug": "covarianza",
      "minutes": 11,
      "title": {
        "es": "Covarianza",
        "en": "Covariance"
      },
      "hook": {
        "es": "¿Se mueven juntas o en direcciones opuestas? La covarianza lo mide, pero en unidades raras.",
        "en": "Do they move together or in opposite directions? Covariance measures it, but in odd units."
      },
      "theory": {
        "es": "**Covarianza** entre $X$ e $Y$:\n$$\\text{Cov}(X,Y) = \\frac{\\sum (x_i-\\bar x)(y_i-\\bar y)}{n-1}$$\n\n- Positiva: cuando X sube, Y tiende a subir.\n- Negativa: cuando X sube, Y tiende a bajar.\n- Cero: sin relación lineal.\n\nProblema: su magnitud depende de las unidades (covarianza de altura-peso en cm·kg). Por eso se estandariza → correlación.",
        "en": "**Covariance** between $X$ and $Y$:\n$$\\text{Cov}(X,Y) = \\frac{\\sum (x_i-\\bar x)(y_i-\\bar y)}{n-1}$$\n\n- Positive: when X rises, Y tends to rise.\n- Negative: when X rises, Y tends to fall.\n- Zero: no linear relationship.\n\nProblem: its magnitude depends on units (height-weight covariance in cm·kg). So standardize → correlation."
      },
      "formulas": [
        {
          "latex": "$\\text{Cov}(X,Y)=\\frac{\\sum (x_i-\\bar x)(y_i-\\bar y)}{n-1}$",
          "name": {
            "es": "Covarianza muestral",
            "en": "Sample covariance"
          }
        }
      ],
      "example": {
        "es": "Altura y peso: si los altos pesan más, la covarianza es positiva. Altura y tiempo de carrera: los altos no corren más rápido → covarianza ≈ 0.",
        "en": "Height and weight: if taller people weigh more, covariance is positive. Height and race time: taller doesn't mean faster → covariance ≈ 0."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Covarianza positiva significa:",
            "en": "Positive covariance means:"
          },
          "answer": 0,
          "hint": {
            "es": "Juntas.",
            "en": "Together."
          },
          "solution": {
            "es": "Se mueven en la misma dirección.",
            "en": "They move in the same direction."
          },
          "choices": [
            {
              "es": "se mueven juntas",
              "en": "se mueven juntas"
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
            "es": "Covarianza negativa significa:",
            "en": "Negative covariance means:"
          },
          "answer": 0,
          "hint": {
            "es": "Opuestas.",
            "en": "Opposite."
          },
          "solution": {
            "es": "Se mueven en direcciones opuestas.",
            "en": "They move in opposite directions."
          },
          "choices": [
            {
              "es": "opuestas",
              "en": "opuestas"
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
            "es": "El problema de la covarianza es que depende de las...",
            "en": "Covariance's problem is dependence on..."
          },
          "answer": 0,
          "hint": {
            "es": "Unidades.",
            "en": "Units."
          },
          "solution": {
            "es": "Unidades.",
            "en": "Units."
          },
          "choices": [
            {
              "es": "unidades",
              "en": "unidades"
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
          "es": "**Error común:** interpretar la magnitud de la covarianza. Una covarianza de 1000 puede ser 'pequeña' si las variables tienen escalas grandes. Usa la correlación.",
          "en": "**Common mistake:** interpreting covariance magnitude. A covariance of 1000 can be 'small' if variables have large scales. Use correlation."
        }
      ],
      "exercises": [
        {
          "id": "A6-L1-E1",
          "type": "short",
          "prompt": {
            "es": "Si al crecer una variable la otra tiende a crecer, su covarianza indica:",
            "en": "If when one variable grows the other tends to grow, their covariance indicates:"
          },
          "answers": [
            "relacion directa",
            "directa",
            "positiva"
          ],
          "hint": {
            "es": "Cuando una crece, la otra también tiende a crecer."
          },
          "solution": {
            "es": "Una covarianza positiva indica relación directa: cuando una variable aumenta, la otra tiende a aumentar. Su magnitud no es interpretable porque depende de las unidades."
          },
          "explain": {
            "es": "Si respondiste «relación inversa», has invertido el signo. La covarianza positiva suma productos de desviaciones del mismo signo, y eso ocurre cuando ambas variables se mueven en la misma dirección. El signo informa de la dirección; la fuerza requiere normalizar y usar correlación."
          },
          "xp": 10
        },
        {
          "id": "A6-L1-E2",
          "type": "mcq",
          "prompt": {
            "es": "El principal problema de la covarianza es:",
            "en": "Covariance's main problem is:"
          },
          "choices": [
            {
              "es": "Que es lenta",
              "en": "It's slow"
            },
            {
              "es": "Que depende de las unidades",
              "en": "Depends on units"
            },
            {
              "es": "Que es siempre positiva",
              "en": "Always positive"
            },
            {
              "es": "Que requiere normalidad",
              "en": "Requires normality"
            }
          ],
          "answer": 1,
          "hint": {
            "es": "Piensa qué pasa al cambiar de metros a centímetros."
          },
          "solution": {
            "es": "El principal problema de la covarianza es que depende de las unidades: cambiar la escala de una variable multiplica su valor. Por eso no sirve para comparar fuerzas entre pares de variables distintos."
          },
          "explain": {
            "es": "Si respondiste «que es siempre positiva», la covarianza puede ser negativa. El problema real es la escala: la misma relación medida en kilos y en gramos produce covarianzas distintas. La correlación resuelve ese problema al dividir por las desviaciones y quedar adimensional."
          },
          "xp": 10
        },
        {
          "id": "A6-L1-E3",
          "type": "truefalse",
          "prompt": {
            "es": "Covarianza cero implica independencia.",
            "en": "Zero covariance implies independence."
          },
          "answer": false,
          "hint": {
            "es": "Cero covarianza solo descarta relación lineal."
          },
          "solution": {
            "es": "Falso: covarianza cero no implica independencia, porque puede existir una relación no lineal. Una relación en forma de U puede tener covarianza nula y dependencia clara."
          },
          "explain": {
            "es": "Si respondiste «verdadero», has confundido ausencia de relación lineal con ausencia de relación. La covarianza mide solo la parte lineal; otras formas de dependencia quedan invisibles. Por eso conviene mirar siempre el diagrama de dispersión antes de concluir. Un diagrama de dispersión lo muestra de inmediato y evita esa conclusión errónea."
          },
          "xp": 10
        },
        {
          "id": "A6-L1-E4",
          "type": "mcq",
          "prompt": {
            "es": "Para comparar fuerza de relación se usa:",
            "en": "To compare strength of relation use:"
          },
          "choices": [
            {
              "es": "La covarianza",
              "en": "Covariance"
            },
            {
              "es": "La correlación",
              "en": "Correlation"
            },
            {
              "es": "La media",
              "en": "The mean"
            },
            {
              "es": "La varianza",
              "en": "Variance"
            }
          ],
          "answer": 1,
          "hint": {
            "es": "Necesitas una medida que no dependa de las unidades."
          },
          "solution": {
            "es": "Para comparar la fuerza de una relación se usa la correlación, porque está acotada entre menos uno y uno y no depende de las unidades. La covarianza solo informa de la dirección."
          },
          "explain": {
            "es": "Si respondiste «la covarianza», has elegido una medida cuya magnitud no es comparable entre pares de variables. La correlación normaliza por las desviaciones y permite decir si una relación es fuerte o débil. Esa normalización supone relación lineal, así que también tiene límites."
          },
          "xp": 10
        },
        {
          "id": "A6-L1-E5",
          "type": "short",
          "prompt": {
            "es": "Si X e Y se mueven en direcciones opuestas, la covarianza es:",
            "en": "If X and Y move in opposite directions, covariance is:"
          },
          "answers": [
            "negativa"
          ],
          "hint": {
            "es": "Los productos de desviaciones tienen signos opuestos."
          },
          "solution": {
            "es": "Si X e Y se mueven en direcciones opuestas, la covarianza es negativa, porque los productos de sus desviaciones tienden a ser negativos. El signo resume la dirección de la relación."
          },
          "explain": {
            "es": "Si respondiste «positiva», has invertido la lógica del producto. Cuando una variable está por encima de su media y la otra por debajo, el producto de las desviaciones es negativo. Esa acumulación de productos negativos desplaza la covarianza hacia abajo."
          },
          "xp": 10
        }
      ]
    },
    {
      "id": "A6-L2",
      "slug": "correlacion-de-pearson",
      "minutes": 12,
      "title": {
        "es": "Correlación de Pearson",
        "en": "Pearson correlation"
      },
      "hook": {
        "es": "La correlación es la covarianza 'limpia': un número entre -1 y 1 que mide la fuerza y dirección de la relación lineal.",
        "en": "Correlation is 'clean' covariance: a number between -1 and 1 measuring strength and direction of linear relation."
      },
      "theory": {
        "es": "**Correlación de Pearson**: $r = \\frac{\\text{Cov}(X,Y)}{s_X s_Y}$. Rango: $-1 \\le r \\le 1$.\n\n- $r=1$: relación lineal positiva perfecta.\n- $r=-1$: negativa perfecta.\n- $r=0$: sin relación lineal.\n- $|r|>0,7$: fuerte; $0,3-0,7$: moderada; $<0,3$: débil.\n\n**$r^2$ (coeficiente de determinación)**: proporción de varianza de Y explicada por X.",
        "en": "**Pearson correlation**: $r = \\frac{\\text{Cov}(X,Y)}{s_X s_Y}$. Range: $-1 \\le r \\le 1$.\n\n- $r=1$: perfect positive linear relation.\n- $r=-1$: perfect negative.\n- $r=0$: no linear relation.\n- $|r|>0.7$: strong; $0.3-0.7$: moderate; $<0.3$: weak.\n\n**$r^2$ (coefficient of determination)**: proportion of Y's variance explained by X."
      },
      "formulas": [
        {
          "latex": "$r = \\frac{\\text{Cov}(X,Y)}{s_X s_Y}$",
          "name": {
            "es": "Correlación de Pearson",
            "en": "Pearson correlation"
          }
        },
        {
          "latex": "$r^2$",
          "name": {
            "es": "Coeficiente de determinación",
            "en": "Coefficient of determination"
          }
        }
      ],
      "example": {
        "es": "Altura y peso: r ≈ 0,6 (moderada-fuerte positiva). Si r = 0,8, entonces r² = 0,64: el 64 % de la variación del peso se explica por la altura.",
        "en": "Height and weight: r ≈ 0.6 (moderate-strong positive). If r = 0.8, then r² = 0.64: 64% of weight's variation is explained by height."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "r=0,8: ¿fuerte, moderada o débil?",
            "en": "r=0.8: strong, moderate or weak?"
          },
          "answer": 0,
          "hint": {
            "es": ">0,7.",
            "en": ">0.7."
          },
          "solution": {
            "es": "Fuerte.",
            "en": "Strong."
          },
          "choices": [
            {
              "es": "fuerte",
              "en": "fuerte"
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
            "es": "Si r=0,5, r² =",
            "en": "If r=0.5, r² ="
          },
          "answer": 1,
          "tol": 0.001,
          "hint": {
            "es": "0,5².",
            "en": "0.5²."
          },
          "solution": {
            "es": "0,25 (25 %).",
            "en": "0.25 (25%)."
          },
          "choices": [
            {
              "es": "-0.75",
              "en": "-0.75"
            },
            {
              "es": "0.25",
              "en": "0.25"
            },
            {
              "es": "0.5",
              "en": "0.5"
            },
            {
              "es": "1.25",
              "en": "1.25"
            }
          ]
        },
        {
          "prompt": {
            "es": "r=0 significa:",
            "en": "r=0 means:"
          },
          "answer": 0,
          "hint": {
            "es": "Sin relación lineal.",
            "en": "No linear relation."
          },
          "solution": {
            "es": "Sin relación lineal.",
            "en": "No linear relation."
          },
          "choices": [
            {
              "es": "sin relación lineal",
              "en": "sin relación lineal"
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
          "es": "**Error común:** creer que r=0 significa 'sin relación'. Solo significa 'sin relación *lineal*': puede haber relación cuadrática (U) con r≈0.",
          "en": "**Common mistake:** believing r=0 means 'no relation'. It means 'no *linear* relation': there can be quadratic (U) relation with r≈0."
        }
      ],
      "exercises": [
        {
          "id": "A6-L2-E1",
          "type": "numeric",
          "prompt": {
            "es": "Si r=0,6, r² =",
            "en": "If r=0.6, r² ="
          },
          "answer": 0.36,
          "tol": 0.001,
          "hint": {
            "es": "Eleva la correlación al cuadrado."
          },
          "solution": {
            "es": "0,6 al cuadrado es 0,36, así que la correlación explica el 36 % de la varianza. El resto queda en factores no medidos o en ruido."
          },
          "explain": {
            "es": "Si respondiste 0,6, has dejado la correlación sin elevar. El cuadrado convierte una medida de asociación en proporción de variabilidad explicada, y esa transformación es la que permite decir cuánto aporta una variable a la predicción de la otra. Es la razón por la que se reporta junto a la correlación y no en su lugar."
          },
          "xp": 10
        },
        {
          "id": "A6-L2-E2",
          "type": "short",
          "prompt": {
            "es": "r=-0,9 indica:",
            "en": "r=-0.9 indicates:"
          },
          "answers": [
            "relacion negativa fuerte",
            "negativa fuerte",
            "fuerte negativa"
          ],
          "hint": {
            "es": "El signo indica la dirección y el valor absoluto la fuerza."
          },
          "solution": {
            "es": "Una correlación de menos 0,9 indica una relación negativa fuerte: las variables se mueven en direcciones opuestas y los puntos se ajustan mucho a una recta descendente."
          },
          "explain": {
            "es": "Si respondiste «relación positiva fuerte», has leído el valor absoluto e ignorado el signo. La fuerza depende de la distancia a cero y la dirección del signo. Un menos 0,9 es tan fuerte como un 0,9, pero apunta en sentido contrario."
          },
          "xp": 10
        },
        {
          "id": "A6-L2-E3",
          "type": "short",
          "prompt": {
            "es": "r=0,2 se considera:",
            "en": "r=0.2 is considered:"
          },
          "answers": [
            "debil",
            "relacion debil"
          ],
          "hint": {
            "es": "Está lejos de uno y cerca de cero."
          },
          "solution": {
            "es": "Una correlación de 0,2 se considera débil, porque explica solo el 4 % de la varianza. Existe una asociación positiva, pero es demasiado pequeña para predecir con precisión."
          },
          "explain": {
            "es": "Si respondiste «moderada», has sobreestimado su fuerza. Las convenciones habituales consideran débil por debajo de 0,3, moderada hasta 0,7 y fuerte por encima. Esas etiquetas son orientativas y dependen del campo, pero el orden de magnitud ayuda a no exagerar."
          },
          "xp": 10
        },
        {
          "id": "A6-L2-E4",
          "type": "truefalse",
          "prompt": {
            "es": "r siempre está entre -1 y 1.",
            "en": "r is always between -1 and 1."
          },
          "answer": true,
          "hint": {
            "es": "Es una versión normalizada de la covarianza."
          },
          "solution": {
            "es": "Verdadero: la correlación de Pearson siempre está entre menos uno y uno, porque la covarianza se divide por el producto de las desviaciones. Los extremos corresponden a una relación lineal perfecta."
          },
          "explain": {
            "es": "Si respondiste «falso», conviene recordar la desigualdad de Cauchy-Schwarz, que garantiza ese rango. Un valor fuera del intervalo indica un error de cálculo. Los extremos solo se alcanzan cuando todos los puntos están exactamente sobre una recta. Si un cálculo ofrece 1,3, hay un error de fórmula o de datos."
          },
          "xp": 10
        },
        {
          "id": "A6-L2-E5",
          "type": "short",
          "prompt": {
            "es": "r² representa:",
            "en": "r² represents:"
          },
          "answers": [
            "la varianza explicada",
            "varianza explicada",
            "proporcion de varianza explicada"
          ],
          "hint": {
            "es": "Es la proporción de variabilidad de Y que la recta recoge."
          },
          "solution": {
            "es": "El coeficiente de determinación representa la proporción de varianza de la respuesta explicada por el predictor. Con una sola variable, equivale al cuadrado de la correlación."
          },
          "explain": {
            "es": "Si respondiste «la pendiente», has confundido una medida de ajuste con una de cambio. La pendiente dice cuánto cambia Y por unidad de X; el coeficiente de determinación dice qué parte de la variabilidad queda explicada. Son conceptos distintos y pueden moverse en direcciones diferentes."
          },
          "xp": 10
        }
      ]
    },
    {
      "id": "A6-L3",
      "slug": "correlacion-de-spearman",
      "minutes": 10,
      "title": {
        "es": "Correlación de Spearman",
        "en": "Spearman correlation"
      },
      "hook": {
        "es": "Pearson solo ve líneas rectas. Spearman ve cualquier relación monótona, incluso curvas.",
        "en": "Pearson only sees straight lines. Spearman sees any monotonic relation, even curves."
      },
      "theory": {
        "es": "**Spearman** ($\\rho$): correlación de Pearson pero sobre los **rangos** (posiciones ordenadas) en vez de los valores. Captura relaciones monótonas (siempre crecientes/decrecientes), lineales o no.\n\nUsa Spearman cuando:\n- Los datos son ordinales.\n- Hay outliers (Spearman es robusto).\n- La relación es monótona pero no lineal.\n\n**Kendall** ($\\tau$): otra correlación por rangos, más robusta con empates.",
        "en": "**Spearman** ($\\rho$): Pearson correlation but on **ranks** (ordered positions) instead of values. Captures monotonic relations (always increasing/decreasing), linear or not.\n\nUse Spearman when:\n- Data are ordinal.\n- There are outliers (Spearman is robust).\n- Relation is monotonic but nonlinear.\n\n**Kendall** ($\\tau$): another rank correlation, more robust with ties."
      },
      "formulas": [
        {
          "latex": "$\\rho = r_{\\text{rangos}}$",
          "name": {
            "es": "Spearman",
            "en": "Spearman"
          }
        }
      ],
      "example": {
        "es": "Relación entre experiencia (años) y salario: suele ser monótona pero no lineal (se aplana). Spearman la captura mejor que Pearson.",
        "en": "Relation between experience (years) and salary: usually monotonic but nonlinear (flattens). Spearman captures it better than Pearson."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Spearman se calcula sobre...",
            "en": "Spearman is computed on..."
          },
          "answer": 0,
          "hint": {
            "es": "Rangos.",
            "en": "Ranks."
          },
          "solution": {
            "es": "Rangos (posiciones ordenadas).",
            "en": "Ranks (ordered positions)."
          },
          "choices": [
            {
              "es": "rangos",
              "en": "rangos"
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
            "es": "Si hay outliers, preferir...",
            "en": "With outliers, prefer..."
          },
          "answer": 0,
          "hint": {
            "es": "Spearman.",
            "en": "Spearman."
          },
          "solution": {
            "es": "Spearman.",
            "en": "Spearman."
          },
          "choices": [
            {
              "es": "spearman",
              "en": "spearman"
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
            "es": "Spearman captura relaciones...",
            "en": "Spearman captures relations that are..."
          },
          "answer": 0,
          "hint": {
            "es": "Monótonas.",
            "en": "Monotonic."
          },
          "solution": {
            "es": "Monótonas.",
            "en": "Monotonic."
          },
          "choices": [
            {
              "es": "monótonas",
              "en": "monótonas"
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
          "es": "**Error común:** usar Pearson para datos ordinales o con outliers. Pearson es sensible a ambos; Spearman es la alternativa robusta.",
          "en": "**Common mistake:** using Pearson for ordinal data or with outliers. Pearson is sensitive to both; Spearman is the robust alternative."
        }
      ],
      "exercises": [
        {
          "id": "A6-L3-E1",
          "type": "short",
          "prompt": {
            "es": "Spearman se basa en:",
            "en": "Spearman is based on:"
          },
          "answers": [
            "rangos"
          ],
          "hint": {
            "es": "Sustituye cada valor por su posición ordenada."
          },
          "solution": {
            "es": "La correlación de Spearman se basa en los rangos: sustituye cada valor por su posición y calcula la correlación sobre esas posiciones. Así reduce el peso de los valores extremos."
          },
          "explain": {
            "es": "Si respondiste «valores originales», has descrito Pearson. Spearman transforma primero los datos en rangos, y esa transformación explica sus dos propiedades: resiste a los atípicos y capta relaciones monótonas aunque no sean lineales. Además, permite comparar variables medidas en escalas muy distintas sin transformarlas."
          },
          "xp": 10
        },
        {
          "id": "A6-L3-E2",
          "type": "short",
          "prompt": {
            "es": "Con outliers, mejor usar:",
            "en": "With outliers, better use:"
          },
          "answers": [
            "spearman"
          ],
          "hint": {
            "es": "Necesitas una medida que no se deje arrastrar por un punto extremo."
          },
          "solution": {
            "es": "Con valores atípicos conviene Spearman, porque trabaja con rangos y un punto extremo solo ocupa la primera o la última posición, sin arrastrar el coeficiente."
          },
          "explain": {
            "es": "Si respondiste «Pearson», has elegido la medida sensible a los extremos. Un solo valor alejado puede cambiar la correlación lineal de fuerte a moderada. Spearman conserva la información de orden y reduce ese efecto, a costa de perder la magnitud exacta."
          },
          "xp": 10
        },
        {
          "id": "A6-L3-E3",
          "type": "truefalse",
          "prompt": {
            "es": "Spearman captura relaciones monótonas no lineales.",
            "en": "Spearman captures monotonic nonlinear relations."
          },
          "answer": true,
          "hint": {
            "es": "Solo exige que la relación sea creciente o decreciente, no recta."
          },
          "solution": {
            "es": "Verdadero: Spearman captura relaciones monótonas no lineales, porque se basa en el orden y no en la forma exacta. Si al aumentar X, Y siempre aumenta, la correlación de rangos será alta aunque la curva no sea recta."
          },
          "explain": {
            "es": "Si respondiste «falso», has pensado en la linealidad de Pearson. Spearman detecta cualquier tendencia consistente, incluida una curva suave, porque solo compara posiciones. Su límite es distinto: no mide la forma ni la magnitud del cambio. Por eso se usa con variables ordinales o con relaciones crecientes pero curvadas."
          },
          "xp": 10
        },
        {
          "id": "A6-L3-E4",
          "type": "short",
          "prompt": {
            "es": "Para datos ordinales, la correlación adecuada es:",
            "en": "For ordinal data, appropriate correlation is:"
          },
          "answers": [
            "spearman",
            "correlacion de spearman"
          ],
          "hint": {
            "es": "Los datos ordinales solo permiten ordenar."
          },
          "solution": {
            "es": "Para datos ordinales la correlación adecuada es Spearman, porque solo requiere el orden de las observaciones y no supone distancias iguales entre categorías."
          },
          "explain": {
            "es": "Si respondiste «Pearson», has supuesto una escala numérica que los datos ordinales no garantizan. Con categorías ordenadas se sabe qué es mayor, pero no cuánto. Spearman respeta esa información limitada y evita atribuir diferencias que no se han medido. En escalas ordinales, suponer distancias iguales entre categorías es una decisión fuerte."
          },
          "xp": 10
        },
        {
          "id": "A6-L3-E5",
          "type": "mcq",
          "prompt": {
            "es": "Kendall (τ) es:",
            "en": "Kendall (τ) is:"
          },
          "choices": [
            {
              "es": "Una media",
              "en": "A mean"
            },
            {
              "es": "Otra correlación por rangos",
              "en": "Another rank correlation"
            },
            {
              "es": "Una varianza",
              "en": "A variance"
            },
            {
              "es": "Un test",
              "en": "A test"
            }
          ],
          "answer": 1,
          "hint": {
            "es": "Como Spearman, pero basada en concordancia de pares."
          },
          "solution": {
            "es": "Kendall es otra correlación por rangos: mide la concordancia entre pares de observaciones ordenadas. Suele dar valores algo menores que Spearman y se interpreta de forma similar."
          },
          "explain": {
            "es": "Si respondiste «una media», has confundido una medida de asociación con un resumen de tendencia central. Kendall compara pares concordantes y discordantes, y su valor también va de menos uno a uno. La elección entre Spearman y Kendall depende del contexto y de la tradición de cada campo."
          },
          "xp": 10
        }
      ]
    },
    {
      "id": "A6-L4",
      "slug": "regresion-lineal-simple",
      "minutes": 12,
      "title": {
        "es": "Regresión lineal simple",
        "en": "Simple linear regression"
      },
      "hook": {
        "es": "La regresión es la 'línea de mejor ajuste': dada una X, predice Y. Es la base de casi todo modelo predictivo.",
        "en": "Regression is the 'best-fit line': given X, predict Y. The basis of almost every predictive model."
      },
      "theory": {
        "es": "**Modelo**: $\\hat y = b_0 + b_1 x$. Se eligen $b_0, b_1$ para minimizar la suma de cuadrados de los residuos (mínimos cuadrados).\n\n$$b_1 = \\frac{\\sum (x_i-\\bar x)(y_i-\\bar y)}{\\sum (x_i-\\bar x)^2} = \\frac{\\text{Cov}(X,Y)}{s_X^2}$$\n$$b_0 = \\bar y - b_1 \\bar x$$\n\n**Residuo**: $e_i = y_i - \\hat y_i$ (lo que el modelo no explica). **$R^2$**: proporción de varianza explicada.",
        "en": "**Model**: $\\hat y = b_0 + b_1 x$. Choose $b_0, b_1$ to minimize sum of squared residuals (least squares).\n\n$$b_1 = \\frac{\\sum (x_i-\\bar x)(y_i-\\bar y)}{\\sum (x_i-\\bar x)^2} = \\frac{\\text{Cov}(X,Y)}{s_X^2}$$\n$$b_0 = \\bar y - b_1 \\bar x$$\n\n**Residual**: $e_i = y_i - \\hat y_i$ (what the model doesn't explain). **$R^2$**: proportion of variance explained."
      },
      "formulas": [
        {
          "latex": "$\\hat y = b_0 + b_1 x$",
          "name": {
            "es": "Recta de regresión",
            "en": "Regression line"
          }
        },
        {
          "latex": "$b_1 = \\frac{\\sum(x_i-\\bar x)(y_i-\\bar y)}{\\sum(x_i-\\bar x)^2}$",
          "name": {
            "es": "Pendiente",
            "en": "Slope"
          }
        }
      ],
      "example": {
        "es": "Horas de estudio (X) vs nota (Y). Si b1=2, cada hora extra suma 2 puntos. Si b0=50, con 0 horas se espera 50 (nota base).",
        "en": "Study hours (X) vs grade (Y). If b1=2, each extra hour adds 2 points. If b0=50, with 0 hours expect 50 (base grade)."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Si b1=3, ¿qué pasa a Y si X sube en 1?",
            "en": "If b1=3, what happens to Y if X rises by 1?"
          },
          "answer": 0,
          "hint": {
            "es": "Pendiente.",
            "en": "Slope."
          },
          "solution": {
            "es": "Y sube 3.",
            "en": "Y rises by 3."
          },
          "choices": [
            {
              "es": "sube 3",
              "en": "sube 3"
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
            "es": "El residuo es la diferencia entre...",
            "en": "The residual is the difference between..."
          },
          "answer": 0,
          "hint": {
            "es": "y - ŷ.",
            "en": "y - ŷ."
          },
          "solution": {
            "es": "Valor observado y predicho (y - ŷ).",
            "en": "Observed and predicted (y - ŷ)."
          },
          "choices": [
            {
              "es": "observado y predicho",
              "en": "observado y predicho"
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
            "es": "R² mide la proporción de varianza...",
            "en": "R² measures proportion of variance..."
          },
          "answer": 0,
          "hint": {
            "es": "Explicada.",
            "en": "Explained."
          },
          "solution": {
            "es": "Explicada por el modelo.",
            "en": "Explained by the model."
          },
          "choices": [
            {
              "es": "explicada",
              "en": "explicada"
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
          "es": "**Error común:** extrapolar la regresión fuera del rango de los datos. 'Si estudio 100 horas, saco 250' — imposible; el modelo solo vale donde hay datos.",
          "en": "**Common mistake:** extrapolating regression beyond data range. 'If I study 100 hours, I score 250' — impossible; the model only holds where data exists."
        }
      ],
      "exercises": [
        {
          "id": "A6-L4-E1",
          "type": "short",
          "prompt": {
            "es": "La pendiente b1 representa:",
            "en": "Slope b1 represents:"
          },
          "answers": [
            "el cambio en y por unidad de x",
            "cambio en y por unidad de x",
            "cambio por unidad"
          ],
          "hint": {
            "es": "Es la inclinación de la recta, con unidades de Y por unidad de X."
          },
          "solution": {
            "es": "La pendiente representa el cambio medio en Y por cada unidad de aumento en X. Sus unidades son las de Y divididas entre las de X, y por eso no es comparable entre escalas distintas."
          },
          "explain": {
            "es": "Si respondiste «el valor de Y cuando X es cero», has descrito el intercepto. La pendiente mide variación, no nivel. Confundirlos lleva a interpretar el punto de partida como ritmo de cambio, y ese error se propaga a cualquier predicción."
          },
          "xp": 10
        },
        {
          "id": "A6-L4-E2",
          "type": "mcq",
          "prompt": {
            "es": "El intercepto b0 es:",
            "en": "Intercept b0 is:"
          },
          "choices": [
            {
              "es": "El cambio en Y por unidad de X",
              "en": "Change in Y per unit of X"
            },
            {
              "es": "El valor de Y cuando X=0",
              "en": "Y value when X=0"
            },
            {
              "es": "El error",
              "en": "The error"
            },
            {
              "es": "La correlación",
              "en": "Correlation"
            }
          ],
          "answer": 1,
          "hint": {
            "es": "Es donde la recta corta el eje vertical."
          },
          "solution": {
            "es": "El intercepto es el valor esperado de Y cuando X vale cero. Puede tener sentido físico o ser una extrapolación sin significado, según el rango de datos."
          },
          "explain": {
            "es": "Si respondiste «el cambio en Y por unidad de X», has descrito la pendiente. El intercepto indica el nivel de partida, no la tasa de cambio. Cuando cero está fuera del rango observado, su interpretación es aritmética y no sustantiva."
          },
          "xp": 10
        },
        {
          "id": "A6-L4-E3",
          "type": "truefalse",
          "prompt": {
            "es": "Extrapolar la regresión fuera del rango de datos es seguro.",
            "en": "Extrapolating regression beyond data range is safe."
          },
          "answer": false,
          "hint": {
            "es": "Piensa qué ocurre si la relación cambia fuera del rango observado."
          },
          "solution": {
            "es": "Falso: extrapolar la regresión fuera del rango de datos no es seguro, porque la relación puede cambiar de forma y el modelo no tiene información para saberlo."
          },
          "explain": {
            "es": "Si respondiste «verdadero», has confiado en la recta más allá de donde fue estimada. La pendiente describe el tramo observado; fuera de él, el mecanismo puede ser distinto. Extrapolar es una hipótesis, no una predicción respaldada por los datos. Cuanto más lejos del rango, mayor es la incertidumbre y menos defendible la predicción."
          },
          "xp": 10
        },
        {
          "id": "A6-L4-E4",
          "type": "mcq",
          "prompt": {
            "es": "El residuo de una observación es:"
          },
          "choices": [
            {
              "es": "Observado menos predicho (y − ŷ)"
            },
            {
              "es": "Predicho menos observado (ŷ − y)"
            },
            {
              "es": "x menos y"
            },
            {
              "es": "La media de los residuos"
            }
          ],
          "answer": 0,
          "hint": {
            "es": "Se calcula con el valor real y el que la recta pronostica."
          },
          "solution": {
            "es": "El residuo es la diferencia entre el valor observado y el predicho por el modelo (y menos ŷ). Su signo indica si el modelo se queda corto o se pasa."
          },
          "explain": {
            "es": "Si respondiste «predicho menos observado», has invertido el signo: el residuo se define como observado menos predicho. Esa convención importa porque los residuos positivos indican que la recta subestima. Cambiar el orden cambia el signo de todos los residuos y, con él, la lectura del diagnóstico."
          },
          "xp": 10
        },
        {
          "id": "A6-L4-E5",
          "type": "short",
          "prompt": {
            "es": "R² = 0,81 significa:",
            "en": "R² = 0.81 means:"
          },
          "answers": [
            "81 % de varianza explicada",
            "81 de varianza explicada",
            "81% varianza explicada",
            "el 81 % de la varianza"
          ],
          "hint": {
            "es": "El coeficiente de determinación se lee como porcentaje de variabilidad recogida."
          },
          "solution": {
            "es": "Un coeficiente de determinación de 0,81 significa que el 81 % de la varianza de Y queda explicada por X. El 19 % restante se debe a otros factores o al azar."
          },
          "explain": {
            "es": "Si respondiste «correlación 0,81», has confundido el cuadrado con la correlación. La raíz de 0,81 es 0,9, así que la correlación sería 0,9. Confundir ambas cifras subestima la asociación y es un error frecuente al leer salidas de software. Leer bien esa cifra evita prometer una capacidad predictiva que el modelo no tiene."
          },
          "xp": 10
        }
      ]
    },
    {
      "id": "A6-L5",
      "slug": "correlacion-no-es-causalidad",
      "minutes": 10,
      "title": {
        "es": "Correlación ≠ causalidad",
        "en": "Correlation ≠ causation"
      },
      "hook": {
        "es": "'Los niños que duermen con la luz encendida tienen más miopía.' ¿La luz causa miopía? No: los padres miopes dejan la luz encendida y heredan la miopía.",
        "en": "'Children who sleep with lights on are more myopic.' Does light cause myopia? No: myopic parents leave lights on and pass on myopia."
      },
      "theory": {
        "es": "**Correlación no implica causalidad.** Una correlación puede deberse a:\n1. **Causalidad real** (X causa Y).\n2. **Causalidad inversa** (Y causa X).\n3. **Confusor** (Z causa ambas).\n4. **Coincidencia** (espuria).\n\nPara establecer causalidad se necesita: experimento aleatorizado, control de confusores, mecanismo plausible, temporalidad. La correlación es solo el primer paso.",
        "en": "**Correlation does not imply causation.** A correlation can be due to:\n1. **Real causation** (X causes Y).\n2. **Reverse causation** (Y causes X).\n3. **Confounding** (Z causes both).\n4. **Coincidence** (spurious).\n\nTo establish causation you need: randomized experiment, control of confounders, plausible mechanism, temporality. Correlation is just the first step."
      },
      "formulas": [],
      "example": {
        "es": "Ventas de helados y ahogamientos correlacionan (ambas suben en verano). Confusor: el calor. No es que los helados causen ahogamientos.",
        "en": "Ice cream sales and drownings correlate (both rise in summer). Confounder: heat. Ice cream doesn't cause drownings."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Una tercera variable que causa ambas se llama...",
            "en": "A third variable causing both is called..."
          },
          "answer": 0,
          "hint": {
            "es": "Confusor.",
            "en": "Confounder."
          },
          "solution": {
            "es": "Confusor.",
            "en": "Confounder."
          },
          "choices": [
            {
              "es": "confusor",
              "en": "confusor"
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
            "es": "Para establecer causalidad se necesita un...",
            "en": "To establish causation you need a..."
          },
          "answer": 0,
          "hint": {
            "es": "Experimento aleatorizado.",
            "en": "Randomized experiment."
          },
          "solution": {
            "es": "Experimento aleatorizado.",
            "en": "Randomized experiment."
          },
          "choices": [
            {
              "es": "experimento",
              "en": "experimento"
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
            "es": "'Los ricos tienen más libros y más salud' → libros y salud correlacionan por...",
            "en": "'Rich have more books and more health' → books and health correlate due to..."
          },
          "answer": 0,
          "hint": {
            "es": "Confusor (riqueza).",
            "en": "Confounder (wealth)."
          },
          "solution": {
            "es": "Confusor: la riqueza.",
            "en": "Confounder: wealth."
          },
          "choices": [
            {
              "es": "confusor",
              "en": "confusor"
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
          "es": "**Error común:** publicar 'X causa Y' a partir de una correlación observacional. Es el error más caro en ciencia y en marketing.",
          "en": "**Common mistake:** publishing 'X causes Y' from an observational correlation. The most expensive error in science and marketing."
        }
      ],
      "exercises": [
        {
          "id": "A6-L5-E1",
          "type": "mcq",
          "prompt": {
            "es": "Si dos variables tienen r = 0,9, ¿qué se puede concluir sobre la causalidad?",
            "en": "If two variables have r = 0.9, what can be concluded about causality?"
          },
          "choices": [
            {
              "es": "Siempre",
              "en": "Always"
            },
            {
              "es": "Nunca",
              "en": "Never"
            },
            {
              "es": "No necesariamente",
              "en": "Not necessarily"
            },
            {
              "es": "Solo si r>0,9",
              "en": "Only if r>0.9"
            }
          ],
          "answer": 2,
          "hint": {
            "es": "Un coeficiente alto no dice quién causa a quién."
          },
          "solution": {
            "es": "La correlación no implica causalidad necesariamente: un r alto puede deberse a un confusor, a causalidad invertida o a una coincidencia. Solo el diseño del estudio permite hablar de causa."
          },
          "explain": {
            "es": "Si elegiste «siempre», un r de 0,9 es una asociación fuerte, no una prueba de causa: el precio de una vivienda y su tamaño correlacionan, pero también los barrios confunden la relación. Si elegiste «nunca», recuerda que con un experimento sí se puede estimar causalidad."
          },
          "xp": 10
        },
        {
          "id": "A6-L5-E2",
          "type": "short",
          "prompt": {
            "es": "Una tercera variable que causa ambas se llama:",
            "en": "A third variable causing both is called:"
          },
          "answers": [
            "confusor",
            "variable confusora",
            "factor de confusion"
          ],
          "hint": {
            "es": "Influye en las dos variables y crea la apariencia de relación."
          },
          "solution": {
            "es": "Una tercera variable que causa ambas se llama confusor, porque confunde la lectura de la asociación. Controlarlo es condición para acercarse a una interpretación causal."
          },
          "explain": {
            "es": "Si respondiste «outlier», has descrito un valor extremo, no un mecanismo. El confusor actúa sobre todo el conjunto y genera una asociación sistemática. En el ejemplo del helado y los ahogamientos, el calor es el confusor: sube ambos y crea la apariencia de causa."
          },
          "xp": 10
        },
        {
          "id": "A6-L5-E3",
          "type": "truefalse",
          "prompt": {
            "es": "Para establecer causalidad basta con una correlación fuerte.",
            "en": "A strong correlation suffices to establish causation."
          },
          "answer": false,
          "hint": {
            "es": "Una asociación fuerte puede deberse a un tercer factor."
          },
          "solution": {
            "es": "Falso: una correlación fuerte no basta para establecer causalidad, porque puede existir un confusor o una relación inversa. Se necesita un diseño que descarte explicaciones alternativas."
          },
          "explain": {
            "es": "Si respondiste «verdadero», has confundido intensidad con dirección. Una correlación de 0,95 puede desaparecer al controlar una tercera variable. La fuerza mide ajuste, no mecanismo; la causalidad exige evidencia sobre cómo se genera el efecto. Controlar ese factor exige medirlo y ajustarlo, o bien aleatorizar la exposición."
          },
          "xp": 10
        },
        {
          "id": "A6-L5-E4",
          "type": "mcq",
          "prompt": {
            "es": "Helados y ahogamientos correlacionan por:",
            "en": "Ice cream and drownings correlate due to:"
          },
          "choices": [
            {
              "es": "Causalidad directa",
              "en": "Direct causation"
            },
            {
              "es": "Confusor (el calor",
              "en": "Confounder (heat)"
            },
            {
              "es": "Coincidencia",
              "en": "Coincidence"
            },
            {
              "es": "Causalidad inversa",
              "en": "Reverse causation"
            }
          ],
          "answer": 1,
          "hint": {
            "es": "Busca qué variable aumenta ambas cosas en verano."
          },
          "solution": {
            "es": "Los helados y los ahogamientos correlacionan por un confusor: el calor. El aumento de temperatura eleva el consumo de helado y también los baños, y con ellos el riesgo de ahogamiento."
          },
          "explain": {
            "es": "Si respondiste «causalidad directa», has leído la asociación como mecanismo. Comer helado no provoca ahogamientos; ambas variables comparten una causa común. Este ejemplo es el estándar para explicar por qué la correlación no basta. Por eso conviene preguntar siempre qué variable común podría explicar ambas cosas."
          },
          "xp": 10
        },
        {
          "id": "A6-L5-E5",
          "type": "short",
          "prompt": {
            "es": "Para establecer causalidad se prefiere:",
            "en": "To establish causation prefer:"
          },
          "answers": [
            "experimento aleatorizado",
            "experimento",
            "un experimento aleatorizado",
            "ensayo aleatorizado"
          ],
          "hint": {
            "es": "La asignación al azar reparte los factores no medidos."
          },
          "solution": {
            "es": "Para establecer causalidad se prefiere un experimento aleatorizado, porque la asignación al azar hace comparables los grupos y permite atribuir la diferencia al tratamiento."
          },
          "explain": {
            "es": "Si respondiste «observación», has elegido el diseño que no controla confusores. La observación puede sugerir hipótesis, pero no aislar el efecto. La aleatorización distribuye las diferencias no medidas y convierte la comparación en algo defendible. Cuando no es posible aleatorizar, el diseño observacional debe justificarse con más cuidado."
          },
          "xp": 10
        }
      ]
    },
    {
      "id": "A6-L6",
      "slug": "regresion-a-ojo",
      "minutes": 10,
      "title": {
        "es": "Ajuste a ojo y bondad del ajuste",
        "en": "Eyeball fit and goodness of fit"
      },
      "hook": {
        "es": "Antes de calcular, estima la línea a ojo. Si tu cálculo difiere mucho, hay un error.",
        "en": "Before calculating, estimate the line by eye. If your calculation differs a lot, there's an error."
      },
      "theory": {
        "es": "**Ajuste a ojo**: dibuja la recta que 'mejor' sigue la nube de puntos. Estima pendiente e intercepto.\n\n**Bondad del ajuste**: $R^2$ (ya visto) y el **error estándar de la estimación** $S_e = \\sqrt{\\frac{\\sum e_i^2}{n-2}}$.\n\n**Residuos**: deben ser aleatorios (sin patrón). Si hay patrón, el modelo lineal no es adecuado (prueba una curva).",
        "en": "**Eyeball fit**: draw the line that 'best' follows the point cloud. Estimate slope and intercept.\n\n**Goodness of fit**: $R^2$ (seen) and **standard error of estimate** $S_e = \\sqrt{\\frac{\\sum e_i^2}{n-2}}$.\n\n**Residuals**: should be random (no pattern). If there's a pattern, linear model isn't adequate (try a curve)."
      },
      "formulas": [
        {
          "latex": "$S_e = \\sqrt{\\frac{\\sum e_i^2}{n-2}}$",
          "name": {
            "es": "Error estándar de estimación",
            "en": "Standard error of estimate"
          }
        }
      ],
      "example": {
        "es": "Si los residuos forman una U, la relación es curva, no lineal: prueba un modelo cuadrático.",
        "en": "If residuals form a U, the relation is curved, not linear: try a quadratic model."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Si los residuos forman un patrón, el modelo lineal es...",
            "en": "If residuals show a pattern, the linear model is..."
          },
          "answer": 0,
          "hint": {
            "es": "Inadecuado.",
            "en": "Inadequate."
          },
          "solution": {
            "es": "Inadecuado; prueba otro modelo.",
            "en": "Inadequate; try another model."
          },
          "choices": [
            {
              "es": "inadecuado",
              "en": "inadecuado"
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
            "es": "R² cercano a 1 indica...",
            "en": "R² near 1 indicates..."
          },
          "answer": 0,
          "hint": {
            "es": "Buen ajuste.",
            "en": "Good fit."
          },
          "solution": {
            "es": "Buen ajuste.",
            "en": "Good fit."
          },
          "choices": [
            {
              "es": "buen ajuste",
              "en": "buen ajuste"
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
            "es": "Los residuos ideales son...",
            "en": "Ideal residuals are..."
          },
          "answer": 0,
          "hint": {
            "es": "Aleatorios.",
            "en": "Random."
          },
          "solution": {
            "es": "Aleatorios (sin patrón).",
            "en": "Random (no pattern)."
          },
          "choices": [
            {
              "es": "aleatorios",
              "en": "aleatorios"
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
          "es": "**Error común:** confiar en R² alto sin revisar los residuos. Un R² alto con residuos en U es engañoso.",
          "en": "**Common mistake:** trusting high R² without checking residuals. High R² with U-shaped residuals is misleading."
        }
      ],
      "exercises": [
        {
          "id": "A6-L6-E1",
          "type": "short",
          "prompt": {
            "es": "Residuos con patrón en U indican:",
            "en": "U-shaped residuals indicate:"
          },
          "answers": [
            "relacion no lineal",
            "no lineal",
            "falta de linealidad"
          ],
          "hint": {
            "es": "El modelo recto se equivoca siempre en el centro o en los extremos."
          },
          "solution": {
            "es": "Los residuos con patrón en U indican relación no lineal: la recta se desvía de forma sistemática en el centro y en los extremos. Añadir un término cuadrático o transformar suele corregirlo."
          },
          "explain": {
            "es": "Si respondiste «buen ajuste», has interpretado un patrón como ausencia de problema. Los residuos ideales son aleatorios; cuando dibujan una curva, el modelo se equivoca de forma predecible. Ese patrón es la señal más clara de que la forma supuesta no corresponde a los datos."
          },
          "xp": 10
        },
        {
          "id": "A6-L6-E2",
          "type": "short",
          "prompt": {
            "es": "R² cercano a 1 indica:",
            "en": "R² near 1 indicates:"
          },
          "answers": [
            "buen ajuste",
            "buen ajuste lineal"
          ],
          "hint": {
            "es": "Casi toda la variabilidad queda recogida por la recta."
          },
          "solution": {
            "es": "Un coeficiente de determinación cercano a uno indica buen ajuste lineal: la recta explica casi toda la variabilidad de la respuesta. Aun así, conviene revisar los residuos y el rango."
          },
          "explain": {
            "es": "Si respondiste «mal ajuste», has invertido la escala. El coeficiente mide proporción de varianza explicada, y uno significa explicación completa. Pero un ajuste alto no garantiza un modelo correcto: puede haber valores influyentes o una relación curva que la recta aproxima bien solo en el tramo observado."
          },
          "xp": 10
        },
        {
          "id": "A6-L6-E3",
          "type": "truefalse",
          "prompt": {
            "es": "Los residuos ideales son aleatorios.",
            "en": "Ideal residuals are random."
          },
          "answer": true,
          "hint": {
            "es": "Lo que el modelo no explica debe parecer ruido."
          },
          "solution": {
            "es": "Verdadero: los residuos ideales son aleatorios, sin patrón, con dispersión constante y centrados en cero. Cualquier estructura en ellos sugiere que el modelo deja algo sin explicar."
          },
          "explain": {
            "es": "Si respondiste «falso», conviene recordar el principio del diagnóstico: si los residuos cuentan una historia, el modelo no ha capturado toda la estructura. Un patrón en U indica no linealidad; un embudo, varianza cambiante; una tendencia, dependencia temporal. Por eso el diagnóstico se hace con gráficos y no solo con el coeficiente de determinación."
          },
          "xp": 10
        },
        {
          "id": "A6-L6-E4",
          "type": "short",
          "prompt": {
            "es": "El error estándar de estimación se basa en:",
            "en": "Standard error of estimate is based on:"
          },
          "answers": [
            "los residuos",
            "residuos",
            "en los residuos"
          ],
          "hint": {
            "es": "Es la dispersión de lo que el modelo no explica."
          },
          "solution": {
            "es": "El error estándar de estimación se basa en los residuos: mide la dispersión de las diferencias entre observado y predicho. Es la escala del error típico de una predicción."
          },
          "explain": {
            "es": "Si respondiste «la media», has elegido un resumen del nivel, no del error. El error estándar de estimación se calcula con la suma de cuadrados de los residuos y sus grados de libertad. Su valor se interpreta en las unidades de la respuesta."
          },
          "xp": 10
        },
        {
          "id": "A6-L6-E5",
          "type": "truefalse",
          "prompt": {
            "es": "Un R² alto garantiza un buen modelo.",
            "en": "A high R² guarantees a good model."
          },
          "answer": false,
          "hint": {
            "es": "Un ajuste alto puede esconder un modelo equivocado."
          },
          "solution": {
            "es": "Falso: un coeficiente de determinación alto no garantiza un buen modelo, porque puede ocultar no linealidad, valores influyentes o variables omitidas. Hay que revisar los residuos y el diseño."
          },
          "explain": {
            "es": "Si respondiste «verdadero», has confiado en una sola cifra. Un modelo con ajuste alto puede predecir mal fuera de la muestra o depender de un único punto. El diagnóstico de residuos y la validación son los que confirman si el ajuste representa la estructura real."
          },
          "xp": 10
        }
      ]
    }
  ]
};
