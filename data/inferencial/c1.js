export default {
  "id": "C1",
  "slug": "distribuciones-muestrales",
  "title": {
    "es": "C1 - Distribuciones muestrales",
    "en": "C1 - Sampling distributions"
  },
  "summary": {
    "es": "Estadistico vs parametro, error estandar y TLC.",
    "en": "Statistic vs parameter, standard error and CLT."
  },
  "lessons": [
    {
      "id": "C1-L1",
      "slug": "estadistico-vs-parametro",
      "minutes": 10,
      "title": {
        "es": "Estadistico vs parametro",
        "en": "Statistic vs parameter"
      },
      "hook": {
        "es": "Un parametro describe la poblacion (mu). Un estadistico describe la muestra (xbar). La inferencia conecta ambos.",
        "en": "A parameter describes the population (mu). A statistic describes the sample (xbar). Inference connects both."
      },
      "theory": {
        "es": "Parametro: numero que describe la poblacion (mu, sigma, p). Generalmente desconocido.\nEstadistico: numero calculado a partir de la muestra (xbar, s, phat). Aleatorio.\n\nLa distribucion muestral de un estadistico es la distribucion de sus valores en todas las muestras posibles del mismo tamano.",
        "en": "Parameter: number describing population (mu, sigma, p). Usually unknown.\nStatistic: number computed from sample (xbar, s, phat). Random.\n\nSampling distribution of a statistic is the distribution of its values across all possible samples of same size."
      },
      "formulas": [
        {
          "latex": "$\\mu, \\sigma, p$ (parametros) vs $\\bar x, s, \\hat p$ (estadisticos)",
          "name": {
            "es": "Parametro vs estadistico",
            "en": "Parameter vs statistic"
          }
        }
      ],
      "example": {
        "es": "La altura media de todos los espanoles (mu) es un parametro. La media de 500 espanoles elegidos al azar (xbar) es un estadistico.",
        "en": "Mean height of all Spaniards (mu) is a parameter. Mean of 500 randomly chosen Spaniards (xbar) is a statistic."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "mu es un...",
            "en": "mu is a..."
          },
          "answer": 0,
          "hint": {
            "es": "Parametro.",
            "en": "Parameter."
          },
          "solution": {
            "es": "Parametro (poblacion).",
            "en": "Parameter (population)."
          },
          "choices": [
            {
              "es": "parametro",
              "en": "parametro"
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
          "es": "Error comun: tratar el estadistico como si fuera el parametro.",
          "en": "Common mistake: treating the statistic as if it were the parameter."
        }
      ],
      "exercises": [
        {
          "id": "C1-L1-E1",
          "type": "short",
          "prompt": {
            "es": "mu es:",
            "en": "mu is:"
          },
          "hint": {
            "es": "Describe la población y suele ser desconocido."
          },
          "solution": {
            "es": "Mu es un parámetro: describe la media de la población, es fijo y generalmente desconocido. Se estima con la media muestral y se simboliza con letra griega por convención."
          },
          "xp": 10,
          "answers": [
            "un parametro",
            "parametro"
          ],
          "explain": {
            "es": "Si respondiste «un estadístico», has confundido el valor que se quiere conocer con el que se calcula. El parámetro no cambia al repetir el estudio; el estadístico sí, porque depende de la muestra elegida. La notación griega frente a la latina refleja esa diferencia."
          }
        },
        {
          "id": "C1-L1-E2",
          "type": "short",
          "prompt": {
            "es": "xbar es:",
            "en": "xbar is:"
          },
          "hint": {
            "es": "Se calcula con los datos de la muestra y cambia entre muestras."
          },
          "solution": {
            "es": "x barra es un estadístico: se calcula con los datos de la muestra y varía de una muestra a otra. Su distribución tiene media mu y error estándar sigma entre raíz de n."
          },
          "xp": 10,
          "answers": [
            "un estadistico",
            "estadistico"
          ],
          "explain": {
            "es": "Si respondiste «un parámetro», has invertido los términos. El estadístico es lo que se observa y el parámetro lo que se estima. Esa asimetría es la base de la inferencia: se usa una cantidad conocida y variable para aproximar otra fija y desconocida."
          }
        },
        {
          "id": "C1-L1-E3",
          "type": "mcq",
          "prompt": {
            "es": "El parametro es fijo (no aleatorio).",
            "en": "The parameter is fixed (not random)."
          },
          "answer": 0,
          "hint": {
            "es": "Repetir el estudio no cambia la media real de la población."
          },
          "solution": {
            "es": "Verdadero: el parámetro es fijo, no aleatorio. Su valor no cambia al repetir el estudio; lo que cambia es el estadístico calculado en cada muestra."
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
            "es": "Si respondiste «falso», conviene separar dos fuentes de variación. La población tiene un valor real que no se mueve; las muestras producen estimaciones distintas. Confundir ambos niveles lleva a creer que el parámetro fluctúa, cuando lo que fluctúa es la estimación."
          }
        }
      ]
    },
    {
      "id": "C1-L2",
      "slug": "teorema-central-del-limite",
      "minutes": 12,
      "title": {
        "es": "Teorema Central del Limite (TCL)",
        "en": "Central Limit Theorem (CLT)"
      },
      "hook": {
        "es": "El TCL es la razon por la que la estadistica funciona: aunque los datos no sean normales, la media muestral si lo es (si n es suficiente).",
        "en": "CLT is why statistics works: even if data are not normal, the sample mean is (if n is large enough)."
      },
      "theory": {
        "es": "TCL: si X1, ..., Xn son i.i.d. con media mu y varianza sigma^2, entonces\nXbar ~ N(mu, sigma^2/n)\naproximadamente, para n suficientemente grande (regla practica: n >= 30).\n\nEl TCL vale para cualquier distribucion de los datos.",
        "en": "CLT: if X1, ..., Xn are i.i.d. with mean mu and variance sigma^2, then\nXbar ~ N(mu, sigma^2/n)\napproximately, for sufficiently large n (rule of thumb: n >= 30).\n\nCLT holds for any data distribution."
      },
      "formulas": [
        {
          "latex": "$\\bar X \\sim N(\\mu, \\sigma^2/n)$",
          "name": {
            "es": "TCL",
            "en": "CLT"
          }
        }
      ],
      "example": {
        "es": "Lanzar un dado (uniforme discreta, no normal). La media de 30 dados es aproximadamente normal con media 3.5 y sd 1.71/sqrt(30) = 0.31.",
        "en": "Roll a die (discrete uniform, not normal). Mean of 30 dice is approximately normal with mean 3.5 and sd 1.71/sqrt(30) = 0.31."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "El TCL dice que la media muestral es aproximadamente...",
            "en": "CLT says sample mean is approximately..."
          },
          "answer": 0,
          "hint": {
            "es": "Normal.",
            "en": "Normal."
          },
          "solution": {
            "es": "Normal.",
            "en": "Normal."
          },
          "choices": [
            {
              "es": "normal",
              "en": "normal"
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
          "es": "Error comun: pensar que el TCL requiere datos normales. Al reves: el TCL dice que la media es normal aunque los datos no lo sean.",
          "en": "Common mistake: thinking CLT requires normal data. The opposite: CLT says the mean is normal even if data are not."
        }
      ],
      "exercises": [
        {
          "id": "C1-L2-E1",
          "type": "mcq",
          "prompt": {
            "es": "El TCL requiere que los datos sean normales.",
            "en": "CLT requires data to be normal."
          },
          "answer": 1,
          "hint": {
            "es": "El teorema habla de la distribución de la media, no de la forma de los datos."
          },
          "solution": {
            "es": "Falso: el teorema central del límite no requiere que los datos sean normales, solo que la muestra sea suficientemente grande y las observaciones independientes con varianza finita."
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
            "es": "Si respondiste «verdadero», has confundido el objeto del teorema. Lo que se vuelve aproximadamente normal es la distribución de la media, no la de los datos originales. Esa propiedad es la que permite aplicar fórmulas normales a variables tan poco normales como los ingresos o los tiempos de espera."
          }
        },
        {
          "id": "C1-L2-E2",
          "type": "short",
          "prompt": {
            "es": "Regla practica para el TCL:",
            "en": "Rule of thumb for CLT:"
          },
          "hint": {
            "es": "Es una convención práctica para distribuciones moderadamente asimétricas."
          },
          "solution": {
            "es": "La regla práctica habitual es n mayor o igual que 30, aunque la cifra depende de la asimetría de los datos. Con distribuciones muy sesgadas pueden hacer falta cientos de observaciones."
          },
          "xp": 10,
          "answers": [
            "n >= 30",
            "n mayor o igual que 30",
            "30"
          ],
          "explain": {
            "es": "Si respondiste 5, has generalizado demasiado. La regla de 30 es una orientación para casos moderados, no una ley universal. Lo importante es entender que la aproximación mejora con el tamaño y que la forma de los datos determina cuánto se necesita en cada caso."
          }
        },
        {
          "id": "C1-L2-E3",
          "type": "short",
          "prompt": {
            "es": "El TCL dice que la media muestral es aproximadamente:",
            "en": "CLT says sample mean is approximately:"
          },
          "hint": {
            "es": "Es la forma de la campana, con media mu y error estándar sigma sobre raíz de n."
          },
          "solution": {
            "es": "El teorema central del límite dice que la media muestral es aproximadamente normal, con media igual a mu y desviación igual a sigma dividido entre la raíz de n."
          },
          "xp": 10,
          "answers": [
            "normal",
            "aproximadamente normal"
          ],
          "explain": {
            "es": "Si respondiste «uniforme», has confundido la distribución de los datos con la del estadístico. La media de muchas observaciones se concentra alrededor del valor real y adopta forma de campana, sea cual sea la forma de partida. Ese resultado es la base de los intervalos y los contrastes."
          }
        }
      ]
    },
    {
      "id": "C1-L3",
      "slug": "error-estandar",
      "minutes": 11,
      "title": {
        "es": "Error estandar",
        "en": "Standard error"
      },
      "hook": {
        "es": "El error estandar es la desviacion estandar de la media muestral. Mide cuánto varía xbar de muestra a muestra.",
        "en": "Standard error is the standard deviation of the sample mean. Measures how much xbar varies from sample to sample."
      },
      "theory": {
        "es": "Error estandar de la media: SE = sigma / sqrt(n) (si se conoce sigma) o s / sqrt(n) (si se estima).\n\nA mayor n, menor SE. Para reducir el error a la mitad, necesitas 4 veces mas muestra.\n\nError estandar de una proporcion: SE = sqrt(p(1-p)/n).",
        "en": "Standard error of the mean: SE = sigma / sqrt(n) (if sigma known) or s / sqrt(n) (if estimated).\n\nLarger n gives smaller SE. To halve error, need 4x the sample.\n\nStandard error of a proportion: SE = sqrt(p(1-p)/n)."
      },
      "formulas": [
        {
          "latex": "$SE = \\frac{\\sigma}{\\sqrt{n}}$",
          "name": {
            "es": "Error estandar de la media",
            "en": "Standard error of mean"
          }
        }
      ],
      "example": {
        "es": "sigma=10, n=25: SE = 10/5 = 2. Con n=100: SE = 10/10 = 1.",
        "en": "sigma=10, n=25: SE = 10/5 = 2. With n=100: SE = 10/10 = 1."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "SE = sigma /",
            "en": "SE = sigma /"
          },
          "answer": 0,
          "hint": {
            "es": "sqrt(n).",
            "en": "sqrt(n)."
          },
          "solution": {
            "es": "sqrt(n).",
            "en": "sqrt(n)."
          },
          "choices": [
            {
              "es": "sqrt(n)",
              "en": "sqrt(n)"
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
          "es": "Error comun: confundir desviacion estandar (s) con error estandar (SE).",
          "en": "Common mistake: confusing standard deviation (s) with standard error (SE)."
        }
      ],
      "exercises": [
        {
          "id": "C1-L3-E1",
          "type": "mcq",
          "prompt": {
            "es": "SE: sigma=8, n=16.",
            "en": "SE: sigma=8, n=16."
          },
          "answer": 2,
          "tol": 0.001,
          "hint": {
            "es": "Divide sigma entre la raíz del tamaño."
          },
          "solution": {
            "es": "El error estándar es 8 dividido entre 4, es decir, 2. La raíz de 16 es 4 y el cociente da 2."
          },
          "xp": 10,
          "choices": [
            {
              "es": "3",
              "en": "3"
            },
            {
              "es": "1",
              "en": "1"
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
            "es": "Si respondiste 0,5, has dividido entre 16 en lugar de entre su raíz. El error estándar baja con la raíz del tamaño, no linealmente: para reducirlo a la mitad hay que cuadruplicar la muestra. Esa relación explica el coste creciente de la precisión."
          }
        },
        {
          "id": "C1-L3-E2",
          "type": "mcq",
          "prompt": {
            "es": "SE: sigma=12, n=36.",
            "en": "SE: sigma=12, n=36."
          },
          "answer": 0,
          "tol": 0.001,
          "hint": {
            "es": "La raíz de 36 es 6."
          },
          "solution": {
            "es": "El error estándar es 12 dividido entre 6, es decir, 2. Con 36 observaciones, el error se reduce a la sexta parte de la desviación original."
          },
          "xp": 10,
          "choices": [
            {
              "es": "2",
              "en": "2"
            },
            {
              "es": "3",
              "en": "3"
            },
            {
              "es": "4",
              "en": "4"
            },
            {
              "es": "1",
              "en": "1"
            }
          ],
          "explain": {
            "es": "Si respondiste 0,33, has dividido entre 36. El error estándar usa la raíz del tamaño porque la varianza de la media es sigma al cuadrado entre n. Confundir el divisor cambia el resultado por un factor de seis en este caso."
          }
        },
        {
          "id": "C1-L3-E3",
          "type": "mcq",
          "prompt": {
            "es": "A mayor n, menor error estandar.",
            "en": "Larger n gives smaller standard error."
          },
          "answer": 0,
          "hint": {
            "es": "Más datos implican un promedio más estable."
          },
          "solution": {
            "es": "Verdadero: a mayor n, menor error estándar, porque la media se vuelve más estable al promediar más observaciones. La reducción sigue la raíz del tamaño."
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
            "es": "Si respondiste «falso», conviene recordar la fórmula: el error estándar es sigma entre raíz de n. Al crecer n, el denominador crece y el error baja. Esa mejora es real pero decreciente, y no corrige el sesgo de una muestra mal seleccionada."
          }
        }
      ]
    }
  ]
};
