export default {
  "id": "C0",
  "slug": "muestras-y-sesgos",
  "title": {
    "es": "C0 — Muestras y sesgos",
    "en": "C0 — Samples and biases"
  },
  "summary": {
    "es": "Censo, muestra, sesgos y tipos de muestreo.",
    "en": "Census, sample, biases and sampling types."
  },
  "lessons": [
    {
      "id": "C0-L1",
      "slug": "censo-vs-muestra",
      "minutes": 10,
      "title": {
        "es": "Censo vs muestra",
        "en": "Census vs sample"
      },
      "hook": {
        "es": "Preguntar a todos es un censo. Preguntar a unos pocos, bien elegidos, es una muestra. La inferencia es el arte de lo segundo.",
        "en": "Asking everyone is a census. Asking a few, well-chosen, is a sample. Inference is the art of the latter."
      },
      "theory": {
        "es": "**Censo**: observar a toda la población. Costoso, lento, a veces imposible.\n**Muestra**: observar un subconjunto. Más barato, rápido, pero introduce incertidumbre.\n\nLa inferencia estadística usa la muestra para estimar parámetros poblacionales con un margen de error cuantificado.",
        "en": "**Census**: observe the whole population. Costly, slow, sometimes impossible.\n**Sample**: observe a subset. Cheaper, faster, but introduces uncertainty.\n\nStatistical inference uses the sample to estimate population parameters with a quantified margin of error."
      },
      "formulas": [],
      "example": {
        "es": "Censo de población (cada 10 años) vs encuesta de opinión (muestra de 1000 personas). La encuesta da resultados en días con un margen de error de ±3 %.",
        "en": "Population census (every 10 years) vs opinion poll (sample of 1000 people). The poll gives results in days with a ±3% margin of error."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Observar a toda la población es un...",
            "en": "Observing the whole population is a..."
          },
          "answer": 0,
          "hint": {
            "es": "Censo.",
            "en": "Census."
          },
          "solution": {
            "es": "Censo.",
            "en": "Census."
          },
          "choices": [
            {
              "es": "censo",
              "en": "censo"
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
            "es": "Observar un subconjunto es una...",
            "en": "Observing a subset is a..."
          },
          "answer": 0,
          "hint": {
            "es": "Muestra.",
            "en": "Sample."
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
            "es": "La inferencia usa la muestra para estimar...",
            "en": "Inference uses the sample to estimate..."
          },
          "answer": 0,
          "hint": {
            "es": "Parámetros.",
            "en": "Parameters."
          },
          "solution": {
            "es": "Parámetros poblacionales.",
            "en": "Population parameters."
          },
          "choices": [
            {
              "es": "parámetros poblacionales",
              "en": "parámetros poblacionales"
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
          "es": "**Error común:** pensar que el censo es siempre mejor. Un censo mal ejecutado (subconteo) puede ser peor que una buena muestra.",
          "en": "**Common mistake:** thinking census is always better. A poorly executed census (undercount) can be worse than a good sample."
        }
      ],
      "exercises": [
        {
          "id": "C0-L1-E1",
          "type": "short",
          "prompt": {
            "es": "Observar a toda la población es:",
            "en": "Observing the whole population is:"
          },
          "hint": {
            "es": "Se mide a todas las unidades, sin excepción."
          },
          "solution": {
            "es": "Observar a toda la población es un censo. Su ventaja es que elimina el error de muestreo; su coste es alto y sigue expuesto a errores de medición, cobertura y registro."
          },
          "xp": 10,
          "answers": [
            "un censo",
            "censo"
          ],
          "explain": {
            "es": "Si respondiste «una muestra», has descrito una parte. El censo mide a todas las unidades de la población y por eso no tiene error de muestreo. Aun así, no es perfecto: un censo mal ejecutado puede subcontar grupos y producir un sesgo mayor que el de una buena muestra."
          }
        },
        {
          "id": "C0-L1-E2",
          "type": "short",
          "prompt": {
            "es": "Una muestra es:",
            "en": "A sample is:"
          },
          "hint": {
            "es": "Se observa una parte para inferir sobre el todo."
          },
          "solution": {
            "es": "Una muestra es un subconjunto de la población que se observa para estimar características del conjunto completo. Su calidad depende del procedimiento de selección más que de su tamaño."
          },
          "xp": 10,
          "answers": [
            "un subconjunto",
            "subconjunto",
            "una parte de la poblacion"
          ],
          "explain": {
            "es": "Si respondiste «toda la población», has descrito el censo. La muestra es la parte que se mide; la población, el todo sobre el que se concluye. Confundirlas lleva a presentar un dato muestral como si describiera a todo el colectivo, sin margen de error."
          }
        },
        {
          "id": "C0-L1-E3",
          "type": "mcq",
          "prompt": {
            "es": "El censo siempre es mejor que la muestra.",
            "en": "Census is always better than sample."
          },
          "answer": 1,
          "hint": {
            "es": "Un censo también puede ejecutarse mal."
          },
          "solution": {
            "es": "Falso: el censo no siempre es mejor que la muestra. Un censo con subconteo, definiciones ambiguas o errores de registro puede ser peor que una muestra bien diseñada."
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
            "es": "Si respondiste «verdadero», has confundido exhaustividad con exactitud. El censo elimina el error de muestreo, pero conserva los errores de medición y cobertura. Además, su coste y su lentitud pueden hacer que llegue tarde a la decisión, mientras una muestra responde a tiempo."
          }
        },
        {
          "id": "C0-L1-E4",
          "type": "short",
          "prompt": {
            "es": "La inferencia estadística estima:",
            "en": "Statistical inference estimates:"
          },
          "hint": {
            "es": "Lo que se quiere conocer es una propiedad del conjunto completo."
          },
          "solution": {
            "es": "La inferencia estadística estima parámetros poblacionales a partir de estadísticos muestrales, añadiendo un margen que cuantifica la incertidumbre del muestreo."
          },
          "xp": 10,
          "explain": {
            "es": "Si respondiste «estadísticos», has descrito lo que se calcula, no lo que se estima. El estadístico es el medio; el parámetro poblacional es el objetivo. La inferencia recorre ese camino con el error estándar y los intervalos de confianza como herramientas."
          },
          "answers": [
            "parametros poblacionales",
            "los parametros poblacionales"
          ]
        },
        {
          "id": "C0-L1-E5",
          "type": "mcq",
          "prompt": {
            "es": "La muestra introduce incertidumbre.",
            "en": "The sample introduces uncertainty."
          },
          "answer": 0,
          "hint": {
            "es": "Medir una parte deja siempre un margen de duda."
          },
          "solution": {
            "es": "Verdadero: la muestra introduce incertidumbre porque no se mide a toda la población, y esa incertidumbre se cuantifica con el margen de error. El censo, en cambio, no tiene error de muestreo."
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
            "es": "Si respondiste «falso», conviene recordar que dos muestras del mismo tamaño producen resultados distintos. Esa variabilidad es la incertidumbre que la inferencia mide. Reconocerla no debilita la conclusión: la hace utilizable, porque declara cuánto puede desviarse. Esa incertidumbre es la que convierte un dato en una estimación con margen."
          }
        }
      ]
    },
    {
      "id": "C0-L2",
      "slug": "sesgos",
      "minutes": 11,
      "title": {
        "es": "Sesgos en el muestreo",
        "en": "Sampling biases"
      },
      "hook": {
        "es": "Un sesgo no es un error aleatorio: es un error sistemático que desplaza el resultado en una dirección.",
        "en": "Bias isn't random error: it's a systematic error that shifts the result in one direction."
      },
      "theory": {
        "es": "**Sesgo de selección**: la muestra no representa a la población (ej. encuestar solo por teléfono excluye a quienes no tienen).\n**Sesgo de no respuesta**: los que no responden difieren de los que responden.\n**Sesgo de superviviente**: solo vemos a los que 'sobrevivieron' (empresas activas, pacientes que llegaron al hospital).\n**Sesgo de recuerdo**: la gente olvida o miente (sobre todo sobre temas sensibles).\n**Sesgo de confirmación**: buscar datos que confirmen lo que ya crees.",
        "en": "**Selection bias**: sample not representative (e.g. phone-only survey excludes those without phones).\n**Non-response bias**: non-respondents differ from respondents.\n**Survivorship bias**: we only see those who 'survived' (active businesses, patients who reached hospital).\n**Recall bias**: people forget or lie (especially on sensitive topics).\n**Confirmation bias**: seeking data that confirms what you already believe."
      },
      "formulas": [],
      "example": {
        "es": "Durante la II Guerra Mundial, Abraham Wald recomendó blindar las partes del avión donde NO había agujeros en los que regresaban: los que recibieron disparos ahí no volvieron (sesgo de superviviente).",
        "en": "During WWII, Abraham Wald recommended armoring the parts of planes WITHOUT holes in those that returned: those hit there didn't return (survivorship bias)."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Sesgo por encuestar solo por teléfono:",
            "en": "Bias from phone-only survey:"
          },
          "answer": 0,
          "hint": {
            "es": "Selección.",
            "en": "Selection."
          },
          "solution": {
            "es": "Sesgo de selección.",
            "en": "Selection bias."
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
            "es": "Estudiar solo empresas activas es sesgo de...",
            "en": "Studying only active businesses is bias of..."
          },
          "answer": 0,
          "hint": {
            "es": "Superviviente.",
            "en": "Survivorship."
          },
          "solution": {
            "es": "Sesgo de superviviente.",
            "en": "Survivorship bias."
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
            "es": "Diferir.",
            "en": "Differ."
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
          "es": "**Error común:** pensar que un sesgo se corrige con más datos. Un sesgo sistemático no desaparece con n grande; hay que corregir el método.",
          "en": "**Common mistake:** thinking bias is fixed with more data. Systematic bias doesn't disappear with large n; you must fix the method."
        }
      ],
      "exercises": [
        {
          "id": "C0-L2-E1",
          "type": "mcq",
          "prompt": {
            "es": "Un sesgo sistemático:",
            "en": "A systematic bias:"
          },
          "choices": [
            {
              "es": "Desaparece con n grande",
              "en": "Disappears with large n"
            },
            {
              "es": "No desaparece con n grande",
              "en": "Doesn't disappear with large n"
            },
            {
              "es": "Es un error aleatorio",
              "en": "Is a random error"
            },
            {
              "es": "Es la varianza",
              "en": "Is variance"
            }
          ],
          "answer": 1,
          "hint": {
            "es": "Un error sistemático no se compensa promediando."
          },
          "solution": {
            "es": "Un sesgo sistemático no desaparece con una muestra grande: se reproduce con más precisión. Solo se corrige cambiando el diseño o ajustando el análisis."
          },
          "xp": 10,
          "explain": {
            "es": "Si respondiste que desaparece con n grande, has confundido sesgo con variabilidad. El tamaño reduce el error aleatorio, pero desplaza el resultado en la misma dirección con más seguridad. Una encuesta voluntaria de un millón de personas sigue describiendo a los voluntarios."
          }
        },
        {
          "id": "C0-L2-E2",
          "type": "short",
          "prompt": {
            "es": "Estudiar solo a los que sobrevivieron es sesgo de:",
            "en": "Studying only survivors is bias of:"
          },
          "hint": {
            "es": "Solo se observa a quienes superaron un filtro."
          },
          "solution": {
            "es": "Estudiar solo a los que sobrevivieron es sesgo de superviviente: los casos que no superaron el filtro no aparecen y la conclusión describe únicamente a los que quedaron."
          },
          "xp": 10,
          "answers": [
            "superviviente",
            "sesgo de superviviente",
            "supervivencia"
          ],
          "explain": {
            "es": "Si respondiste «selección», estás cerca: el de superviviente es un caso particular de selección. La diferencia está en que el filtro es explícito y elimina a los fracasos. El ejemplo clásico es el blindaje de los aviones: los impactos que importaban eran los de los aviones que no volvieron."
          }
        },
        {
          "id": "C0-L2-E3",
          "type": "mcq",
          "prompt": {
            "es": "Encuestar solo por teléfono sufre de:",
            "en": "Phone-only survey suffers from:"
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
            "es": "El marco excluye a quienes no tienen ese medio."
          },
          "solution": {
            "es": "Encuestar solo por teléfono fijo sufre de sesgo de selección, porque el marco excluye a quienes solo usan móvil, un grupo con características distintas al resto."
          },
          "xp": 10,
          "explain": {
            "es": "Si respondiste «error de cálculo», el problema no está en la aritmética sino en quién puede entrar en la muestra. El marco define la población accesible, y si excluye sistemáticamente a un grupo, el resultado se desplaza. Ningún aumento de tamaño corrige esa exclusión."
          }
        },
        {
          "id": "C0-L2-E4",
          "type": "mcq",
          "prompt": {
            "es": "El sesgo de recuerdo afecta a temas sensibles.",
            "en": "Recall bias affects sensitive topics."
          },
          "answer": 0,
          "hint": {
            "es": "La memoria filtra lo que conviene recordar."
          },
          "solution": {
            "es": "Verdadero: el sesgo de recuerdo afecta especialmente a temas sensibles, donde las personas olvidan o ajustan lo que declaran. Ese ajuste desplaza las estimaciones en la dirección socialmente aceptable."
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
            "es": "Si respondiste «falso», conviene pensar en preguntas sobre consumo de alcohol, ejercicio o ingresos: las respuestas tienden a acercarse a lo deseable. El problema no es la sinceridad, sino el funcionamiento de la memoria y la presión social. Se mitiga con registros, ventanas cortas y anonimato."
          }
        },
        {
          "id": "C0-L2-E5",
          "type": "mcq",
          "prompt": {
            "es": "Para reducir el sesgo de selección se usa:",
            "en": "To reduce selection bias use:"
          },
          "choices": [
            {
              "es": "Muestreo aleatorio",
              "en": "Random sampling"
            },
            {
              "es": "Más preguntas",
              "en": "More questions"
            },
            {
              "es": "Muestra más grande",
              "en": "Larger sample"
            },
            {
              "es": "Mejor redacción",
              "en": "Better wording"
            }
          ],
          "answer": 0,
          "hint": {
            "es": "Cada unidad debe tener una probabilidad conocida de entrar."
          },
          "solution": {
            "es": "Para reducir el sesgo de selección se usa muestreo aleatorio, porque asigna a cada unidad una probabilidad conocida de ser elegida y evita que el mecanismo de selección se relacione con la variable de interés."
          },
          "xp": 10,
          "explain": {
            "es": "Si respondiste «más preguntas», has añadido información sin corregir la composición. El sesgo se combate en la selección, no en el cuestionario. Aumentar el tamaño de una muestra sesgada solo reproduce el sesgo con más precisión. La aleatoriedad es la condición que permite generalizar, no el volumen de casos."
          }
        }
      ]
    },
    {
      "id": "C0-L3",
      "slug": "tipos-de-muestreo",
      "minutes": 11,
      "title": {
        "es": "Tipos de muestreo",
        "en": "Sampling types"
      },
      "hook": {
        "es": "No todo muestreo es 'al azar'. Elegir el tipo correcto ahorra dinero y mejora la precisión.",
        "en": "Not all sampling is 'random'. Choosing the right type saves money and improves precision."
      },
      "theory": {
        "es": "**MAS (muestreo aleatorio simple)**: cada individuo, igual probabilidad.\n**Estratificado**: divide la población en estratos y muestrea dentro de cada uno. Mejora precisión si los estratos son homogéneos.\n**Por conglomerados**: elige grupos (colegios, barrios) y mide a todos dentro. Más barato.\n**Sistemático**: cada k-ésimo de una lista. Cuidado con periodicidad.\n**Por conveniencia**: no aleatorio, propenso a sesgo (evitar).",
        "en": "**SRS (simple random sampling)**: each individual, equal probability.\n**Stratified**: divide population into strata and sample within each. Improves precision if strata are homogeneous.\n**Cluster**: pick groups (schools, neighborhoods) and measure everyone inside. Cheaper.\n**Systematic**: every k-th from a list. Beware of periodicity.\n**Convenience**: non-random, bias-prone (avoid)."
      },
      "formulas": [],
      "example": {
        "es": "Para estimar la intención de voto, un muestreo estratificado por edad y región da mejor precisión que uno simple del mismo tamaño.",
        "en": "To estimate voting intention, stratified sampling by age and region gives better precision than simple random of the same size."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Muestreo que divide en estratos:",
            "en": "Sampling that divides into strata:"
          },
          "answer": 0,
          "hint": {
            "es": "Estratificado.",
            "en": "Stratified."
          },
          "solution": {
            "es": "Estratificado.",
            "en": "Stratified."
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
            "es": "Muestreo que elige grupos enteros:",
            "en": "Sampling that picks whole groups:"
          },
          "answer": 0,
          "hint": {
            "es": "Conglomerados.",
            "en": "Cluster."
          },
          "solution": {
            "es": "Por conglomerados.",
            "en": "Cluster."
          },
          "choices": [
            {
              "es": "conglomerados",
              "en": "conglomerados"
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
            "es": "Muestreo no aleatorio (evitar):",
            "en": "Non-random sampling (avoid):"
          },
          "answer": 0,
          "hint": {
            "es": "Conveniencia.",
            "en": "Convenience."
          },
          "solution": {
            "es": "Por conveniencia.",
            "en": "Convenience."
          },
          "choices": [
            {
              "es": "conveniencia",
              "en": "conveniencia"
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
          "es": "**Error común:** confundir estratificado con conglomerados. Estratificado muestrea dentro de todos los estratos; conglomerados muestrea solo algunos grupos enteros.",
          "en": "**Common mistake:** confusing stratified with cluster. Stratified samples within all strata; cluster samples only some whole groups."
        }
      ],
      "exercises": [
        {
          "id": "C0-L3-E1",
          "type": "short",
          "prompt": {
            "es": "Muestreo que divide la población en estratos:",
            "en": "Sampling that divides population into strata:"
          },
          "hint": {
            "es": "Divide en grupos homogéneos y muestrea dentro de todos."
          },
          "solution": {
            "es": "El muestreo que divide la población en estratos y toma muestra de cada uno es el estratificado. Mejora la precisión cuando los grupos son homogéneos por dentro y distintos entre sí."
          },
          "xp": 10,
          "answers": [
            "estratificado",
            "muestreo estratificado"
          ],
          "explain": {
            "es": "Si respondiste «conglomerados», has elegido el método que selecciona grupos enteros. El estratificado muestrea dentro de todos los estratos y por eso garantiza representación de cada grupo; el de conglomerados selecciona solo algunos grupos y mide a todos sus miembros."
          }
        },
        {
          "id": "C0-L3-E2",
          "type": "short",
          "prompt": {
            "es": "Muestreo que elige grupos enteros:",
            "en": "Sampling that picks whole groups:"
          },
          "hint": {
            "es": "Se eligen grupos completos, como colegios o barrios."
          },
          "solution": {
            "es": "El muestreo que elige grupos enteros es el de conglomerados. Abarata el trabajo de campo porque concentra las mediciones, a cambio de perder precisión por la correlación dentro de cada grupo."
          },
          "xp": 10,
          "answers": [
            "conglomerados",
            "por conglomerados",
            "muestreo por conglomerados"
          ],
          "explain": {
            "es": "Si respondiste «estratificado», has confundido dos métodos que dividen la población. La diferencia es qué se muestrea: el estratificado toma unidades dentro de cada estrato; el de conglomerados elige algunos grupos y mide a todos sus miembros. El efecto de diseño mide la pérdida de precisión del segundo."
          }
        },
        {
          "id": "C0-L3-E3",
          "type": "mcq",
          "prompt": {
            "es": "El muestreo por conveniencia es aleatorio.",
            "en": "Convenience sampling is random."
          },
          "answer": 1,
          "hint": {
            "es": "Se eligen las unidades disponibles, no al azar."
          },
          "solution": {
            "es": "Falso: el muestreo por conveniencia no es aleatorio, porque selecciona las unidades disponibles o voluntarias. Por eso no permite calcular márgenes de error válidos."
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
            "es": "Si respondiste «verdadero», has confundido comodidad con aleatoriedad. La aleatoriedad exige un procedimiento con probabilidades conocidas; la conveniencia elige lo que está a mano. Sirve para pilotos y exploración, pero no para estimar parámetros poblacionales. Llamar muestra a una selección de conveniencia es uno de los errores más frecuentes en los informes."
          }
        },
        {
          "id": "C0-L3-E4",
          "type": "mcq",
          "prompt": {
            "es": "El muestreo sistemático puede fallar si la lista tiene:",
            "en": "Systematic sampling can fail if the list has:"
          },
          "choices": [
            {
              "es": "Nombres",
              "en": "Names"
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
            "es": "El intervalo de selección puede coincidir con un ciclo de la lista."
          },
          "solution": {
            "es": "El muestreo sistemático puede fallar si la lista tiene un patrón periódico, porque el intervalo de selección puede alinearse con el ciclo y elegir siempre el mismo tipo de unidad."
          },
          "xp": 10,
          "explain": {
            "es": "Si respondiste «nombres», el orden alfabético no genera periodicidad relevante. El riesgo aparece cuando la lista sigue un ciclo, como turnos que se repiten cada tres filas. En ese caso, el sistema selecciona siempre el mismo turno y la muestra deja de representar el conjunto."
          }
        },
        {
          "id": "C0-L3-E5",
          "type": "mcq",
          "prompt": {
            "es": "El muestreo aleatorio simple garantiza:",
            "en": "Simple random sampling guarantees:"
          },
          "choices": [
            {
              "es": "Representatividad perfecta",
              "en": "Perfect representativeness"
            },
            {
              "es": "Igual probabilidad para cada individuo",
              "en": "Equal probability for each individual"
            },
            {
              "es": "Cero error",
              "en": "Zero error"
            },
            {
              "es": "Muestra grande",
              "en": "Large sample"
            }
          ],
          "answer": 1,
          "hint": {
            "es": "Garantiza el procedimiento, no el resultado perfecto."
          },
          "solution": {
            "es": "El muestreo aleatorio simple garantiza que cada individuo tenga la misma probabilidad de ser elegido, no que la muestra sea perfectamente representativa. La representatividad es probable, no segura."
          },
          "xp": 10,
          "explain": {
            "es": "Si respondiste «representatividad perfecta», has convertido una garantía probabilística en una certeza. Incluso con sorteo, una muestra concreta puede desviarse por azar. Lo que el método asegura es el procedimiento, y de él se derivan los márgenes de error conocidos."
          }
        }
      ]
    },
    {
      "id": "C0-L4",
      "slug": "tamaño-de-muestra",
      "minutes": 10,
      "title": {
        "es": "Tamaño de muestra",
        "en": "Sample size"
      },
      "hook": {
        "es": "'¿Cuántas personas debo encuestar?' La respuesta depende del margen de error que aceptes y de la variabilidad.",
        "en": "'How many people should I survey?' The answer depends on the margin of error you accept and the variability."
      },
      "theory": {
        "es": "Para estimar una media con margen de error $E$:\n$$n = \\left(\\frac{z_{\\alpha/2} \\cdot \\sigma}{E}\\right)^2$$\n\nPara una proporción:\n$$n = \\frac{z_{\\alpha/2}^2 \\cdot p(1-p)}{E^2}$$\n\nSi no conoces $p$, usa $p=0,5$ (el peor caso, máxima varianza). El tamaño crece con el cuadrado de la precisión: para la mitad de error, necesitas 4 veces más muestra.",
        "en": "To estimate a mean with margin of error $E$:\n$$n = \\left(\\frac{z_{\\alpha/2} \\cdot \\sigma}{E}\\right)^2$$\n\nFor a proportion:\n$$n = \\frac{z_{\\alpha/2}^2 \\cdot p(1-p)}{E^2}$$\n\nIf you don't know $p$, use $p=0.5$ (worst case, max variance). Size grows with the square of precision: half the error needs 4× the sample."
      },
      "formulas": [
        {
          "latex": "$n = \\left(\\frac{z_{\\alpha/2}\\sigma}{E}\\right)^2$",
          "name": {
            "es": "Tamaño para media",
            "en": "Sample size for mean"
          }
        },
        {
          "latex": "$n = \\frac{z_{\\alpha/2}^2 p(1-p)}{E^2}$",
          "name": {
            "es": "Tamaño para proporción",
            "en": "Sample size for proportion"
          }
        }
      ],
      "example": {
        "es": "Encuesta electoral: margen de error ±3 % (E=0,03), 95 % confianza (z=1,96), p=0,5. n = 1,96²·0,25/0,03² = 3,8416·0,25/0,0009 ≈ 1067. Por eso las encuestas suelen tener ~1000 personas.",
        "en": "Electoral poll: margin of error ±3% (E=0.03), 95% confidence (z=1.96), p=0.5. n = 1.96²·0.25/0.03² = 3.8416·0.25/0.0009 ≈ 1067. That's why polls usually have ~1000 people."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Si E se reduce a la mitad, n se multiplica por...",
            "en": "If E is halved, n multiplies by..."
          },
          "answer": 2,
          "tol": 0.001,
          "hint": {
            "es": "Cuadrado.",
            "en": "Square."
          },
          "solution": {
            "es": "4 (cuadrado).",
            "en": "4 (square)."
          },
          "choices": [
            {
              "es": "8",
              "en": "8"
            },
            {
              "es": "3",
              "en": "3"
            },
            {
              "es": "4",
              "en": "4"
            },
            {
              "es": "5",
              "en": "5"
            }
          ]
        },
        {
          "prompt": {
            "es": "Si no conoces p, usa p =",
            "en": "If you don't know p, use p ="
          },
          "answer": 0,
          "tol": 0.001,
          "hint": {
            "es": "0,5 (peor caso).",
            "en": "0.5 (worst case)."
          },
          "solution": {
            "es": "0,5 (máxima varianza).",
            "en": "0.5 (max variance)."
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
              "es": "1.5",
              "en": "1.5"
            },
            {
              "es": "-0.5",
              "en": "-0.5"
            }
          ]
        },
        {
          "prompt": {
            "es": "n crece con el cuadrado de la...",
            "en": "n grows with the square of the..."
          },
          "answer": 0,
          "hint": {
            "es": "Precisión (1/E).",
            "en": "Precision (1/E)."
          },
          "solution": {
            "es": "Precisión (1/E).",
            "en": "Precision (1/E)."
          },
          "choices": [
            {
              "es": "precisión",
              "en": "precisión"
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
          "es": "**Error común:** pensar que una muestra de 1000 es 'pequeña'. Para proporciones, 1000 da ±3 %, suficiente para la mayoría de los sondeos.",
          "en": "**Common mistake:** thinking 1000 is 'small'. For proportions, 1000 gives ±3%, enough for most polls."
        }
      ],
      "exercises": [
        {
          "id": "C0-L4-E1",
          "type": "mcq",
          "prompt": {
            "es": "n para media: z=1,96, σ=10, E=2.",
            "en": "n for mean: z=1.96, σ=10, E=2."
          },
          "answer": 2,
          "tol": 0.5,
          "hint": {
            "es": "Eleva al cuadrado el cociente entre z por sigma y el margen."
          },
          "solution": {
            "es": "El tamaño necesario es 96,04, que se redondea a 97 personas. Se obtiene elevando al cuadrado 1,96 por 10 dividido entre 2."
          },
          "xp": 10,
          "choices": [
            {
              "es": "97.04",
              "en": "97.04"
            },
            {
              "es": "192.08",
              "en": "192.08"
            },
            {
              "es": "96.04",
              "en": "96.04"
            },
            {
              "es": "95.04",
              "en": "95.04"
            }
          ],
          "explain": {
            "es": "Si respondiste 9,8, has dejado el cociente sin elevar. La fórmula del tamaño incluye un cuadrado porque la precisión crece con la raíz del tamaño: para reducir el margen a la mitad hace falta cuatro veces más muestra. Olvidar el cuadrado subestima el tamaño de forma sistemática."
          }
        },
        {
          "id": "C0-L4-E2",
          "type": "mcq",
          "prompt": {
            "es": "n para proporción: z=1,96, p=0,5, E=0,05.",
            "en": "n for proportion: z=1.96, p=0.5, E=0.05."
          },
          "answer": 2,
          "tol": 1,
          "hint": {
            "es": "Aplica la fórmula de proporción con p igual a medio."
          },
          "solution": {
            "es": "El tamaño necesario es 384,16, que se redondea a 385 personas. Corresponde al caso de máxima varianza, con p igual a 0,5 y un margen de 0,05 al 95 %."
          },
          "xp": 10,
          "choices": [
            {
              "es": "768.32",
              "en": "768.32"
            },
            {
              "es": "383.16",
              "en": "383.16"
            },
            {
              "es": "384.16",
              "en": "384.16"
            },
            {
              "es": "385.16",
              "en": "385.16"
            }
          ],
          "explain": {
            "es": "Si respondiste 96, has usado la fórmula de la media. Para proporciones, la varianza se calcula con p por uno menos p, y su máximo está en 0,5. Ese caso conservador garantiza el tamaño suficiente para cualquier proporción real, a costa de encuestar algo más si el valor verdadero está en los extremos."
          }
        },
        {
          "id": "C0-L4-E3",
          "type": "mcq",
          "prompt": {
            "es": "Si el margen de error se reduce a la mitad, n:",
            "en": "If margin of error halves, n:"
          },
          "choices": [
            {
              "es": "Se duplica",
              "en": "Doubles"
            },
            {
              "es": "Se cuadruplica",
              "en": "Quadruples"
            },
            {
              "es": "Se reduce a la mitad",
              "en": "Halves"
            },
            {
              "es": "No cambia",
              "en": "Unchanged"
            }
          ],
          "answer": 1,
          "hint": {
            "es": "El margen aparece al cuadrado en el denominador."
          },
          "solution": {
            "es": "Si el margen de error se reduce a la mitad, el tamaño se cuadruplica, porque la relación entre ambos es inversamente cuadrática. Duplicar la muestra solo reduce el error en un factor raíz de dos."
          },
          "xp": 10,
          "explain": {
            "es": "Si respondiste «se duplica», has supuesto una relación lineal. La precisión es cara: cada punto de margen adicional cuesta cuatro veces más muestra. Esa relación explica por qué las encuestas serias se quedan en márgenes de dos o tres puntos y no persiguen precisión decimal."
          }
        },
        {
          "id": "C0-L4-E4",
          "type": "mcq",
          "prompt": {
            "es": "Si no conoces p, usa p=0,5 (peor caso).",
            "en": "If you don't know p, use p=0.5 (worst case)."
          },
          "answer": 0,
          "hint": {
            "es": "Es el valor que maximiza la varianza de una proporción."
          },
          "solution": {
            "es": "Verdadero: si no se conoce la proporción se usa 0,5, porque maximiza p por uno menos p y garantiza un tamaño suficiente para cualquier valor real."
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
            "es": "Si respondiste «falso», conviene ver el razonamiento conservador: con p igual a 0,5 el tamaño calculado es el mayor posible. Si luego la proporción real es 0,1, se habrá encuestado de más, pero nunca de menos. Esa es la lógica que hace que las encuestas de opinión usen medio punto."
          }
        },
        {
          "id": "C0-L4-E5",
          "type": "mcq",
          "prompt": {
            "es": "El tamaño de muestra crece con:",
            "en": "Sample size grows with:"
          },
          "choices": [
            {
              "es": "El margen de error",
              "en": "Margin of error"
            },
            {
              "es": "El cuadrado de la precisión",
              "en": "Square of precision"
            },
            {
              "es": "La media",
              "en": "The mean"
            },
            {
              "es": "La moda",
              "en": "The mode"
            }
          ],
          "answer": 1,
          "hint": {
            "es": "El margen está en el denominador de la fórmula."
          },
          "solution": {
            "es": "El tamaño de muestra crece con el cuadrado de la precisión, es decir, con el inverso del margen al cuadrado. Cuanto menor es el margen exigido, mayor es la muestra necesaria."
          },
          "xp": 10,
          "explain": {
            "es": "Si respondiste «el margen de error», has invertido la relación. El tamaño no crece con el margen sino con su inverso al cuadrado: exigir más precisión encarece el estudio de forma cuadrática. Esa es la razón económica por la que no se persigue precisión infinita."
          }
        }
      ]
    }
  ]
};
