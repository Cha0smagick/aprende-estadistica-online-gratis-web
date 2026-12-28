export default {
  "id": "B4",
  "slug": "teorema-de-bayes",
  "title": {
    "es": "B4 - Teorema de Bayes",
    "en": "B4 - Bayes theorem"
  },
  "summary": {
    "es": "Bayes, prior/posterior, tests medicos y falacia del fiscal.",
    "en": "Bayes, prior/posterior, medical tests and prosecutor's fallacy."
  },
  "lessons": [
    {
      "id": "B4-L1",
      "slug": "teorema-de-bayes",
      "minutes": 12,
      "title": {
        "es": "Teorema de Bayes",
        "en": "Bayes theorem"
      },
      "hook": {
        "es": "Bayes es la regla para actualizar creencias con evidencia.",
        "en": "Bayes is the rule for updating beliefs with evidence."
      },
      "theory": {
        "es": "Teorema de Bayes:\nP(A|B) = P(B|A) P(A) / P(B)\n\nDonde P(B) = sum_i P(B|A_i) P(A_i).\n\nEl posterior es proporcional al prior x verosimilitud, normalizado por P(B).",
        "en": "Bayes theorem:\nP(A|B) = P(B|A) P(A) / P(B)\n\nWhere P(B) = sum_i P(B|A_i) P(A_i).\n\nThe posterior is proportional to prior x likelihood, normalized by P(B)."
      },
      "formulas": [
        {
          "latex": "$P(A\\mid B)=\\frac{P(B\\mid A)P(A)}{P(B)}$",
          "name": {
            "es": "Teorema de Bayes",
            "en": "Bayes theorem"
          }
        }
      ],
      "example": {
        "es": "Test de enfermedad rara (prevalencia 1%). Sensibilidad 99%, especificidad 99%. Si das positivo, P(enfermo|pos) = 0.5 (50%).",
        "en": "Test for rare disease (prevalence 1%). Sensitivity 99%, specificity 99%. If positive, P(sick|pos) = 0.5 (50%)."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Bayes: P(A|B) = P(B|A)P(A) /",
            "en": "Bayes: P(A|B) = P(B|A)P(A) /"
          },
          "answer": 0,
          "hint": {
            "es": "P(B).",
            "en": "P(B)."
          },
          "solution": {
            "es": "P(B).",
            "en": "P(B)."
          },
          "choices": [
            {
              "es": "P(B)",
              "en": "P(B)"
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
          "es": "Error comun: pensar que un test con 99% de precision da 99% de probabilidad de enfermedad. Sin la prevalencia, la respuesta es muy distinta.",
          "en": "Common mistake: thinking a 99%-accurate test gives 99% disease probability. Without prevalence, answer is very different."
        }
      ],
      "exercises": [
        {
          "id": "B4-L1-E1",
          "type": "mcq",
          "prompt": {
            "es": "P(A|B) si P(B|A)=0.8, P(A)=0.3, P(B)=0.4.",
            "en": "P(A|B) if P(B|A)=0.8, P(A)=0.3, P(B)=0.4."
          },
          "answer": 1,
          "tol": 0.001,
          "hint": {
            "es": "Aplica Bayes: verosimilitud por prior, dividido por la probabilidad del dato."
          },
          "solution": {
            "es": "0,8 por 0,3 es 0,24, y dividido entre 0,4 da 0,6. La probabilidad posterior de A dado B es 0,6."
          },
          "xp": 10,
          "choices": [
            {
              "es": "1.6",
              "en": "1.6"
            },
            {
              "es": "0.6",
              "en": "0.6"
            },
            {
              "es": "1.2",
              "en": "1.2"
            },
            {
              "es": "-0.4",
              "en": "-0.4"
            }
          ],
          "explain": {
            "es": "Si respondiste 0,24, has calculado la intersección y olvidado dividir. El teorema de Bayes normaliza por la probabilidad del dato observado, porque esa es la evidencia que se conoce. Sin esa división, el resultado no es una probabilidad condicionada. La división es la que convierte la intersección en probabilidad condicionada."
          }
        },
        {
          "id": "B4-L1-E2",
          "type": "mcq",
          "prompt": {
            "es": "Bayes actualiza la creencia con evidencia.",
            "en": "Bayes updates belief with evidence."
          },
          "answer": 0,
          "hint": {
            "es": "El prior se actualiza con la verosimilitud de los datos."
          },
          "solution": {
            "es": "Verdadero: Bayes actualiza la creencia inicial con la evidencia observada y produce una creencia posterior. Cada dato nuevo vuelve a actualizar el resultado anterior."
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
            "es": "Si respondiste «falso», conviene recordar la estructura: prior, verosimilitud y posterior. La evidencia no sustituye la creencia previa, la modifica en proporción a cuán compatible es con cada hipótesis. Esa actualización repetida es lo que hace útil el enfoque en series de datos."
          }
        },
        {
          "id": "B4-L1-E3",
          "type": "short",
          "prompt": {
            "es": "El prior representa:",
            "en": "The prior represents:"
          },
          "hint": {
            "es": "Es lo que se sabe antes de observar los datos."
          },
          "solution": {
            "es": "El prior representa la creencia antes de observar los datos, resumida como una distribución de probabilidad. El posterior es la creencia actualizada tras incorporar la evidencia."
          },
          "xp": 10,
          "answers": [
            "la creencia antes",
            "antes",
            "la creencia previa",
            "creencia previa"
          ],
          "explain": {
            "es": "Si respondiste «la creencia después», has descrito el posterior. La distinción entre ambos es el eje del enfoque bayesiano: el prior es el punto de partida y el posterior el resultado. Confundirlos invierte por completo la interpretación del análisis. Elegir un prior justificado es la decisión más discutida del enfoque."
          }
        }
      ]
    },
    {
      "id": "B4-L2",
      "slug": "tests-medicos",
      "minutes": 11,
      "title": {
        "es": "Tests medicos y falsos positivos",
        "en": "Medical tests and false positives"
      },
      "hook": {
        "es": "Un test 99% preciso puede estar equivocado la mayoria de las veces. Todo depende de la prevalencia.",
        "en": "A 99%-accurate test can be wrong most of the time. It all depends on prevalence."
      },
      "theory": {
        "es": "Sensibilidad: P(pos|enf) (verdaderos positivos).\nEspecificidad: P(neg|sano) (verdaderos negativos).\nVPP: P(enf|pos).\n\nEl VPP depende de la prevalencia. Con enfermedad rara, incluso con test bueno, la mayoria de positivos son falsos positivos.",
        "en": "Sensitivity: P(pos|sick) (true positives).\nSpecificity: P(neg|healthy) (true negatives).\nPPV: P(sick|pos).\n\nPPV depends on prevalence. With rare disease, even with a good test, most positives are false positives."
      },
      "formulas": [
        {
          "latex": "$VPP = \\frac{sens \\cdot prev}{sens \\cdot prev + (1-esp)(1-prev)}$",
          "name": {
            "es": "VPP",
            "en": "PPV"
          }
        }
      ],
      "example": {
        "es": "Mamografia: sensibilidad 90%, especificidad 90%, prevalencia 1%. VPP = 8.3%. De 100 positivos, solo 8 tienen cancer.",
        "en": "Mammogram: sensitivity 90%, specificity 90%, prevalence 1%. PPV = 8.3%. Of 100 positives, only 8 have cancer."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Sensibilidad es P(pos | ...).",
            "en": "Sensitivity is P(pos | ...)."
          },
          "answer": 0,
          "hint": {
            "es": "Enfermo.",
            "en": "Sick."
          },
          "solution": {
            "es": "P(pos | enfermo).",
            "en": "P(pos | sick)."
          },
          "choices": [
            {
              "es": "enfermo",
              "en": "enfermo"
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
          "es": "Error comun: interpretar 99% de precision como 99% de probabilidad de enfermedad si positivo.",
          "en": "Common mistake: interpreting 99% accuracy as 99% disease probability if positive."
        }
      ],
      "exercises": [
        {
          "id": "B4-L2-E1",
          "type": "short",
          "prompt": {
            "es": "La sensibilidad es:",
            "en": "Sensitivity is:"
          },
          "hint": {
            "es": "Entre los enfermos, ¿cuántos dan positivo?"
          },
          "solution": {
            "es": "La sensibilidad es la probabilidad de dar positivo entre los enfermos, es decir, la tasa de verdaderos positivos. Mide la capacidad del test para detectar la condición."
          },
          "xp": 10,
          "answers": [
            "p(pos|enf)",
            "p positivo dado enfermo",
            "positivo dado enfermo",
            "sensibilidad"
          ],
          "explain": {
            "es": "Si respondiste la otra opción, has descrito la especificidad. La sensibilidad condiciona sobre la enfermedad y la especificidad sobre la salud; invertir las condicionales es el error más frecuente en la lectura de pruebas diagnósticas. Cada una responde a una pregunta distinta."
          }
        },
        {
          "id": "B4-L2-E2",
          "type": "short",
          "prompt": {
            "es": "La especificidad es:",
            "en": "Specificity is:"
          },
          "hint": {
            "es": "Entre los sanos, ¿cuántos dan negativo?"
          },
          "solution": {
            "es": "La especificidad es la probabilidad de dar negativo entre los sanos, es decir, la tasa de verdaderos negativos. Mide la capacidad del test para descartar la condición."
          },
          "xp": 10,
          "answers": [
            "p(neg|sano)",
            "p negativo dado sano",
            "negativo dado sano",
            "especificidad"
          ],
          "explain": {
            "es": "Si respondiste la sensibilidad, has condicionado sobre los enfermos. La especificidad se calcula sobre los sanos y su complemento es la tasa de falsos positivos. Esa tasa es la que explica por qué un test muy específico puede dar muchos positivos falsos en poblaciones con prevalencia baja."
          }
        },
        {
          "id": "B4-L2-E3",
          "type": "mcq",
          "prompt": {
            "es": "El VPP aumenta con la prevalencia.",
            "en": "PPV increases with prevalence."
          },
          "answer": 0,
          "hint": {
            "es": "Con más enfermos en la población, un positivo es más probablemente verdadero."
          },
          "solution": {
            "es": "Verdadero: el valor predictivo positivo aumenta con la prevalencia, porque hay más casos reales entre los que dan positivo. La sensibilidad y la especificidad no cambian; el VPP sí."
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
            "es": "Si respondiste «falso», conviene ver el mecanismo: con prevalencia baja, la mayoría de los positivos son falsos positivos. Al aumentar la prevalencia, el mismo test encuentra más casos verdaderos y el VPP sube. Por eso los cribados se dirigen a grupos de riesgo."
          }
        }
      ]
    }
  ]
};
