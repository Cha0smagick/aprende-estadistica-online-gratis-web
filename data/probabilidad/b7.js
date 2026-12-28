export default {
  "id": "B7",
  "slug": "distribuciones-continuas",
  "title": {
    "es": "B7 - Distribuciones continuas",
    "en": "B7 - Continuous distributions"
  },
  "summary": {
    "es": "Densidad, uniforme, normal, aproximacion normal y exponencial.",
    "en": "Density, uniform, normal, normal approximation and exponential."
  },
  "lessons": [
    {
      "id": "B7-L1",
      "slug": "densidad-de-probabilidad",
      "minutes": 10,
      "title": {
        "es": "Densidad de probabilidad",
        "en": "Probability density"
      },
      "hook": {
        "es": "En lo continuo, la probabilidad de un valor exacto es 0. La probabilidad vive en intervalos.",
        "en": "In continuous, probability of an exact value is 0. Probability lives in intervals."
      },
      "theory": {
        "es": "Variable continua: toma valores en un intervalo. P(X=x)=0 para cualquier x.\nDensidad f(x): P(a <= X <= b) = integral_a^b f(x) dx (area bajo la curva).\n\nPropiedades:\n1. f(x) >= 0.\n2. integral de f(x) sobre todo R = 1.\n\nFuncion de distribucion: F(x) = P(X <= x) = integral_{-inf}^x f(t) dt. Y f(x) = F'(x).",
        "en": "Continuous variable: takes values in an interval. P(X=x)=0 for any x.\nDensity f(x): P(a <= X <= b) = integral_a^b f(x) dx (area under curve).\n\nProperties:\n1. f(x) >= 0.\n2. integral of f(x) over all R = 1.\n\nDistribution function: F(x) = P(X <= x) = integral_{-inf}^x f(t) dt. And f(x) = F'(x)."
      },
      "formulas": [
        {
          "latex": "$P(a\\le X\\le b)=\\int_a^b f(x)\\,dx$",
          "name": {
            "es": "Probabilidad continua",
            "en": "Continuous probability"
          }
        }
      ],
      "example": {
        "es": "Altura ~ N(170, 5^2). P(165 <= X <= 175) = area bajo la campana entre 165 y 175 = 0.68.",
        "en": "Height ~ N(170, 5^2). P(165 <= X <= 175) = area under bell between 165 and 175 = 0.68."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "En lo continuo, P(X=x) =",
            "en": "In continuous, P(X=x) ="
          },
          "answer": 2,
          "tol": 0.001,
          "hint": {
            "es": "0.",
            "en": "0."
          },
          "solution": {
            "es": "0.",
            "en": "0."
          },
          "choices": [
            {
              "es": "0.5",
              "en": "0.5"
            },
            {
              "es": "1",
              "en": "1"
            },
            {
              "es": "0",
              "en": "0"
            },
            {
              "es": "-1",
              "en": "-1"
            }
          ]
        }
      ],
      "misconceptions": [
        {
          "es": "Error comun: confundir densidad con probabilidad. La densidad puede ser mayor que 1.",
          "en": "Common mistake: confusing density with probability. Density can exceed 1."
        }
      ],
      "exercises": [
        {
          "id": "B7-L1-E1",
          "type": "mcq",
          "prompt": {
            "es": "P(X=x) = 0 para una variable continua.",
            "en": "P(X=x) = 0 for a continuous variable."
          },
          "answer": 0,
          "hint": {
            "es": "La probabilidad de un punto aislado es una integral de área cero."
          },
          "solution": {
            "es": "Verdadero: en una variable continua, la probabilidad de un valor exacto es cero. Solo tienen probabilidad positiva los intervalos, porque el área de un punto es nula."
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
            "es": "Si respondiste «falso», conviene ver la consecuencia práctica: preguntar por la probabilidad de medir exactamente 70,000 kilos no tiene sentido operativo. Se calculan probabilidades de rangos. Esa diferencia con las variables discretas es la razón de usar densidades y no funciones de probabilidad."
          }
        },
        {
          "id": "B7-L1-E2",
          "type": "short",
          "prompt": {
            "es": "La densidad f(x) es:",
            "en": "Density f(x) is:"
          },
          "hint": {
            "es": "Hay que integrarla para obtener probabilidad."
          },
          "solution": {
            "es": "La densidad no es una probabilidad: es una altura cuya integral sobre un intervalo da la probabilidad de ese intervalo. Por eso puede superar uno sin contradicción."
          },
          "xp": 10,
          "answers": [
            "una altura cuya integral da probabilidad",
            "densidad",
            "una densidad"
          ],
          "explain": {
            "es": "Si respondiste «una probabilidad», has confundido la función con su integral. Una densidad puede valer 2 en una zona estrecha y seguir siendo válida, porque lo que debe estar entre cero y uno es el área acumulada. Esa distinción es la fuente habitual de errores al leer gráficos de densidad."
          }
        },
        {
          "id": "B7-L1-E3",
          "type": "mcq",
          "prompt": {
            "es": "La integral de f(x) sobre todo R es 1.",
            "en": "Integral of f(x) over all R is 1."
          },
          "answer": 0,
          "hint": {
            "es": "Toda la probabilidad se reparte sobre la recta real."
          },
          "solution": {
            "es": "Verdadero: la integral de la densidad sobre toda la recta real es 1, porque cubre todos los resultados posibles sin solaparse."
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
            "es": "Si respondiste «falso», conviene recordar la analogía con la función de probabilidad discreta: allí las probabilidades suman uno; aquí la densidad integra uno. Es la misma condición de exhaustividad expresada con integrales en lugar de sumas. Es la misma condición que exige que las probabilidades discretas sumen uno."
          }
        }
      ]
    },
    {
      "id": "B7-L2",
      "slug": "normal",
      "minutes": 12,
      "title": {
        "es": "Distribucion Normal",
        "en": "Normal distribution"
      },
      "hook": {
        "es": "La campana de Gauss es la distribucion mas importante.",
        "en": "The Gaussian bell is the most important distribution."
      },
      "theory": {
        "es": "Normal X ~ N(mu, sigma^2): densidad en forma de campana.\nE(X)=mu, Var(X)=sigma^2.\n\nEstandarizacion: Z = (X - mu) / sigma ~ N(0,1).\n\nTabla Z: da P(Z <= z). Para cualquier normal, convierte a Z.",
        "en": "Normal X ~ N(mu, sigma^2): bell-shaped density.\nE(X)=mu, Var(X)=sigma^2.\n\nStandardization: Z = (X - mu) / sigma ~ N(0,1).\n\nZ-table: gives P(Z <= z). For any normal, convert to Z."
      },
      "formulas": [
        {
          "latex": "$Z = \\frac{X-\\mu}{\\sigma}$",
          "name": {
            "es": "Estandarizacion",
            "en": "Standardization"
          }
        }
      ],
      "example": {
        "es": "Altura ~ N(170, 5^2). P(X <= 175) = P(Z <= 1) = 0.8413.",
        "en": "Height ~ N(170, 5^2). P(X <= 175) = P(Z <= 1) = 0.8413."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Z = (X - mu) /",
            "en": "Z = (X - mu) /"
          },
          "answer": 0,
          "hint": {
            "es": "sigma.",
            "en": "sigma."
          },
          "solution": {
            "es": "sigma (desviacion estandar).",
            "en": "sigma (standard deviation)."
          },
          "choices": [
            {
              "es": "sigma",
              "en": "sigma"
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
          "es": "Error comun: usar la tabla Z sin estandarizar.",
          "en": "Common mistake: using Z-table without standardizing."
        }
      ],
      "exercises": [
        {
          "id": "B7-L2-E1",
          "type": "mcq",
          "prompt": {
            "es": "X~N(100,10^2): Z si X=120.",
            "en": "X~N(100,10^2): Z if X=120."
          },
          "answer": 3,
          "tol": 0.001,
          "hint": {
            "es": "Resta la media y divide entre la desviación."
          },
          "solution": {
            "es": "120 menos 100 es 20, y dividido entre 10 da 2. El valor está dos desviaciones por encima de la media."
          },
          "xp": 10,
          "choices": [
            {
              "es": "1",
              "en": "1"
            },
            {
              "es": "4",
              "en": "4"
            },
            {
              "es": "3",
              "en": "3"
            },
            {
              "es": "2",
              "en": "2"
            }
          ],
          "explain": {
            "es": "Si respondiste 20, has dado la diferencia sin estandarizar. La estandarización convierte cualquier normal en la normal estándar y permite usar una sola tabla. Sin ese paso, habría que tener una tabla por cada combinación de media y desviación. El resultado estandarizado se busca en la tabla y se traduce después al contexto."
          }
        },
        {
          "id": "B7-L2-E2",
          "type": "short",
          "prompt": {
            "es": "La normal estandar tiene:",
            "en": "Standard normal has:"
          },
          "hint": {
            "es": "Es la normal centrada en cero y con dispersión unitaria."
          },
          "solution": {
            "es": "La normal estándar tiene media 0 y desviación 1. Cualquier normal se transforma en ella mediante la estandarización."
          },
          "xp": 10,
          "answers": [
            "mu=0, sigma=1",
            "media 0 y desviacion 1",
            "mu 0 sigma 1"
          ],
          "explain": {
            "es": "Si respondiste media 1 y desviación 0, has invertido los parámetros. La desviación no puede ser cero, porque la distribución colapsaría en un punto. La normal estándar es la referencia única que permite comparar valores de poblaciones distintas. Cualquier valor puede compararse tras restar su media y dividir por su desviación."
          }
        },
        {
          "id": "B7-L2-E3",
          "type": "mcq",
          "prompt": {
            "es": "La tabla Z da P(Z<=z).",
            "en": "Z-table gives P(Z<=z)."
          },
          "answer": 0,
          "hint": {
            "es": "La tabla acumula de izquierda a derecha."
          },
          "solution": {
            "es": "Verdadero: la tabla Z proporciona la probabilidad acumulada hasta z, es decir, el área a la izquierda. Para colas derechas se usa el complemento."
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
            "es": "Si respondiste «falso», conviene recordar que la tabla acumulada es la forma estándar de publicar la normal. Para calcular una probabilidad mayor que z hay que restar de uno, y para un intervalo se restan dos acumuladas. Esa mecánica explica la mayoría de los errores de cálculo con tablas."
          }
        }
      ]
    },
    {
      "id": "B7-L3",
      "slug": "exponencial",
      "minutes": 10,
      "title": {
        "es": "Distribucion Exponencial",
        "en": "Exponential distribution"
      },
      "hook": {
        "es": "Cuanto tiempo hasta el proximo cliente? La exponencial modela el tiempo entre eventos.",
        "en": "How long until the next customer? Exponential models time between events."
      },
      "theory": {
        "es": "Exponencial X ~ Exp(lambda): tiempo entre eventos de un proceso de Poisson con tasa lambda.\nf(x) = lambda e^{-lambda x}, x >= 0.\nE(X) = 1/lambda, Var(X) = 1/lambda^2.\n\nPropiedad sin memoria: P(X > s+t | X > s) = P(X > t).",
        "en": "Exponential X ~ Exp(lambda): time between events in a Poisson process with rate lambda.\nf(x) = lambda e^{-lambda x}, x >= 0.\nE(X) = 1/lambda, Var(X) = 1/lambda^2.\n\nMemoryless property: P(X > s+t | X > s) = P(X > t)."
      },
      "formulas": [
        {
          "latex": "$f(x)=\\lambda e^{-\\lambda x}$",
          "name": {
            "es": "Densidad exponencial",
            "en": "Exponential density"
          }
        },
        {
          "latex": "$P(X>x)=e^{-\\lambda x}$",
          "name": {
            "es": "Supervivencia",
            "en": "Survival"
          }
        }
      ],
      "example": {
        "es": "Clientes llegan a lambda=4/hora. Tiempo entre llegadas ~ Exp(4). E = 15 min. P(espera > 30 min) = e^{-2} = 0.135.",
        "en": "Customers arrive at lambda=4/hour. Time between arrivals ~ Exp(4). E = 15 min. P(wait > 30 min) = e^{-2} = 0.135."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "E(X) para Exp(lambda):",
            "en": "E(X) for Exp(lambda):"
          },
          "answer": 0,
          "hint": {
            "es": "1/lambda.",
            "en": "1/lambda."
          },
          "solution": {
            "es": "1/lambda.",
            "en": "1/lambda."
          },
          "choices": [
            {
              "es": "1/lambda",
              "en": "1/lambda"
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
          "es": "Error comun: pensar que ya espere 10 min, asi que el bus llegara pronto. La exponencial no tiene memoria.",
          "en": "Common mistake: thinking I have waited 10 min so the bus will come soon. Exponential is memoryless."
        }
      ],
      "exercises": [
        {
          "id": "B7-L3-E1",
          "type": "mcq",
          "prompt": {
            "es": "lambda=2: E(X) (exponencial).",
            "en": "lambda=2: E(X) (exponential)."
          },
          "answer": 0,
          "tol": 0.001,
          "hint": {
            "es": "La media es el inverso de la tasa."
          },
          "solution": {
            "es": "La esperanza es 1 dividido entre 2, es decir, 0,5. Si lambda representa eventos por unidad de tiempo, el tiempo medio entre eventos es su inverso."
          },
          "xp": 10,
          "choices": [
            {
              "es": "0.5",
              "en": "0.5"
            },
            {
              "es": "-0.5",
              "en": "-0.5"
            },
            {
              "es": "1",
              "en": "1"
            },
            {
              "es": "1.5",
              "en": "1.5"
            }
          ],
          "explain": {
            "es": "Si respondiste 2, has dado la tasa en lugar de la media. En la exponencial, lambda mide frecuencia y la media mide tiempo: son magnitudes inversas. Confundirlas cambia por completo la interpretación del resultado. Si lambda se expresa en eventos por hora, la media se expresa en horas por evento."
          }
        },
        {
          "id": "B7-L3-E2",
          "type": "mcq",
          "prompt": {
            "es": "lambda=2: P(X > 1) = e^{-2}.",
            "en": "lambda=2: P(X > 1) = e^{-2}."
          },
          "answer": 1,
          "tol": 0.001,
          "hint": {
            "es": "La supervivencia decae exponencialmente con el tiempo."
          },
          "solution": {
            "es": "La probabilidad de superar una unidad de tiempo es e elevado a menos 2, aproximadamente 0,1353. Es decir, un 13,5 %."
          },
          "xp": 10,
          "choices": [
            {
              "es": "0.2706",
              "en": "0.2706"
            },
            {
              "es": "0.1353",
              "en": "0.1353"
            },
            {
              "es": "-0.8647",
              "en": "-0.8647"
            },
            {
              "es": "1.1353",
              "en": "1.1353"
            }
          ],
          "explain": {
            "es": "Si respondiste 0,5, has usado la media como probabilidad. La media indica el tiempo esperado, no la probabilidad de superar un umbral concreto. La función de supervivencia decae de forma exponencial y su valor depende del tiempo transcurrido. El complemento, uno menos ese valor, es la probabilidad de no superar la unidad."
          }
        },
        {
          "id": "B7-L3-E3",
          "type": "mcq",
          "prompt": {
            "es": "La exponencial tiene la propiedad sin memoria.",
            "en": "Exponential has the memoryless property."
          },
          "answer": 0,
          "hint": {
            "es": "El tiempo ya esperado no cambia la espera restante."
          },
          "solution": {
            "es": "Verdadero: la exponencial tiene la propiedad sin memoria, de modo que la probabilidad de esperar más no depende del tiempo ya transcurrido. Esa propiedad la hace adecuada para procesos sin desgaste."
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
            "es": "Si respondiste «falso», conviene compararlo con la vida de una persona o de una pieza: allí el desgaste hace que la espera restante dependa de la edad. La exponencial supone ausencia de desgaste, y por eso modela tiempos entre eventos independientes, no duraciones con envejecimiento."
          }
        }
      ]
    }
  ]
};
