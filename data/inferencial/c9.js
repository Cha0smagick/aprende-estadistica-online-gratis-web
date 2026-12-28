export default {
  "id": "C9",
  "slug": "cierre-hero",
  "title": {
    "es": "C9 — Cierre hero",
    "en": "C9 — Hero finale"
  },
  "summary": {
    "es": "Plan maestro de análisis, proyecto final y certificado.",
    "en": "Master analysis plan, final project and certificate."
  },
  "lessons": [
    {
      "id": "C9-L1",
      "slug": "plan-maestro-analisis",
      "minutes": 12,
      "title": {
        "es": "Plan maestro de análisis",
        "en": "Master analysis plan"
      },
      "hook": {
        "es": "Ya tienes todas las piezas. Ahora las juntas en un flujo completo: de los datos crudos a la conclusión.",
        "en": "You now have all the pieces. Now assemble them into a complete flow: from raw data to conclusion."
      },
      "theory": {
        "es": "**Flujo de análisis**:\n1. **Entender el problema**: qué se pregunta, qué datos hay.\n2. **Limpiar y explorar** (descriptiva): tablas, gráficos, medias, dispersión, outliers.\n3. **Modelar**: elegir el método adecuado (test, IC, regresión, ANOVA).\n4. **Verificar supuestos**: normalidad, homocedasticidad, independencia.\n5. **Inferir**: p-valores, ICs, tamaños del efecto.\n6. **Concluir**: en lenguaje llano, con incertidumbre cuantificada.\n7. **Comunicar**: gráficos claros, sin engaños.\n\nLa estadística no es una receta: es un razonamiento con datos.",
        "en": "**Analysis flow**:\n1. **Understand the problem**: what's asked, what data exist.\n2. **Clean and explore** (descriptive): tables, graphs, means, spread, outliers.\n3. **Model**: choose the right method (test, CI, regression, ANOVA).\n4. **Check assumptions**: normality, homoscedasticity, independence.\n5. **Infer**: p-values, CIs, effect sizes.\n6. **Conclude**: in plain language, with quantified uncertainty.\n7. **Communicate**: clear graphs, no deception.\n\nStatistics isn't a recipe: it's reasoning with data."
      },
      "formulas": [],
      "example": {
        "es": "Proyecto: '¿El nuevo diseño de la web aumenta las conversiones?' 1) Definir conversión. 2) Datos A/B. 3) Proporciones por grupo. 4) Prueba z de dos proporciones. 5) IC de la diferencia. 6) Conclusión con tamaño del efecto.",
        "en": "Project: 'Does the new web design increase conversions?' 1) Define conversion. 2) A/B data. 3) Proportions per group. 4) Two-proportion z-test. 5) CI for difference. 6) Conclusion with effect size."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Primer paso del análisis:",
            "en": "First step of analysis:"
          },
          "answer": 0,
          "hint": {
            "es": "Entender.",
            "en": "Understand."
          },
          "solution": {
            "es": "Entender el problema.",
            "en": "Understand the problem."
          },
          "choices": [
            {
              "es": "entender el problema",
              "en": "entender el problema"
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
            "es": "Antes de inferir, se deben verificar los...",
            "en": "Before inferring, check the..."
          },
          "answer": 0,
          "hint": {
            "es": "Supuestos.",
            "en": "Assumptions."
          },
          "solution": {
            "es": "Supuestos del método.",
            "en": "Method assumptions."
          },
          "choices": [
            {
              "es": "supuestos",
              "en": "supuestos"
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
            "es": "La estadística es razonamiento con...",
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
          "es": "**Error común:** saltarse la exploración y ir directo al test. Sin entender los datos, el test es ciego.",
          "en": "**Common mistake:** skipping exploration and going straight to the test. Without understanding the data, the test is blind."
        }
      ],
      "exercises": [
        {
          "id": "C9-L1-E1",
          "type": "short",
          "prompt": {
            "es": "Primer paso del análisis:",
            "en": "First step of analysis:"
          },
          "hint": {
            "es": "Sin pregunta clara, cualquier cálculo es una conjetura."
          },
          "solution": {
            "es": "El primer paso del análisis es entender el problema y formular la pregunta. Sin ella, la elección de datos y de método queda sin criterio."
          },
          "xp": 10,
          "answers": [
            "entender el problema",
            "entender el problema y la pregunta"
          ],
          "explain": {
            "es": "Si respondiste «inferir», has empezado por el final. La inferencia responde a una pregunta, y si esa pregunta no está definida, el resultado puede ser impecable e inútil. La primera conversación de un proyecto debería ser sobre la decisión, no sobre los datos."
          }
        },
        {
          "id": "C9-L1-E2",
          "type": "short",
          "prompt": {
            "es": "Antes de inferir se verifica:",
            "en": "Before inferring, verify:"
          },
          "hint": {
            "es": "Cada método tiene condiciones que deben cumplirse."
          },
          "solution": {
            "es": "Antes de inferir se verifican los supuestos del método: independencia, normalidad, homocedasticidad o el tamaño de muestra, según el caso. Si no se cumplen, la conclusión pierde validez."
          },
          "xp": 10,
          "answers": [
            "los supuestos",
            "supuestos",
            "los supuestos del modelo"
          ],
          "explain": {
            "es": "Si respondiste «la conclusión», has invertido el orden. Verificar la conclusión es imposible: aún no existe. Los supuestos son lo que se puede comprobar antes de calcular y lo que determina si el resultado significa algo. Saltarse ese paso es la causa más común de conclusiones precisas y falsas."
          }
        },
        {
          "id": "C9-L1-E3",
          "type": "mcq",
          "prompt": {
            "es": "La exploración de datos es opcional.",
            "en": "Data exploration is optional."
          },
          "answer": 1,
          "hint": {
            "es": "Es donde aparecen los valores atípicos y los cambios de definición."
          },
          "solution": {
            "es": "Falso: la exploración de datos no es opcional. Es donde se detectan valores atípicos, definiciones inconsistentes y problemas de calidad que condicionan todo el análisis posterior."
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
            "es": "Si respondiste «verdadero», conviene recordar que los datos casi nunca llegan limpios. La exploración revela duplicados, faltantes y cambios de criterio que ninguna prueba detecta por sí sola. Omitirla es la forma más rápida de analizar con precisión el problema equivocado."
          }
        },
        {
          "id": "C9-L1-E4",
          "type": "short",
          "prompt": {
            "es": "La estadística es:",
            "en": "Statistics is:"
          },
          "hint": {
            "es": "No es una secuencia fija de pasos."
          },
          "solution": {
            "es": "La estadística es razonamiento con datos: un conjunto de criterios para describir, inferir y decidir bajo incertidumbre. No es una receta, porque cada problema exige elegir el método y justificarlo."
          },
          "xp": 10,
          "answers": [
            "razonamiento con datos",
            "razonamiento"
          ],
          "explain": {
            "es": "Si respondiste «una receta», has confundido el conjunto de herramientas con su uso. Aplicar fórmulas en orden produce resultados, pero no necesariamente respuestas. La diferencia entre ambos enfoques aparece cuando los datos no encajan en el supuesto o la pregunta cambia a mitad del proyecto."
          }
        },
        {
          "id": "C9-L1-E5",
          "type": "short",
          "prompt": {
            "es": "Último paso del análisis:",
            "en": "Last step of analysis:"
          },
          "hint": {
            "es": "Un análisis que nadie entiende no cambia decisiones."
          },
          "solution": {
            "es": "El último paso del análisis es comunicar: presentar el resultado, su incertidumbre y sus límites en un lenguaje que permita decidir. Sin ese paso, el trabajo técnico no influye."
          },
          "xp": 10,
          "answers": [
            "comunicar",
            "comunicar los resultados"
          ],
          "explain": {
            "es": "Si respondiste «inferir», has terminado antes de tiempo. La inferencia produce el resultado, pero la comunicación lo hace utilizable. Un informe claro con un resultado modesto vale más que un análisis brillante que nadie comprende, y esa es una lección práctica que se aprende tarde."
          }
        }
      ]
    },
    {
      "id": "C9-L2",
      "slug": "proyecto-final",
      "minutes": 15,
      "title": {
        "es": "Proyecto final: análisis completo",
        "en": "Final project: complete analysis"
      },
      "hook": {
        "es": "Tu proyecto final: analiza un dataset real de principio a fin y presenta tus conclusiones.",
        "en": "Your final project: analyze a real dataset end to end and present your conclusions."
      },
      "theory": {
        "es": "**Proyecto final**:\n1. Elige un dataset (Kaggle, INE, o los que te proporcionamos).\n2. Formula una pregunta de investigación.\n3. Explora los datos (descriptiva).\n4. Elige y aplica el método inferencial adecuado.\n5. Verifica los supuestos.\n6. Concluye con ICs, p-valores y tamaños del efecto.\n7. Presenta en un informe o dashboard.\n\n**Criterios de evaluación**:\n- Pregunta clara y relevante.\n- Método adecuado y bien justificado.\n- Supuestos verificados.\n- Conclusiones en lenguaje llano.\n- Gráficos claros y sin engaños.",
        "en": "**Final project**:\n1. Choose a dataset (Kaggle, INE, or the ones we provide).\n2. Formulate a research question.\n3. Explore the data (descriptive).\n4. Choose and apply the appropriate inferential method.\n5. Check assumptions.\n6. Conclude with CIs, p-values and effect sizes.\n7. Present in a report or dashboard.\n\n**Evaluation criteria**:\n- Clear and relevant question.\n- Appropriate and well-justified method.\n- Assumptions checked.\n- Conclusions in plain language.\n- Clear, non-deceptive graphs."
      },
      "formulas": [],
      "example": {
        "es": "Ejemplo de proyecto: '¿Los usuarios que reciben el email de bienvenida tienen mayor tasa de retención a 30 días?' Datos: sí/no por usuario. Método: prueba z de dos proporciones + IC de la diferencia.",
        "en": "Project example: 'Do users who receive the welcome email have higher 30-day retention?' Data: yes/no per user. Method: two-proportion z-test + CI for difference."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Primer paso del proyecto:",
            "en": "First step of the project:"
          },
          "answer": 0,
          "hint": {
            "es": "Dataset y pregunta.",
            "en": "Dataset and question."
          },
          "solution": {
            "es": "Elegir dataset y formular pregunta.",
            "en": "Choose dataset and formulate question."
          },
          "choices": [
            {
              "es": "elegir dataset y pregunta",
              "en": "elegir dataset y pregunta"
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
            "es": "Antes de inferir, se verifican los...",
            "en": "Before inferring, check the..."
          },
          "answer": 0,
          "hint": {
            "es": "Supuestos.",
            "en": "Assumptions."
          },
          "solution": {
            "es": "Supuestos.",
            "en": "Assumptions."
          },
          "choices": [
            {
              "es": "supuestos",
              "en": "supuestos"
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
            "es": "Las conclusiones deben incluir...",
            "en": "Conclusions should include..."
          },
          "answer": 0,
          "hint": {
            "es": "ICs, p-valores, tamaños del efecto.",
            "en": "CIs, p-values, effect sizes."
          },
          "solution": {
            "es": "ICs, p-valores y tamaños del efecto.",
            "en": "CIs, p-values and effect sizes."
          },
          "choices": [
            {
              "es": "ICs, p-valores y tamaños del efecto",
              "en": "ICs, p-valores y tamaños del efecto"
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
          "es": "**Error común:** presentar solo el p-valor sin el tamaño del efecto ni el IC. Un resultado completo incluye los tres.",
          "en": "**Common mistake:** presenting only the p-value without effect size or CI. A complete result includes all three."
        }
      ],
      "exercises": [
        {
          "id": "C9-L2-E1",
          "type": "short",
          "prompt": {
            "es": "Primer paso del proyecto:",
            "en": "First step of the project:"
          },
          "hint": {
            "es": "Antes de calcular hay que decidir qué se quiere saber y con qué datos."
          },
          "solution": {
            "es": "El primer paso del proyecto es elegir el conjunto de datos y la pregunta que se quiere responder. Ambos van juntos: una pregunta sin datos accesibles es un deseo, y unos datos sin pregunta son una exploración sin rumbo."
          },
          "xp": 10,
          "answers": [
            "elegir dataset y pregunta",
            "elegir el dataset y la pregunta",
            "definir la pregunta"
          ],
          "explain": {
            "es": "Si respondiste «inferir», has empezado por la técnica. La elección de datos y pregunta determina qué métodos tienen sentido y qué conclusiones son posibles. Cambiar esa elección a mitad del proyecto suele obligar a repetir buena parte del trabajo. Esa doble elección inicial ahorra rehacer el trabajo después."
          }
        },
        {
          "id": "C9-L2-E2",
          "type": "short",
          "prompt": {
            "es": "Un resultado completo incluye:",
            "en": "A complete result includes:"
          },
          "hint": {
            "es": "El valor central solo no informa de la precisión."
          },
          "solution": {
            "es": "Un resultado completo incluye la estimación, su intervalo y una declaración de límites. El valor central sin margen oculta la incertidumbre y el alcance del estudio."
          },
          "xp": 10,
          "answers": [
            "estimacion e intervalo",
            "estimacion, intervalo y limites",
            "efecto e intervalo"
          ],
          "explain": {
            "es": "Si respondiste «solo el p-valor», has dejado fuera la magnitud y la precisión. El p-valor responde a una pregunta binaria que rara vez coincide con la decisión. La estimación con su intervalo permite calcular escenarios y discutir el resultado con quien decide."
          }
        },
        {
          "id": "C9-L2-E3",
          "type": "mcq",
          "prompt": {
            "es": "Los gráficos deben ser claros y sin engaños.",
            "en": "Graphs should be clear and non-deceptive."
          },
          "answer": 0,
          "hint": {
            "es": "Un gráfico puede engañar con datos verdaderos."
          },
          "solution": {
            "es": "Verdadero: los gráficos deben ser claros y no engañosos, con ejes etiquetados, escalas declaradas y un periodo completo. Un gráfico correcto permite reconstruir la magnitud que representa."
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
            "es": "Si respondiste «falso», conviene recordar que el engaño visual no requiere datos falsos: basta truncar un eje o elegir un periodo. La claridad no es estética, es una condición de validez comunicativa. Un gráfico que impide reconstruir la cifra no informa, persuade."
          }
        },
        {
          "id": "C9-L2-E4",
          "type": "short",
          "prompt": {
            "es": "Las conclusiones deben estar en:",
            "en": "Conclusions should be in:"
          },
          "hint": {
            "es": "Quien decide no tiene por qué conocer la jerga."
          },
          "solution": {
            "es": "Las conclusiones deben estar en lenguaje llano, sin jerga innecesaria, para que quien decide pueda entenderlas y usarlas. La precisión técnica se conserva en el cuerpo del informe."
          },
          "xp": 10,
          "answers": [
            "lenguaje llano",
            "lenguaje claro",
            "lenguaje sencillo"
          ],
          "explain": {
            "es": "Si respondiste «jerga técnica», has escrito para colegas y no para el destinatario. Un informe útil distingue entre el detalle metodológico y la conclusión operativa. La jerga tiene su lugar, pero si la conclusión la necesita para entenderse, probablemente no está bien formulada."
          }
        },
        {
          "id": "C9-L2-E5",
          "type": "mcq",
          "prompt": {
            "es": "Los supuestos deben verificarse.",
            "en": "Assumptions must be checked."
          },
          "answer": 0,
          "hint": {
            "es": "Un resultado sin diagnóstico es una promesa sin garantía."
          },
          "solution": {
            "es": "Verdadero: los supuestos deben verificarse y declararse, porque determinan si el método es aplicable y si las conclusiones son defendibles. Omitir la verificación convierte el resultado en una afirmación sin respaldo."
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
            "es": "Si respondiste «falso», conviene pensar en un contraste aplicado a datos dependientes: el valor p es incorrecto aunque el cálculo sea impecable. La verificación de supuestos es parte del análisis, no un apéndice. Declararla permite al lector juzgar el alcance."
          }
        }
      ]
    },
    {
      "id": "C9-L3",
      "slug": "certificado",
      "minutes": 8,
      "title": {
        "es": "Certificado y siguiente paso",
        "en": "Certificate and next step"
      },
      "hook": {
        "es": "Has llegado del cero al hero. Ahora la estadística es tuya.",
        "en": "You've gone from zero to hero. Now statistics is yours."
      },
      "theory": {
        "es": "**Felicitaciones**: has completado los tres cursos:\n- Estadística Descriptiva (El Contador de Fichas)\n- Probabilidad y Estadística (La Casa Siempre Gana)\n- Estadística Inferencial (Contando Cartas)\n\n**Siguiente paso**: aplica lo aprendido a un dataset real (proyecto final), lee papers con ojo crítico, y sigue aprendiendo: regresión avanzada, series temporales, machine learning.\n\n**Recuerda**: la estadística no es una receta. Es un razonamiento con datos. Y ahora, es tuyo.",
        "en": "**Congratulations**: you've completed all three courses:\n- Descriptive Statistics (The Chip Counter)\n- Probability and Statistics (The House Always Wins)\n- Inferential Statistics (Counting Cards)\n\n**Next step**: apply what you learned to a real dataset (final project), read papers critically, and keep learning: advanced regression, time series, machine learning.\n\n**Remember**: statistics isn't a recipe. It's reasoning with data. And now, it's yours."
      },
      "formulas": [],
      "example": {
        "es": "Tu insignia final: 'Ballena Estadística'. Compártela y sigue apostando conocimiento.",
        "en": "Your final badge: 'Statistical Whale'. Share it and keep wagering knowledge."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Los tres cursos son:",
            "en": "The three courses are:"
          },
          "answer": 0,
          "hint": {
            "es": "Los tres.",
            "en": "All three."
          },
          "solution": {
            "es": "Descriptiva, Probabilidad y Estadística, Inferencial.",
            "en": "Descriptive, Probability and Statistics, Inferential."
          },
          "choices": [
            {
              "es": "Descriptiva, Probabilidad, Inferencial",
              "en": "Descriptiva, Probabilidad, Inferencial"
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
            "es": "El siguiente paso es aplicar a un dataset...",
            "en": "Next step is applying to a real dataset..."
          },
          "answer": 0,
          "hint": {
            "es": "Real.",
            "en": "Real."
          },
          "solution": {
            "es": "Aplicar a un dataset real.",
            "en": "Apply to a real dataset."
          },
          "choices": [
            {
              "es": "real",
              "en": "real"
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
            "es": "La estadística es...",
            "en": "Statistics is..."
          },
          "answer": 0,
          "hint": {
            "es": "Razonamiento con datos.",
            "en": "Reasoning with data."
          },
          "solution": {
            "es": "Razonamiento con datos.",
            "en": "Reasoning with data."
          },
          "choices": [
            {
              "es": "razonamiento con datos",
              "en": "razonamiento con datos"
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
          "es": "**Error común:** pensar que terminar los cursos es el final. Es el principio: la estadística se aprende haciendo.",
          "en": "**Common mistake:** thinking finishing the courses is the end. It's the beginning: statistics is learned by doing."
        }
      ],
      "exercises": [
        {
          "id": "C9-L3-E1",
          "type": "short",
          "prompt": {
            "es": "Los tres cursos son:",
            "en": "The three courses are:"
          },
          "hint": {
            "es": "Describir, modelar el azar y concluir."
          },
          "solution": {
            "es": "Los tres cursos son descriptiva, probabilidad e inferencial: describir los datos, modelar el azar y concluir sobre poblaciones con margen de error. Cada uno se apoya en el anterior."
          },
          "xp": 10,
          "answers": [
            "descriptiva, probabilidad, inferencial",
            "descriptiva probabilidad inferencial"
          ],
          "explain": {
            "es": "Si olvidaste uno, conviene repasar el mapa: sin descriptiva no se entiende qué se mide; sin probabilidad no hay modelo para la incertidumbre; sin inferencia no se puede generalizar. La secuencia no es arbitraria, y saltarse un eslabón se nota en los siguientes."
          }
        },
        {
          "id": "C9-L3-E2",
          "type": "short",
          "prompt": {
            "es": "El siguiente paso es:",
            "en": "Next step is:"
          },
          "hint": {
            "es": "El conocimiento se consolida cuando se usa."
          },
          "solution": {
            "es": "El siguiente paso es aplicar lo aprendido a un conjunto de datos real, con una pregunta concreta y una decisión detrás. Ese proyecto consolida las competencias mejor que cualquier curso adicional."
          },
          "xp": 10,
          "answers": [
            "aplicar a un dataset real",
            "aplicar a datos reales",
            "practicar con datos reales"
          ],
          "explain": {
            "es": "Si respondiste «dejar de aprender», has confundido terminar un curso con dominar la disciplina. La estadística se aprende resolviendo problemas con datos imperfectos, no repitiendo ejercicios. Un proyecto pequeño con revisión enseña más que diez unidades nuevas. Y ese proyecto debería incluir una revisión de alguien con más experiencia."
          }
        },
        {
          "id": "C9-L3-E3",
          "type": "mcq",
          "prompt": {
            "es": "La estadística se aprende haciendo.",
            "en": "Statistics is learned by doing."
          },
          "answer": 0,
          "hint": {
            "es": "Nadie aprende a analizar solo leyendo."
          },
          "solution": {
            "es": "Verdadero: la estadística se aprende haciendo, porque cada conjunto de datos plantea problemas que ningún ejemplo resuelve por anticipado. La práctica con revisión es lo que convierte el conocimiento en criterio."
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
            "es": "Si respondiste «falso», conviene recordar que los conceptos se olvidan rápido si no se aplican. La práctica produce errores, y los errores corregidos producen aprendizaje. Esa es la razón por la que el curso insiste en proyectos y no solo en ejercicios."
          }
        },
        {
          "id": "C9-L3-E4",
          "type": "short",
          "prompt": {
            "es": "La estadística es:",
            "en": "Statistics is:"
          },
          "hint": {
            "es": "Es la misma idea del primer módulo."
          },
          "solution": {
            "es": "La estadística es razonamiento con datos, no una receta. Las herramientas cambian, pero el criterio para elegirlas y para interpretar sus resultados es lo que se ha entrenado durante el curso."
          },
          "xp": 10,
          "answers": [
            "razonamiento con datos",
            "razonamiento"
          ],
          "explain": {
            "es": "Si respondiste «una receta», has llegado al final con la idea del principio sin revisar. La diferencia es práctica: una receta se aplica igual siempre; el razonamiento decide qué hacer cuando los datos no encajan en el supuesto o la pregunta cambia. Ese criterio es el verdadero resultado del curso."
          }
        },
        {
          "id": "C9-L3-E5",
          "type": "mcq",
          "prompt": {
            "es": "Has completado el viaje de cero a hero.",
            "en": "You've completed the zero-to-hero journey."
          },
          "answer": 0,
          "hint": {
            "es": "Has recorrido los tres cursos y sus módulos."
          },
          "solution": {
            "es": "Verdadero: has completado el recorrido de cero a un nivel funcional. El certificado acredita el itinerario, no la maestría: esa se construye aplicando lo aprendido con revisión y con errores corregidos."
          },
          "xp": 10,
          "jackpot": true,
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
            "es": "Si dudaste, conviene distinguir acreditación de competencia. Has visto los conceptos, has resuelto ejercicios y has recorrido los tres cursos. Lo que falta no es otro temario, sino práctica sostenida en problemas reales, que es lo que convierte el recorrido en oficio."
          }
        }
      ]
    }
  ]
};
