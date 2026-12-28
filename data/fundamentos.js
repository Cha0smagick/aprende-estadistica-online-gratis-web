export default {
  "order": 0,
  "id": "fundamentos",
  "slug": "fundamentos-e-historia",
  "title": {
    "es": "Fundamentos e Historia",
    "en": "Foundations and History"
  },
  "tagline": {
    "es": "De donde viene la estadistica",
    "en": "Where statistics comes from"
  },
  "level": {
    "es": "Introductorio",
    "en": "Introductory"
  },
  "accent": "#a78bfa",
  "description": {
    "es": "Introduccion a la estadistica e historia: de los censos antiguos a la estadistica moderna y el machine learning.",
    "en": "Introduction to statistics and history: from ancient censuses to modern statistics and machine learning."
  },
  "modules": [
    {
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
    },
    {
      "id": "F1",
      "slug": "historia-de-la-estadistica",
      "title": {
        "es": "F1 - Historia de la estadistica",
        "en": "F1 - History of statistics"
      },
      "summary": {
        "es": "De los censos antiguos a la estadistica moderna y el machine learning.",
        "en": "From ancient censuses to modern statistics and machine learning."
      },
      "lessons": [
        {
          "id": "F1-L1",
          "slug": "origenes",
          "minutes": 10,
          "title": {
            "es": "Orígenes: censos y juegos",
            "en": "Origins: censuses and games"
          },
          "hook": {
            "es": "La estadistica nacio de dos obsesiones humanas: contar gente y ganar apuestas.",
            "en": "Statistics was born from two human obsessions: counting people and winning bets."
          },
          "theory": {
            "es": "Orígenes:\n- Censos: los romanos contaban ciudadanos y riqueza (census). El Libro del Dia del Juicio (1086) en Inglaterra.\n- Probabilidad: nacio de los juegos de azar. Cardano (siglo XVI) analizo dados. Pascal y Fermat (1654) resolvieron el problema de los puntos (reparto de apuestas).\n\nLa estadistica moderna nace de la union de estos dos mundos: contar y calcular probabilidades.",
            "en": "Origins:\n- Censuses: Romans counted citizens and wealth (census). The Domesday Book (1086) in England.\n- Probability: born from gambling. Cardano (16th century) analyzed dice. Pascal and Fermat (1654) solved the problem of points (splitting bets).\n\nModern statistics arises from the union of these two worlds: counting and computing probabilities."
          },
          "formulas": [],
          "example": {
            "es": "El problema de los puntos: dos jugadores apuestan, el juego se interrumpe. Como repartir el dinero? Pascal y Fermat lo resolvieron con probabilidad, fundando la teoria.",
            "en": "The problem of points: two players bet, the game is interrupted. How to split the money? Pascal and Fermat solved it with probability, founding the theory."
          },
          "blueprint": [
            {
              "prompt": {
                "es": "La probabilidad nacio de los...",
                "en": "Probability was born from..."
              },
              "answer": 0,
              "hint": {
                "es": "Juegos de azar.",
                "en": "Games of chance."
              },
              "solution": {
                "es": "Juegos de azar.",
                "en": "Games of chance."
              },
              "choices": [
                {
                  "es": "juegos de azar",
                  "en": "juegos de azar"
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
              "es": "Error comun: pensar que la estadistica es moderna. Tiene siglos de historia.",
              "en": "Common mistake: thinking statistics is modern. It has centuries of history."
            }
          ],
          "exercises": [
            {
              "id": "F1-L1-E1",
              "type": "short",
              "prompt": {
                "es": "La probabilidad nacio de:",
                "en": "Probability was born from:"
              },
              "answers": [
                "juegos de azar",
                "los juegos de azar",
                "juegos",
                "apuestas"
              ],
              "hint": {
                "es": "Piensa en mesas de dados y apuestas, no en registros de población."
              },
              "solution": {
                "es": "La probabilidad nació de los juegos de azar: los problemas de apuestas del siglo XVII obligaron a calcular lo que aún no había ocurrido. Los censos son el otro origen, el de la estadística descriptiva."
              },
              "explain": {
                "es": "Si respondiste «los censos», has señalado el origen de la estadística, no de la probabilidad. Los censos servían para contar poblaciones; el cálculo de probabilidades surgió de preguntas sobre dados, cartas y repartos de premios. El azar de los dados era el laboratorio perfecto: barato, repetible y con resultados fáciles de contar."
              },
              "xp": 10
            },
            {
              "id": "F1-L1-E2",
              "type": "short",
              "prompt": {
                "es": "Pascal y Fermat resolvieron:",
                "en": "Pascal and Fermat solved:"
              },
              "answers": [
                "el problema de los puntos",
                "problema de los puntos",
                "reparto de apuestas",
                "los puntos"
              ],
              "hint": {
                "es": "Se trataba de repartir un premio cuando el juego se interrumpía."
              },
              "solution": {
                "es": "Pascal y Fermat resolvieron en 1654 el problema de los puntos: cómo repartir las apuestas de un juego interrumpido. Su correspondencia sentó las bases del cálculo de probabilidades y del concepto de esperanza."
              },
              "explain": {
                "es": "Si respondiste «el censo romano», has mezclado las dos tradiciones. El censo es una práctica administrativa antigua; el problema de los puntos es una pregunta matemática concreta sobre apuestas y probabilidades. Repartir un premio exige valorar lo que todavía no ha ocurrido, y esa es precisamente la esencia del cálculo de probabilidades."
              },
              "xp": 10
            },
            {
              "id": "F1-L1-E3",
              "type": "truefalse",
              "prompt": {
                "es": "Los censos son anteriores a la probabilidad.",
                "en": "Censuses predate probability."
              },
              "answer": true,
              "hint": {
                "es": "La probabilidad es muy posterior a los primeros recuentos de población."
              },
              "solution": {
                "es": "Verdadero: los censos y registros existen desde la Antigüedad, mientras que el cálculo de probabilidades se desarrolla en el siglo XVII. La estadística descriptiva es, por tanto, anterior a la teoría del azar."
              },
              "explain": {
                "es": "Si respondiste «falso», conviene ordenar la cronología: primero se cuenta la población con fines fiscales y militares, y solo muchos siglos después se plantea cómo cuantificar la incertidumbre de un juego. Los recuentos de población existen desde Egipto y Roma; la teoría del azar no aparece hasta el siglo XVII."
              },
              "xp": 10
            }
          ]
        },
        {
          "id": "F1-L2",
          "slug": "gauss-laplace",
          "minutes": 11,
          "title": {
            "es": "Gauss y Laplace: la normal",
            "en": "Gauss and Laplace: the normal"
          },
          "hook": {
            "es": "La campana de Gauss no la invento Gauss para medir alturas: la invento para medir errores de astronomia.",
            "en": "The Gaussian bell was not invented by Gauss to measure heights: he invented it to measure astronomy errors."
          },
          "theory": {
            "es": "Carl Friedrich Gauss (1777-1855): desarrollo el metodo de minimos cuadrados y la distribucion normal para modelar errores de medida astronomica.\n\nPierre-Simon Laplace (1749-1827): demostro el Teorema Central del Limite (TCL), explicando por que la normal aparece en todas partes.\n\nLa 'campana de Gauss' deberia llamarse 'campana de Gauss-Laplace'.",
            "en": "Carl Friedrich Gauss (1777-1855): developed least squares and the normal distribution to model astronomical measurement errors.\n\nPierre-Simon Laplace (1749-1827): proved the Central Limit Theorem (CLT), explaining why the normal appears everywhere.\n\nThe 'Gaussian bell' should be called 'Gauss-Laplace bell'."
          },
          "formulas": [
            {
              "latex": "$\\bar X \\sim N(\\mu, \\sigma^2/n)$",
              "name": {
                "es": "TCL",
                "en": "CLT"
              }
            }
          ],
          "example": {
            "es": "Gauss usaba la normal para combinar multiples mediciones de la posicion de un planeta y obtener la mejor estimacion.",
            "en": "Gauss used the normal to combine multiple measurements of a planet's position and obtain the best estimate."
          },
          "blueprint": [
            {
              "prompt": {
                "es": "Gauss desarrollo:",
                "en": "Gauss developed:"
              },
              "answer": 0,
              "hint": {
                "es": "Minimos cuadrados y normal.",
                "en": "Least squares and normal."
              },
              "solution": {
                "es": "Minimos cuadrados y la distribucion normal.",
                "en": "Least squares and the normal distribution."
              },
              "choices": [
                {
                  "es": "minimos cuadrados",
                  "en": "minimos cuadrados"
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
              "es": "Error comun: pensar que la normal es para alturas. Es para errores, promedios y sumas.",
              "en": "Common mistake: thinking the normal is for heights. It is for errors, averages and sums."
            }
          ],
          "exercises": [
            {
              "id": "F1-L2-E1",
              "type": "short",
              "prompt": {
                "es": "Gauss desarrollo:",
                "en": "Gauss developed:"
              },
              "answers": [
                "minimos cuadrados",
                "mínimos cuadrados",
                "la normal",
                "minimos cuadrados y la normal",
                "distribucion normal"
              ],
              "hint": {
                "es": "Una técnica para ajustar datos ruidosos y una curva con forma de campana."
              },
              "solution": {
                "es": "Gauss desarrolló el método de mínimos cuadrados y usó la distribución normal para modelar errores de medición. Su cálculo de la órbita de Ceres con pocos datos mostró el poder del método."
              },
              "explain": {
                "es": "Si respondiste «la probabilidad», la respuesta es demasiado amplia. Gauss aportó herramientas concretas: el ajuste por mínimos cuadrados y el modelo normal para los errores, que después se aplicaron a toda la ciencia. La órbita de Ceres se predijo con pocas observaciones ruidosas, y el método se convirtió en estándar científico."
              },
              "xp": 10
            },
            {
              "id": "F1-L2-E2",
              "type": "short",
              "prompt": {
                "es": "Laplace demostro:",
                "en": "Laplace proved:"
              },
              "answers": [
                "el tcl",
                "tcl",
                "teorema central del limite",
                "teorema central del límite",
                "el teorema central del limite"
              ],
              "hint": {
                "es": "Explica por qué la media se distribuye en campana."
              },
              "solution": {
                "es": "Laplace demostró el teorema central del límite: la suma o media de muchas variables independientes tiende a distribuirse como una normal. Ese resultado, publicado en su tratado de 1812, dio a la campana alcance general."
              },
              "explain": {
                "es": "Si respondiste «la regla de Bayes», has confundido dos aportaciones distintas. Laplace también trabajó en probabilidad inversa, pero el resultado que explica la ubicuidad de la campana es el teorema central del límite. Con ese resultado, la campana dejó de ser una curiosidad algebraica y pasó a ser una herramienta general de análisis."
              },
              "xp": 10
            },
            {
              "id": "F1-L2-E3",
              "type": "truefalse",
              "prompt": {
                "es": "La normal se invento para medir errores de astronomia.",
                "en": "The normal was invented to measure astronomy errors."
              },
              "answer": true,
              "hint": {
                "es": "Piensa en las medidas repetidas de los astrónomos."
              },
              "solution": {
                "es": "Verdadero: la distribución normal se usó para describir los errores de medición en astronomía, donde las observaciones repetidas se agrupaban alrededor de un valor central. De ahí pasó a la teoría del error y a la estadística."
              },
              "explain": {
                "es": "Si respondiste «falso», conviene recordar el contexto: los astrónomos necesitaban combinar observaciones ruidosas, y la campana describía bien cómo se repartían los errores alrededor del valor verdadero. De ahí que durante décadas se la conociera como ley de los errores antes que como distribución normal."
              },
              "xp": 10
            }
          ]
        },
        {
          "id": "F1-L3",
          "slug": "fisher-y-la-inferencia",
          "minutes": 11,
          "title": {
            "es": "Fisher y la inferencia moderna",
            "en": "Fisher and modern inference"
          },
          "hook": {
            "es": "Ronald Fisher (1890-1962) invento el p-valor, el ANOVA y el diseno experimental. Es el padre de la estadistica moderna.",
            "en": "Ronald Fisher (1890-1962) invented the p-value, ANOVA and experimental design. He is the father of modern statistics."
          },
          "theory": {
            "es": "Ronald A. Fisher (1890-1962):\n- Invento el p-valor y las pruebas de significancia.\n- Desarrollo el ANOVA (analisis de varianza).\n- Creo el diseno experimental (aleatorizacion, bloques, controles).\n- Introdujo el concepto de verosimilitud (likelihood).\n\nJerzy Neyman y Egon Pearson: desarrollaron el marco de pruebas de hipotesis (H0/H1, errores tipo I/II, potencia).\n\nLa estadistica inferencial moderna es la sintesis de Fisher y Neyman-Pearson.",
            "en": "Ronald A. Fisher (1890-1962):\n- Invented the p-value and significance tests.\n- Developed ANOVA (analysis of variance).\n- Created experimental design (randomization, blocks, controls).\n- Introduced the concept of likelihood.\n\nJerzy Neyman and Egon Pearson: developed the hypothesis testing framework (H0/H1, type I/II errors, power).\n\nModern inferential statistics is the synthesis of Fisher and Neyman-Pearson."
          },
          "formulas": [
            {
              "latex": "$p \\le \\alpha \\Rightarrow$ rechazar $H_0$",
              "name": {
                "es": "Regla de decision",
                "en": "Decision rule"
              }
            }
          ],
          "example": {
            "es": "Fisher trabajo en la estacion experimental de Rothamsted, analizando datos de cultivos. Ahi desarrollo el ANOVA para comparar rendimientos de diferentes variedades.",
            "en": "Fisher worked at the Rothamsted experimental station, analyzing crop data. There he developed ANOVA to compare yields of different varieties."
          },
          "blueprint": [
            {
              "prompt": {
                "es": "Fisher invento:",
                "en": "Fisher invented:"
              },
              "answer": 0,
              "hint": {
                "es": "p-valor, ANOVA, diseno experimental.",
                "en": "p-value, ANOVA, experimental design."
              },
              "solution": {
                "es": "p-valor, ANOVA y diseno experimental.",
                "en": "p-value, ANOVA and experimental design."
              },
              "choices": [
                {
                  "es": "p-valor",
                  "en": "p-valor"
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
              "es": "Error comun: pensar que Fisher y Neyman-Pearson estaban de acuerdo. Tenian visiones distintas que se sintetizaron.",
              "en": "Common mistake: thinking Fisher and Neyman-Pearson agreed. They had different visions that were synthesized."
            }
          ],
          "exercises": [
            {
              "id": "F1-L3-E1",
              "type": "short",
              "prompt": {
                "es": "Fisher invento:",
                "en": "Fisher invented:"
              },
              "answers": [
                "el p-valor y el anova",
                "p-valor",
                "el valor p",
                "anova",
                "el p-valor y el analisis de la varianza"
              ],
              "hint": {
                "es": "Una medida de evidencia y una técnica para comparar varios grupos."
              },
              "solution": {
                "es": "Fisher introdujo el valor p, el análisis de la varianza y los principios del diseño experimental. Su trabajo en Rothamsted y su libro de 1925 transformaron la forma de contrastar hipótesis con datos."
              },
              "explain": {
                "es": "Si respondiste «la probabilidad», la respuesta es demasiado general. Fisher no inventó la probabilidad: aportó herramientas de inferencia aplicada, como el valor p, la ANOVA y la aleatorización en el diseño. Su manual de 1925 puso esos métodos al alcance de investigadores de cualquier disciplina con datos disponibles."
              },
              "xp": 10
            },
            {
              "id": "F1-L3-E2",
              "type": "short",
              "prompt": {
                "es": "Neyman y Pearson desarrollaron:",
                "en": "Neyman and Pearson developed:"
              },
              "answers": [
                "el marco de pruebas de hipotesis",
                "pruebas de hipotesis",
                "contrastes de hipotesis",
                "hipotesis alternativa y potencia"
              ],
              "hint": {
                "es": "Añadieron la hipótesis alternativa y los dos tipos de error."
              },
              "solution": {
                "es": "Neyman y Pearson desarrollaron el marco de pruebas de hipótesis: hipótesis nula y alternativa, errores de tipo I y II, y potencia. Ese marco permitió planificar estudios y decidir con riesgos conocidos."
              },
              "explain": {
                "es": "Si respondiste «el diseño experimental», esa es la aportación de Fisher. Neyman y Pearson se centraron en la decisión estadística: fijar un nivel, declarar una alternativa y controlar la probabilidad de equivocarse. Sin hipótesis alternativa no hay potencia, y sin potencia no se puede planificar un estudio con antelación."
              },
              "xp": 10
            },
            {
              "id": "F1-L3-E3",
              "type": "truefalse",
              "prompt": {
                "es": "Fisher trabajo en la estacion experimental de Rothamsted.",
                "en": "Fisher worked at the Rothamsted experimental station."
              },
              "answer": true,
              "hint": {
                "es": "Allí estudiaba el rendimiento de cultivos y los abonos."
              },
              "solution": {
                "es": "Verdadero: Fisher trabajó en la estación experimental de Rothamsted, donde desarrolló el análisis de la varianza y los principios de diseño aplicados a la agricultura. De ese contexto práctico surgieron muchos de sus métodos."
              },
              "explain": {
                "es": "Si respondiste «falso», el error es de contexto: el laboratorio agrícola fue precisamente el lugar donde los problemas de fertilizantes y parcelas exigieron comparar grupos con rigor y diseñar experimentos. Allí comparó abonos y variedades de cultivo, y de ese trabajo práctico salió el análisis de la varianza."
              },
              "xp": 10
            }
          ]
        },
        {
          "id": "F1-L4",
          "slug": "bayes-y-la-revolucion",
          "minutes": 10,
          "title": {
            "es": "Bayes y la revolucion bayesiana",
            "en": "Bayes and the Bayesian revolution"
          },
          "hook": {
            "es": "Thomas Bayes (1701-1761) publico su teorema postumamente. Hoy es la base del machine learning.",
            "en": "Thomas Bayes (1701-1761) published his theorem posthumously. Today it is the basis of machine learning."
          },
          "theory": {
            "es": "Thomas Bayes (1701-1761): ministro presbiteriano y matematico. Su teorema (publicado en 1763 por Richard Price) describe como actualizar creencias con evidencia.\n\nPierre-Simon Laplace (1749-1827): desarrollo la inferencia bayesiana de forma independiente.\n\nLa 'revolucion bayesiana' del siglo XX: con el aumento del poder computacional, los metodos bayesianos se volvieron practicos (MCMC, Stan, etc.).\n\nHoy: naive Bayes (spam), redes bayesianas, inferencia variacional, LLMs.",
            "en": "Thomas Bayes (1701-1761): Presbyterian minister and mathematician. His theorem (published in 1763 by Richard Price) describes how to update beliefs with evidence.\n\nPierre-Simon Laplace (1749-1827): developed Bayesian inference independently.\n\nThe 20th century 'Bayesian revolution': with increased computing power, Bayesian methods became practical (MCMC, Stan, etc.).\n\nToday: naive Bayes (spam), Bayesian networks, variational inference, LLMs."
          },
          "formulas": [
            {
              "latex": "$P(A\\mid B)=\\frac{P(B\\mid A)P(A)}{P(B)}$",
              "name": {
                "es": "Teorema de Bayes",
                "en": "Bayes theorem"
              }
            }
          ],
          "example": {
            "es": "Bayes se usa en filtros de spam, diagnostico medico, conduccion autonoma y modelos de lenguaje (LLMs).",
            "en": "Bayes is used in spam filters, medical diagnosis, autonomous driving and language models (LLMs)."
          },
          "blueprint": [
            {
              "prompt": {
                "es": "El teorema de Bayes actualiza...",
                "en": "Bayes theorem updates..."
              },
              "answer": 0,
              "hint": {
                "es": "Creencias con evidencia.",
                "en": "Beliefs with evidence."
              },
              "solution": {
                "es": "Creencias con evidencia.",
                "en": "Beliefs with evidence."
              },
              "choices": [
                {
                  "es": "creencias",
                  "en": "creencias"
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
              "es": "Error comun: pensar que Bayes es 'subjetivo'. La inferencia bayesiana es rigurosa y reproducible.",
              "en": "Common mistake: thinking Bayes is 'subjective'. Bayesian inference is rigorous and reproducible."
            }
          ],
          "exercises": [
            {
              "id": "F1-L4-E1",
              "type": "short",
              "prompt": {
                "es": "Thomas Bayes publico su teorema:",
                "en": "Thomas Bayes published his theorem:"
              },
              "answers": [
                "postumamente",
                "póstumamente",
                "postumamente 1763",
                "despues de su muerte",
                "1763"
              ],
              "hint": {
                "es": "No vio publicado su resultado."
              },
              "solution": {
                "es": "El ensayo de Bayes se publicó póstumamente en 1763, editado por Richard Price. Laplace llegó a resultados equivalentes de forma independiente, y el método quedó en segundo plano hasta el auge computacional del siglo XX."
              },
              "explain": {
                "es": "Si respondiste «en vida», el dato es incorrecto: Bayes no publicó su teorema en vida. El manuscrito apareció tras su muerte gracias al trabajo editorial de Richard Price. El editor Richard Price ordenó y publicó el manuscrito dos años después de la muerte de su autor."
              },
              "xp": 10
            },
            {
              "id": "F1-L4-E2",
              "type": "short",
              "prompt": {
                "es": "Bayes se usa hoy en:",
                "en": "Bayes is used today in:"
              },
              "answers": [
                "spam diagnostico llms",
                "spam",
                "diagnostico",
                "filtros de spam",
                "diagnostico medico",
                "llms"
              ],
              "hint": {
                "es": "Piensa en correos no deseados y en modelos de lenguaje."
              },
              "solution": {
                "es": "El enfoque bayesiano se usa hoy en filtros de spam, diagnóstico médico, modelos de lenguaje y sistemas de recomendación. La actualización de probabilidades con evidencia nueva es la base común de esas aplicaciones."
              },
              "explain": {
                "es": "Si respondiste «solo en teoría», la respuesta subestima su presencia: cualquier sistema que actualiza una probabilidad con cada dato nuevo está aplicando, con otro nombre, la lógica de Bayes. Cada correo clasificado y cada diagnóstico asistido actualizan probabilidades aplicando esa misma lógica."
              },
              "xp": 10
            },
            {
              "id": "F1-L4-E3",
              "type": "truefalse",
              "prompt": {
                "es": "La revolucion bayesiana fue posible por el poder computacional.",
                "en": "The Bayesian revolution was made possible by computing power."
              },
              "answer": true,
              "hint": {
                "es": "Calcular una posterior para miles de parámetros exige máquinas."
              },
              "solution": {
                "es": "Verdadero: la revolución bayesiana fue posible por el poder computacional. Los métodos de simulación permitieron calcular posteriores que antes eran inabarcables, y eso llevó el enfoque a la práctica cotidiana."
              },
              "explain": {
                "es": "Si respondiste «falso», conviene distinguir teoría de práctica: la regla de Bayes es del siglo XVIII, pero su uso masivo llegó cuando la computación permitió resolver las integrales que antes bloqueaban su aplicación. Sin ordenadores, la posterior era una integral imposible de resolver a mano para modelos realistas."
              },
              "xp": 10
            }
          ]
        },
        {
          "id": "F1-L5",
          "slug": "big-data-y-ml",
          "minutes": 11,
          "title": {
            "es": "Big data, ML y el futuro",
            "en": "Big data, ML and the future"
          },
          "hook": {
            "es": "Hoy la estadistica se llama 'ciencia de datos' o 'machine learning'. Pero los fundamentos son los mismos.",
            "en": "Today statistics is called 'data science' or 'machine learning'. But the fundamentals are the same."
          },
          "theory": {
            "es": "Evolucion:\n- Siglo XIX: estadistica descriptiva y probabilidad.\n- Siglo XX: inferencia (Fisher, Neyman-Pearson, Bayes).\n- Siglo XXI: big data, machine learning, IA.\n\nLo que cambio: el volumen de datos y el poder computacional.\nLo que NO cambio: la necesidad de razonamiento, incertidumbre y causalidad.\n\nRiesgos modernos: p-hacking masivo, sesgos en datos, 'correlacion espuria' en datasets enormes, falta de reproducibilidad.",
            "en": "Evolution:\n- 19th century: descriptive statistics and probability.\n- 20th century: inference (Fisher, Neyman-Pearson, Bayes).\n- 21st century: big data, machine learning, AI.\n\nWhat changed: data volume and computing power.\nWhat did NOT change: the need for reasoning, uncertainty and causation.\n\nModern risks: massive p-hacking, data biases, 'spurious correlation' in huge datasets, lack of reproducibility."
          },
          "formulas": [],
          "example": {
            "es": "Un modelo de ML puede predecir con 99% de precision, pero si los datos estan sesgados, el modelo perpetua el sesgo. La estadistica (y la etica) son esenciales.",
            "en": "An ML model can predict with 99% accuracy, but if the data are biased, the model perpetuates the bias. Statistics (and ethics) are essential."
          },
          "blueprint": [
            {
              "prompt": {
                "es": "Lo que NO cambio con el big data:",
                "en": "What did NOT change with big data:"
              },
              "answer": 0,
              "hint": {
                "es": "Razonamiento, incertidumbre, causalidad.",
                "en": "Reasoning, uncertainty, causation."
              },
              "solution": {
                "es": "La necesidad de razonamiento, incertidumbre y causalidad.",
                "en": "The need for reasoning, uncertainty and causation."
              },
              "choices": [
                {
                  "es": "razonamiento",
                  "en": "razonamiento"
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
              "es": "Error comun: pensar que el big data elimina la necesidad de estadistica. Al reves: mas datos = mas riesgo de sesgos y spurious correlations.",
              "en": "Common mistake: thinking big data eliminates the need for statistics. The opposite: more data = more risk of biases and spurious correlations."
            }
          ],
          "exercises": [
            {
              "id": "F1-L5-E1",
              "type": "short",
              "prompt": {
                "es": "Lo que NO cambio con el big data:",
                "en": "What did NOT change with big data:"
              },
              "answers": [
                "la necesidad de razonamiento",
                "razonamiento",
                "el razonamiento",
                "la necesidad de razonar"
              ],
              "hint": {
                "es": "Lo que cambia es la cantidad de datos, no la lógica para decidir."
              },
              "solution": {
                "es": "Lo que no cambió es la necesidad de razonamiento: definir la pregunta, elegir la muestra, distinguir asociación de causa y declarar la incertidumbre. El volumen de datos cambió; el criterio, no."
              },
              "explain": {
                "es": "Si respondiste «el volumen de datos», has señalado lo que sí cambió. La lección del big data es que la tecnología multiplica la información disponible, pero no sustituye el juicio sobre qué medir y qué concluir. Sin esa disciplina, el volumen de información produce confianza y no conocimiento verificable."
              },
              "xp": 10
            },
            {
              "id": "F1-L5-E2",
              "type": "short",
              "prompt": {
                "es": "Un riesgo del big data es:",
                "en": "A risk of big data is:"
              },
              "answers": [
                "correlaciones espurias",
                "correlacion espuria",
                "correlaciones falsas"
              ],
              "hint": {
                "es": "Con muchos datos, el azar produce asociaciones que no existen."
              },
              "solution": {
                "es": "Un riesgo del big data es encontrar correlaciones espurias: con muchos datos y muchas variables, algunas asociaciones aparecen por azar. La defensa es el diseño, la validación y la búsqueda activa de explicaciones alternativas."
              },
              "explain": {
                "es": "Si respondiste «falta de datos», el problema es el contrario: la abundancia multiplica las comparaciones y, con ellas, la probabilidad de que alguna parezca significativa sin serlo. Cuantas más variables se comparan, más probable es encontrar una coincidencia llamativa sin significado real."
              },
              "xp": 10
            },
            {
              "id": "F1-L5-E3",
              "type": "truefalse",
              "prompt": {
                "es": "El big data elimina la necesidad de estadistica.",
                "en": "Big data eliminates the need for statistics."
              },
              "answer": false,
              "hint": {
                "es": "Sin criterio, más datos solo producen más ruido."
              },
              "solution": {
                "es": "Falso: el big data no elimina la necesidad de estadística, la aumenta. Sin diseño, validación e interpretación, los datos masivos producen correlaciones espurias y conclusiones frágiles con apariencia de solidez."
              },
              "explain": {
                "es": "Si respondiste «verdadero», has confundido volumen con conocimiento. La estadística aporta precisamente lo que el volumen no da: criterios para distinguir señal de ruido y para saber qué se puede concluir. La estadística es el filtro que separa el patrón genuino del artefacto producido por el azar."
              },
              "xp": 10
            }
          ]
        }
      ]
    }
  ]
};
