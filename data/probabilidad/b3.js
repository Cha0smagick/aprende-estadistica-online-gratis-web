export default {
  "id": "B3",
  "slug": "probabilidad-condicional",
  "title": {
    "es": "B3 - Probabilidad condicional",
    "en": "B3 - Conditional probability"
  },
  "summary": {
    "es": "Arboles de probabilidad, particiones y probabilidad total.",
    "en": "Probability trees, partitions and total probability."
  },
  "lessons": [
    {
      "id": "B3-L1",
      "slug": "arboles-de-probabilidad",
      "minutes": 10,
      "title": {
        "es": "Arboles de probabilidad",
        "en": "Probability trees"
      },
      "hook": {
        "es": "Un arbol de probabilidad convierte un problema complejo en una secuencia de decisiones simples.",
        "en": "A probability tree turns a complex problem into a sequence of simple decisions."
      },
      "theory": {
        "es": "Arbol de probabilidad: cada rama es un resultado; la probabilidad de un camino es el producto de las ramas. La suma de las ramas de un nodo = 1.\n\nPasos:\n1. Dibuja el primer conjunto de ramas.\n2. Desde cada rama, dibuja las ramas de la segunda etapa (condicionales).\n3. Multiplica a lo largo de cada camino.\n4. Suma los caminos que llevan al evento.",
        "en": "Probability tree: each branch is an outcome; path probability is the product of branches. Sum of branches at a node = 1.\n\nSteps:\n1. Draw first set of branches.\n2. From each branch, draw second-stage branches (conditionals).\n3. Multiply along each path.\n4. Sum paths leading to the desired event."
      },
      "formulas": [
        {
          "latex": "$P(camino) = \\prod P(ramas)$",
          "name": {
            "es": "Probabilidad de camino",
            "en": "Path probability"
          }
        }
      ],
      "example": {
        "es": "Dos monedas: arbol con 2 ramas (C/X) y desde cada una 2 ramas. Camino CC = 1/2 x 1/2 = 1/4.",
        "en": "Two coins: tree with 2 branches (H/T) and 2 from each. Path HH = 1/2 x 1/2 = 1/4."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "En un arbol, la probabilidad de un camino es el...",
            "en": "In a tree, path probability is the..."
          },
          "answer": 0,
          "hint": {
            "es": "Producto.",
            "en": "Product."
          },
          "solution": {
            "es": "Producto de las ramas.",
            "en": "Product of branches."
          },
          "choices": [
            {
              "es": "producto",
              "en": "producto"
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
          "es": "Error comun: usar probabilidades incondicionales en las ramas de la segunda etapa.",
          "en": "Common mistake: using unconditional probabilities in second-stage branches."
        }
      ],
      "exercises": [
        {
          "id": "B3-L1-E1",
          "type": "mcq",
          "prompt": {
            "es": "Arbol: P(A)=0.4, P(B|A)=0.5. P(A y B).",
            "en": "Tree: P(A)=0.4, P(B|A)=0.5. P(A and B)."
          },
          "answer": 2,
          "tol": 0.001,
          "hint": {
            "es": "Multiplica la probabilidad del primer paso por la condicional del segundo."
          },
          "solution": {
            "es": "0,4 por 0,5 es 0,2, así que la probabilidad conjunta es 0,2. En un árbol, la probabilidad de un camino se obtiene multiplicando las ramas que lo componen."
          },
          "xp": 10,
          "choices": [
            {
              "es": "1.2",
              "en": "1.2"
            },
            {
              "es": "0.4",
              "en": "0.4"
            },
            {
              "es": "0.2",
              "en": "0.2"
            },
            {
              "es": "-0.8",
              "en": "-0.8"
            }
          ],
          "explain": {
            "es": "Si respondiste 0,9, has sumado las probabilidades. Sumar corresponde a caminos alternativos; multiplicar, a pasos sucesivos de un mismo camino. La regla del producto refleja que hay que cumplir dos condiciones para llegar al final. El árbol hace visible esa multiplicación paso a paso y reduce los errores de planteamiento."
          }
        },
        {
          "id": "B3-L1-E2",
          "type": "mcq",
          "prompt": {
            "es": "La suma de las ramas de un nodo es 1.",
            "en": "Sum of branches at a node is 1."
          },
          "answer": 0,
          "hint": {
            "es": "Desde un nodo se cubren todas las alternativas posibles."
          },
          "solution": {
            "es": "Verdadero: las ramas que salen de un nodo representan alternativas exhaustivas y excluyentes, así que sus probabilidades suman uno. Esa comprobación detecta errores al construir el árbol."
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
            "es": "Si respondiste «falso», conviene pensar en el nodo inicial: desde él se despliegan todos los resultados posibles de la primera etapa, sin solaparse. Si la suma no da uno, falta una rama o alguna probabilidad está mal calculada. Es la misma comprobación que se hace con las frecuencias de una tabla."
          }
        },
        {
          "id": "B3-L1-E3",
          "type": "short",
          "prompt": {
            "es": "La probabilidad de un camino se calcula:",
            "en": "Path probability is computed:"
          },
          "hint": {
            "es": "Hay que cumplir todos los pasos del camino."
          },
          "solution": {
            "es": "La probabilidad de un camino se calcula multiplicando las ramas que lo forman, porque cada paso condiciona al siguiente y deben ocurrir todos."
          },
          "xp": 10,
          "answers": [
            "multiplicando ramas",
            "multiplicando",
            "multiplicando las ramas"
          ],
          "explain": {
            "es": "Si respondiste «sumando», has confundido caminos con alternativas. Sumar sirve para acumular la probabilidad de varios caminos que llevan al mismo evento; multiplicar, para recorrer un camino completo. Esa doble operación es la que hace útil el árbol. Sumar y multiplicar se combinan: se multiplica dentro del camino y se suma entre caminos."
          }
        }
      ]
    },
    {
      "id": "B3-L2",
      "slug": "probabilidad-total",
      "minutes": 11,
      "title": {
        "es": "Probabilidad total",
        "en": "Total probability"
      },
      "hook": {
        "es": "Si la poblacion se divide en grupos, la probabilidad total es la media ponderada de las probabilidades de cada grupo.",
        "en": "If population splits into groups, total probability is the weighted average of each group probability."
      },
      "theory": {
        "es": "Particion: eventos A1, ..., Ak disjuntos y exhaustivos.\nTeorema de la probabilidad total:\nP(B) = sum_i P(B|A_i) P(A_i)\n\nEs una media ponderada: cada grupo A_i aporta segun P(A_i) y P(B|A_i).",
        "en": "Partition: events A1, ..., Ak disjoint and exhaustive.\nTotal probability theorem:\nP(B) = sum_i P(B|A_i) P(A_i)\n\nIt is a weighted average: each group A_i contributes according to P(A_i) and P(B|A_i)."
      },
      "formulas": [
        {
          "latex": "$P(B)=\\sum_i P(B\\mid A_i)P(A_i)$",
          "name": {
            "es": "Probabilidad total",
            "en": "Total probability"
          }
        }
      ],
      "example": {
        "es": "Fabrica: maquina A produce 60% de las piezas (2% defectuosas), B el 40% (5% defectuosas). P(defectuosa) = 0.6x0.02 + 0.4x0.05 = 0.032.",
        "en": "Factory: machine A makes 60% of parts (2% defective), B 40% (5% defective). P(defective) = 0.6x0.02 + 0.4x0.05 = 0.032."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "P(B) = sum P(B|A_i) *",
            "en": "P(B) = sum P(B|A_i) *"
          },
          "answer": 0,
          "hint": {
            "es": "P(A_i).",
            "en": "P(A_i)."
          },
          "solution": {
            "es": "P(A_i).",
            "en": "P(A_i)."
          },
          "choices": [
            {
              "es": "P(A_i)",
              "en": "P(A_i)"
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
          "es": "Error comun: usar probabilidades totales en lugar de condicionales en la formula.",
          "en": "Common mistake: using total probabilities instead of conditionals in the formula."
        }
      ],
      "exercises": [
        {
          "id": "B3-L2-E1",
          "type": "mcq",
          "prompt": {
            "es": "P(B) si P(A)=0.6, P(B|A)=0.2, P(B|A^c)=0.5.",
            "en": "P(B) if P(A)=0.6, P(B|A)=0.2, P(B|A^c)=0.5."
          },
          "answer": 3,
          "tol": 0.001,
          "hint": {
            "es": "Suma las dos vías que llevan a B, cada una ponderada por su probabilidad."
          },
          "solution": {
            "es": "0,6 por 0,2 da 0,12, y 0,4 por 0,5 da 0,20; el total es 0,32. Ese es el teorema de la probabilidad total: se suman los caminos que llevan al suceso."
          },
          "xp": 10,
          "choices": [
            {
              "es": "1.32",
              "en": "1.32"
            },
            {
              "es": "0.64",
              "en": "0.64"
            },
            {
              "es": "-0.68",
              "en": "-0.68"
            },
            {
              "es": "0.32",
              "en": "0.32"
            }
          ],
          "explain": {
            "es": "Si respondiste 0,7, has sumado las condicionales sin ponderarlas. Cada vía debe multiplicarse por la probabilidad de su punto de partida, porque no todas son igual de frecuentes. Olvidar ese peso es el error típico al aplicar probabilidad total. Sin los pesos, el resultado describiría una población en la que ambos grupos fueran igual de frecuentes."
          }
        },
        {
          "id": "B3-L2-E2",
          "type": "mcq",
          "prompt": {
            "es": "Una particion cubre todo el espacio muestral.",
            "en": "A partition covers the whole sample space."
          },
          "answer": 0,
          "hint": {
            "es": "Sus partes no se solapan y juntas forman el todo."
          },
          "solution": {
            "es": "Verdadero: una partición cubre todo el espacio muestral con partes disjuntas entre sí. Esa propiedad es la que permite descomponer la probabilidad total en casos."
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
            "es": "Si respondiste «falso», conviene recordar la definición: los sucesos de una partición son incompatibles y su unión es el espacio completo. Si falta una parte o se solapan, la suma de probabilidades no da uno y el teorema de la probabilidad total deja de aplicarse."
          }
        },
        {
          "id": "B3-L2-E3",
          "type": "short",
          "prompt": {
            "es": "La probabilidad total es una:",
            "en": "Total probability is a:"
          },
          "hint": {
            "es": "Cada condicional pesa según la probabilidad de su grupo."
          },
          "solution": {
            "es": "La probabilidad total es una media ponderada de las probabilidades condicionadas, con pesos iguales a la probabilidad de cada grupo. Por eso los grupos frecuentes influyen más en el resultado."
          },
          "xp": 10,
          "answers": [
            "media ponderada",
            "una media ponderada",
            "ponderada"
          ],
          "explain": {
            "es": "Si respondiste «media simple», has ignorado los pesos. Una media simple trataría igual a un grupo que aparece el 90 % de las veces y a otro que aparece el 10 %, lo que distorsionaría el resultado. La ponderación corrige ese efecto y es la esencia del teorema."
          }
        }
      ]
    }
  ]
};
