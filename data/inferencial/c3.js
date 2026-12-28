export default {
  "id": "C3",
  "slug": "pruebas-de-hipotesis",
  "title": {
    "es": "C3 - Pruebas de hipotesis",
    "en": "C3 - Hypothesis testing"
  },
  "summary": {
    "es": "H0/H1, p-valor, alpha, errores tipo I/II y potencia.",
    "en": "H0/H1, p-value, alpha, type I/II errors and power."
  },
  "lessons": [
    {
      "id": "C3-L1",
      "slug": "hipotesis-nula-alternativa",
      "minutes": 10,
      "title": {
        "es": "H0 y H1",
        "en": "H0 and H1"
      },
      "hook": {
        "es": "Toda prueba de hipotesis es un juicio: H0 es inocente hasta que se demuestre lo contrario, H1 es culpable.",
        "en": "Every hypothesis test is a trial: H0 is innocent until proven guilty, H1 is guilty."
      },
      "theory": {
        "es": "Hipotesis nula H0: la afirmacion por defecto (no hay efecto, no hay diferencia).\nHipotesis alternativa H1: lo que queremos probar.\n\nTipos de prueba:\n- Bilateral: H1: mu != mu0.\n- Unilateral derecha: H1: mu > mu0.\n- Unilateral izquierda: H1: mu < mu0.\n\nSe elige antes de ver los datos. H0 siempre contiene la igualdad.",
        "en": "Null hypothesis H0: the default claim (no effect, no difference).\nAlternative hypothesis H1: what we want to prove.\n\nTest types:\n- Two-tailed: H1: mu != mu0.\n- Right-tailed: H1: mu > mu0.\n- Left-tailed: H1: mu < mu0.\n\nChosen before seeing data. H0 always contains equality."
      },
      "formulas": [
        {
          "latex": "$H_0: \\mu = \\mu_0$ vs $H_1: \\mu \\neq / > / < \\mu_0$",
          "name": {
            "es": "Hipotesis",
            "en": "Hypotheses"
          }
        }
      ],
      "example": {
        "es": "Un nuevo farmaco reduce la presion? H0: mu = mu0 (no reduce). H1: mu < mu0 (reduce). Unilateral izquierda.",
        "en": "Does a new drug reduce blood pressure? H0: mu = mu0 (does not reduce). H1: mu < mu0 (reduces). Left-tailed."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "H0 siempre contiene...",
            "en": "H0 always contains..."
          },
          "answer": 0,
          "hint": {
            "es": "Igualdad.",
            "en": "Equality."
          },
          "solution": {
            "es": "La igualdad.",
            "en": "Equality."
          },
          "choices": [
            {
              "es": "igualdad",
              "en": "igualdad"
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
          "es": "Error comun: elegir la hipotesis despues de ver los datos (p-hacking).",
          "en": "Common mistake: choosing hypothesis after seeing data (p-hacking)."
        }
      ],
      "exercises": [
        {
          "id": "C3-L1-E1",
          "type": "short",
          "prompt": {
            "es": "H0 siempre contiene:",
            "en": "H0 always contains:"
          },
          "hint": {
            "es": "Es el punto de referencia que permite calcular la distribución."
          },
          "solution": {
            "es": "La hipótesis nula siempre contiene una igualdad, como mu igual a 10 o pi igual a 0,5. Sin un valor concreto no se puede calcular la probabilidad de los datos bajo esa hipótesis."
          },
          "xp": 10,
          "answers": [
            "igualdad",
            "la igualdad"
          ],
          "explain": {
            "es": "Si respondiste «desigualdad», has confundido la nula con la alternativa. La nula se plantea como igualdad porque el cálculo del valor p necesita un valor de referencia. En un contraste unilateral, la nula se escribe como menor o igual, pero se evalúa en el punto de igualdad."
          }
        },
        {
          "id": "C3-L1-E2",
          "type": "short",
          "prompt": {
            "es": "Si queremos probar diferente de, la prueba es:",
            "en": "If we want to prove different from, the test is:"
          },
          "hint": {
            "es": "Interesan las dos direcciones del efecto."
          },
          "solution": {
            "es": "Si se quiere probar que el parámetro es distinto, el contraste es bilateral, porque la alternativa incluye valores mayores y menores. Ese contraste reparte el nivel de significación entre las dos colas."
          },
          "xp": 10,
          "answers": [
            "bilateral",
            "de dos colas",
            "a dos colas"
          ],
          "explain": {
            "es": "Si respondiste «unilateral derecha», has descartado la posibilidad de un efecto en la dirección contraria. Unilateral solo se justifica si esa dirección no aporta información y se decidió antes de ver los datos. Cambiar de bilateral a unilateral tras observar el resultado duplica la evidencia de forma artificial."
          }
        },
        {
          "id": "C3-L1-E3",
          "type": "mcq",
          "prompt": {
            "es": "Las hipotesis se eligen antes de ver los datos.",
            "en": "Hypotheses are chosen before seeing data."
          },
          "answer": 0,
          "hint": {
            "es": "Elegirlas después convierte el contraste en una búsqueda."
          },
          "solution": {
            "es": "Verdadero: las hipótesis se eligen antes de ver los datos, para que el valor p conserve su significado. Formularlas después de observar el resultado invalida la interpretación."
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
            "es": "Si respondiste «falso», conviene pensar en el efecto: si se elige la dirección tras ver los datos, el contraste deja de ser una prueba y se convierte en una descripción disfrazada. El preregistro y el plan de análisis existen precisamente para fijar la pregunta antes de mirar."
          }
        }
      ]
    },
    {
      "id": "C3-L2",
      "slug": "p-valor",
      "minutes": 11,
      "title": {
        "es": "El p-valor",
        "en": "The p-value"
      },
      "hook": {
        "es": "El p-valor no es la probabilidad de que H0 sea cierta. Es la probabilidad de ver datos tan extremos como los observados, si H0 fuera cierta.",
        "en": "The p-value is not the probability H0 is true. It is the probability of seeing data as extreme as observed, if H0 were true."
      },
      "theory": {
        "es": "p-valor: probabilidad de obtener un resultado tan extremo o mas que el observado, asumiendo que H0 es cierta.\n\nRegla de decision: si p <= alpha, rechaza H0. Si p > alpha, no rechaces H0.\n\nLo que el p-valor NO es:\n- No es P(H0 cierta).\n- No es la probabilidad de que el resultado sea por azar.\n- No mide el tamaño del efecto.",
        "en": "p-value: probability of getting a result as extreme or more than observed, assuming H0 is true.\n\nDecision rule: if p <= alpha, reject H0. If p > alpha, do not reject H0.\n\nWhat the p-value is NOT:\n- Not P(H0 true).\n- Not the probability the result is by chance.\n- Does not measure effect size."
      },
      "formulas": [
        {
          "latex": "$p \\le \\alpha \\Rightarrow$ rechazar $H_0$",
          "name": {
            "es": "Regla de decision",
            "en": "Decision rule"
          }
        }
      ],
      "example": {
        "es": "Si p = 0.03 y alpha = 0.05, rechazas H0. Si p = 0.20, no rechazas.",
        "en": "If p = 0.03 and alpha = 0.05, reject H0. If p = 0.20, do not reject."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Si p <= alpha, se...",
            "en": "If p <= alpha, you..."
          },
          "answer": 0,
          "hint": {
            "es": "Rechaza H0.",
            "en": "Reject H0."
          },
          "solution": {
            "es": "Rechaza H0.",
            "en": "Reject H0."
          },
          "choices": [
            {
              "es": "rechaza H0",
              "en": "rechaza H0"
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
          "es": "Error comun: decir que la probabilidad de que H0 sea cierta es p.",
          "en": "Common mistake: saying the probability H0 is true is p."
        }
      ],
      "exercises": [
        {
          "id": "C3-L2-E1",
          "type": "mcq",
          "prompt": {
            "es": "Si p=0.03 y alpha=0.05:",
            "en": "If p=0.03 and alpha=0.05:"
          },
          "choices": [
            {
              "es": "No rechazar H0",
              "en": "Do not reject H0"
            },
            {
              "es": "Rechazar H0",
              "en": "Reject H0"
            }
          ],
          "answer": 1,
          "hint": {
            "es": "Compara el valor p con el nivel fijado."
          },
          "solution": {
            "es": "Con p igual a 0,03 y alfa 0,05 se rechaza la hipótesis nula, porque el valor p es menor que el nivel. El resultado se declara estadísticamente significativo."
          },
          "xp": 10,
          "explain": {
            "es": "Si respondiste «no rechazar», has invertido la comparación. La regla es rechazar cuando el valor p es pequeño, no cuando es grande. Aun así, rechazar no dice que la hipótesis alternativa sea cierta: dice que los datos son poco compatibles con la nula."
          }
        },
        {
          "id": "C3-L2-E2",
          "type": "mcq",
          "prompt": {
            "es": "Si p=0.20 y alpha=0.05:",
            "en": "If p=0.20 and alpha=0.05:"
          },
          "choices": [
            {
              "es": "Rechazar H0",
              "en": "Reject H0"
            },
            {
              "es": "No rechazar H0",
              "en": "Do not reject H0"
            }
          ],
          "answer": 1,
          "hint": {
            "es": "Un valor p alto indica compatibilidad con la nula."
          },
          "solution": {
            "es": "Con p igual a 0,20 y alfa 0,05 no se rechaza la hipótesis nula, porque el valor p supera el nivel. Eso no demuestra que la nula sea cierta: solo indica que no hay evidencia suficiente contra ella."
          },
          "xp": 10,
          "explain": {
            "es": "Si respondiste «rechazar», has aplicado la regla al revés. Un valor p alto significa que el resultado observado es frecuente bajo la nula, no que la nula esté demostrada. La diferencia entre «no rechazar» y «aceptar» es una de las distinciones más importantes del contraste."
          }
        },
        {
          "id": "C3-L2-E3",
          "type": "mcq",
          "prompt": {
            "es": "El p-valor es P(H0 cierta).",
            "en": "The p-value is P(H0 true)."
          },
          "answer": 1,
          "hint": {
            "es": "Es la probabilidad de los datos bajo la nula, no al contrario."
          },
          "solution": {
            "es": "Falso: el valor p no es la probabilidad de que la hipótesis nula sea cierta, sino la probabilidad de observar un resultado tan o más extremo si la nula fuera cierta. La dirección de la condicional importa."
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
            "es": "Si respondiste «verdadero», has invertido la condicional. El valor p se calcula suponiendo la nula y mirando los datos; no al revés. Para obtener la probabilidad de la hipótesis haría falta una probabilidad previa, que el contraste frecuentista no incluye."
          }
        }
      ]
    },
    {
      "id": "C3-L3",
      "slug": "errores-tipo-i-ii",
      "minutes": 11,
      "title": {
        "es": "Errores tipo I y II",
        "en": "Type I and II errors"
      },
      "hook": {
        "es": "En un test hay dos formas de equivocarse: condenar a un inocente (tipo I) o absolver a un culpable (tipo II).",
        "en": "In a test there are two ways to be wrong: convicting an innocent (type I) or acquitting a guilty (type II)."
      },
      "theory": {
        "es": "Error tipo I (alpha): rechazar H0 cuando es cierta (falso positivo). Probabilidad = alpha.\nError tipo II (beta): no rechazar H0 cuando es falsa (falso negativo). Probabilidad = beta.\nPotencia (1-beta): probabilidad de detectar un efecto cuando existe.\n\nCompromiso: reducir alpha aumenta beta. Para reducir ambos, aumenta n.",
        "en": "Type I error (alpha): rejecting H0 when true (false positive). Probability = alpha.\nType II error (beta): failing to reject H0 when false (false negative). Probability = beta.\nPower (1-beta): probability of detecting an effect when it exists.\n\nTrade-off: reducing alpha increases beta. To reduce both, increase n."
      },
      "formulas": [
        {
          "latex": "$\\alpha = P(\\text{rechazar } H_0 \\mid H_0 \\text{ cierta})$",
          "name": {
            "es": "Error tipo I",
            "en": "Type I error"
          }
        }
      ],
      "example": {
        "es": "Test de embarazo: falso positivo (tipo I) = decir embarazada a quien no lo esta. Falso negativo (tipo II) = decir no embarazada a quien si lo esta.",
        "en": "Pregnancy test: false positive (type I) = saying pregnant to someone who is not. False negative (type II) = saying not pregnant to someone who is."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Error tipo I es...",
            "en": "Type I error is..."
          },
          "answer": 0,
          "hint": {
            "es": "Falso positivo.",
            "en": "False positive."
          },
          "solution": {
            "es": "Falso positivo.",
            "en": "False positive."
          },
          "choices": [
            {
              "es": "falso positivo",
              "en": "falso positivo"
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
          "es": "Error comun: pensar que alpha=0.05 significa 5% de probabilidad de error.",
          "en": "Common mistake: thinking alpha=0.05 means 5% probability of error."
        }
      ],
      "exercises": [
        {
          "id": "C3-L3-E1",
          "type": "short",
          "prompt": {
            "es": "Error tipo I es:",
            "en": "Type I error is:"
          },
          "hint": {
            "es": "Se rechaza algo que era cierto."
          },
          "solution": {
            "es": "El error de tipo I es el falso positivo: rechazar la hipótesis nula cuando en realidad es cierta. Su probabilidad es alfa, el nivel de significación."
          },
          "xp": 10,
          "answers": [
            "falso positivo",
            "positivo falso"
          ],
          "explain": {
            "es": "Si respondiste «falso negativo», has confundido los dos errores. El tipo I declara un efecto que no existe; el tipo II no detecta uno que sí existe. La regla mnemotécnica del juicio ayuda: condenar a un inocente es tipo I, absolver a un culpable es tipo II."
          }
        },
        {
          "id": "C3-L3-E2",
          "type": "short",
          "prompt": {
            "es": "Error tipo II es:",
            "en": "Type II error is:"
          },
          "hint": {
            "es": "No se detecta un efecto que existe."
          },
          "solution": {
            "es": "El error de tipo II es el falso negativo: no rechazar la hipótesis nula cuando en realidad es falsa. Su probabilidad es beta, y la potencia es su complemento."
          },
          "xp": 10,
          "answers": [
            "falso negativo",
            "negativo falso"
          ],
          "explain": {
            "es": "Si respondiste «falso positivo», has invertido la clasificación. El tipo II describe la ceguera de la prueba ante un efecto real, y depende del tamaño de muestra y del efecto verdadero. Un estudio con poca potencia comete este error con frecuencia sin saberlo."
          }
        },
        {
          "id": "C3-L3-E3",
          "type": "short",
          "prompt": {
            "es": "La potencia es:",
            "en": "Power is:"
          },
          "hint": {
            "es": "Es la probabilidad de detectar un efecto cuando existe."
          },
          "solution": {
            "es": "La potencia es 1 menos beta: la probabilidad de rechazar la nula cuando es falsa, es decir, de detectar un efecto real. Depende del tamaño del efecto, del tamaño de muestra y del nivel alfa."
          },
          "xp": 10,
          "answers": [
            "1-beta",
            "uno menos beta"
          ],
          "explain": {
            "es": "Si respondiste alfa, has nombrado la probabilidad del error contrario. Alfa controla los falsos positivos; la potencia controla los verdaderos positivos. Confundirlas lleva a exigir más rigor bajando alfa sin aumentar la muestra, lo que reduce la capacidad de detectar efectos reales."
          }
        }
      ]
    }
  ]
};
