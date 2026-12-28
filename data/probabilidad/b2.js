export default {
  "id": "B2",
  "slug": "conteo",
  "title": {
    "es": "B2 - Conteo y poker",
    "en": "B2 - Counting and poker"
  },
  "summary": {
    "es": "Principio multiplicativo, permutaciones, combinaciones y probabilidad en juegos.",
    "en": "Multiplication principle, permutations, combinations and game probability."
  },
  "lessons": [
    {
      "id": "B2-L1",
      "slug": "principio-multiplicativo",
      "minutes": 10,
      "title": {
        "es": "Principio multiplicativo",
        "en": "Multiplication principle"
      },
      "hook": {
        "es": "Si tienes 3 camisas y 4 pantalones, tienes 12 conjuntos. Multiplicar, no sumar.",
        "en": "3 shirts and 4 pants give 12 outfits. Multiply, do not add."
      },
      "theory": {
        "es": "Principio multiplicativo: si una tarea tiene k etapas con n1, n2, ..., nk opciones, el total es n1 x n2 x ... x nk.\nRegla de la suma: si las opciones son mutuamente excluyentes, suma.\n\nMultiplica para etapas secuenciales; suma para alternativas.",
        "en": "Multiplication principle: if a task has k stages with n1, n2, ..., nk options, total is n1 x n2 x ... x nk.\nSum rule: if options are mutually exclusive, add.\n\nMultiply for sequential stages; add for alternatives."
      },
      "formulas": [
        {
          "latex": "$n_1 \\times n_2 \\times ... \\times n_k$",
          "name": {
            "es": "Principio multiplicativo",
            "en": "Multiplication principle"
          }
        }
      ],
      "example": {
        "es": "Contrasena de 4 digitos (0-9): 10^4 = 10000. Si el primer digito no es 0: 9 x 10^3 = 9000.",
        "en": "4-digit password (0-9): 10^4 = 10000. If first digit not 0: 9 x 10^3 = 9000."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "3 camisas x 4 pantalones =",
            "en": "3 shirts x 4 pants ="
          },
          "answer": 0,
          "tol": 0.01,
          "hint": {
            "es": "3x4.",
            "en": "3x4."
          },
          "solution": {
            "es": "12.",
            "en": "12."
          },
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
              "es": "11",
              "en": "11"
            },
            {
              "es": "24",
              "en": "24"
            }
          ]
        }
      ],
      "misconceptions": [
        {
          "es": "Error comun: sumar cuando hay que multiplicar.",
          "en": "Common mistake: adding when you should multiply."
        }
      ],
      "exercises": [
        {
          "id": "B2-L1-E1",
          "type": "mcq",
          "prompt": {
            "es": "Menu: 5 entrantes x 4 principales x 3 postres.",
            "en": "Menu: 5 starters x 4 mains x 3 desserts."
          },
          "answer": 3,
          "tol": 0.01,
          "hint": {
            "es": "Cada elección multiplica las posibilidades de la anterior."
          },
          "solution": {
            "es": "El menú tiene 5 por 4 por 3, es decir, 60 combinaciones. La regla del producto se aplica porque las elecciones son sucesivas e independientes entre sí."
          },
          "xp": 10,
          "choices": [
            {
              "es": "59",
              "en": "59"
            },
            {
              "es": "61",
              "en": "61"
            },
            {
              "es": "120",
              "en": "120"
            },
            {
              "es": "60",
              "en": "60"
            }
          ],
          "explain": {
            "es": "Has sumado las opciones en lugar de multiplicarlas. La suma se usa cuando las alternativas son excluyentes entre sí; aquí se eligen las tres cosas a la vez, y cada entrante se combina con cada principal y cada postre. Esa combinación produce el producto."
          }
        },
        {
          "id": "B2-L1-E2",
          "type": "mcq",
          "prompt": {
            "es": "Dado de 6 caras lanzado 2 veces: resultados.",
            "en": "6-sided die rolled twice: outcomes."
          },
          "answer": 3,
          "tol": 0.01,
          "hint": {
            "es": "Cada tirada duplica… en realidad, multiplica por seis las posibilidades."
          },
          "solution": {
            "es": "Dos tiradas de un dado de seis caras producen 6 por 6, es decir, 36 resultados ordenados. Cada par (primera, segunda) es un resultado distinto."
          },
          "xp": 10,
          "choices": [
            {
              "es": "35",
              "en": "35"
            },
            {
              "es": "37",
              "en": "37"
            },
            {
              "es": "72",
              "en": "72"
            },
            {
              "es": "36",
              "en": "36"
            }
          ],
          "explain": {
            "es": "Has sumado en lugar de multiplicar. La regla del producto cuenta pares ordenados: (1,2) y (2,1) son resultados diferentes. Esa distinción entre ordenado y no ordenado es la que separa el conteo de permutaciones del de combinaciones. Multiplica las opciones de cada etapa: es la regla del producto."
          }
        },
        {
          "id": "B2-L1-E3",
          "type": "short",
          "prompt": {
            "es": "Si las opciones son alternativas, se:",
            "en": "If options are alternatives, you:"
          },
          "hint": {
            "es": "Elegir una cosa u otra, nunca ambas."
          },
          "solution": {
            "es": "Si las opciones son alternativas, se suman sus posibilidades, porque los casos son excluyentes y no se combinan entre sí. La regla de la suma cuenta alternativas; la del producto, combinaciones."
          },
          "xp": 10,
          "answers": [
            "suman",
            "se suman"
          ],
          "explain": {
            "es": "Si respondiste «multiplican», has aplicado la regla del producto a una situación de alternativas. Multiplicar supone que se eligen varias cosas a la vez; sumar supone que se elige una entre varias. Confundir ambas reglas es el error más habitual en los problemas de conteo."
          }
        }
      ]
    },
    {
      "id": "B2-L2",
      "slug": "permutaciones",
      "minutes": 11,
      "title": {
        "es": "Permutaciones",
        "en": "Permutations"
      },
      "hook": {
        "es": "De cuantas formas puedes ordenar 3 libros en una estanteria? 6. El orden importa.",
        "en": "How many ways to order 3 books on a shelf? 6. Order matters."
      },
      "theory": {
        "es": "Permutacion: ordenacion de k elementos elegidos de n (el orden importa).\nP(n,k) = n! / (n-k)!\n\nSi usas todos (k=n): P(n,n) = n!.\nFactorial: n! = n x (n-1) x ... x 1, con 0! = 1.",
        "en": "Permutation: ordering of k elements chosen from n (order matters).\nP(n,k) = n! / (n-k)!\n\nIf using all (k=n): P(n,n) = n!.\nFactorial: n! = n x (n-1) x ... x 1, with 0! = 1."
      },
      "formulas": [
        {
          "latex": "$P(n,k)=\\frac{n!}{(n-k)!}$",
          "name": {
            "es": "Permutaciones",
            "en": "Permutations"
          }
        }
      ],
      "example": {
        "es": "Podio de una carrera con 8 corredores (1, 2, 3): P(8,3) = 8 x 7 x 6 = 336.",
        "en": "Race podium with 8 runners (1st, 2nd, 3rd): P(8,3) = 8 x 7 x 6 = 336."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Permutaciones de 5 tomados de 3.",
            "en": "Permutations of 5 taken 3 at a time."
          },
          "answer": 3,
          "tol": 0.01,
          "hint": {
            "es": "5x4x3.",
            "en": "5x4x3."
          },
          "solution": {
            "es": "60.",
            "en": "60."
          },
          "choices": [
            {
              "es": "61",
              "en": "61"
            },
            {
              "es": "59",
              "en": "59"
            },
            {
              "es": "120",
              "en": "120"
            },
            {
              "es": "60",
              "en": "60"
            }
          ]
        }
      ],
      "misconceptions": [
        {
          "es": "Error comun: usar permutaciones cuando el orden no importa.",
          "en": "Common mistake: using permutations when order does not matter."
        }
      ],
      "exercises": [
        {
          "id": "B2-L2-E1",
          "type": "mcq",
          "prompt": {
            "es": "P(6,2) =",
            "en": "P(6,2) ="
          },
          "answer": 3,
          "tol": 0.01,
          "hint": {
            "es": "Multiplica 6 por 5, sin repetir el primero."
          },
          "solution": {
            "es": "Las permutaciones de 6 elementos tomados de 2 en 2 son 6 por 5, es decir, 30. Se elige el primero entre seis y el segundo entre los cinco restantes."
          },
          "xp": 10,
          "choices": [
            {
              "es": "60",
              "en": "60"
            },
            {
              "es": "29",
              "en": "29"
            },
            {
              "es": "31",
              "en": "31"
            },
            {
              "es": "30",
              "en": "30"
            }
          ],
          "explain": {
            "es": "Has permitido repetir el mismo elemento. En una permutación sin repetición, el segundo lugar no puede ocuparlo el primero, y por eso el factor baja a cinco. Esa reducción progresiva es la diferencia entre permutaciones y pares con reemplazo. Sin repetición, cada elección reduce en uno las opciones siguientes."
          }
        },
        {
          "id": "B2-L2-E2",
          "type": "mcq",
          "prompt": {
            "es": "4! =",
            "en": "4! ="
          },
          "answer": 1,
          "tol": 0.01,
          "hint": {
            "es": "Multiplica todos los enteros desde el 1 hasta el 4."
          },
          "solution": {
            "es": "El factorial de 4 es 4 por 3 por 2 por 1, es decir, 24. Cuenta las formas de ordenar cuatro elementos distintos."
          },
          "xp": 10,
          "choices": [
            {
              "es": "23",
              "en": "23"
            },
            {
              "es": "24",
              "en": "24"
            },
            {
              "es": "48",
              "en": "48"
            },
            {
              "es": "25",
              "en": "25"
            }
          ],
          "explain": {
            "es": "Has multiplicado solo parte de los factores. El factorial incluye todos los enteros hasta uno, porque cada posición reduce en uno las opciones disponibles. El factorial de 0 se define como 1 para que las fórmulas de combinaciones funcionen. Un factorial multiplica todos los enteros desde n hasta 1."
          }
        },
        {
          "id": "B2-L2-E3",
          "type": "short",
          "prompt": {
            "es": "Las permutaciones se usan cuando:",
            "en": "Permutations are used when:"
          },
          "hint": {
            "es": "Cambiar dos elementos produce un resultado distinto."
          },
          "solution": {
            "es": "Las permutaciones se usan cuando el orden importa, porque considerar (A,B) distinto de (B,A) genera más resultados que tratarlos como el mismo grupo."
          },
          "xp": 10,
          "answers": [
            "el orden importa",
            "cuando el orden importa",
            "orden importa",
            "importa el orden"
          ],
          "explain": {
            "es": "Si respondiste «el orden no importa», has descrito las combinaciones. La prueba práctica es preguntar si intercambiar dos elementos produce un resultado distinto: si la respuesta es sí, se trata de permutaciones. Un podio y una mano de cartas son ejemplos de cada caso."
          }
        }
      ]
    },
    {
      "id": "B2-L3",
      "slug": "combinaciones",
      "minutes": 11,
      "title": {
        "es": "Combinaciones",
        "en": "Combinations"
      },
      "hook": {
        "es": "Elegir 2 cartas de una baraja: el orden no importa. Combinaciones, no permutaciones.",
        "en": "Choosing 2 cards from a deck: order does not matter. Combinations, not permutations."
      },
      "theory": {
        "es": "Combinacion: eleccion de k elementos de n sin importar el orden.\nC(n,k) = n! / (k! (n-k)!)\n\nRelacion con permutaciones: C(n,k) = P(n,k) / k!.\n\nCoeficientes binomiales: aparecen en la distribucion binomial.",
        "en": "Combination: choosing k elements from n regardless of order.\nC(n,k) = n! / (k! (n-k)!)\n\nRelation to permutations: C(n,k) = P(n,k) / k!.\n\nBinomial coefficients: appear in the binomial distribution."
      },
      "formulas": [
        {
          "latex": "$C(n,k)=\\binom{n}{k}=\\frac{n!}{k!(n-k)!}$",
          "name": {
            "es": "Combinaciones",
            "en": "Combinations"
          }
        }
      ],
      "example": {
        "es": "Manos de poker de 5 cartas de una baraja de 52: C(52,5) = 2598960.",
        "en": "5-card poker hands from a 52-card deck: C(52,5) = 2598960."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "C(5,2) =",
            "en": "C(5,2) ="
          },
          "answer": 1,
          "tol": 0.01,
          "hint": {
            "es": "5!/(2!3!) = 10.",
            "en": "5!/(2!3!) = 10."
          },
          "solution": {
            "es": "10.",
            "en": "10."
          },
          "choices": [
            {
              "es": "20",
              "en": "20"
            },
            {
              "es": "10",
              "en": "10"
            },
            {
              "es": "11",
              "en": "11"
            },
            {
              "es": "9",
              "en": "9"
            }
          ]
        }
      ],
      "misconceptions": [
        {
          "es": "Error comun: olvidar dividir por k! al contar combinaciones.",
          "en": "Common mistake: forgetting to divide by k! when counting combinations."
        }
      ],
      "exercises": [
        {
          "id": "B2-L3-E1",
          "type": "mcq",
          "prompt": {
            "es": "C(8,2) =",
            "en": "C(8,2) ="
          },
          "answer": 3,
          "tol": 0.01,
          "hint": {
            "es": "Usa el factorial del total entre el producto de los factoriales."
          },
          "solution": {
            "es": "Las combinaciones de 8 elementos tomados de 2 en 2 son 28. El orden no cuenta, así que se divide el número de permutaciones entre las formas de ordenar la pareja."
          },
          "xp": 10,
          "choices": [
            {
              "es": "27",
              "en": "27"
            },
            {
              "es": "29",
              "en": "29"
            },
            {
              "es": "56",
              "en": "56"
            },
            {
              "es": "28",
              "en": "28"
            }
          ],
          "explain": {
            "es": "Has calculado permutaciones y olvidado dividir entre 2 factorial. Cada pareja se puede ordenar de dos formas, y como el orden no importa, ambas cuentan una sola vez. Esa división es la que convierte permutaciones en combinaciones. Las combinaciones no distinguen el orden; las permutaciones sí."
          }
        },
        {
          "id": "B2-L3-E2",
          "type": "mcq",
          "prompt": {
            "es": "C(10,3) =",
            "en": "C(10,3) ="
          },
          "answer": 3,
          "tol": 0.01,
          "hint": {
            "es": "Diez factorial entre tres factorial por siete factorial."
          },
          "solution": {
            "es": "Las combinaciones de 10 elementos tomados de 3 en 3 son 120. Se obtiene multiplicando 10 por 9 por 8 y dividiendo entre 3 por 2 por 1."
          },
          "xp": 10,
          "choices": [
            {
              "es": "240",
              "en": "240"
            },
            {
              "es": "119",
              "en": "119"
            },
            {
              "es": "121",
              "en": "121"
            },
            {
              "es": "120",
              "en": "120"
            }
          ],
          "explain": {
            "es": "Has calculado permutaciones. Dividir entre 3 factorial elimina las seis formas de ordenar cada trío, porque todas representan la misma combinación. Ese factor de corrección crece rápido con el tamaño del grupo elegido. Comprobar el orden de magnitud evita confundir combinaciones con permutaciones."
          }
        },
        {
          "id": "B2-L3-E3",
          "type": "short",
          "prompt": {
            "es": "Las combinaciones se usan cuando:",
            "en": "Combinations are used when:"
          },
          "hint": {
            "es": "Elegir un grupo, no una secuencia."
          },
          "solution": {
            "es": "Las combinaciones se usan cuando el orden no importa: elegir tres personas para un comité produce el mismo grupo sea cual sea el orden en que se nombren."
          },
          "xp": 10,
          "answers": [
            "el orden no importa",
            "cuando el orden no importa",
            "orden no importa",
            "no importa el orden"
          ],
          "explain": {
            "es": "Si respondiste «el orden importa», has descrito las permutaciones. La combinación cuenta conjuntos, no secuencias, y por eso divide entre las ordenaciones posibles de cada grupo. La pregunta clave es si dos selecciones con los mismos elementos en distinto orden deben contarse una o dos veces."
          }
        }
      ]
    }
  ]
};
