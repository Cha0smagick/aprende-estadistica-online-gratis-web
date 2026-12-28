export default {
  "id": "B8",
  "slug": "casino-avanzado",
  "title": {
    "es": "B8 — Casino avanzado",
    "en": "B8 — Advanced casino"
  },
  "summary": {
    "es": "EV de ruleta, craps, house edge, martingala y ruina del jugador.",
    "en": "Roulette EV, craps, house edge, martingale and gambler's ruin."
  },
  "lessons": [
    {
      "id": "B8-L1",
      "slug": "ev-ruleta",
      "minutes": 11,
      "title": {
        "es": "Valor esperado de la ruleta",
        "en": "Expected value of roulette"
      },
      "hook": {
        "es": "La ruleta europea tiene 37 números; la americana, 38. Esa diferencia de un cero es la diferencia entre perder poco y perder más.",
        "en": "European roulette has 37 numbers; American, 38. That one-zero difference is the difference between losing a little and losing more."
      },
      "theory": {
        "es": "**Ruleta europea**: 37 casillas (0-36). House edge ≈ 2,7 % (1/37).\n**Ruleta americana**: 38 casillas (0, 00, 1-36). House edge ≈ 5,26 % (2/38).\n\nPara cualquier apuesta (pleno, color, docena), el EV es negativo y proporcional a la house edge. El 0 (y 00) es lo que da ventaja al casino.",
        "en": "**European roulette**: 37 slots (0-36). House edge ≈ 2.7% (1/37).\n**American roulette**: 38 slots (0, 00, 1-36). House edge ≈ 5.26% (2/38).\n\nFor any bet (straight, color, dozen), EV is negative and proportional to house edge. The 0 (and 00) is what gives the casino its edge."
      },
      "formulas": [
        {
          "latex": "$EV = -\\frac{1}{37}$ (europea), $-\\frac{2}{38}$ (americana)",
          "name": {
            "es": "EV por unidad apostada",
            "en": "EV per unit wagered"
          }
        }
      ],
      "example": {
        "es": "Apostar 1 € a un número en ruleta europea: ganas 35 € con prob 1/37, pierdes 1 € con prob 36/37. EV = (1/37)·35 + (36/37)·(-1) = 35/37 - 36/37 = -1/37 ≈ -0,027 €.",
        "en": "Bet €1 on a number in European roulette: win €35 with prob 1/37, lose €1 with prob 36/37. EV = (1/37)·35 + (36/37)·(-1) = 35/37 - 36/37 = -1/37 ≈ -€0.027."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "House edge europea:",
            "en": "European house edge:"
          },
          "answer": 2,
          "tol": 0.001,
          "hint": {
            "es": "1/37.",
            "en": "1/37."
          },
          "solution": {
            "es": "≈ 2,70 % (1/37).",
            "en": "≈ 2.70% (1/37)."
          },
          "choices": [
            {
              "es": "0.054",
              "en": "0.054"
            },
            {
              "es": "-0.973",
              "en": "-0.973"
            },
            {
              "es": "0.027",
              "en": "0.027"
            },
            {
              "es": "1.027",
              "en": "1.027"
            }
          ]
        },
        {
          "prompt": {
            "es": "House edge americana:",
            "en": "American house edge:"
          },
          "answer": 3,
          "tol": 0.001,
          "hint": {
            "es": "2/38.",
            "en": "2/38."
          },
          "solution": {
            "es": "≈ 5,26 % (2/38).",
            "en": "≈ 5.26% (2/38)."
          },
          "choices": [
            {
              "es": "0.1052",
              "en": "0.1052"
            },
            {
              "es": "1.0526",
              "en": "1.0526"
            },
            {
              "es": "-0.9474",
              "en": "-0.9474"
            },
            {
              "es": "0.0526",
              "en": "0.0526"
            }
          ]
        },
        {
          "prompt": {
            "es": "¿Cuál es mejor para el jugador?",
            "en": "Which is better for the player?"
          },
          "answer": 0,
          "hint": {
            "es": "Europea.",
            "en": "European."
          },
          "solution": {
            "es": "La europea (menor house edge).",
            "en": "European (lower house edge)."
          },
          "choices": [
            {
              "es": "europea",
              "en": "europea"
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
          "es": "**Error común:** creer que apostar a 'color' (rojo/negro) es mejor que a un número. La house edge es la misma para todas las apuestas (excepto 'en prisión').",
          "en": "**Common mistake:** thinking betting on 'color' (red/black) is better than a number. House edge is the same for all bets (except 'en prison')."
        }
      ],
      "exercises": [
        {
          "id": "B8-L1-E1",
          "type": "mcq",
          "prompt": {
            "es": "House edge europea (en %).",
            "en": "European house edge (%)."
          },
          "answer": 1,
          "tol": 0.1,
          "hint": {
            "es": "Divide los números que no pagan entre el total de casillas."
          },
          "solution": {
            "es": "La ventaja de la casa en la ruleta europea es 1 entre 37, aproximadamente 2,70 %. Hay 37 casillas y se paga como si hubiera 36."
          },
          "xp": 10,
          "choices": [
            {
              "es": "5.4",
              "en": "5.4"
            },
            {
              "es": "2.7",
              "en": "2.7"
            },
            {
              "es": "1.7",
              "en": "1.7"
            },
            {
              "es": "3.7",
              "en": "3.7"
            }
          ],
          "explain": {
            "es": "Si respondiste 1/36, has ignorado el cero. El pago se calcula como si el cero no existiera, pero la bola puede caer en él, y esa casilla extra es la que sostiene la ventaja. Ese pequeño porcentaje repetido en miles de apuestas es el beneficio del casino."
          }
        },
        {
          "id": "B8-L1-E2",
          "type": "mcq",
          "prompt": {
            "es": "House edge americana (en %).",
            "en": "American house edge (%)."
          },
          "answer": 0,
          "tol": 0.1,
          "hint": {
            "es": "La ruleta americana añade una casilla más."
          },
          "solution": {
            "es": "La ventaja en la ruleta americana es 2 entre 38, aproximadamente 5,26 %. El doble cero añade una casilla sin aumentar los pagos."
          },
          "xp": 10,
          "choices": [
            {
              "es": "5.26",
              "en": "5.26"
            },
            {
              "es": "10.52",
              "en": "10.52"
            },
            {
              "es": "6.26",
              "en": "6.26"
            },
            {
              "es": "4.26",
              "en": "4.26"
            }
          ],
          "explain": {
            "es": "Si respondiste 2,70, has usado la versión europea. La casilla extra del 00 encarece cada apuesta y casi duplica la ventaja del casino. Comparar ambas versiones es el ejemplo clásico de cómo una regla aparentemente menor cambia el resultado a largo plazo."
          }
        },
        {
          "id": "B8-L1-E3",
          "type": "short",
          "prompt": {
            "es": "¿Qué da ventaja al casino en la ruleta?",
            "en": "What gives the casino its edge in roulette?"
          },
          "hint": {
            "es": "Es la casilla que no forma parte de las apuestas simples."
          },
          "solution": {
            "es": "La ventaja del casino proviene del cero y, en la versión americana, del doble cero. Esas casillas participan en el sorteo pero no en los pagos, y esa asimetría genera el margen."
          },
          "xp": 10,
          "answers": [
            "el 0",
            "el cero",
            "el 0 y el 00",
            "el cero y el doble cero"
          ],
          "explain": {
            "es": "Si respondiste «los números altos», has buscado una explicación en el diseño del tablero que no existe. Todos los números tienen la misma probabilidad. La ventaja no está en la numeración sino en la casilla extra que paga como si no estuviera."
          }
        },
        {
          "id": "B8-L1-E4",
          "type": "mcq",
          "prompt": {
            "es": "En la ruleta europea, las apuestas estándar (pleno, color, docena) tienen la misma ventaja de la casa: 1/37.",
            "en": "In European roulette, standard bets (straight, color, dozen) have the same house edge: 1/37."
          },
          "answer": 0,
          "hint": {
            "es": "Compara la esperanza de un pleno (1/37 × 35 − 36/37) con la de un color (18/37 − 19/37)."
          },
          "solution": {
            "es": "Verdadero: en la ruleta europea todas las apuestas estándar se calculan sobre las mismas 37 casillas y dejan la misma pérdida esperada, 1/37 (2,70 %) por euro apostado. Hay dos excepciones que conviene conocer: la apuesta de cinco números de la ruleta americana paga 6 a 1 y tiene 7,89 % de ventaja, y la regla «en prison» de algunas mesas europeas reduce la ventaja en las apuestas simples."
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
            "es": "Si respondiste «falso», probablemente pensabas en las excepciones: la apuesta de cinco números americana (0, 00, 1, 2, 3) y la regla «en prison». Para las apuestas estándar europeas (pleno, caballo, cuadro, línea, color, par/impar, docena, columna) los pagos compensan la probabilidad y la ventaja es la misma: 1/37."
          }
        },
        {
          "id": "B8-L1-E5",
          "type": "short",
          "prompt": {
            "es": "Mejor ruleta para el jugador:",
            "en": "Better roulette for the player:"
          },
          "hint": {
            "es": "Tiene una casilla menos y, por tanto, menor margen."
          },
          "solution": {
            "es": "La ruleta europea es mejor para el jugador porque tiene una sola casilla de cero y una ventaja de la casa de 2,70 %, frente al 5,26 % de la americana."
          },
          "xp": 10,
          "answers": [
            "europea",
            "la europea",
            "ruleta europea"
          ],
          "explain": {
            "es": "Si respondiste «americana», has elegido la versión con doble cero. La diferencia de 2,56 puntos porcentuales parece pequeña, pero se acumula en cada apuesta. A igualdad de dinero jugado, la esperanza de pérdida en la americana es casi el doble."
          }
        }
      ]
    },
    {
      "id": "B8-L2",
      "slug": "craps",
      "minutes": 11,
      "title": {
        "es": "Craps: dados y probabilidades",
        "en": "Craps: dice and probabilities"
      },
      "hook": {
        "es": "El craps parece caótico, pero es puro cálculo de probabilidades con dos dados.",
        "en": "Craps seems chaotic, but it's pure probability calculation with two dice."
      },
      "theory": {
        "es": "**Craps** (pase/don't pass):\n- **Come-out roll**: si sale 7 u 11 → gana; si 2, 3 o 12 → pierde; si 4,5,6,8,9,10 → ese es el 'punto'.\n- **Fase de punto**: se tiran dados hasta que salga el punto (gana) o 7 (pierde).\n\nProbabilidades: P(7)=6/36=1/6 (la más probable). P(punto se repita antes que 7) varía: para punto 4 o 10, ≈ 1/3; para 6 u 8, ≈ 5/11.",
        "en": "**Craps** (pass/don't pass):\n- **Come-out roll**: 7 or 11 → win; 2, 3 or 12 → lose; 4,5,6,8,9,10 → that's the 'point'.\n- **Point phase**: roll until point (win) or 7 (lose).\n\nProbabilities: P(7)=6/36=1/6 (most likely). P(point repeats before 7) varies: for point 4 or 10, ≈ 1/3; for 6 or 8, ≈ 5/11."
      },
      "formulas": [
        {
          "latex": "$P(7)=6/36=1/6$",
          "name": {
            "es": "Probabilidad de 7",
            "en": "Probability of 7"
          }
        }
      ],
      "example": {
        "es": "Probabilidad de que el punto sea 4 y se repita antes que 7: (3/36)/(3/36+6/36) = 3/9 = 1/3.",
        "en": "Probability point is 4 and repeats before 7: (3/36)/(3/36+6/36) = 3/9 = 1/3."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Probabilidad de sacar 7 con dos dados:",
            "en": "Probability of rolling 7 with two dice:"
          },
          "answer": 1,
          "tol": 0.001,
          "hint": {
            "es": "6/36.",
            "en": "6/36."
          },
          "solution": {
            "es": "6/36 = 1/6 ≈ 0,1667.",
            "en": "6/36 = 1/6 ≈ 0.1667."
          },
          "choices": [
            {
              "es": "1.1667",
              "en": "1.1667"
            },
            {
              "es": "0.1667",
              "en": "0.1667"
            },
            {
              "es": "-0.8333",
              "en": "-0.8333"
            },
            {
              "es": "0.3334",
              "en": "0.3334"
            }
          ]
        },
        {
          "prompt": {
            "es": "En come-out, 7 u 11 →",
            "en": "On come-out, 7 or 11 →"
          },
          "answer": 0,
          "hint": {
            "es": "Gana.",
            "en": "Win."
          },
          "solution": {
            "es": "Gana (pase).",
            "en": "Win (pass)."
          },
          "choices": [
            {
              "es": "gana",
              "en": "gana"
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
            "es": "En come-out, 2, 3 o 12 →",
            "en": "On come-out, 2, 3 or 12 →"
          },
          "answer": 0,
          "hint": {
            "es": "Pierde.",
            "en": "Lose."
          },
          "solution": {
            "es": "Pierde.",
            "en": "Lose."
          },
          "choices": [
            {
              "es": "pierde",
              "en": "pierde"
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
          "es": "**Error común:** pensar que el craps es 'puro azar sin estrategia'. Hay apuestas con house edge muy baja (pass, don't pass, odds) y otras terribles (any 7, hard ways).",
          "en": "**Common mistake:** thinking craps is 'pure chance with no strategy'. Some bets have very low house edge (pass, don't pass, odds) and others terrible (any 7, hard ways)."
        }
      ],
      "exercises": [
        {
          "id": "B8-L2-E1",
          "type": "mcq",
          "prompt": {
            "es": "P(7) con dos dados.",
            "en": "P(7) with two dice."
          },
          "answer": 2,
          "tol": 0.001,
          "hint": {
            "es": "Cuenta cuántas combinaciones suman siete."
          },
          "solution": {
            "es": "Hay seis formas de sumar siete con dos dados, sobre 36 resultados posibles: 6 entre 36, es decir, 1/6 o 0,1667."
          },
          "xp": 10,
          "choices": [
            {
              "es": "1.1667",
              "en": "1.1667"
            },
            {
              "es": "0.3334",
              "en": "0.3334"
            },
            {
              "es": "0.1667",
              "en": "0.1667"
            },
            {
              "es": "-0.8333",
              "en": "-0.8333"
            }
          ],
          "explain": {
            "es": "Si respondiste 1/11, has contado sumas distintas en lugar de pares. El siete es el resultado más probable porque se puede formar con más combinaciones: uno y seis, dos y cinco, tres y cuatro, y sus simétricas. Esa abundancia explica su protagonismo en el craps."
          }
        },
        {
          "id": "B8-L2-E2",
          "type": "short",
          "prompt": {
            "es": "En come-out, 7 u 11:",
            "en": "On come-out, 7 or 11:"
          },
          "hint": {
            "es": "Es la tirada favorable en el primer lanzamiento."
          },
          "solution": {
            "es": "En el come-out, sacar 7 u 11 gana la apuesta de línea de pase de inmediato. Cualquier otro resultado establece un punto que hay que repetir antes de sacar siete."
          },
          "xp": 10,
          "answers": [
            "gana",
            "gana el jugador"
          ],
          "explain": {
            "es": "Si respondiste «pierde», has confundido el siete del come-out con el siete posterior. En el primer lanzamiento, el siete es favorable; una vez establecido un punto, el siete hace perder. La misma suma cambia de significado según el momento de la partida."
          }
        },
        {
          "id": "B8-L2-E3",
          "type": "mcq",
          "prompt": {
            "es": "En come-out, 2, 3 o 12:",
            "en": "On come-out, 2, 3 or 12:"
          },
          "choices": [
            {
              "es": "Gana",
              "en": "Win"
            },
            {
              "es": "Pierde",
              "en": "Lose"
            },
            {
              "es": "Punto",
              "en": "Point"
            },
            {
              "es": "Empate",
              "en": "Push"
            }
          ],
          "answer": 1,
          "hint": {
            "es": "Son los resultados que descartan la apuesta al instante."
          },
          "solution": {
            "es": "Sacar 2, 3 o 12 en el come-out hace perder la apuesta de línea de pase. Son los resultados perdedores inmediatos del primer lanzamiento."
          },
          "xp": 10,
          "explain": {
            "es": "Si respondiste «gana», has invertido la regla. El craps distingue resultados ganadores, perdedores y neutros según el momento. Memorizar qué sumas ganan y pierden en cada fase es imprescindible para calcular cualquier probabilidad del juego. La secuencia de tiradas determina qué suma ayuda y cuál arruina la apuesta."
          }
        },
        {
          "id": "B8-L2-E4",
          "type": "short",
          "prompt": {
            "es": "La apuesta con menor house edge en craps:",
            "en": "Bet with lowest house edge in craps:"
          },
          "hint": {
            "es": "Es la apuesta básica, con margen de aproximadamente 1,4 %."
          },
          "solution": {
            "es": "Entre las opciones, la línea de pase es la de menor ventaja de la casa, en torno al 1,4 %. Las apuestas de siete y las duras tienen márgenes mucho mayores."
          },
          "xp": 10,
          "answers": [
            "pass line",
            "linea de pase",
            "pass"
          ],
          "explain": {
            "es": "Si respondiste «hard ways», has elegido una apuesta con pagos llamativos y margen alto. El craps ofrece muchas apuestas, y casi todas son peores que la básica. Comparar márgenes es la forma de decidir, no la emoción del pago. Comparar márgenes es la única forma racional de elegir entre apuestas."
          }
        },
        {
          "id": "B8-L2-E5",
          "type": "mcq",
          "prompt": {
            "es": "7 es el resultado más probable con dos dados.",
            "en": "7 is the most likely result with two dice."
          },
          "answer": 0,
          "hint": {
            "es": "Es la suma con más combinaciones posibles."
          },
          "solution": {
            "es": "Verdadero: el siete es el resultado más probable con dos dados, porque se puede formar de seis maneras distintas sobre 36 pares posibles."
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
            "es": "Si respondiste «falso», probablemente pensaste que todos los resultados son igual de probables. No lo son: la suma de dos dados se concentra en el centro. Esa distribución triangular es la base de todos los cálculos del craps. Las sumas centrales concentran la probabilidad y las extremas casi no aparecen."
          }
        }
      ]
    },
    {
      "id": "B8-L3",
      "slug": "martingala-y-ruina",
      "minutes": 11,
      "title": {
        "es": "Martingala y ruina del jugador",
        "en": "Martingale and gambler's ruin"
      },
      "hook": {
        "es": "'Dobla la apuesta tras perder y recuperarás todo.' La martingala es la trampa más famosa de la probabilidad.",
        "en": "'Double your bet after losing and you'll recover everything.' Martingale is the most famous probability trap."
      },
      "theory": {
        "es": "**Martingala**: estrategia de doblar la apuesta tras cada pérdida. En teoría, recuperas todo con una victoria.\n\n**Por qué falla**:\n1. El EV sigue siendo negativo (no cambia el juego).\n2. Requiere capital infinito (las pérdidas crecen exponencialmente).\n3. Los casinos tienen límites de apuesta.\n\n**Ruina del jugador**: con un juego de EV negativo, el jugador con capital finito eventualmente pierde todo. La probabilidad de ruina tiende a 1.",
        "en": "**Martingale**: strategy of doubling bet after each loss. In theory, one win recovers everything.\n\n**Why it fails**:\n1. EV remains negative (doesn't change the game).\n2. Requires infinite capital (losses grow exponentially).\n3. Casinos have betting limits.\n\n**Gambler's ruin**: with a negative-EV game, a player with finite capital eventually loses everything. Ruin probability tends to 1."
      },
      "formulas": [
        {
          "latex": "$P(\\text{ruina}) \\to 1$",
          "name": {
            "es": "Ruina del jugador",
            "en": "Gambler's ruin"
          }
        }
      ],
      "example": {
        "es": "Empezar con 1 €, doblar: 1, 2, 4, 8, 16... Tras 10 pérdidas seguidas, has perdido 1023 € y la siguiente apuesta es 1024 €. Con capital finito, la ruina es casi segura.",
        "en": "Start with €1, double: 1, 2, 4, 8, 16... After 10 straight losses, you've lost €1023 and the next bet is €1024. With finite capital, ruin is almost certain."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "La martingala cambia el EV del juego:",
            "en": "Martingale changes the game's EV:"
          },
          "answer": 0,
          "hint": {
            "es": "No.",
            "en": "No."
          },
          "solution": {
            "es": "No: el EV sigue negativo.",
            "en": "No: EV remains negative."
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
        },
        {
          "prompt": {
            "es": "La martingala requiere capital...",
            "en": "Martingale requires capital..."
          },
          "answer": 0,
          "hint": {
            "es": "Infinito.",
            "en": "Infinite."
          },
          "solution": {
            "es": "Infinito (o muy grande).",
            "en": "Infinite (or very large)."
          },
          "choices": [
            {
              "es": "infinito",
              "en": "infinito"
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
            "es": "Con EV negativo y capital finito, la probabilidad de ruina tiende a...",
            "en": "With negative EV and finite capital, ruin probability tends to..."
          },
          "answer": 0,
          "tol": 0.001,
          "hint": {
            "es": "1.",
            "en": "1."
          },
          "solution": {
            "es": "1 (casi seguro).",
            "en": "1 (almost certain)."
          },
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
          ]
        }
      ],
      "misconceptions": [
        {
          "es": "**Error común:** pensar que la martingala 'funciona' porque la mayoría de las veces ganas poco. El EV es el mismo; solo cambia la distribución (muchas pequeñas ganancias, pocas grandes pérdidas).",
          "en": "**Common mistake:** thinking martingale 'works' because you usually win small. EV is the same; only the distribution changes (many small wins, few large losses)."
        }
      ],
      "exercises": [
        {
          "id": "B8-L3-E1",
          "type": "mcq",
          "prompt": {
            "es": "La martingala hace justo un juego desfavorable.",
            "en": "Martingale makes an unfavorable game fair."
          },
          "answer": 1,
          "hint": {
            "es": "Duplicar la apuesta no cambia la esperanza de cada jugada."
          },
          "solution": {
            "es": "Falso: la martingala no convierte un juego desfavorable en justo, porque cada apuesta mantiene su esperanza negativa. Solo redistribuye los resultados: muchas ganancias pequeñas y alguna pérdida enorme."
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
            "es": "Si respondiste «verdadero», has confundido cambiar la secuencia con cambiar la esperanza. La esperanza de la suma es la suma de esperanzas, y todas son negativas. Ninguna estrategia de apuestas puede alterar el valor esperado de un juego individual. La esperanza es lineal: promediar estrategias no cambia el signo de cada jugada."
          }
        },
        {
          "id": "B8-L3-E2",
          "type": "short",
          "prompt": {
            "es": "La martingala falla por:",
            "en": "Martingale fails because of:"
          },
          "hint": {
            "es": "Para soportar una racha larga haría falta una banca ilimitada."
          },
          "solution": {
            "es": "La martingala falla porque exige capital infinito para soportar una racha de pérdidas. Con capital finito, una racha suficientemente larga obliga a abandonar con una pérdida muy superior a las ganancias acumuladas."
          },
          "xp": 10,
          "answers": [
            "capital infinito requerido",
            "capital infinito",
            "falta de capital"
          ],
          "explain": {
            "es": "Si respondiste «el EV sigue negativo», es cierto pero incompleto: ese es el motivo por el que no funciona en el largo plazo, mientras que la falta de capital es el mecanismo que la hace fracasar en la práctica. Ambas razones se complementan."
          }
        },
        {
          "id": "B8-L3-E3",
          "type": "mcq",
          "prompt": {
            "es": "Con EV negativo y capital finito, la ruina es casi segura.",
            "en": "With negative EV and finite capital, ruin is almost certain."
          },
          "answer": 0,
          "hint": {
            "es": "Una caminata aleatoria con deriva negativa termina en cero."
          },
          "solution": {
            "es": "Verdadero: con esperanza negativa y capital finito, la ruina es casi segura a largo plazo. La probabilidad de durar indefinidamente es nula."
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
            "es": "Si respondiste «falso», has confiado en que una racha favorable puede sostener la banca. La teoría de la ruina del jugador demuestra lo contrario: la deriva negativa acaba imponiéndose. No es una opinión moral, es una consecuencia matemática. Es el mismo principio que explica por qué la casa no necesita trucos."
          }
        },
        {
          "id": "B8-L3-E4",
          "type": "mcq",
          "prompt": {
            "es": "La martingala cambia la distribución de resultados:",
            "en": "Martingale changes the outcome distribution:"
          },
          "choices": [
            {
              "es": "Muchas grandes ganancias",
              "en": "Many large wins"
            },
            {
              "es": "Muchas pequeñas ganancias, pocas grandes pérdidas",
              "en": "Many small wins, few large losses"
            },
            {
              "es": "No cambia nada",
              "en": "Changes nothing"
            },
            {
              "es": "Ganancias seguras",
              "en": "Guaranteed wins"
            }
          ],
          "answer": 1,
          "hint": {
            "es": "Ganas poco casi siempre y pierdes todo de golpe."
          },
          "solution": {
            "es": "La martingala cambia la distribución: produce muchas ganancias pequeñas y una pérdida rara pero enorme. La esperanza no cambia, pero la forma del resultado sí."
          },
          "xp": 10,
          "explain": {
            "es": "Si respondiste «muchas grandes ganancias», has invertido el patrón. La estrategia está diseñada para ganar cantidades pequeñas con alta frecuencia, y el coste aparece en el evento extremo. Esa asimetría es la que hace que el jugador crea que funciona hasta que deja de hacerlo."
          }
        },
        {
          "id": "B8-L3-E5",
          "type": "mcq",
          "prompt": {
            "es": "La ruina del jugador se aplica a:",
            "en": "Gambler's ruin applies to:"
          },
          "choices": [
            {
              "es": "Juegos con EV positivo",
              "en": "Positive EV games"
            },
            {
              "es": "Juegos con EV negativo y capital finito",
              "en": "Negative EV games with finite capital"
            },
            {
              "es": "Juegos justos con capital infinito",
              "en": "Fair games with infinite capital"
            },
            {
              "es": "Solo a la ruleta",
              "en": "Only roulette"
            }
          ],
          "answer": 1,
          "hint": {
            "es": "Necesita una tendencia que empuje hacia la ruina."
          },
          "solution": {
            "es": "La ruina del jugador se aplica a juegos con esperanza negativa y capital finito, donde la deriva lleva a la pérdida total. Con esperanza positiva o capital ilimitado, el resultado cambia."
          },
          "xp": 10,
          "explain": {
            "es": "Si respondiste «juegos con EV positivo», has invertido la condición. En un juego favorable, la ruina no es casi segura: la deriva empuja en sentido contrario. La lección es que el resultado depende de la esperanza y del capital, no de la estrategia de apuestas."
          }
        }
      ]
    },
    {
      "id": "B8-L4",
      "slug": "tragamonedas-rtp",
      "minutes": 10,
      "title": {
        "es": "Tragamonedas y RTP",
        "en": "Slots and RTP"
      },
      "hook": {
        "es": "Las tragamonedas son el juego con mayor house edge del casino. El RTP te dice cuánto devuelve, pero no cuándo.",
        "en": "Slots are the casino game with the highest house edge. RTP tells you how much is returned, but not when."
      },
      "theory": {
        "es": "**RTP (Return to Player)**: porcentaje del dinero apostado que la máquina devuelve a largo plazo. Si RTP = 95 %, la house edge = 5 %.\n\n**Volatilidad**: frecuencia y tamaño de los premios. Alta volatilidad = premios raros pero grandes. Baja = premios frecuentes pero pequeños.\n\n**Importante**: el RTP es a largo plazo (millones de tiradas). A corto plazo, puedes ganar o perder mucho.",
        "en": "**RTP (Return to Player)**: percentage of wagered money the machine returns long-term. If RTP = 95%, house edge = 5%.\n\n**Volatility**: frequency and size of payouts. High volatility = rare but large payouts. Low = frequent but small.\n\n**Important**: RTP is long-term (millions of spins). Short-term, you can win or lose a lot."
      },
      "formulas": [
        {
          "latex": "$\\text{House edge} = 1 - \\text{RTP}$",
          "name": {
            "es": "House edge desde RTP",
            "en": "House edge from RTP"
          }
        }
      ],
      "example": {
        "es": "Tragamonedas con RTP 96 %: por cada 100 € apostados, esperas recuperar 96 € (pierdes 4 €). Pero en 10 tiradas puedes ganar 500 € o perder 100 €.",
        "en": "Slot with 96% RTP: per €100 wagered, expect to recover €96 (lose €4). But in 10 spins you can win €500 or lose €100."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Si RTP = 95 %, house edge =",
            "en": "If RTP = 95%, house edge ="
          },
          "answer": 1,
          "tol": 0.01,
          "hint": {
            "es": "100-95.",
            "en": "100-95."
          },
          "solution": {
            "es": "5 %.",
            "en": "5%."
          },
          "choices": [
            {
              "es": "10",
              "en": "10"
            },
            {
              "es": "5",
              "en": "5"
            },
            {
              "es": "6",
              "en": "6"
            },
            {
              "es": "4",
              "en": "4"
            }
          ]
        },
        {
          "prompt": {
            "es": "RTP alto significa...",
            "en": "High RTP means..."
          },
          "answer": 0,
          "hint": {
            "es": "Más retorno.",
            "en": "More return."
          },
          "solution": {
            "es": "Más retorno para el jugador (menor house edge).",
            "en": "More return for player (lower house edge)."
          },
          "choices": [
            {
              "es": "más retorno",
              "en": "más retorno"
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
            "es": "Volatilidad alta significa premios...",
            "en": "High volatility means payouts..."
          },
          "answer": 0,
          "hint": {
            "es": "Raros pero grandes.",
            "en": "Rare but large."
          },
          "solution": {
            "es": "Raros pero grandes.",
            "en": "Rare but large."
          },
          "choices": [
            {
              "es": "raros pero grandes",
              "en": "raros pero grandes"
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
          "es": "**Error común:** pensar que un RTP alto garantiza ganar a corto plazo. El RTP es a largo plazo; a corto, la varianza domina.",
          "en": "**Common mistake:** thinking high RTP guarantees short-term wins. RTP is long-term; short-term, variance dominates."
        }
      ],
      "exercises": [
        {
          "id": "B8-L4-E1",
          "type": "mcq",
          "prompt": {
            "es": "RTP 96 %: house edge (%).",
            "en": "RTP 96%: house edge (%)."
          },
          "answer": 3,
          "tol": 0.01,
          "hint": {
            "es": "La ventaja de la casa es el complemento del retorno."
          },
          "solution": {
            "es": "Si el retorno al jugador es 96 %, la ventaja de la casa es 4 %. Ambas cifras suman cien porque describen la misma repartición."
          },
          "xp": 10,
          "choices": [
            {
              "es": "5",
              "en": "5"
            },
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
            }
          ],
          "explain": {
            "es": "Si respondiste 96, has repetido el retorno. El RTP es lo que vuelve al jugador; la ventaja es lo que retiene el casino. Expresar una u otra es una decisión de comunicación, pero no son intercambiables y confundirlas cambia la interpretación del margen."
          }
        },
        {
          "id": "B8-L4-E2",
          "type": "mcq",
          "prompt": {
            "es": "House edge 3 %: RTP (%).",
            "en": "House edge 3%: RTP (%)."
          },
          "answer": 0,
          "tol": 0.01,
          "hint": {
            "es": "Suma la ventaja y el retorno."
          },
          "solution": {
            "es": "Con una ventaja de 3 %, el retorno al jugador es 97 %. Es el complemento exacto de la ventaja de la casa."
          },
          "xp": 10,
          "choices": [
            {
              "es": "97",
              "en": "97"
            },
            {
              "es": "194",
              "en": "194"
            },
            {
              "es": "96",
              "en": "96"
            },
            {
              "es": "98",
              "en": "98"
            }
          ],
          "explain": {
            "es": "Si respondiste 3, has confundido ambos conceptos. El retorno es siempre mayor que la ventaja en estos juegos, porque la mayor parte del dinero se devuelve. La diferencia entre ambos es el margen que sostiene la operación. Esa relación de complemento permite pasar de una cifra a otra sin cálculos."
          }
        },
        {
          "id": "B8-L4-E3",
          "type": "mcq",
          "prompt": {
            "es": "RTP se mide a:",
            "en": "RTP is measured over:"
          },
          "choices": [
            {
              "es": "10 tiradas",
              "en": "10 spins"
            },
            {
              "es": "Largo plazo (millones)",
              "en": "Long term (millions)"
            },
            {
              "es": "Una sesión",
              "en": "One session"
            },
            {
              "es": "Un día",
              "en": "One day"
            }
          ],
          "answer": 1,
          "hint": {
            "es": "Una sola sesión no permite observar un porcentaje estable."
          },
          "solution": {
            "es": "El RTP se mide a largo plazo, sobre millones de jugadas, porque en pocas tiradas el azar domina. En una sesión, el resultado puede alejarse mucho del valor teórico."
          },
          "xp": 10,
          "explain": {
            "es": "Si respondiste «una sesión», has confundido la esperanza con el resultado observado. La ley de los grandes números hace que la frecuencia se acerque al valor teórico solo con muchas repeticiones. Por eso el RTP no garantiza nada en una noche concreta."
          }
        },
        {
          "id": "B8-L4-E4",
          "type": "short",
          "prompt": {
            "es": "Volatilidad alta significa:",
            "en": "High volatility means:"
          },
          "hint": {
            "es": "Poca frecuencia y mucha magnitud por premio."
          },
          "solution": {
            "es": "Volatilidad alta significa premios poco frecuentes pero de mayor tamaño, con resultados muy variables entre sesiones. La volatilidad baja reparte premios pequeños con más regularidad."
          },
          "xp": 10,
          "answers": [
            "premios raros y grandes",
            "raros y grandes",
            "premios grandes poco frecuentes"
          ],
          "explain": {
            "es": "Si respondiste «premios frecuentes y pequeños», has descrito la volatilidad baja. La distinción importa porque dos juegos con el mismo RTP pueden comportarse de forma muy distinta: uno devuelve poco a poco y el otro concentra el retorno en pocos golpes."
          }
        },
        {
          "id": "B8-L4-E5",
          "type": "mcq",
          "prompt": {
            "es": "Un RTP alto garantiza ganar a corto plazo.",
            "en": "High RTP guarantees short-term wins."
          },
          "answer": 1,
          "hint": {
            "es": "El retorno es una propiedad del largo plazo."
          },
          "solution": {
            "es": "Falso: un RTP alto no garantiza ganar a corto plazo, porque en pocas jugadas el azar domina el resultado. El retorno describe el comportamiento esperado en millones de tiradas."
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
            "es": "Si respondiste «verdadero», has aplicado una propiedad de largo plazo a una sesión corta. Un juego con 99 % de retorno puede hacer perder en una noche, y uno con 90 % puede hacer ganar. La diferencia aparece solo cuando se acumulan muchas jugadas."
          }
        }
      ]
    },
    {
      "id": "B8-L5",
      "slug": "juego-responsable",
      "minutes": 10,
      "title": {
        "es": "Juego responsable",
        "en": "Responsible gaming"
      },
      "hook": {
        "es": "La estadística enseña que el casino siempre gana. La conclusión práctica: no apuestes dinero que no puedas perder.",
        "en": "Statistics teaches the casino always wins. The practical conclusion: don't bet money you can't afford to lose."
      },
      "theory": {
        "es": "**Conclusiones de la estadística sobre el juego**:\n1. Todo juego de casino tiene EV negativo para el jugador.\n2. La martingala y otras 'estrategias' no cambian el EV.\n3. A largo plazo, pierdes.\n4. La única forma de ganar es no jugar (o jugar por diversión con límites).\n\n**Juego responsable**: establece un presupuesto, un límite de tiempo, nunca persigas pérdidas, y busca ayuda si el juego deja de ser diversión.\n\n*En esta web solo se apuesta conocimiento. Las fichas no valen dinero.*",
        "en": "**Statistical conclusions about gambling**:\n1. Every casino game has negative EV for the player.\n2. Martingale and other 'strategies' don't change EV.\n3. Long-term, you lose.\n4. The only way to win is not to play (or play for fun with limits).\n\n**Responsible gaming**: set a budget, a time limit, never chase losses, and seek help if gaming stops being fun.\n\n*In this site only knowledge is wagered. Chips have no monetary value.*"
      },
      "formulas": [],
      "example": {
        "es": "Si apuestas 10 €/semana en un juego con house edge 5 %, en un año (52 semanas) esperas perder 10·52·0,05 = 26 €. En 10 años: 260 €. Pequeño, pero siempre negativo.",
        "en": "If you bet €10/week on a 5% house-edge game, in a year (52 weeks) you expect to lose 10·52·0.05 = €26. In 10 years: €260. Small, but always negative."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Todo juego de casino tiene EV...",
            "en": "Every casino game has EV..."
          },
          "answer": 0,
          "hint": {
            "es": "Negativo.",
            "en": "Negative."
          },
          "solution": {
            "es": "Negativo para el jugador.",
            "en": "Negative for the player."
          },
          "choices": [
            {
              "es": "negativo",
              "en": "negativo"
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
            "es": "La martingala cambia el EV:",
            "en": "Martingale changes EV:"
          },
          "answer": 0,
          "hint": {
            "es": "No.",
            "en": "No."
          },
          "solution": {
            "es": "No.",
            "en": "No."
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
        },
        {
          "prompt": {
            "es": "La única forma de ganar a largo plazo es...",
            "en": "The only way to win long-term is..."
          },
          "answer": 0,
          "hint": {
            "es": "No jugar.",
            "en": "Not to play."
          },
          "solution": {
            "es": "No jugar (o jugar por diversión con límites).",
            "en": "Not to play (or play for fun with limits)."
          },
          "choices": [
            {
              "es": "no jugar",
              "en": "no jugar"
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
          "es": "**Error común:** pensar que 'juego responsable' es solo para 'adictos'. Es para todos: establecer límites antes de jugar es la única defensa real.",
          "en": "**Common mistake:** thinking 'responsible gaming' is only for 'addicts'. It's for everyone: setting limits before playing is the only real defense."
        }
      ],
      "exercises": [
        {
          "id": "B8-L5-E1",
          "type": "mcq",
          "prompt": {
            "es": "Todo juego de casino tiene EV negativo para el jugador.",
            "en": "Every casino game has negative EV for the player."
          },
          "answer": 0,
          "hint": {
            "es": "El margen del casino se construye en las reglas."
          },
          "solution": {
            "es": "Verdadero: todo juego de casino tiene esperanza negativa para el jugador, porque el margen se incorpora en las reglas y en los pagos. Esa es la fuente de ingresos de la casa."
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
            "es": "Si respondiste «falso», conviene pensar en el blackjack con estrategia óptima: incluso allí la ventaja está del lado de la casa, salvo condiciones excepcionales. La excepción no cambia la regla, y reconocerla evita ilusiones sobre ganar a largo plazo. El margen se reparte en cada apuesta y se acumula con el volumen de juego."
          }
        },
        {
          "id": "B8-L5-E2",
          "type": "mcq",
          "prompt": {
            "es": "La martingala cambia el EV a positivo.",
            "en": "Martingale changes EV to positive."
          },
          "answer": 1,
          "hint": {
            "es": "Ninguna secuencia de apuestas altera la esperanza de cada jugada."
          },
          "solution": {
            "es": "Falso: la martingala no cambia la esperanza de cada apuesta, solo su distribución. El valor esperado sigue siendo negativo y, con capital finito, la ruina es casi segura."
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
            "es": "Si respondiste «verdadero», has confundido cambiar la secuencia con cambiar la probabilidad. La esperanza de una suma es la suma de las esperanzas, y todas las jugadas tienen la misma esperanza negativa. Ninguna estrategia puede transformar eso. Cambiar el tamaño de las apuestas no altera la esperanza de cada una."
          }
        },
        {
          "id": "B8-L5-E3",
          "type": "mcq",
          "prompt": {
            "es": "Juego responsable incluye:",
            "en": "Responsible gaming includes:"
          },
          "choices": [
            {
              "es": "Perseguir pérdidas",
              "en": "Chasing losses"
            },
            {
              "es": "Establecer presupuesto y límite de tiempo",
              "en": "Setting budget and time limit"
            },
            {
              "es": "Apostar más para recuperar",
              "en": "Betting more to recover"
            },
            {
              "es": "Jugar sin límites",
              "en": "Playing without limits"
            }
          ],
          "answer": 1,
          "hint": {
            "es": "Se trata de limitar el daño antes de empezar."
          },
          "solution": {
            "es": "El juego responsable incluye fijar un presupuesto y un límite de tiempo antes de jugar, y respetarlos. También implica no perseguir pérdidas y conocer la esperanza negativa del juego."
          },
          "xp": 10,
          "explain": {
            "es": "Si respondiste «perseguir pérdidas», has descrito justo la conducta de riesgo. Perseguir pérdidas aumenta el tiempo de exposición y el dinero en juego, y con esperanza negativa eso agrava el resultado esperado. Los límites funcionan porque se fijan antes, no durante."
          }
        },
        {
          "id": "B8-L5-E4",
          "type": "mcq",
          "prompt": {
            "es": "En esta web, las fichas:",
            "en": "In this site, chips:"
          },
          "choices": [
            {
              "es": "Valen dinero real",
              "en": "Have real money value"
            },
            {
              "es": "No valen dinero",
              "en": "Have no money value"
            },
            {
              "es": "Se pueden canjear",
              "en": "Can be redeemed"
            },
            {
              "es": "Son apuestas reales",
              "en": "Are real bets"
            }
          ],
          "answer": 1,
          "hint": {
            "es": "Piensa en qué se puede hacer con ellas fuera de la web."
          },
          "solution": {
            "es": "En esta web, las fichas no tienen valor monetario: son un recurso del juego educativo y no se pueden canjear por dinero. Esa es la diferencia con una plataforma de apuestas real."
          },
          "xp": 10,
          "explain": {
            "es": "Si respondiste «valen dinero real», has confundido el simulador con un casino. La distinción es clave para entender el propósito del curso: practicar la matemática del azar sin riesgo. Un sistema con dinero real incluye además obligaciones legales y de juego responsable."
          }
        },
        {
          "id": "B8-L5-E5",
          "type": "mcq",
          "prompt": {
            "es": "A largo plazo, en un juego con EV negativo, pierdes.",
            "en": "Long-term, in a negative-EV game, you lose."
          },
          "answer": 0,
          "hint": {
            "es": "La deriva negativa se impone con muchas repeticiones."
          },
          "solution": {
            "es": "Verdadero: a largo plazo, en un juego con esperanza negativa, la pérdida es lo esperado. El azar puede dar rachas favorables, pero su efecto se diluye al acumular jugadas."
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
            "es": "Si respondiste «falso», has generalizado una racha a una tendencia. La ley de los grandes números hace que la frecuencia se acerque a la probabilidad, y con margen negativo eso significa perder de forma sostenida. La conclusión no depende de la suerte, sino de la estructura del juego."
          }
        }
      ]
    }
  ]
};
