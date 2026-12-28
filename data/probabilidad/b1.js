export default {
  "id": "B1",
  "slug": "reglas-probabilidad",
  "title": {
    "es": "B1 - Reglas de probabilidad",
    "en": "B1 - Probability rules"
  },
  "summary": {
    "es": "Unión, intersección, independencia y tablas de contingencia.",
    "en": "Union, intersection, independence and contingency tables."
  },
  "lessons": [
    {
      "id": "B1-L1",
      "slug": "complemento-y-union",
      "minutes": 10,
      "title": {
        "es": "Complemento y union",
        "en": "Complement and union"
      },
      "hook": {
        "es": "No llueve es el complemento de llueve. Llueve o hace viento es la union. Dos reglas, mil problemas.",
        "en": "Not raining is the complement of raining. Raining or windy is the union. Two rules, a thousand problems."
      },
      "theory": {
        "es": "Complemento: P(A^c) = 1 - P(A). Util para al menos uno.\nUnion: P(A union B) = P(A) + P(B) - P(A interseccion B). Resta la interseccion para no contarla dos veces.\n\nAl menos uno: P(al menos uno) = 1 - P(ninguno).",
        "en": "Complement: P(A^c) = 1 - P(A). Useful for at least one.\nUnion: P(A union B) = P(A) + P(B) - P(A intersection B). Subtract intersection to avoid double counting.\n\nAt least one: P(at least one) = 1 - P(none)."
      },
      "formulas": [
        {
          "latex": "$P(A^c)=1-P(A)$",
          "name": {
            "es": "Complemento",
            "en": "Complement"
          }
        },
        {
          "latex": "$P(A\\cup B)=P(A)+P(B)-P(A\\cap B)$",
          "name": {
            "es": "Union",
            "en": "Union"
          }
        }
      ],
      "example": {
        "es": "En un dado, P(al menos un 6 en 4 tiradas) = 1 - (5/6)^4 = 0.518.",
        "en": "On a die, P(at least one 6 in 4 rolls) = 1 - (5/6)^4 = 0.518."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "P(no A) si P(A)=0.2.",
            "en": "P(not A) if P(A)=0.2."
          },
          "answer": 1,
          "tol": 0.001,
          "hint": {
            "es": "1-0.2.",
            "en": "1-0.2."
          },
          "solution": {
            "es": "0.8.",
            "en": "0.8."
          },
          "choices": [
            {
              "es": "1.8",
              "en": "1.8"
            },
            {
              "es": "0.8",
              "en": "0.8"
            },
            {
              "es": "1.6",
              "en": "1.6"
            },
            {
              "es": "-0.2",
              "en": "-0.2"
            }
          ]
        }
      ],
      "misconceptions": [
        {
          "es": "Error comun: calcular al menos uno sumando casos. Usa el complemento.",
          "en": "Common mistake: computing at least one by summing cases. Use the complement."
        }
      ],
      "exercises": [
        {
          "id": "B1-L1-E1",
          "type": "mcq",
          "prompt": {
            "es": "P(no A) si P(A)=0.6.",
            "en": "P(not A) if P(A)=0.6."
          },
          "answer": 2,
          "tol": 0.001,
          "hint": {
            "es": "El complemento completa la probabilidad hasta uno."
          },
          "solution": {
            "es": "La probabilidad de no A es 1 menos 0,6, es decir, 0,4. El suceso y su complemento cubren todo el espacio muestral y no se solapan."
          },
          "xp": 10,
          "choices": [
            {
              "es": "0.8",
              "en": "0.8"
            },
            {
              "es": "1.4",
              "en": "1.4"
            },
            {
              "es": "0.4",
              "en": "0.4"
            },
            {
              "es": "-0.6",
              "en": "-0.6"
            }
          ],
          "explain": {
            "es": "Si respondiste 0,6, has repetido la probabilidad del suceso. La regla del complemento dice que las probabilidades de un evento y su contrario suman uno, porque juntos cubren todos los resultados posibles sin solaparse. Esa relación permite calcular de forma indirecta cuando el complemento es más fácil."
          }
        },
        {
          "id": "B1-L1-E2",
          "type": "mcq",
          "prompt": {
            "es": "P(A union B): P(A)=0.5, P(B)=0.4, interseccion=0.2.",
            "en": "P(A union B): P(A)=0.5, P(B)=0.4, intersection=0.2."
          },
          "answer": 1,
          "tol": 0.001,
          "hint": {
            "es": "Suma y resta la intersección para no contarla dos veces."
          },
          "solution": {
            "es": "0,5 más 0,4 da 0,9, y al restar 0,2 queda 0,7. La resta corrige el doble conteo de los resultados que pertenecen a ambos eventos."
          },
          "xp": 10,
          "choices": [
            {
              "es": "-0.3",
              "en": "-0.3"
            },
            {
              "es": "0.7",
              "en": "0.7"
            },
            {
              "es": "1.7",
              "en": "1.7"
            },
            {
              "es": "1.4",
              "en": "1.4"
            }
          ],
          "explain": {
            "es": "Si respondiste 0,9, has contado dos veces la intersección. La fórmula de la unión exige restarla porque esos resultados están incluidos en los dos conjuntos. El error es frecuente y crece con el tamaño de la intersección. Es la regla de inclusión-exclusión aplicada a dos conjuntos."
          }
        },
        {
          "id": "B1-L1-E3",
          "type": "mcq",
          "prompt": {
            "es": "P(A union B)=P(A)+P(B) siempre.",
            "en": "P(A union B)=P(A)+P(B) always."
          },
          "answer": 1,
          "hint": {
            "es": "La suma directa solo vale cuando no hay resultados compartidos."
          },
          "solution": {
            "es": "Falso: la probabilidad de la unión es la suma de probabilidades solo cuando los eventos son disjuntos. Si se solapan, hay que restar la intersección."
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
            "es": "Si respondiste «verdadero», has omitido la condición de exclusividad. Dos eventos pueden compartir resultados, y en ese caso la suma directa cuenta dos veces lo compartido. La fórmula general incluye la resta precisamente para corregir ese doble conteo. La condición de disjunción no es un detalle: cambia el resultado del cálculo."
          }
        }
      ]
    },
    {
      "id": "B1-L2",
      "slug": "interseccion-e-independencia",
      "minutes": 11,
      "title": {
        "es": "Interseccion e independencia",
        "en": "Intersection and independence"
      },
      "hook": {
        "es": "Dos eventos son independientes si saber que A ocurrio no cambia la probabilidad de B.",
        "en": "Two events are independent if knowing A happened does not change B probability."
      },
      "theory": {
        "es": "Interseccion: P(A interseccion B). Si independientes: P(A interseccion B)=P(A)P(B).\nIndependencia: P(A|B)=P(A).\n\nCuidado: independencia no es disjuncion. Disjuntos con probabilidad mayor que 0 son dependientes.",
        "en": "Intersection: P(A intersection B). If independent: P(A intersection B)=P(A)P(B).\nIndependence: P(A|B)=P(A).\n\nCareful: independence is not disjointness. Disjoint events with positive probability are dependent."
      },
      "formulas": [
        {
          "latex": "$P(A\\cap B)=P(A)P(B)$ (independientes)",
          "name": {
            "es": "Producto",
            "en": "Product"
          }
        }
      ],
      "example": {
        "es": "Dos monedas: P(ambas cara) = 1/2 x 1/2 = 1/4. Pero en un dado, par y 3 son disjuntos (dependientes).",
        "en": "Two coins: P(both heads) = 1/2 x 1/2 = 1/4. But on a die, even and 3 are disjoint (dependent)."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "P(A interseccion B) si independientes: P(A)=0.3, P(B)=0.5.",
            "en": "P(A intersection B) if independent: P(A)=0.3, P(B)=0.5."
          },
          "answer": 1,
          "tol": 0.001,
          "hint": {
            "es": "0.3x0.5.",
            "en": "0.3x0.5."
          },
          "solution": {
            "es": "0.15.",
            "en": "0.15."
          },
          "choices": [
            {
              "es": "1.15",
              "en": "1.15"
            },
            {
              "es": "0.15",
              "en": "0.15"
            },
            {
              "es": "0.3",
              "en": "0.3"
            },
            {
              "es": "-0.85",
              "en": "-0.85"
            }
          ]
        }
      ],
      "misconceptions": [
        {
          "es": "Error comun: confundir independiente con disjunto.",
          "en": "Common mistake: confusing independent with disjoint."
        }
      ],
      "exercises": [
        {
          "id": "B1-L2-E1",
          "type": "mcq",
          "prompt": {
            "es": "P(A interseccion B) independientes: 0.4 y 0.25.",
            "en": "P(A intersection B) independent: 0.4 and 0.25."
          },
          "answer": 2,
          "tol": 0.001,
          "hint": {
            "es": "Con independencia, las probabilidades se multiplican."
          },
          "solution": {
            "es": "0,4 por 0,25 es 0,1, así que la probabilidad de la intersección es 0,1. La independencia permite multiplicar porque la ocurrencia de uno no altera la del otro."
          },
          "xp": 10,
          "choices": [
            {
              "es": "-0.9",
              "en": "-0.9"
            },
            {
              "es": "1.1",
              "en": "1.1"
            },
            {
              "es": "0.1",
              "en": "0.1"
            },
            {
              "es": "0.2",
              "en": "0.2"
            }
          ],
          "explain": {
            "es": "Si respondiste 0,65, has sumado. La suma corresponde a la unión de eventos disjuntos, no a la intersección de independientes. Para que ocurran ambos sucesos hay que cumplir dos condiciones, y eso reduce la probabilidad en lugar de aumentarla. La multiplicación refleja que ambos sucesos deben cumplirse a la vez."
          }
        },
        {
          "id": "B1-L2-E2",
          "type": "mcq",
          "prompt": {
            "es": "Disjunto e independiente son lo mismo.",
            "en": "Disjoint and independent are the same."
          },
          "answer": 1,
          "hint": {
            "es": "Dos eventos disjuntos no pueden ocurrir a la vez."
          },
          "solution": {
            "es": "Falso: disjunto e independiente no son lo mismo. Dos eventos disjuntos no pueden ocurrir simultáneamente, mientras que dos independientes pueden, y conocer uno no cambia la probabilidad del otro."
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
            "es": "Si respondiste «verdadero», has confundido exclusión con falta de influencia. De hecho, dos eventos disjuntos con probabilidad positiva son dependientes: si ocurre uno, el otro queda descartado. La independencia describe ausencia de información, no incompatibilidad. De hecho, dos disjuntos con probabilidad positiva son dependientes por definición."
          }
        },
        {
          "id": "B1-L2-E3",
          "type": "short",
          "prompt": {
            "es": "Si P(A interseccion B)=P(A)P(B), son:",
            "en": "If P(A intersection B)=P(A)P(B), they are:"
          },
          "hint": {
            "es": "La probabilidad conjunta es el producto de las marginales."
          },
          "solution": {
            "es": "Si la probabilidad de la intersección es el producto de las probabilidades, los eventos son independientes. Esa igualdad es la definición operativa de independencia."
          },
          "xp": 10,
          "answers": [
            "independientes",
            "independiente"
          ],
          "explain": {
            "es": "Si respondiste «disjuntos», has aplicado la condición contraria. Dos eventos disjuntos tienen intersección vacía, de probabilidad cero, que solo coincide con el producto si uno de ellos tiene probabilidad nula. La igualdad del enunciado describe independencia, no exclusión. Comprobar esa igualdad es la forma más directa de verificar independencia con datos."
          }
        }
      ]
    }
  ]
};
