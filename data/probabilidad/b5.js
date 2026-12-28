export default {
  "id": "B5",
  "slug": "variables-aleatorias-discretas",
  "title": {
    "es": "B5 - Variables aleatorias discretas",
    "en": "B5 - Discrete random variables"
  },
  "summary": {
    "es": "Funcion de masa, esperanza y varianza de v.a. discretas.",
    "en": "Mass function, expectation and variance of discrete r.v."
  },
  "lessons": [
    {
      "id": "B5-L1",
      "slug": "variable-aleatoria",
      "minutes": 10,
      "title": {
        "es": "Variable aleatoria",
        "en": "Random variable"
      },
      "hook": {
        "es": "Una variable aleatoria es una regla que asigna un numero a cada resultado de un experimento.",
        "en": "A random variable is a rule assigning a number to each outcome of an experiment."
      },
      "theory": {
        "es": "Variable aleatoria (v.a.): funcion X: Omega -> R que asigna un valor numerico a cada resultado.\nDiscreta: valores contables (n de caras, suma de dos dados).\nContinua: valores en un intervalo (tiempo de espera, altura).",
        "en": "Random variable (r.v.): function X: Omega -> R assigning a numeric value to each outcome.\nDiscrete: countable values (number of heads, sum of two dice).\nContinuous: values in an interval (waiting time, height)."
      },
      "formulas": [
        {
          "latex": "$X: \\Omega \\to \\mathbb{R}$",
          "name": {
            "es": "Variable aleatoria",
            "en": "Random variable"
          }
        }
      ],
      "example": {
        "es": "Lanzar 2 monedas. X = numero de caras. X puede ser 0, 1 o 2. P(X=0)=1/4, P(X=1)=1/2, P(X=2)=1/4.",
        "en": "Toss 2 coins. X = number of heads. X can be 0, 1 or 2. P(X=0)=1/4, P(X=1)=1/2, P(X=2)=1/4."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Una v.a. discreta toma valores...",
            "en": "A discrete r.v. takes values..."
          },
          "answer": 0,
          "hint": {
            "es": "Contables.",
            "en": "Countable."
          },
          "solution": {
            "es": "Contables.",
            "en": "Countable."
          },
          "choices": [
            {
              "es": "contables",
              "en": "contables"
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
          "es": "Error comun: confundir la v.a. (la regla) con su valor (el numero).",
          "en": "Common mistake: confusing the r.v. (the rule) with its value (the number)."
        }
      ],
      "exercises": [
        {
          "id": "B5-L1-E1",
          "type": "short",
          "prompt": {
            "es": "Una v.a. discreta toma valores:",
            "en": "A discrete r.v. takes values:"
          },
          "hint": {
            "es": "Se puede enumerar uno a uno, aunque sea infinito."
          },
          "solution": {
            "es": "Una variable aleatoria discreta toma valores contables: se pueden enumerar uno a uno, como el número de hijos o de llamadas. Puede ser infinita, pero siempre numerable."
          },
          "xp": 10,
          "answers": [
            "contables",
            "valores contables",
            "un conjunto contable"
          ],
          "explain": {
            "es": "Si respondiste «en un intervalo», has descrito una variable continua. La diferencia práctica está en la función de probabilidad: la discreta asigna probabilidad a cada valor, la continua a intervalos. Confundirlas lleva a sumar donde hay que integrar. Los recuentos son el ejemplo típico: se pueden listar aunque no terminen nunca."
          }
        },
        {
          "id": "B5-L1-E2",
          "type": "short",
          "prompt": {
            "es": "El tiempo de espera es una v.a.:",
            "en": "Waiting time is a r.v.:"
          },
          "hint": {
            "es": "El tiempo puede tomar cualquier valor dentro de un rango."
          },
          "solution": {
            "es": "El tiempo de espera es una variable aleatoria continua, porque puede tomar cualquier valor dentro de un intervalo y entre dos medidas siempre cabe otra."
          },
          "xp": 10,
          "answers": [
            "continua",
            "variable continua",
            "v.a. continua"
          ],
          "explain": {
            "es": "Si respondiste «discreta», has tratado una medida como un recuento. El tiempo se mide, no se cuenta: puede ser 3,27 segundos o 3,28, y esa continuidad exige modelos de densidad. La elección del modelo depende de esta distinción. En la práctica, la precisión del instrumento decide cuántos decimales se registran."
          }
        },
        {
          "id": "B5-L1-E3",
          "type": "mcq",
          "prompt": {
            "es": "Una v.a. es una funcion del espacio muestral a los reales.",
            "en": "A r.v. is a function from sample space to reals."
          },
          "answer": 0,
          "hint": {
            "es": "Asigna un número a cada resultado del experimento."
          },
          "solution": {
            "es": "Verdadero: una variable aleatoria es una función que asigna un número real a cada resultado del espacio muestral. Esa traducción permite operar matemáticamente con los resultados."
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
            "es": "Si respondiste «falso», conviene ver un ejemplo: al lanzar dos dados, la suma es una función que lleva cada par a un número. La variable aleatoria no es el resultado, sino la regla que lo convierte en número para poder calcular esperanzas y varianzas."
          }
        }
      ]
    },
    {
      "id": "B5-L2",
      "slug": "funcion-de-masa",
      "minutes": 10,
      "title": {
        "es": "Funcion de masa de probabilidad",
        "en": "Probability mass function"
      },
      "hook": {
        "es": "La funcion de masa (pmf) es la receta de una v.a. discreta: te da P(X=x) para cada valor.",
        "en": "The mass function (pmf) is the recipe of a discrete r.v.: gives P(X=x) for each value."
      },
      "theory": {
        "es": "Funcion de masa p(x) = P(X=x).\nPropiedades:\n1. p(x) >= 0 para todo x.\n2. sum_x p(x) = 1.\n\nFuncion de distribucion (cdf): F(x) = P(X <= x) = sum_{t<=x} p(t).",
        "en": "Mass function p(x) = P(X=x).\nProperties:\n1. p(x) >= 0 for all x.\n2. sum_x p(x) = 1.\n\nDistribution function (cdf): F(x) = P(X <= x) = sum_{t<=x} p(t)."
      },
      "formulas": [
        {
          "latex": "$p(x)=P(X=x)$",
          "name": {
            "es": "Funcion de masa",
            "en": "Mass function"
          }
        },
        {
          "latex": "$F(x)=P(X\\le x)$",
          "name": {
            "es": "Funcion de distribucion",
            "en": "Distribution function"
          }
        }
      ],
      "example": {
        "es": "X = n de caras en 2 monedas. p(0)=1/4, p(1)=1/2, p(2)=1/4. Suma = 1. F(1) = 3/4.",
        "en": "X = number of heads in 2 coins. p(0)=1/4, p(1)=1/2, p(2)=1/4. Sum = 1. F(1) = 3/4."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "La suma de todas las p(x) es...",
            "en": "Sum of all p(x) is..."
          },
          "answer": 1,
          "tol": 0.001,
          "hint": {
            "es": "1.",
            "en": "1."
          },
          "solution": {
            "es": "1.",
            "en": "1."
          },
          "choices": [
            {
              "es": "0",
              "en": "0"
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
              "es": "2",
              "en": "2"
            }
          ]
        }
      ],
      "misconceptions": [
        {
          "es": "Error comun: confundir p(x) con f(x) (densidad).",
          "en": "Common mistake: confusing p(x) with f(x) (density)."
        }
      ],
      "exercises": [
        {
          "id": "B5-L2-E1",
          "type": "mcq",
          "prompt": {
            "es": "Si p(0)=0.3 y p(1)=0.5, p(2) para que sume 1.",
            "en": "If p(0)=0.3 and p(1)=0.5, p(2) to sum to 1."
          },
          "answer": 3,
          "tol": 0.001,
          "hint": {
            "es": "Las probabilidades deben sumar uno."
          },
          "solution": {
            "es": "0,3 más 0,5 es 0,8, así que falta 0,2 para llegar a uno. La probabilidad de 2 es 0,2."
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
              "es": "-0.8",
              "en": "-0.8"
            },
            {
              "es": "0.2",
              "en": "0.2"
            }
          ],
          "explain": {
            "es": "Si respondiste 0,8, has dado la suma parcial. Toda función de probabilidad debe sumar uno sobre todos los valores posibles, porque el espacio muestral es exhaustivo. Esa comprobación detecta errores en tablas y en modelos. Esa comprobación es el primer control de calidad de cualquier distribución."
          }
        },
        {
          "id": "B5-L2-E2",
          "type": "mcq",
          "prompt": {
            "es": "La suma de p(x) sobre todos los x es 1.",
            "en": "Sum of p(x) over all x is 1."
          },
          "answer": 0,
          "hint": {
            "es": "Es la misma condición que en una tabla de frecuencias relativas."
          },
          "solution": {
            "es": "Verdadero: la suma de las probabilidades de todos los valores posibles es 1, porque cubren todo el espacio muestral sin solaparse."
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
            "es": "Si respondiste «falso», conviene recordar que la función de probabilidad reparte una unidad entre los valores posibles. Si la suma no da uno, falta algún valor o hay un error de cálculo. Es la primera comprobación que se hace al construir un modelo discreto."
          }
        },
        {
          "id": "B5-L2-E3",
          "type": "mcq",
          "prompt": {
            "es": "F(1) si p(0)=0.25, p(1)=0.5.",
            "en": "F(1) if p(0)=0.25, p(1)=0.5."
          },
          "answer": 3,
          "tol": 0.001,
          "hint": {
            "es": "La función de distribución acumula hasta ese valor."
          },
          "solution": {
            "es": "La función de distribución en 1 es 0,25 más 0,5, es decir, 0,75. Acumula la probabilidad de todos los valores menores o iguales que 1."
          },
          "xp": 10,
          "choices": [
            {
              "es": "-0.25",
              "en": "-0.25"
            },
            {
              "es": "1.5",
              "en": "1.5"
            },
            {
              "es": "1.75",
              "en": "1.75"
            },
            {
              "es": "0.75",
              "en": "0.75"
            }
          ],
          "explain": {
            "es": "Si respondiste 0,5, has tomado solo la probabilidad de 1. La función de distribución acumula, así que incluye todos los valores anteriores. Esa diferencia explica por qué es no decreciente y termina en uno. La acumulada nunca disminuye y termina valiendo uno en el máximo."
          }
        }
      ]
    },
    {
      "id": "B5-L3",
      "slug": "esperanza",
      "minutes": 11,
      "title": {
        "es": "Esperanza (valor esperado)",
        "en": "Expectation (expected value)"
      },
      "hook": {
        "es": "La esperanza es el centro de gravedad de una v.a.: el promedio a largo plazo.",
        "en": "Expectation is the center of gravity of an r.v.: the long-run average."
      },
      "theory": {
        "es": "Esperanza (valor esperado):\nE(X) = sum_x x * p(x)\n\nPropiedades:\n- Linealidad: E(aX+b) = a E(X) + b.\n- E(X+Y) = E(X)+E(Y) (siempre, incluso si dependientes).",
        "en": "Expectation (expected value):\nE(X) = sum_x x * p(x)\n\nProperties:\n- Linearity: E(aX+b) = a E(X) + b.\n- E(X+Y) = E(X)+E(Y) (always, even if dependent)."
      },
      "formulas": [
        {
          "latex": "$E(X)=\\sum_x x\\,p(x)$",
          "name": {
            "es": "Esperanza",
            "en": "Expectation"
          }
        }
      ],
      "example": {
        "es": "Dado justo: E(X) = (1+2+3+4+5+6)/6 = 3.5.",
        "en": "Fair die: E(X) = (1+2+3+4+5+6)/6 = 3.5."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "E(X) = sum x *",
            "en": "E(X) = sum x *"
          },
          "answer": 0,
          "hint": {
            "es": "p(x).",
            "en": "p(x)."
          },
          "solution": {
            "es": "p(x).",
            "en": "p(x)."
          },
          "choices": [
            {
              "es": "p(x)",
              "en": "p(x)"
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
          "es": "Error comun: pensar que E(X) es el valor mas probable. No: es el promedio ponderado.",
          "en": "Common mistake: thinking E(X) is the most likely value. No: it is the weighted average."
        }
      ],
      "exercises": [
        {
          "id": "B5-L3-E1",
          "type": "mcq",
          "prompt": {
            "es": "E(X): X=1 (p=0.5), X=2 (p=0.5).",
            "en": "E(X): X=1 (p=0.5), X=2 (p=0.5)."
          },
          "answer": 1,
          "tol": 0.001,
          "hint": {
            "es": "Suma cada valor multiplicado por su probabilidad."
          },
          "solution": {
            "es": "1 por 0,5 más 2 por 0,5 da 0,5 más 1, es decir, 1,5. La esperanza es el valor medio ponderado por las probabilidades."
          },
          "xp": 10,
          "choices": [
            {
              "es": "2.5",
              "en": "2.5"
            },
            {
              "es": "1.5",
              "en": "1.5"
            },
            {
              "es": "3",
              "en": "3"
            },
            {
              "es": "0.5",
              "en": "0.5"
            }
          ],
          "explain": {
            "es": "Si respondiste 1,5 por intuición, coincide con el punto medio de la distribución. La esperanza no tiene por qué ser un valor posible: 1,5 no se puede obtener al lanzar una moneda, y sin embargo es el centro de gravedad de la distribución."
          }
        },
        {
          "id": "B5-L3-E2",
          "type": "mcq",
          "prompt": {
            "es": "Dado justo: E(X).",
            "en": "Fair die: E(X)."
          },
          "answer": 2,
          "tol": 0.001,
          "hint": {
            "es": "Suma las seis caras y divide entre seis."
          },
          "solution": {
            "es": "La suma de 1 a 6 es 21, y dividida entre 6 da 3,5. La esperanza de un dado justo es 3,5, aunque ese valor no esté en las caras."
          },
          "xp": 10,
          "choices": [
            {
              "es": "2.5",
              "en": "2.5"
            },
            {
              "es": "7",
              "en": "7"
            },
            {
              "es": "3.5",
              "en": "3.5"
            },
            {
              "es": "4.5",
              "en": "4.5"
            }
          ],
          "explain": {
            "es": "Si respondiste 3, has elegido la cara central en lugar de promediar. La esperanza es un promedio ponderado, no una moda ni una mediana. Su interpretación es la del valor medio que se obtendría al repetir el experimento muchas veces."
          }
        },
        {
          "id": "B5-L3-E3",
          "type": "mcq",
          "prompt": {
            "es": "E(2X+3) si E(X)=4.",
            "en": "E(2X+3) if E(X)=4."
          },
          "answer": 3,
          "tol": 0.001,
          "hint": {
            "es": "La esperanza es lineal: saca constantes y suma términos."
          },
          "solution": {
            "es": "2 por 4 más 3 es 11. La linealidad permite transformar la esperanza sin conocer la distribución completa, solo su media."
          },
          "xp": 10,
          "choices": [
            {
              "es": "12",
              "en": "12"
            },
            {
              "es": "10",
              "en": "10"
            },
            {
              "es": "22",
              "en": "22"
            },
            {
              "es": "11",
              "en": "11"
            }
          ],
          "explain": {
            "es": "Si respondiste 8, has multiplicado pero olvidado sumar el término constante. La propiedad E(aX+b) = aE(X)+b es una de las más útiles de la esperanza porque no exige independencia ni supuestos sobre la forma de la distribución. Es la propiedad que permite calcular con medias sin manejar la distribución entera."
          }
        }
      ]
    },
    {
      "id": "B5-L4",
      "slug": "varianza-de-va",
      "minutes": 11,
      "title": {
        "es": "Varianza de una v.a.",
        "en": "Variance of an r.v."
      },
      "hook": {
        "es": "La varianza mide cuan dispersos estan los resultados alrededor de la esperanza.",
        "en": "Variance measures how spread outcomes are around the expectation."
      },
      "theory": {
        "es": "Varianza: Var(X) = E[(X-mu)^2] = E(X^2) - [E(X)]^2, con mu = E(X).\nDesviacion estandar: sigma = sqrt(Var(X)).\n\nPropiedades:\n- Var(aX+b) = a^2 Var(X).\n- Si X, Y independientes: Var(X+Y) = Var(X)+Var(Y).",
        "en": "Variance: Var(X) = E[(X-mu)^2] = E(X^2) - [E(X)]^2, with mu = E(X).\nStandard deviation: sigma = sqrt(Var(X)).\n\nProperties:\n- Var(aX+b) = a^2 Var(X).\n- If X, Y independent: Var(X+Y) = Var(X)+Var(Y)."
      },
      "formulas": [
        {
          "latex": "$\\text{Var}(X)=E(X^2)-[E(X)]^2$",
          "name": {
            "es": "Varianza de v.a.",
            "en": "R.v. variance"
          }
        }
      ],
      "example": {
        "es": "Dado justo: E(X)=3.5. E(X^2)=91/6=15.17. Var = 15.17 - 12.25 = 2.92. SD = 1.71.",
        "en": "Fair die: E(X)=3.5. E(X^2)=91/6=15.17. Var = 15.17 - 12.25 = 2.92. SD = 1.71."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Var(X) = E(X^2) -",
            "en": "Var(X) = E(X^2) -"
          },
          "answer": 0,
          "hint": {
            "es": "[E(X)]^2.",
            "en": "[E(X)]^2."
          },
          "solution": {
            "es": "[E(X)]^2.",
            "en": "[E(X)]^2."
          },
          "choices": [
            {
              "es": "[E(X)]^2",
              "en": "[E(X)]^2"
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
          "es": "Error comun: sumar varianzas de variables dependientes.",
          "en": "Common mistake: summing variances of dependent variables."
        }
      ],
      "exercises": [
        {
          "id": "B5-L4-E1",
          "type": "mcq",
          "prompt": {
            "es": "Var(X) si E(X^2)=10 y E(X)=2.",
            "en": "Var(X) if E(X^2)=10 and E(X)=2."
          },
          "answer": 1,
          "tol": 0.001,
          "hint": {
            "es": "Resta al momento de orden dos el cuadrado de la media."
          },
          "solution": {
            "es": "10 menos 2 al cuadrado, es decir, 10 menos 4, da 6. Esa es la varianza de la variable."
          },
          "xp": 10,
          "choices": [
            {
              "es": "7",
              "en": "7"
            },
            {
              "es": "6",
              "en": "6"
            },
            {
              "es": "5",
              "en": "5"
            },
            {
              "es": "12",
              "en": "12"
            }
          ],
          "explain": {
            "es": "Si respondiste 6 pero dudaste del signo, el cálculo es correcto: la varianza siempre es no negativa. Si obtuviste 8, has restado la media en lugar de su cuadrado. La fórmula exige elevar al cuadrado antes de restar. Esa fórmula es la versión computacional de la definición de varianza."
          }
        },
        {
          "id": "B5-L4-E2",
          "type": "mcq",
          "prompt": {
            "es": "SD si la varianza es 9.",
            "en": "SD if variance is 9."
          },
          "answer": 2,
          "tol": 0.001,
          "hint": {
            "es": "La desviación es la raíz de la varianza."
          },
          "solution": {
            "es": "La raíz cuadrada de 9 es 3, así que la desviación típica es 3. Esa cifra vuelve a las unidades originales de la variable."
          },
          "xp": 10,
          "choices": [
            {
              "es": "2",
              "en": "2"
            },
            {
              "es": "6",
              "en": "6"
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
            "es": "Si respondiste 81, has elevado al cuadrado en lugar de extraer la raíz. La varianza está en unidades al cuadrado y la desviación la devuelve a la escala de los datos. Por eso se reporta junto a la media y no en su lugar."
          }
        },
        {
          "id": "B5-L4-E3",
          "type": "mcq",
          "prompt": {
            "es": "Var(X+Y)=Var(X)+Var(Y) siempre.",
            "en": "Var(X+Y)=Var(X)+Var(Y) always."
          },
          "answer": 1,
          "hint": {
            "es": "Piensa en dos variables que se compensan entre sí."
          },
          "solution": {
            "es": "Falso: la varianza de la suma es la suma de varianzas solo si las variables son independientes o tienen covarianza nula. En general aparece el término de covarianza."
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
            "es": "Si respondiste «verdadero», has olvidado la covarianza. Si dos variables se mueven en direcciones opuestas, la suma puede tener menos varianza que cada una por separado. La fórmula completa incluye el doble de la covarianza, y ese término es esencial en finanzas y en diseños experimentales."
          }
        }
      ]
    }
  ]
};
