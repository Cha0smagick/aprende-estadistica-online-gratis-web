export default {
  "id": "B9",
  "slug": "psicologia-y-entropia",
  "title": {
    "es": "B9 - Psicologia del consumo y entropia",
    "en": "B9 - Consumer psychology and entropy"
  },
  "summary": {
    "es": "Sesgos cognitivos, nudges, entropia de Shannon e informacion.",
    "en": "Cognitive biases, nudges, Shannon entropy and information."
  },
  "lessons": [
    {
      "id": "B9-L1",
      "slug": "sesgos-cognitivos",
      "minutes": 11,
      "title": {
        "es": "Sesgos cognitivos en el consumo",
        "en": "Cognitive biases in consumption"
      },
      "hook": {
        "es": "No decides con la cabeza: decides con sesgos. La estadistica te ayuda a verlos.",
        "en": "You do not decide with your head: you decide with biases. Statistics helps you see them."
      },
      "theory": {
        "es": "Sesgos que afectan al consumo:\n- Anclaje: el primer numero que ves (precio original) ancla tu percepcion.\n- Disponibilidad: juzgas por lo que recuerdas (noticias de accidentes).\n- Confirmacion: buscas datos que confirmen lo que ya crees.\n- Aversion a la perdida: perder 10 duele mas que ganar 10.\n- Efecto dotacion: valoras mas lo que posees.\n\nLa estadistica es la herramienta para detectar estos sesgos en los datos.",
        "en": "Biases affecting consumption:\n- Anchoring: the first number you see (original price) anchors your perception.\n- Availability: you judge by what you remember (accident news).\n- Confirmation: you seek data confirming what you already believe.\n- Loss aversion: losing 10 hurts more than gaining 10.\n- Endowment effect: you value more what you own.\n\nStatistics is the tool to detect these biases in data."
      },
      "formulas": [],
      "example": {
        "es": "Un producto 'antes 100, ahora 70' parece barato por anclaje, aunque 70 sea el precio real. La estadistica compara con el mercado.",
        "en": "A product 'was 100, now 70' seems cheap by anchoring, even if 70 is the real price. Statistics compares with the market."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "La aversion a la perdida significa:",
            "en": "Loss aversion means:"
          },
          "answer": 0,
          "hint": {
            "es": "Perder duele mas que ganar.",
            "en": "Losing hurts more than winning."
          },
          "solution": {
            "es": "Perder duele mas que ganar.",
            "en": "Losing hurts more than winning."
          },
          "choices": [
            {
              "es": "perder duele mas",
              "en": "perder duele mas"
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
          "es": "Error comun: pensar que los sesgos son 'errores de otros'. Todos los tenemos.",
          "en": "Common mistake: thinking biases are 'other people errors'. We all have them."
        }
      ],
      "exercises": [
        {
          "id": "B9-L1-E1",
          "type": "short",
          "prompt": {
            "es": "El anclaje es:",
            "en": "Anchoring is:"
          },
          "hint": {
            "es": "El primer dato condiciona las estimaciones siguientes."
          },
          "solution": {
            "es": "El anclaje es el efecto por el que el primer número que se menciona condiciona las estimaciones posteriores, aunque sea arbitrario. Un precio inicial alto hace que el descuento parezca mayor."
          },
          "xp": 10,
          "answers": [
            "el primer numero ancla la percepcion",
            "el primer numero",
            "anclaje"
          ],
          "explain": {
            "es": "Si respondiste «decidir por lo que recuerdas», has descrito la disponibilidad, que es otro sesgo. El anclaje no depende de la memoria, sino de un valor de referencia que se toma como punto de partida y que arrastra la estimación. Su efecto se demuestra pidiendo estimaciones tras mostrar un número aleatorio."
          }
        },
        {
          "id": "B9-L1-E2",
          "type": "short",
          "prompt": {
            "es": "La aversion a la perdida significa:",
            "en": "Loss aversion means:"
          },
          "hint": {
            "es": "La misma cantidad pesa más cuando se pierde."
          },
          "solution": {
            "es": "La aversión a la pérdida significa que perder una cantidad duele más de lo que satisface ganar la misma cantidad. Esa asimetría explica conductas que la teoría clásica no predice."
          },
          "xp": 10,
          "answers": [
            "perder duele mas que ganar",
            "perder duele mas",
            "la aversion a la perdida"
          ],
          "explain": {
            "es": "Si respondiste «ganar duele», has invertido el sesgo. En términos empíricos, una pérdida de cien euros pesa aproximadamente el doble que una ganancia de cien. Esa asimetría está detrás del efecto de dotación y de la reticencia a vender con pérdidas."
          }
        },
        {
          "id": "B9-L1-E3",
          "type": "mcq",
          "prompt": {
            "es": "Los sesgos cognitivos son universales.",
            "en": "Cognitive biases are universal."
          },
          "answer": 0,
          "hint": {
            "es": "Los sesgos describen atajos mentales, no defectos individuales."
          },
          "solution": {
            "es": "Verdadero: los sesgos cognitivos son universales, porque provienen de atajos mentales compartidos. Afectan a expertos y a principiantes, aunque la formación permite reconocerlos."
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
            "es": "Si respondiste «falso», conviene recordar que los estudios clásicos se replicaron en culturas y profesiones distintas. La universalidad no significa que todos cedan igual en toda situación, sino que el mecanismo está presente. Reconocerlo es el primer paso para diseñar decisiones más robustas."
          }
        }
      ]
    },
    {
      "id": "B9-L2",
      "slug": "nudges",
      "minutes": 10,
      "title": {
        "es": "Nudges y arquitectura de la eleccion",
        "en": "Nudges and choice architecture"
      },
      "hook": {
        "es": "Un nudge no te obliga a nada, pero hace que elijas mejor. La estadistica mide si funciona.",
        "en": "A nudge does not force you, but makes you choose better. Statistics measures whether it works."
      },
      "theory": {
        "es": "Nudge (Thaler y Sunstein): intervencion que altera el comportamiento de forma predecible sin prohibir opciones ni cambiar incentivos economicos.\n\nEjemplos:\n- Organizacion del buffet (fruta al frente).\n- Default en formularios (opt-out vs opt-in).\n- Comparativas de consumo energetico.\n\nPara medir un nudge: experimento A/B + prueba de proporciones (Curso C).",
        "en": "Nudge (Thaler and Sunstein): intervention that predictably alters behavior without forbidding options or changing economic incentives.\n\nExamples:\n- Buffet arrangement (fruit in front).\n- Form defaults (opt-out vs opt-in).\n- Energy consumption comparisons.\n\nTo measure a nudge: A/B experiment + proportion test (Course C)."
      },
      "formulas": [],
      "example": {
        "es": "En un comedor, poner la fruta a la altura de los ojos aumenta su consumo un 25%. Se mide con una prueba de dos proporciones.",
        "en": "In a cafeteria, placing fruit at eye level increases consumption by 25%. Measured with a two-proportion test."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Un nudge no...",
            "en": "A nudge does not..."
          },
          "answer": 0,
          "hint": {
            "es": "No prohibe ni cambia incentivos.",
            "en": "Does not forbid or change incentives."
          },
          "solution": {
            "es": "No prohibe opciones ni cambia incentivos economicos.",
            "en": "Does not forbid options or change economic incentives."
          },
          "choices": [
            {
              "es": "prohibe opciones",
              "en": "prohibe opciones"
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
          "es": "Error comun: pensar que los nudges son manipulacion. Son arquitectura de la eleccion transparente.",
          "en": "Common mistake: thinking nudges are manipulation. They are transparent choice architecture."
        }
      ],
      "exercises": [
        {
          "id": "B9-L2-E1",
          "type": "short",
          "prompt": {
            "es": "Un nudge:",
            "en": "A nudge:"
          },
          "hint": {
            "es": "Cambia la opción por defecto, no la libertad de elegir."
          },
          "solution": {
            "es": "Un nudge altera el comportamiento sin prohibir opciones ni cambiar incentivos económicos. Un ejemplo es la opción por defecto en un formulario."
          },
          "xp": 10,
          "answers": [
            "altera comportamiento sin prohibir",
            "altera el comportamiento sin prohibir",
            "sin prohibir"
          ],
          "explain": {
            "es": "Si respondiste «prohíbe opciones», has descrito una norma, no un empujón. El nudge mantiene todas las alternativas disponibles y modifica el contexto de la elección. Esa diferencia es la que permite aplicar estas técnicas sin restringir la libertad individual. Ese detalle es el que separa la economia del comportamiento de la regulacion clasica."
          }
        },
        {
          "id": "B9-L2-E2",
          "type": "short",
          "prompt": {
            "es": "Para medir un nudge se usa:",
            "en": "To measure a nudge use:"
          },
          "hint": {
            "es": "Hay que comparar dos grupos con y sin el empujón."
          },
          "solution": {
            "es": "Para medir un nudge se usa un experimento A/B con prueba de proporciones, porque se comparan dos grupos asignados al azar y se evalúa si la diferencia observada es compatible con el azar."
          },
          "xp": 10,
          "answers": [
            "experimento a/b + prueba de proporciones",
            "experimento a/b",
            "experimento aleatorizado"
          ],
          "explain": {
            "es": "Si respondiste «solo la media», has elegido un resumen sin comparación. Un cambio de comportamiento necesita un grupo de control: sin él, no se sabe si la diferencia se debe al empujón o al contexto. El experimento aleatorizado es lo que permite atribuir el efecto."
          }
        },
        {
          "id": "B9-L2-E3",
          "type": "mcq",
          "prompt": {
            "es": "Los nudges cambian incentivos economicos.",
            "en": "Nudges change economic incentives."
          },
          "answer": 1,
          "hint": {
            "es": "Mantener las opciones es parte de la definición."
          },
          "solution": {
            "es": "Falso: los nudges no cambian incentivos económicos, solo la presentación de las opciones. Si cambian precios, multas o recompensas, ya no son empujones, son incentivos."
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
            "es": "Si respondiste «verdadero», has confundido un cambio de contexto con un cambio de costes. La distinción importa para evaluar la ética de la intervención: un nudge preserva la libertad de elegir, un incentivo modifica el coste de las alternativas. Confundirlos oculta la diferencia entre persuadir y condicionar."
          }
        }
      ]
    },
    {
      "id": "B9-L3",
      "slug": "entropia-shannon",
      "minutes": 11,
      "title": {
        "es": "Entropia de Shannon",
        "en": "Shannon entropy"
      },
      "hook": {
        "es": "La entropia mide la incertidumbre. Maxima cuando no sabes nada, cero cuando sabes todo.",
        "en": "Entropy measures uncertainty. Maximum when you know nothing, zero when you know everything."
      },
      "theory": {
        "es": "Entropia de Shannon: H = -sum p_i log2(p_i) (en bits).\n\nPropiedades:\n- H = 0 si un evento tiene probabilidad 1 (certeza).\n- H maxima cuando todos los eventos son equiprobables (maxima incertidumbre).\n- Para una moneda justa: H = 1 bit.\n- Para una moneda trucada (p=0.9): H = 0.47 bits.\n\nLa entropia es la base de la teoria de la informacion y del aprendizaje automatico.",
        "en": "Shannon entropy: H = -sum p_i log2(p_i) (in bits).\n\nProperties:\n- H = 0 if one event has probability 1 (certainty).\n- H maximum when all events are equiprobable (maximum uncertainty).\n- For a fair coin: H = 1 bit.\n- For a biased coin (p=0.9): H = 0.47 bits.\n\nEntropy is the basis of information theory and machine learning."
      },
      "formulas": [
        {
          "latex": "$H=-\\sum p_i \\log_2 p_i$",
          "name": {
            "es": "Entropia de Shannon",
            "en": "Shannon entropy"
          }
        }
      ],
      "example": {
        "es": "Moneda justa: H = -(0.5 log2 0.5 + 0.5 log2 0.5) = 1 bit. Moneda trucada (p=0.9): H = 0.47 bits. Menos incertidumbre = menos entropia.",
        "en": "Fair coin: H = -(0.5 log2 0.5 + 0.5 log2 0.5) = 1 bit. Biased coin (p=0.9): H = 0.47 bits. Less uncertainty = less entropy."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Entropia maxima cuando...",
            "en": "Entropy maximum when..."
          },
          "answer": 0,
          "hint": {
            "es": "Todos equiprobables.",
            "en": "All equiprobable."
          },
          "solution": {
            "es": "Todos los eventos son equiprobables.",
            "en": "All events are equiprobable."
          },
          "choices": [
            {
              "es": "todos equiprobables",
              "en": "todos equiprobables"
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
          "es": "Error comun: confundir entropia con desorden. En informacion, entropia es incertidumbre, no caos.",
          "en": "Common mistake: confusing entropy with disorder. In information theory, entropy is uncertainty, not chaos."
        }
      ],
      "exercises": [
        {
          "id": "B9-L3-E1",
          "type": "mcq",
          "prompt": {
            "es": "Entropia de moneda justa (bits).",
            "en": "Entropy of fair coin (bits)."
          },
          "answer": 0,
          "tol": 0.001,
          "hint": {
            "es": "Una moneda justa aporta un bit por lanzamiento."
          },
          "solution": {
            "es": "La entropía de una moneda justa es 1 bit, porque hay dos resultados equiprobables y cada lanzamiento resuelve una decisión binaria."
          },
          "xp": 10,
          "choices": [
            {
              "es": "1",
              "en": "1"
            },
            {
              "es": "0",
              "en": "0"
            },
            {
              "es": "0.5",
              "en": "0.5"
            },
            {
              "es": "2",
              "en": "2"
            }
          ],
          "explain": {
            "es": "Si respondiste 0,5, has dado la probabilidad de cara. La entropía mide información esperada, no probabilidad de un resultado. Con dos opciones igual de probables, hacen falta exactamente dos valores para describir el resultado, y eso equivale a un bit."
          }
        },
        {
          "id": "B9-L3-E2",
          "type": "mcq",
          "prompt": {
            "es": "Entropia si p=1 (certeza) (bits).",
            "en": "Entropy if p=1 (certainty) (bits)."
          },
          "answer": 3,
          "tol": 0.001,
          "hint": {
            "es": "Si el resultado es seguro, no hay información que obtener."
          },
          "solution": {
            "es": "La entropía es 0 bits cuando la probabilidad es 1, porque el resultado es seguro y no aporta información. La certeza no reduce incertidumbre: la elimina."
          },
          "xp": 10,
          "choices": [
            {
              "es": "-1",
              "en": "-1"
            },
            {
              "es": "1",
              "en": "1"
            },
            {
              "es": "0.5",
              "en": "0.5"
            },
            {
              "es": "0",
              "en": "0"
            }
          ],
          "explain": {
            "es": "Si respondiste 1, has aplicado el caso de la moneda justa. La entropía mide sorpresa esperada: si se sabe qué va a pasar, no hay sorpresa posible. Por eso una distribución degenerada tiene entropía nula, y ese caso extremo ayuda a entender la escala de la medida."
          }
        },
        {
          "id": "B9-L3-E3",
          "type": "mcq",
          "prompt": {
            "es": "La entropia es maxima cuando todos los eventos son equiprobables.",
            "en": "Entropy is maximum when all events are equiprobable."
          },
          "answer": 0,
          "hint": {
            "es": "La incertidumbre se maximiza cuando todas las opciones son igual de probables."
          },
          "solution": {
            "es": "Verdadero: la entropía es máxima cuando todos los eventos son equiprobables, porque cualquier sesgo hacia una opción reduce la incertidumbre y, con ella, la información esperada."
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
            "es": "Si respondiste «falso», conviene probar con una moneda cargada: si sale cara el 90 % de las veces, el resultado es más predecible y la entropía baja. El máximo se alcanza con probabilidades iguales, y esa propiedad es la que se usa para construir índices de diversidad y de pureza."
          }
        }
      ]
    },
    {
      "id": "B9-L4",
      "slug": "entropia-y-aprendizaje",
      "minutes": 10,
      "title": {
        "es": "Entropia y aprendizaje",
        "en": "Entropy and learning"
      },
      "hook": {
        "es": "Aprender es reducir entropia: pasar de la incertidumbre a la certeza.",
        "en": "Learning is reducing entropy: going from uncertainty to certainty."
      },
      "theory": {
        "es": "En el aprendizaje automatico, la entropia se usa para:\n- Arboles de decision: elegir la variable que mas reduce la entropia (ganancia de informacion).\n- Cross-entropy loss: mide la diferencia entre la distribucion predicha y la real.\n\nEn el aprendizaje humano, cada concepto nuevo reduce la entropia: pasas de 'no se' (alta entropia) a 'se' (baja entropia).",
        "en": "In machine learning, entropy is used for:\n- Decision trees: choose the variable that most reduces entropy (information gain).\n- Cross-entropy loss: measures difference between predicted and real distribution.\n\nIn human learning, each new concept reduces entropy: you go from 'don't know' (high entropy) to 'know' (low entropy)."
      },
      "formulas": [
        {
          "latex": "$\\text{Ganancia de informacion} = H_{\\text{antes}} - H_{\\text{despues}}$",
          "name": {
            "es": "Ganancia de informacion",
            "en": "Information gain"
          }
        }
      ],
      "example": {
        "es": "Un buen maestro reduce la entropia: antes de explicar, tienes 10 posibilidades; despues, 2. Ganancia de informacion = H_antes - H_despues.",
        "en": "A good teacher reduces entropy: before explaining, you have 10 possibilities; after, 2. Information gain = H_before - H_after."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Aprender es reducir...",
            "en": "Learning is reducing..."
          },
          "answer": 0,
          "hint": {
            "es": "Entropia/incertidumbre.",
            "en": "Entropy/uncertainty."
          },
          "solution": {
            "es": "Entropia (incertidumbre).",
            "en": "Entropy (uncertainty)."
          },
          "choices": [
            {
              "es": "entropia",
              "en": "entropia"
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
          "es": "Error comun: pensar que la entropia es 'caos'. En informacion, es incertidumbre medible.",
          "en": "Common mistake: thinking entropy is 'chaos'. In information theory, it is measurable uncertainty."
        }
      ],
      "exercises": [
        {
          "id": "B9-L4-E1",
          "type": "short",
          "prompt": {
            "es": "Aprender es:",
            "en": "Learning is:"
          },
          "hint": {
            "es": "Aprender es pasar de la duda a una predicción más ajustada."
          },
          "solution": {
            "es": "Aprender es reducir la entropía: pasar de una distribución incierta a otra que concentra la probabilidad en los resultados correctos. El modelo mejora cuando su incertidumbre sobre la realidad disminuye."
          },
          "xp": 10,
          "answers": [
            "reducir entropia",
            "reducir la entropia",
            "reducir"
          ],
          "explain": {
            "es": "Si respondiste «aumentar entropía», has invertido el objetivo. Un modelo entrenado que sigue igual de incierto que al principio no ha aprendido nada. La reducción de entropía se mide con la pérdida y se comprueba con la mejora en datos nuevos, no solo en los de entrenamiento."
          }
        },
        {
          "id": "B9-L4-E2",
          "type": "mcq",
          "prompt": {
            "es": "Los arboles de decision usan entropia para:",
            "en": "Decision trees use entropy to:"
          },
          "choices": [
            {
              "es": "Calcular la media",
              "en": "Compute the mean"
            },
            {
              "es": "Elegir la variable que mas reduce la entropia",
              "en": "Choose the variable that most reduces entropy"
            }
          ],
          "answer": 1,
          "hint": {
            "es": "Buscan la división que deja los grupos más puros."
          },
          "solution": {
            "es": "Los árboles de decisión usan la entropía para elegir la variable que más la reduce en cada división. Buscan particiones que separen los grupos en categorías más homogéneas."
          },
          "xp": 10,
          "explain": {
            "es": "Si respondiste «calcular la media», has aplicado una medida de tendencia central a un problema de clasificación. La ganancia de información mide cuánto baja la entropía tras dividir, y el árbol elige la variable con mayor ganancia. Esa lógica explica por qué los árboles prefieren variables con categorías bien separadas."
          }
        },
        {
          "id": "B9-L4-E3",
          "type": "mcq",
          "prompt": {
            "es": "La cross-entropy loss mide la diferencia entre la distribucion predicha y la real.",
            "en": "Cross-entropy loss measures the difference between predicted and real distribution."
          },
          "answer": 0,
          "hint": {
            "es": "Compara la distribución que predice el modelo con la observada."
          },
          "solution": {
            "es": "Verdadero: la cross-entropy loss mide la diferencia entre la distribución predicha y la real. Cuanto más se aleja la predicción de lo observado, mayor es la pérdida."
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
            "es": "Si respondiste «falso», conviene ver su forma: la pérdida penaliza con fuerza asignar probabilidad baja al resultado que ocurrió. Esa penalización logarítmica es la razón por la que los modelos de clasificación aprenden a evitar predicciones confiadas y equivocadas. Se usa en regresión logística y en redes neuronales."
          }
        }
      ]
    }
  ]
};
