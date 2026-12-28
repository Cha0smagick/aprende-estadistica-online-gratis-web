export default {
  "id": "F0",
  "slug": "introduccion-a-la-estadistica",
  "title": {
    "es": "F0 - Introduccion a la estadistica",
    "en": "F0 - Introduction to statistics"
  },
  "summary": {
    "es": "Que es la estadistica, para que sirve y como se usa en la vida real.",
    "en": "What statistics is, what it is for and how it is used in real life."
  },
  "lessons": [
    {
      "id": "F0-L1",
      "slug": "que-es-la-estadistica",
      "minutes": 10,
      "title": {
        "es": "Que es la estadistica",
        "en": "What is statistics"
      },
      "hook": {
        "es": "La estadistica esta en todos lados: en las noticias, en los videojuegos, en el medico. Pero casi nadie la entiende bien.",
        "en": "Statistics is everywhere: in the news, in video games, at the doctor. But almost no one understands it well."
      },
      "theory": {
        "es": "Estadistica: ciencia que recoge, organiza, analiza e interpreta datos para tomar decisiones.\n\nNo es solo 'hacer cuentas': es razonamiento con datos. La estadistica responde a preguntas como:\n- Cuantos? (descriptiva)\n- Que tan probable es? (probabilidad)\n- Que puedo concluir? (inferencial)\n\nLa estadistica NO es certeza: es incertidumbre cuantificada.",
        "en": "Statistics: science that collects, organizes, analyzes and interprets data to make decisions.\n\nIt is not just 'doing math': it is reasoning with data. Statistics answers questions like:\n- How many? (descriptive)\n- How likely? (probability)\n- What can I conclude? (inferential)\n\nStatistics is NOT certainty: it is quantified uncertainty."
      },
      "formulas": [],
      "example": {
        "es": "Un medico no dice 'este tratamiento cura'. Dice 'este tratamiento reduce la mortalidad un 30% con un 95% de confianza'. Eso es estadistica.",
        "en": "A doctor does not say 'this treatment cures'. They say 'this treatment reduces mortality by 30% with 95% confidence'. That is statistics."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "La estadistica es razonamiento con...",
            "en": "Statistics is reasoning with..."
          },
          "answer": 0,
          "hint": {
            "es": "Datos.",
            "en": "Data."
          },
          "solution": {
            "es": "Datos.",
            "en": "Data."
          },
          "choices": [
            {
              "es": "datos",
              "en": "datos"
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
          "es": "Error comun: pensar que la estadistica es 'mentir con numeros'. Bien usada, es la herramienta mas honesta para tomar decisiones.",
          "en": "Common mistake: thinking statistics is 'lying with numbers'. Well used, it is the most honest tool for making decisions."
        }
      ],
      "exercises": [
        {
          "id": "F0-L1-E1",
          "type": "short",
          "prompt": {
            "es": "La estadistica es:",
            "en": "Statistics is:"
          },
          "answers": [
            "razonamiento con datos",
            "datos"
          ],
          "hint": {
            "es": "Piensa en qué hace con la información, no en las cuentas."
          },
          "solution": {
            "es": "La estadística es razonamiento con datos: recoge, organiza y analiza información para decidir. No es solo calcular, porque la decisión y la interpretación son parte del método."
          },
          "explain": {
            "es": "Si respondiste «solo hacer cuentas», estás viendo la herramienta y no el propósito: las cuentas son el medio, y lo que define a la disciplina es razonar con datos para decidir bajo incertidumbre. En resumen: la disciplina empieza por una pregunta y termina en una decisión informada."
          },
          "xp": 10
        },
        {
          "id": "F0-L1-E2",
          "type": "short",
          "prompt": {
            "es": "La estadistica cuantifica:",
            "en": "Statistics quantifies:"
          },
          "answers": [
            "incertidumbre",
            "la incertidumbre"
          ],
          "hint": {
            "es": "No es la certeza; es lo contrario."
          },
          "solution": {
            "es": "La estadística cuantifica la incertidumbre: expresa con un margen cuánto puede desviarse una conclusión. Por eso un resultado se acompaña de un intervalo y no se presenta como una certeza absoluta."
          },
          "explain": {
            "es": "Si respondiste «la certeza», conviene recordar que ningún método elimina el error por completo: la estadística mide cuánta incertidumbre queda y la declara, en lugar de ocultarla. La incertidumbre cuantificada permite decidir con un riesgo conocido en lugar de decidir a ciegas."
          },
          "xp": 10
        },
        {
          "id": "F0-L1-E3",
          "type": "truefalse",
          "prompt": {
            "es": "La estadistica solo sirve para la ciencia.",
            "en": "Statistics is only useful for science."
          },
          "answer": false,
          "hint": {
            "es": "Piensa en las noticias, en el trabajo y en el médico."
          },
          "solution": {
            "es": "Falso: la estadística se usa en ciencia, pero también en publicidad, deportes, finanzas, medicina y decisiones cotidianas. Su alcance no se limita a la investigación académica."
          },
          "explain": {
            "es": "Si respondiste «verdadero», estás pensando solo en su uso científico. La estadística es una herramienta de decisión que aparece en cualquier contexto donde haya datos y consecuencias, incluidos los más cotidianos. Por eso la alfabetización estadística es una habilidad general y no un conocimiento reservado a especialistas."
          },
          "xp": 10
        }
      ]
    },
    {
      "id": "F0-L2",
      "slug": "estadistica-vs-probabilidad",
      "minutes": 10,
      "title": {
        "es": "Estadistica vs probabilidad",
        "en": "Statistics vs probability"
      },
      "hook": {
        "es": "Probabilidad: de la causa al efecto. Estadistica: del efecto a la causa. Son dos direcciones del mismo puente.",
        "en": "Probability: from cause to effect. Statistics: from effect to cause. Two directions of the same bridge."
      },
      "theory": {
        "es": "Probabilidad: dado un modelo, predice los datos. 'Si lanzo un dado justo, P(6)=1/6.'\nEstadistica: dados los datos, infiere el modelo. 'Obtuve 5 seises en 20 tiradas; es el dado justo?'\n\nProbabilidad es la base; estadistica es la aplicacion inversa. Por eso se estudian juntas.",
        "en": "Probability: given a model, predict the data. 'If I roll a fair die, P(6)=1/6.'\nStatistics: given the data, infer the model. 'I got 5 sixes in 20 rolls; is the die fair?'\n\nProbability is the foundation; statistics is the inverse application. That is why they are studied together."
      },
      "formulas": [],
      "example": {
        "es": "Probabilidad: 'si la moneda es justa, P(5 caras en 10) = 0.246'. Estadistica: 'obtuve 8 caras en 10; la moneda es justa?'.",
        "en": "Probability: 'if the coin is fair, P(5 heads in 10) = 0.246'. Statistics: 'I got 8 heads in 10; is the coin fair?'."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Probabilidad va de...",
            "en": "Probability goes from..."
          },
          "answer": 0,
          "hint": {
            "es": "Modelo a datos.",
            "en": "Model to data."
          },
          "solution": {
            "es": "Modelo a datos (causa a efecto).",
            "en": "Model to data (cause to effect)."
          },
          "choices": [
            {
              "es": "modelo a datos",
              "en": "modelo a datos"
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
          "es": "Error comun: pensar que son materias distintas. Son las dos caras de la misma moneda.",
          "en": "Common mistake: thinking they are separate subjects. They are two sides of the same coin."
        }
      ],
      "exercises": [
        {
          "id": "F0-L2-E1",
          "type": "short",
          "prompt": {
            "es": "Probabilidad va de:",
            "en": "Probability goes from:"
          },
          "answers": [
            "modelo a datos",
            "del modelo a los datos"
          ],
          "hint": {
            "es": "Se parte de una suposición y se calcula qué pasaría."
          },
          "solution": {
            "es": "La probabilidad va del modelo a los datos: se supone una distribución conocida y se deduce la probabilidad de un resultado. Es un razonamiento deductivo, porque la conclusión se sigue de las premisas."
          },
          "explain": {
            "es": "Si respondiste «datos a modelo», has descrito la estadística. La probabilidad parte de una regla conocida y calcula consecuencias; la estadística parte de las consecuencias observadas y conjetura la regla. La clave es la dirección: primero la regla, después el resultado probable."
          },
          "xp": 10
        },
        {
          "id": "F0-L2-E2",
          "type": "short",
          "prompt": {
            "es": "Estadistica va de:",
            "en": "Statistics goes from:"
          },
          "answers": [
            "datos a modelo",
            "de los datos al modelo"
          ],
          "hint": {
            "es": "Se observa y se conjetura la regla."
          },
          "solution": {
            "es": "La estadística va de los datos al modelo: con una muestra se infiere qué distribución o qué parámetro pudo generarla, siempre con un margen de error. Es un razonamiento inductivo."
          },
          "explain": {
            "es": "Si respondiste «modelo a datos», has invertido la dirección. La estadística no deduce resultados de una regla: propone una regla a partir de resultados y cuantifica la incertidumbre de esa propuesta. La clave es la dirección inversa: primero la observación, después la regla con su margen."
          },
          "xp": 10
        },
        {
          "id": "F0-L2-E3",
          "type": "truefalse",
          "prompt": {
            "es": "Probabilidad y estadistica son independientes.",
            "en": "Probability and statistics are independent."
          },
          "answer": false,
          "hint": {
            "es": "Una es la base de la otra."
          },
          "solution": {
            "es": "Falso: la probabilidad y la estadística no son independientes, son complementarias. La primera permite calcular qué esperar de un modelo; la segunda usa esos cálculos para inferir el modelo desde los datos."
          },
          "explain": {
            "es": "Si respondiste «verdadero», has separado dos disciplinas que trabajan juntas. La inferencia estadística se construye con probabilidad: sin ella no habría intervalos, ni contrastes, ni márgenes de error. Entender esa dependencia explica por qué los cursos de estadística empiezan siempre por la probabilidad."
          },
          "xp": 10
        }
      ]
    },
    {
      "id": "F0-L3",
      "slug": "poblacion-muestra-parametro",
      "minutes": 11,
      "title": {
        "es": "Poblacion, muestra, parametro y estadistico",
        "en": "Population, sample, parameter and statistic"
      },
      "hook": {
        "es": "No puedes preguntar a todos. La inferencia es el arte de preguntar a unos pocos y concluir para todos.",
        "en": "You cannot ask everyone. Inference is the art of asking a few and concluding for all."
      },
      "theory": {
        "es": "Poblacion: conjunto completo que nos interesa.\nMuestra: subconjunto que observamos.\nParametro: numero que describe la poblacion (mu, sigma, p).\nEstadistico: numero que describe la muestra (xbar, s, phat).\n\nLa inferencia usa el estadistico para estimar el parametro.",
        "en": "Population: the whole set of interest.\nSample: the subset we observe.\nParameter: number describing the population (mu, sigma, p).\nStatistic: number describing the sample (xbar, s, phat).\n\nInference uses the statistic to estimate the parameter."
      },
      "formulas": [
        {
          "latex": "$\\mu, \\sigma, p$ (parametros) vs $\\bar x, s, \\hat p$ (estadisticos)",
          "name": {
            "es": "Parametro vs estadistico",
            "en": "Parameter vs statistic"
          }
        }
      ],
      "example": {
        "es": "Quieres saber la altura media de los espanoles (poblacion). Mides 500 elegidos al azar (muestra). xbar = 171 cm estima mu.",
        "en": "You want the mean height of Spaniards (population). You measure 500 chosen at random (sample). xbar = 171 cm estimates mu."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "mu es un...",
            "en": "mu is a..."
          },
          "answer": 0,
          "hint": {
            "es": "Parametro.",
            "en": "Parameter."
          },
          "solution": {
            "es": "Parametro (poblacion).",
            "en": "Parameter (population)."
          },
          "choices": [
            {
              "es": "parametro",
              "en": "parametro"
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
          "es": "Error comun: creer que una muestra grande arregla un sesgo. La aleatoriedad importa mas que el tamano.",
          "en": "Common mistake: thinking a large sample fixes bias. Randomness matters more than size."
        }
      ],
      "exercises": [
        {
          "id": "F0-L3-E1",
          "type": "short",
          "prompt": {
            "es": "¿Cómo se llama el todo sobre el que se quiere concluir?",
            "en": "What is the whole you want to draw conclusions about called?"
          },
          "answers": [
            "conjunto completo",
            "el conjunto completo",
            "toda la poblacion",
            "poblacion"
          ],
          "hint": {
            "es": "Es el todo, no la parte que se mide."
          },
          "solution": {
            "es": "La población es el conjunto completo de unidades sobre el que se quiere concluir. Su definición incluye criterios de inclusión y exclusión, porque de ella depende el alcance de cualquier conclusión posterior."
          },
          "explain": {
            "es": "Si respondiste «el subconjunto observado», has descrito la muestra. La población es el todo inaccesible o caro de medir; la muestra es la parte que se observa para inferir sobre ese todo. Por eso definir la población es una decisión que debe declararse antes de medir nada."
          },
          "xp": 10
        },
        {
          "id": "F0-L3-E2",
          "type": "short",
          "prompt": {
            "es": "Un parametro describe:",
            "en": "A parameter describes:"
          },
          "answers": [
            "la poblacion",
            "poblacion",
            "el conjunto completo"
          ],
          "hint": {
            "es": "Se denota con letras griegas y no cambia al repetir el estudio."
          },
          "solution": {
            "es": "Un parámetro describe la población y es fijo, aunque casi nunca se conoce. La media poblacional, la proporción y la desviación poblacional son parámetros; se estiman con estadísticos calculados en la muestra."
          },
          "explain": {
            "es": "Si respondiste «la muestra», has confundido parámetro con estadístico. El estadístico describe la muestra y varía de una muestra a otra; el parámetro describe la población y no varía al repetir el estudio. Esa diferencia explica por qué el parámetro se estima y el estadístico se calcula."
          },
          "xp": 10
        },
        {
          "id": "F0-L3-E3",
          "type": "truefalse",
          "prompt": {
            "es": "El estadistico es aleatorio (depende de la muestra).",
            "en": "The statistic is random (depends on the sample)."
          },
          "answer": true,
          "hint": {
            "es": "Cambia si se elige otra muestra del mismo tamaño."
          },
          "solution": {
            "es": "Verdadero: el estadístico depende de la muestra y, por tanto, es una variable aleatoria. Si se repite el estudio con otra muestra, su valor cambia; el parámetro poblacional, en cambio, permanece fijo."
          },
          "explain": {
            "es": "Si respondiste «falso», conviene distinguir los dos conceptos: el parámetro es un número fijo y desconocido; el estadístico se calcula con los datos y varía de muestra a muestra por puro azar del muestreo. Esa distinción es la que justifica que se hable de error de muestreo y de margen al reportar un resultado."
          },
          "xp": 10
        }
      ]
    },
    {
      "id": "F0-L4",
      "slug": "tipos-de-estudios",
      "minutes": 10,
      "title": {
        "es": "Tipos de estudios",
        "en": "Types of studies"
      },
      "hook": {
        "es": "No todos los estudios son iguales. Saber el tipo te dice si puedes hablar de causalidad o solo de asociacion.",
        "en": "Not all studies are equal. Knowing the type tells you if you can speak of causation or only association."
      },
      "theory": {
        "es": "Observacional: observas sin intervenir. Puedes hablar de asociacion, no de causalidad.\nExperimental: manipulas una variable (tratamiento) y mides el efecto. Permite causalidad.\n\nEl estandar de oro: experimento aleatorizado controlado (RCT). Asignacion aleatoria al tratamiento/control.",
        "en": "Observational: you observe without intervening. You can speak of association, not causation.\nExperimental: you manipulate a variable (treatment) and measure the effect. Allows causation.\n\nGold standard: randomized controlled trial (RCT). Random assignment to treatment/control."
      },
      "formulas": [],
      "example": {
        "es": "Observacional: 'los que hacen ejercicio viven mas' (podria ser que los sanos hagan mas ejercicio). Experimental: asignas aleatoriamente ejercicio vs no ejercicio y mides mortalidad.",
        "en": "Observational: 'those who exercise live longer' (maybe healthy people exercise more). Experimental: randomly assign exercise vs no exercise and measure mortality."
      },
      "blueprint": [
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
        }
      ],
      "misconceptions": [
        {
          "es": "Error comun: concluir causalidad a partir de estudios observacionales.",
          "en": "Common mistake: concluding causation from observational studies."
        }
      ],
      "exercises": [
        {
          "id": "F0-L4-E1",
          "type": "short",
          "prompt": {
            "es": "Un estudio que registra lo que ocurre sin asignar tratamientos ni manipular la exposición:",
            "en": "A study that records what happens without assigning treatments or manipulating exposure:"
          },
          "answers": [
            "observa sin intervenir",
            "sin intervenir",
            "observacion"
          ],
          "hint": {
            "es": "No manipula la exposición: solo registra lo que ocurre."
          },
          "solution": {
            "es": "Un estudio observacional registra lo que ocurre sin asignar tratamientos ni manipular la exposición. Permite describir asociaciones, pero no atribuir causalidad sin un argumento adicional sobre el diseño."
          },
          "explain": {
            "es": "Si respondiste «manipula variables», has descrito un experimento. La diferencia es decisiva: sin asignación, las diferencias entre grupos pueden deberse a otras características que no se han medido. Sin asignación aleatoria, la asociación observada puede reflejar otras diferencias entre los grupos."
          },
          "xp": 10
        },
        {
          "id": "F0-L4-E2",
          "type": "short",
          "prompt": {
            "es": "Para establecer causalidad se necesita:",
            "en": "To establish causation you need:"
          },
          "answers": [
            "experimento aleatorizado",
            "experimento",
            "ensayo aleatorizado",
            "aleatorizado"
          ],
          "hint": {
            "es": "Requiere asignar al azar quién recibe qué."
          },
          "solution": {
            "es": "Para establecer causalidad se necesita un experimento, preferiblemente aleatorizado: la asignación al azar reparte las características no observadas y permite atribuir la diferencia al tratamiento con un margen de error."
          },
          "explain": {
            "es": "Si respondiste «un estudio observacional grande», el tamaño no resuelve el problema: una muestra enorme reduce la variabilidad, pero no elimina los confusores que diferencian a los grupos. La aleatorización distribuye esas diferencias y hace comparable lo que no se puede medir."
          },
          "xp": 10
        },
        {
          "id": "F0-L4-E3",
          "type": "truefalse",
          "prompt": {
            "es": "La correlacion implica causalidad.",
            "en": "Correlation implies causation."
          },
          "answer": false,
          "hint": {
            "es": "Piensa en el helado y los ahogamientos: ambos suben en verano."
          },
          "solution": {
            "es": "Falso: la correlación no implica causalidad. Dos variables pueden asociarse por un confusor común, por causalidad inversa o por simple coincidencia, y el diseño del estudio es lo que permite distinguir esos casos."
          },
          "explain": {
            "es": "Si respondiste «verdadero», has comprado el error más repetido de la estadística. Una asociación observada puede deberse a una tercera variable, y sin un diseño adecuado no hay forma de saberlo. El diseño es lo que convierte una asociación en una hipótesis causal defendible o la descarta."
          },
          "xp": 10
        }
      ]
    },
    {
      "id": "F0-L5",
      "slug": "mitos-de-la-estadistica",
      "minutes": 10,
      "title": {
        "es": "Mitos de la estadistica",
        "en": "Myths of statistics"
      },
      "hook": {
        "es": "La estadistica tiene mala fama: 'mentiras, damned mentiras y estadisticas'. Pero la culpa es del mal uso, no de la herramienta.",
        "en": "Statistics has a bad reputation: 'lies, damned lies and statistics'. But the blame is on misuse, not the tool."
      },
      "theory": {
        "es": "Mitos comunes:\n1. 'La estadistica miente.' -> La mala estadistica miente; la buena revela la verdad.\n2. 'Con datos suficientes, todo es significativo.' -> Con n grande, diferencias triviales son significativas. Mira el tamaño del efecto.\n3. 'p < 0.05 prueba que es verdad.' -> Solo es evidencia contra H0, no prueba.\n4. 'La media es el valor tipico.' -> En datos asimetricos, la mediana es mejor.\n5. 'Correlacion implica causalidad.' -> No: confusores, causalidad inversa, coincidencia.",
        "en": "Common myths:\n1. 'Statistics lies.' -> Bad statistics lies; good statistics reveals truth.\n2. 'With enough data, everything is significant.' -> With large n, trivial differences are significant. Look at effect size.\n3. 'p < 0.05 proves it is true.' -> It is only evidence against H0, not proof.\n4. 'The mean is the typical value.' -> In skewed data, median is better.\n5. 'Correlation implies causation.' -> No: confounders, reverse causation, coincidence."
      },
      "formulas": [],
      "example": {
        "es": "Mito 2: con 10000 personas, una diferencia de 0.1 puntos en la nota es 'significativa' (p<0.05) pero trivial. Mira el tamaño del efecto (d de Cohen).",
        "en": "Myth 2: with 10000 people, a 0.1 point grade difference is 'significant' (p<0.05) but trivial. Look at effect size (Cohen's d)."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "p < 0.05 prueba que algo es verdad:",
            "en": "p < 0.05 proves something is true:"
          },
          "answer": 0,
          "hint": {
            "es": "No.",
            "en": "No."
          },
          "solution": {
            "es": "No: solo es evidencia contra H0.",
            "en": "No: only evidence against H0."
          },
          "choices": [
            {
              "es": "no",
              "en": "no"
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
          "es": "Error comun: pensar que la estadistica es 'subjetiva'. Bien aplicada, es objetiva y reproducible.",
          "en": "Common mistake: thinking statistics is 'subjective'. Well applied, it is objective and reproducible."
        }
      ],
      "exercises": [
        {
          "id": "F0-L5-E1",
          "type": "short",
          "prompt": {
            "es": "p < 0.05 prueba que algo es verdad:",
            "en": "p < 0.05 proves something is true:"
          },
          "answers": [
            "no",
            "falso",
            "nunca"
          ],
          "hint": {
            "es": "Un valor pequeño indica incompatibilidad, no demostración."
          },
          "solution": {
            "es": "Un valor p menor que 0,05 no prueba que una afirmación sea verdadera: indica que los datos son poco compatibles con la hipótesis nula. Puede haber sesgos, multiplicidad o un modelo inadecuado detrás del resultado."
          },
          "explain": {
            "es": "Si respondiste «sí», has leído el valor p como una prueba de verdad. En realidad mide la probabilidad de un resultado así bajo la nula, no la probabilidad de que la hipótesis alternativa sea cierta. El umbral es una convención, y confundirlo con una prueba de verdad es el error más frecuente."
          },
          "xp": 10
        },
        {
          "id": "F0-L5-E2",
          "type": "short",
          "prompt": {
            "es": "Con n grande, diferencias triviales pueden ser:",
            "en": "With large n, trivial differences can be:"
          },
          "answers": [
            "significativas",
            "significativa"
          ],
          "hint": {
            "es": "La precisión crece con el tamaño; la magnitud no."
          },
          "solution": {
            "es": "Con una muestra grande, diferencias triviales pueden resultar estadísticamente significativas, porque el error estándar se reduce. Por eso hay que reportar el tamaño del efecto y valorar su relevancia práctica."
          },
          "explain": {
            "es": "Si respondiste «no significativas», has supuesto que el tamaño hace más exigente la prueba. Ocurre lo contrario: con más datos, el mismo efecto produce un valor p menor, aunque siga siendo irrelevante en la práctica. Precisión estadística y relevancia práctica son dimensiones distintas y deben reportarse juntas."
          },
          "xp": 10
        },
        {
          "id": "F0-L5-E3",
          "type": "truefalse",
          "prompt": {
            "es": "En un experimento controlado aleatorizado se puede estimar el efecto causal del tratamiento.",
            "en": "In a randomized controlled experiment the causal effect of the treatment can be estimated."
          },
          "answer": true,
          "hint": {
            "es": "Piensa en qué aporta la asignación aleatoria."
          },
          "solution": {
            "es": "Verdadero: la asignación aleatoria de los sujetos a los grupos equilibra los factores de confusión —conocidos y desconocidos— y permite atribuir la diferencia observada al tratamiento."
          },
          "explain": {
            "es": "Si respondiste «falso», piensa en qué aporta el azar: al repartir los sujetos al azar, las diferencias previas se reparten entre los grupos y la comparación es justa. En un estudio observacional esa garantía no existe. Por eso el ensayo aleatorizado es el patrón de oro para estimar efectos causales."
          },
          "xp": 10
        }
      ]
    }
  ]
};
