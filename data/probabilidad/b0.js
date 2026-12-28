export default {
  "id": "B0",
  "slug": "azar-desde-cero",
  "title": {
    "es": "B0 - Azar desde cero",
    "en": "B0 - Randomness from scratch"
  },
  "summary": {
    "es": "Experimentos aleatorios, espacio muestral, eventos y axiomas.",
    "en": "Random experiments, sample space, events and axioms."
  },
  "lessons": [
    {
      "id": "B0-L1",
      "slug": "experimento-y-espacio-muestral",
      "minutes": 10,
      "title": {
        "es": "Experimento aleatorio y espacio muestral",
        "en": "Random experiment and sample space"
      },
      "hook": {
        "es": "Lanzar un dado no es suerte: es un experimento cuyo resultado no puedes predecir, pero cuyo conjunto de posibilidades si.",
        "en": "Rolling a die is not luck: an experiment whose outcome you cannot predict, but whose set of possibilities you can."
      },
      "theory": {
        "es": "Experimento aleatorio: proceso con resultado incierto pero conjunto de resultados conocido.\nEspacio muestral Omega: conjunto de todos los resultados posibles.\nEvento: subconjunto de Omega.\n\nEjemplos:\n- Moneda: Omega = {C, X}.\n- Dado: Omega = {1,2,3,4,5,6}.\n- Dos monedas: Omega = {CC, CX, XC, XX} (4 resultados).",
        "en": "Random experiment: process with uncertain outcome but known set of results.\nSample space Omega: set of all possible outcomes.\nEvent: subset of Omega.\n\nExamples:\n- Coin: Omega = {H, T}.\n- Die: Omega = {1,2,3,4,5,6}.\n- Two coins: Omega = {HH, HT, TH, TT} (4 outcomes)."
      },
      "formulas": [
        {
          "latex": "$\\Omega$",
          "name": {
            "es": "Espacio muestral",
            "en": "Sample space"
          }
        }
      ],
      "example": {
        "es": "En un loot box, el espacio muestral es el conjunto de items posibles. El evento legendario es el subconjunto de items legendarios.",
        "en": "In a loot box, the sample space is all possible items. The event legendary is the subset of legendary items."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Espacio muestral de un dado:",
            "en": "Sample space of a die:"
          },
          "answer": 0,
          "hint": {
            "es": "Seis caras.",
            "en": "Six faces."
          },
          "solution": {
            "es": "{1,2,3,4,5,6}.",
            "en": "{1,2,3,4,5,6}."
          },
          "choices": [
            {
              "es": "{1,2,3,4,5,6}",
              "en": "{1,2,3,4,5,6}"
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
            "es": "Un evento es un...",
            "en": "An event is a..."
          },
          "answer": 0,
          "hint": {
            "es": "Subconjunto de Omega.",
            "en": "Subset of Omega."
          },
          "solution": {
            "es": "Subconjunto de Omega.",
            "en": "Subset of Omega."
          },
          "choices": [
            {
              "es": "subconjunto",
              "en": "subconjunto"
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
            "es": "Dos monedas: cuantos resultados?",
            "en": "Two coins: how many outcomes?"
          },
          "answer": 1,
          "tol": 0.01,
          "hint": {
            "es": "2x2.",
            "en": "2x2."
          },
          "solution": {
            "es": "4.",
            "en": "4."
          },
          "choices": [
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
            },
            {
              "es": "8",
              "en": "8"
            }
          ]
        }
      ],
      "misconceptions": [
        {
          "es": "Error comun: creer que aleatorio significa sin patron. Aleatorio significa impredecible individualmente, pero con distribucion conocida en conjunto.",
          "en": "Common mistake: thinking random means patternless. Random means individually unpredictable but with known distribution collectively."
        }
      ],
      "exercises": [
        {
          "id": "B0-L1-E1",
          "type": "mcq",
          "prompt": {
            "es": "Cuantos resultados en el espacio muestral de 3 monedas?",
            "en": "Outcomes in sample space of 3 coins?"
          },
          "answer": 0,
          "tol": 0.01,
          "hint": {
            "es": "Cada moneda duplica las posibilidades de la anterior."
          },
          "solution": {
            "es": "Tres monedas producen 2 elevado a 3, es decir, 8 resultados posibles: CCC, CCX, CXC, CXX, XCC, XCX, XXC y XXX. Cada moneda añade un factor dos al espacio muestral."
          },
          "xp": 10,
          "choices": [
            {
              "es": "8",
              "en": "8"
            },
            {
              "es": "16",
              "en": "16"
            },
            {
              "es": "9",
              "en": "9"
            },
            {
              "es": "7",
              "en": "7"
            }
          ],
          "explain": {
            "es": "Si respondiste 9 o 7, has contado mal las combinaciones. El espacio muestral incluye todos los resultados, incluso los que parecen improbables, como tres caras o tres cruces. La regla del producto es la forma rápida de contarlos sin enumerarlos."
          }
        },
        {
          "id": "B0-L1-E2",
          "type": "short",
          "prompt": {
            "es": "El espacio muestral contiene:",
            "en": "The sample space contains:"
          },
          "hint": {
            "es": "No solo los que te interesan: también los contrarios."
          },
          "solution": {
            "es": "El espacio muestral contiene todos los resultados posibles del experimento, no solo los favorables. Los favorables forman un evento, que es un subconjunto del espacio."
          },
          "xp": 10,
          "answers": [
            "todos los resultados posibles",
            "todos los posibles",
            "todos"
          ],
          "explain": {
            "es": "Si respondiste «solo los favorables», has descrito un evento y no el espacio completo. La distinción es fundamental: la probabilidad se calcula comparando un subconjunto con el total, y sin el total no hay denominador. Confundirlos hace imposible calcular cualquier probabilidad."
          }
        },
        {
          "id": "B0-L1-E3",
          "type": "mcq",
          "prompt": {
            "es": "Un evento es un subconjunto del espacio muestral.",
            "en": "An event is a subset of the sample space."
          },
          "answer": 0,
          "hint": {
            "es": "Piensa en la definición de evento."
          },
          "solution": {
            "es": "Verdadero: un evento es un subconjunto del espacio muestral, es decir, una colección de resultados posibles. Puede contener uno, varios o ninguno."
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
            "es": "Si respondiste «falso», conviene recordar que los eventos se definen por comprensión sobre el espacio: «sacar par» o «que llueva mañana» son subconjuntos. Esa definición permite usar las operaciones de conjuntos —unión, intersección y complemento— para combinar eventos. Los eventos vacío y total también son subconjuntos, aunque parezcan casos límite."
          }
        },
        {
          "id": "B0-L1-E4",
          "type": "short",
          "prompt": {
            "es": "Lanzar un dado es un:",
            "en": "Rolling a die is a:"
          },
          "hint": {
            "es": "El resultado es incierto, pero las posibilidades se conocen."
          },
          "solution": {
            "es": "Lanzar un dado es un experimento aleatorio: no se puede predecir el resultado, pero se conoce el conjunto de resultados posibles. Un evento sería un subconjunto de ese conjunto."
          },
          "xp": 10,
          "answers": [
            "experimento aleatorio",
            "un experimento aleatorio",
            "aleatorio"
          ],
          "explain": {
            "es": "Si respondiste «evento», has nombrado la parte en lugar del proceso. El experimento es la acción que produce el resultado; el evento es lo que se pregunta sobre ella. Distinguirlos es el primer paso para escribir correctamente un espacio muestral."
          }
        },
        {
          "id": "B0-L1-E5",
          "type": "mcq",
          "prompt": {
            "es": "Dos dados: resultados posibles.",
            "en": "Two dice: possible outcomes."
          },
          "answer": 1,
          "tol": 0.01,
          "hint": {
            "es": "Cada dado aporta seis posibilidades independientes."
          },
          "solution": {
            "es": "Dos dados producen 6 por 6, es decir, 36 resultados posibles. Cada par ordenado de resultados es un elemento del espacio muestral."
          },
          "xp": 10,
          "choices": [
            {
              "es": "72",
              "en": "72"
            },
            {
              "es": "36",
              "en": "36"
            },
            {
              "es": "35",
              "en": "35"
            },
            {
              "es": "37",
              "en": "37"
            }
          ],
          "explain": {
            "es": "Si respondiste 12, has sumado en lugar de multiplicar. La regla del producto se aplica cuando cada elección es independiente de la anterior: seis opciones para el primero y seis para el segundo dan 36 combinaciones. Sumar solo contaría los resultados de un dado por separado."
          }
        }
      ]
    }
  ]
};
