export default {
  "id": "B6",
  "slug": "distribuciones-discretas",
  "title": {
    "es": "B6 - Distribuciones discretas",
    "en": "B6 - Discrete distributions"
  },
  "summary": {
    "es": "Bernoulli, Binomial, Geometrica, Poisson e Hipergeometrica.",
    "en": "Bernoulli, Binomial, Geometric, Poisson and Hypergeometric."
  },
  "lessons": [
    {
      "id": "B6-L1",
      "slug": "bernoulli",
      "minutes": 9,
      "title": {
        "es": "Distribucion de Bernoulli",
        "en": "Bernoulli distribution"
      },
      "hook": {
        "es": "El experimento mas simple: exito o fracaso. Bernoulli es el atomo de la probabilidad.",
        "en": "The simplest experiment: success or failure. Bernoulli is the atom of probability."
      },
      "theory": {
        "es": "Bernoulli X ~ Bern(p): X=1 con probabilidad p (exito), X=0 con probabilidad 1-p (fracaso).\nE(X)=p, Var(X)=p(1-p).\n\nEs la base de la binomial: la binomial es la suma de n Bernoullis independientes.",
        "en": "Bernoulli X ~ Bern(p): X=1 with probability p (success), X=0 with probability 1-p (failure).\nE(X)=p, Var(X)=p(1-p).\n\nBasis of binomial: binomial is sum of n independent Bernoullis."
      },
      "formulas": [
        {
          "latex": "$p(1)=p,\\; p(0)=1-p$",
          "name": {
            "es": "Bernoulli",
            "en": "Bernoulli"
          }
        },
        {
          "latex": "$E(X)=p,\\; \\text{Var}(X)=p(1-p)$",
          "name": {
            "es": "Media y varianza",
            "en": "Mean and variance"
          }
        }
      ],
      "example": {
        "es": "Lanzar una moneda: p=0.5. E(X)=0.5. La varianza es maxima cuando p=0.5.",
        "en": "Toss a coin: p=0.5. E(X)=0.5. Variance is maximum when p=0.5."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "E(X) para Bernoulli(p):",
            "en": "E(X) for Bernoulli(p):"
          },
          "answer": 0,
          "hint": {
            "es": "p.",
            "en": "p."
          },
          "solution": {
            "es": "p.",
            "en": "p."
          },
          "choices": [
            {
              "es": "p",
              "en": "p"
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
          "es": "Error comun: pensar que Bernoulli solo sirve para monedas.",
          "en": "Common mistake: thinking Bernoulli is only for coins."
        }
      ],
      "exercises": [
        {
          "id": "B6-L1-E1",
          "type": "mcq",
          "prompt": {
            "es": "E(X) si p=0.3.",
            "en": "E(X) if p=0.3."
          },
          "answer": 0,
          "tol": 0.001,
          "hint": {
            "es": "En una Bernoulli, la media es la probabilidad de éxito."
          },
          "solution": {
            "es": "La esperanza es 0,3, igual a la probabilidad de éxito. Una Bernoulli solo toma los valores 0 y 1, y su media es exactamente p."
          },
          "xp": 10,
          "choices": [
            {
              "es": "0.3",
              "en": "0.3"
            },
            {
              "es": "1.3",
              "en": "1.3"
            },
            {
              "es": "-0.7",
              "en": "-0.7"
            },
            {
              "es": "0.6",
              "en": "0.6"
            }
          ],
          "explain": {
            "es": "Si respondiste 0,5, has supuesto una moneda justa. La esperanza de una Bernoulli es p, sea cual sea su valor. Esa simplicidad explica por qué la Bernoulli es el ladrillo con el que se construyen modelos más complejos. Esa media simple es la que después se multiplica al sumar ensayos."
          }
        },
        {
          "id": "B6-L1-E2",
          "type": "mcq",
          "prompt": {
            "es": "Var(X) si p=0.3.",
            "en": "Var(X) if p=0.3."
          },
          "answer": 3,
          "tol": 0.001,
          "hint": {
            "es": "Multiplica la probabilidad de éxito por la de fracaso."
          },
          "solution": {
            "es": "La varianza es 0,3 por 0,7, es decir, 0,21. Es máxima cuando p vale 0,5 y se anula en los extremos."
          },
          "xp": 10,
          "choices": [
            {
              "es": "0.42",
              "en": "0.42"
            },
            {
              "es": "1.21",
              "en": "1.21"
            },
            {
              "es": "-0.79",
              "en": "-0.79"
            },
            {
              "es": "0.21",
              "en": "0.21"
            }
          ],
          "explain": {
            "es": "Si respondiste 0,3, has repetido la media. La varianza de una Bernoulli es p por uno menos p, y esa fórmula muestra por qué los sucesos casi seguros o casi imposibles tienen poca variabilidad: no hay incertidumbre que medir. Por eso la varianza de una proporción se calcula con el mismo producto."
          }
        },
        {
          "id": "B6-L1-E3",
          "type": "mcq",
          "prompt": {
            "es": "La binomial es suma de Bernoullis independientes.",
            "en": "Binomial is sum of independent Bernoullis."
          },
          "answer": 0,
          "hint": {
            "es": "Suma n ensayos con la misma probabilidad de éxito."
          },
          "solution": {
            "es": "Verdadero: una binomial es la suma de n Bernoullis independientes con la misma probabilidad de éxito. Esa descomposición explica su media y su varianza."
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
            "es": "Si respondiste «falso», conviene ver el mecanismo: cada ensayo aporta un cero o un uno, y la suma cuenta los éxitos. Como las esperanzas y varianzas se suman con independencia, la media resulta n por p y la varianza n por p por uno menos p."
          }
        }
      ]
    },
    {
      "id": "B6-L2",
      "slug": "binomial",
      "minutes": 12,
      "title": {
        "es": "Distribucion Binomial",
        "en": "Binomial distribution"
      },
      "hook": {
        "es": "Cuantas caras en 10 lanzamientos? La binomial responde a numero de exitos en n ensayos independientes.",
        "en": "How many heads in 10 tosses? Binomial answers number of successes in n independent trials."
      },
      "theory": {
        "es": "Binomial X ~ B(n,p): numero de exitos en n ensayos Bernoulli independientes con probabilidad p.\n\nP(X=k) = C(n,k) p^k (1-p)^(n-k)\n\nE(X)=np, Var(X)=np(1-p).\n\nAproximacion normal: si np >= 5 y n(1-p) >= 5, B(n,p) approx N(np, np(1-p)).",
        "en": "Binomial X ~ B(n,p): number of successes in n independent Bernoulli trials with probability p.\n\nP(X=k) = C(n,k) p^k (1-p)^(n-k)\n\nE(X)=np, Var(X)=np(1-p).\n\nNormal approximation: if np >= 5 and n(1-p) >= 5, B(n,p) approx N(np, np(1-p))."
      },
      "formulas": [
        {
          "latex": "$P(X=k)=\\binom{n}{k}p^k(1-p)^{n-k}$",
          "name": {
            "es": "Binomial",
            "en": "Binomial"
          }
        },
        {
          "latex": "$E(X)=np,\\; \\text{Var}(X)=np(1-p)$",
          "name": {
            "es": "Media y varianza",
            "en": "Mean and variance"
          }
        }
      ],
      "example": {
        "es": "10 lanzamientos de moneda: X ~ B(10, 0.5). P(X=5) = C(10,5) x 0.5^10 = 0.246. E(X)=5, Var=2.5.",
        "en": "10 coin tosses: X ~ B(10, 0.5). P(X=5) = C(10,5) x 0.5^10 = 0.246. E(X)=5, Var=2.5."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "E(X) para B(n,p):",
            "en": "E(X) for B(n,p):"
          },
          "answer": 0,
          "hint": {
            "es": "n*p.",
            "en": "n*p."
          },
          "solution": {
            "es": "n*p.",
            "en": "n*p."
          },
          "choices": [
            {
              "es": "np",
              "en": "np"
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
          "es": "Error comun: usar la binomial cuando los ensayos no son independientes (sin reemplazo -> hipergeometrica).",
          "en": "Common mistake: using binomial when trials are not independent (without replacement -> hypergeometric)."
        }
      ],
      "exercises": [
        {
          "id": "B6-L2-E1",
          "type": "mcq",
          "prompt": {
            "es": "X~B(10,0.5): E(X).",
            "en": "X~B(10,0.5): E(X)."
          },
          "answer": 1,
          "tol": 0.001,
          "hint": {
            "es": "Multiplica el número de ensayos por la probabilidad de éxito."
          },
          "solution": {
            "es": "La esperanza es 10 por 0,5, es decir, 5. En diez lanzamientos de moneda justa se esperan cinco caras."
          },
          "xp": 10,
          "choices": [
            {
              "es": "4",
              "en": "4"
            },
            {
              "es": "5",
              "en": "5"
            },
            {
              "es": "10",
              "en": "10"
            },
            {
              "es": "6",
              "en": "6"
            }
          ],
          "explain": {
            "es": "Si respondiste 0,5, has dado la probabilidad de un ensayo. La media de la binomial escala con el número de ensayos: si se duplican los lanzamientos, se duplica el número esperado de éxitos. Esa proporcionalidad es la que hace útil el modelo."
          }
        },
        {
          "id": "B6-L2-E2",
          "type": "mcq",
          "prompt": {
            "es": "X~B(10,0.5): Var(X).",
            "en": "X~B(10,0.5): Var(X)."
          },
          "answer": 2,
          "tol": 0.001,
          "hint": {
            "es": "Multiplica n por p y por uno menos p."
          },
          "solution": {
            "es": "La varianza es 10 por 0,5 por 0,5, es decir, 2,5. Su raíz, la desviación, es aproximadamente 1,58."
          },
          "xp": 10,
          "choices": [
            {
              "es": "1.5",
              "en": "1.5"
            },
            {
              "es": "3.5",
              "en": "3.5"
            },
            {
              "es": "2.5",
              "en": "2.5"
            },
            {
              "es": "5",
              "en": "5"
            }
          ],
          "explain": {
            "es": "Si respondiste 5, has dado la media. La varianza de la binomial alcanza su máximo con p igual a 0,5 y disminuye hacia los extremos. Esa dependencia explica por qué una proporción cercana a cero tiene menos variabilidad. Su raíz cuadrada, la desviación, se mide en número de éxitos."
          }
        },
        {
          "id": "B6-L2-E3",
          "type": "short",
          "prompt": {
            "es": "La binomial requiere:",
            "en": "Binomial requires:"
          },
          "hint": {
            "es": "Cada ensayo debe repetirse en las mismas condiciones."
          },
          "solution": {
            "es": "La binomial requiere ensayos independientes con probabilidad constante de éxito. Si la probabilidad cambia entre ensayos o hay dependencia, el modelo no corresponde."
          },
          "xp": 10,
          "answers": [
            "ensayos independientes con p constante",
            "independientes con p constante",
            "independencia y p constante"
          ],
          "explain": {
            "es": "Si respondiste que solo requiere un número fijo de ensayos, falta la condición esencial. La independencia y la constancia de p son las que permiten multiplicar probabilidades. Cuando se extrae sin reemplazo, la probabilidad cambia y el modelo correcto es la hipergeométrica."
          }
        }
      ]
    },
    {
      "id": "B6-L3",
      "slug": "poisson",
      "minutes": 11,
      "title": {
        "es": "Distribucion de Poisson",
        "en": "Poisson distribution"
      },
      "hook": {
        "es": "Cuantos clientes llegan por hora? Poisson cuenta eventos en un intervalo.",
        "en": "How many customers arrive per hour? Poisson counts events in an interval."
      },
      "theory": {
        "es": "Poisson X ~ Pois(lambda): numero de eventos en un intervalo, si los eventos son raros e independientes.\n\nP(X=k) = lambda^k e^{-lambda} / k!\n\nE(X)=lambda, Var(X)=lambda.\n\nAproximacion a la binomial: si n grande y p pequeño, B(n,p) approx Pois(np).",
        "en": "Poisson X ~ Pois(lambda): number of events in an interval, if events are rare and independent.\n\nP(X=k) = lambda^k e^{-lambda} / k!\n\nE(X)=lambda, Var(X)=lambda.\n\nBinomial approximation: if n large and p small, B(n,p) approx Pois(np)."
      },
      "formulas": [
        {
          "latex": "$P(X=k)=\\frac{\\lambda^k e^{-\\lambda}}{k!}$",
          "name": {
            "es": "Poisson",
            "en": "Poisson"
          }
        },
        {
          "latex": "$E(X)=\\text{Var}(X)=\\lambda$",
          "name": {
            "es": "Media y varianza",
            "en": "Mean and variance"
          }
        }
      ],
      "example": {
        "es": "Llegadas a un cajero: lambda=4 por hora. P(X=0) = e^{-4} = 0.0183. P(X=4) = 0.195.",
        "en": "Arrivals at ATM: lambda=4 per hour. P(X=0) = e^{-4} = 0.0183. P(X=4) = 0.195."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "E(X) para Poisson(lambda):",
            "en": "E(X) for Poisson(lambda):"
          },
          "answer": 0,
          "hint": {
            "es": "lambda.",
            "en": "lambda."
          },
          "solution": {
            "es": "lambda.",
            "en": "lambda."
          },
          "choices": [
            {
              "es": "lambda",
              "en": "lambda"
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
          "es": "Error comun: usar Poisson para eventos frecuentes o dependientes.",
          "en": "Common mistake: using Poisson for frequent or dependent events."
        }
      ],
      "exercises": [
        {
          "id": "B6-L3-E1",
          "type": "mcq",
          "prompt": {
            "es": "lambda=3: E(X).",
            "en": "lambda=3: E(X)."
          },
          "answer": 1,
          "tol": 0.001,
          "hint": {
            "es": "En Poisson, la media es el parámetro de tasa."
          },
          "solution": {
            "es": "La esperanza es 3, igual a lambda. El parámetro representa la tasa media de eventos por unidad de exposición."
          },
          "xp": 10,
          "choices": [
            {
              "es": "6",
              "en": "6"
            },
            {
              "es": "3",
              "en": "3"
            },
            {
              "es": "2",
              "en": "2"
            },
            {
              "es": "4",
              "en": "4"
            }
          ],
          "explain": {
            "es": "Si respondiste 1/3, has confundido con la exponencial. En Poisson, lambda es directamente la media de eventos; en la exponencial, lambda es una tasa cuyo inverso es la media de tiempo. Confundir ambos modelos es frecuente porque comparten letra. Cambiar la unidad de exposición cambia lambda, pero no el modelo."
          }
        },
        {
          "id": "B6-L3-E2",
          "type": "mcq",
          "prompt": {
            "es": "lambda=3: Var(X).",
            "en": "lambda=3: Var(X)."
          },
          "answer": 1,
          "tol": 0.001,
          "hint": {
            "es": "En Poisson, media y varianza coinciden."
          },
          "solution": {
            "es": "La varianza es 3, igual a la media. Esa igualdad es una propiedad característica del modelo de Poisson."
          },
          "xp": 10,
          "choices": [
            {
              "es": "4",
              "en": "4"
            },
            {
              "es": "3",
              "en": "3"
            },
            {
              "es": "6",
              "en": "6"
            },
            {
              "es": "2",
              "en": "2"
            }
          ],
          "explain": {
            "es": "Si respondiste 9, has elevado la media al cuadrado. En Poisson no se aplica la relación de otras distribuciones: media y varianza son el mismo número. Esa propiedad permite comprobar si un conjunto de recuentos se ajusta al modelo. Si en los datos la varianza supera mucho la media, el modelo de Poisson no encaja."
          }
        },
        {
          "id": "B6-L3-E3",
          "type": "mcq",
          "prompt": {
            "es": "P(X=0) si lambda=2: e^{-2}.",
            "en": "P(X=0) if lambda=2: e^{-2}."
          },
          "answer": 2,
          "tol": 0.001,
          "hint": {
            "es": "Aplica la fórmula de Poisson para cero eventos."
          },
          "solution": {
            "es": "La probabilidad de cero eventos con lambda igual a 2 es e elevado a menos 2, aproximadamente 0,1353. Es decir, un 13,5 %."
          },
          "xp": 10,
          "choices": [
            {
              "es": "1.1353",
              "en": "1.1353"
            },
            {
              "es": "-0.8647",
              "en": "-0.8647"
            },
            {
              "es": "0.1353",
              "en": "0.1353"
            },
            {
              "es": "0.2706",
              "en": "0.2706"
            }
          ],
          "explain": {
            "es": "Si respondiste 0, has supuesto que cero eventos es imposible. En Poisson, la probabilidad de cero es positiva y decrece a medida que aumenta lambda. Ese valor es la base para calcular la probabilidad de al menos un evento, que es su complemento."
          }
        }
      ]
    },
    {
      "id": "B6-L4",
      "slug": "hipergeometrica",
      "minutes": 11,
      "title": {
        "es": "Distribucion Hipergeometrica",
        "en": "Hypergeometric distribution"
      },
      "hook": {
        "es": "Sacar cartas sin reemplazo: la probabilidad cambia con cada carta. La hipergeometrica lo modela.",
        "en": "Drawing cards without replacement: probability changes with each card. Hypergeometric models it."
      },
      "theory": {
        "es": "Hipergeometrica: numero de exitos en n extracciones sin reemplazo de una poblacion de N con K exitos.\n\nP(X=k) = C(K,k) C(N-K, n-k) / C(N,n)\n\nE(X) = n K / N.\nA diferencia de la binomial, las extracciones son dependientes.",
        "en": "Hypergeometric: number of successes in n draws without replacement from population of N with K successes.\n\nP(X=k) = C(K,k) C(N-K, n-k) / C(N,n)\n\nE(X) = n K / N.\nUnlike binomial, draws are dependent."
      },
      "formulas": [
        {
          "latex": "$P(X=k)=\\frac{\\binom{K}{k}\\binom{N-K}{n-k}}{\\binom{N}{n}}$",
          "name": {
            "es": "Hipergeometrica",
            "en": "Hypergeometric"
          }
        }
      ],
      "example": {
        "es": "Baraja de 52, 4 ases. Robo 5 cartas. X = n de ases. N=52, K=4, n=5.",
        "en": "52-card deck, 4 aces. Draw 5 cards. X = number of aces. N=52, K=4, n=5."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "La hipergeometrica modela extracciones...",
            "en": "Hypergeometric models draws..."
          },
          "answer": 0,
          "hint": {
            "es": "Sin reemplazo.",
            "en": "Without replacement."
          },
          "solution": {
            "es": "Sin reemplazo.",
            "en": "Without replacement."
          },
          "choices": [
            {
              "es": "sin reemplazo",
              "en": "sin reemplazo"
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
          "es": "Error comun: usar binomial para muestreo sin reemplazo.",
          "en": "Common mistake: using binomial for sampling without replacement."
        }
      ],
      "exercises": [
        {
          "id": "B6-L4-E1",
          "type": "short",
          "prompt": {
            "es": "La hipergeometrica modela extracciones:",
            "en": "Hypergeometric models draws:"
          },
          "hint": {
            "es": "Al sacar una bola, la composición de la urna cambia."
          },
          "solution": {
            "es": "La hipergeométrica modela extracciones sin reemplazo, donde la probabilidad de éxito cambia tras cada extracción. Es el modelo adecuado cuando la población es finita y no se devuelve lo extraído."
          },
          "xp": 10,
          "answers": [
            "sin reemplazo",
            "extracciones sin reemplazo",
            "sin reposicion"
          ],
          "explain": {
            "es": "Si respondiste «con reemplazo», has descrito la binomial. La diferencia está en la dependencia: sin reemplazo, cada extracción modifica la composición y las probabilidades dejan de ser constantes. Con poblaciones grandes la diferencia es pequeña, pero con urnas pequeñas es decisiva."
          }
        },
        {
          "id": "B6-L4-E2",
          "type": "short",
          "prompt": {
            "es": "La diferencia entre binomial e hipergeometrica es:",
            "en": "Difference between binomial and hypergeometric is:"
          },
          "hint": {
            "es": "Es lo que mantiene o cambia la probabilidad de éxito."
          },
          "solution": {
            "es": "La diferencia entre binomial e hipergeométrica es el reemplazo: con reemplazo las extracciones son independientes y la probabilidad se mantiene; sin reemplazo, la población cambia y las extracciones son dependientes."
          },
          "xp": 10,
          "answers": [
            "el reemplazo",
            "reemplazo",
            "con o sin reemplazo"
          ],
          "explain": {
            "es": "Si respondiste «la media», has buscado una diferencia de resultado en lugar de una de diseño. La media cambia como consecuencia, pero la causa está en el procedimiento de extracción. Identificar la causa permite elegir el modelo antes de calcular."
          }
        },
        {
          "id": "B6-L4-E3",
          "type": "mcq",
          "prompt": {
            "es": "En la hipergeometrica las extracciones son dependientes.",
            "en": "In hypergeometric draws are dependent."
          },
          "answer": 0,
          "hint": {
            "es": "Al no devolver la bola, la composición cambia."
          },
          "solution": {
            "es": "Verdadero: en la hipergeométrica las extracciones son dependientes, porque cada extracción modifica la composición de la población y, con ella, la probabilidad de la siguiente."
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
            "es": "Si respondiste «falso», conviene imaginar una urna con tres bolas rojas y dos azules: la probabilidad de roja en la segunda extracción depende de lo que salió en la primera. Esa dependencia es la que distingue el modelo hipergeométrico del binomial."
          }
        }
      ]
    }
  ]
};
