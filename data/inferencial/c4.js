export default {
  "id": "C4",
  "slug": "pruebas-para-medias",
  "title": {
    "es": "C4 — Pruebas para medias",
    "en": "C4 — Tests for means"
  },
  "summary": {
    "es": "z, t, dos muestras y pareadas.",
    "en": "z, t, two-sample and paired."
  },
  "lessons": [
    {
      "id": "C4-L1",
      "slug": "prueba-z",
      "minutes": 11,
      "title": {
        "es": "Prueba z para la media",
        "en": "z-test for the mean"
      },
      "hook": {
        "es": "Cuando conoces σ y n es grande, la prueba z es la más simple. Es el primer test que se enseña.",
        "en": "When you know σ and n is large, the z-test is the simplest. The first test taught."
      },
      "theory": {
        "es": "**Prueba z** (σ conocida):\n$$z = \\frac{\\bar x - \\mu_0}{\\sigma/\\sqrt{n}}$$\n\nSe compara con el valor crítico $z_{\\alpha}$ (unilateral) o $\\pm z_{\\alpha/2}$ (bilateral). O se calcula el p-valor.\n\nSupuestos: σ conocida, datos normales o n grande (TCL).",
        "en": "**z-test** (σ known):\n$$z = \\frac{\\bar x - \\mu_0}{\\sigma/\\sqrt{n}}$$\n\nCompare with critical value $z_{\\alpha}$ (one-tailed) or $\\pm z_{\\alpha/2}$ (two-tailed). Or compute p-value.\n\nAssumptions: σ known, normal data or large n (CLT)."
      },
      "formulas": [
        {
          "latex": "$z = \\frac{\\bar x - \\mu_0}{\\sigma/\\sqrt{n}}$",
          "name": {
            "es": "Estadístico z",
            "en": "z statistic"
          }
        }
      ],
      "example": {
        "es": "H0: μ=100, σ=10, n=25, x̄=105. z = (105-100)/(10/5) = 5/2 = 2,5. Para α=0,05 bilateral, crítico ±1,96. 2,5 > 1,96 → rechaza H0.",
        "en": "H0: μ=100, σ=10, n=25, x̄=105. z = (105-100)/(10/5) = 5/2 = 2.5. For α=0.05 two-tailed, critical ±1.96. 2.5 > 1.96 → reject H0."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "El estadístico z mide cuántas SE está x̄ de...",
            "en": "The z statistic measures how many SE x̄ is from..."
          },
          "answer": 0,
          "hint": {
            "es": "μ0.",
            "en": "μ0."
          },
          "solution": {
            "es": "μ0 (valor hipotético).",
            "en": "μ0 (hypothesized value)."
          },
          "choices": [
            {
              "es": "μ0",
              "en": "μ0"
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
            "es": "Si σ es desconocida, se usa...",
            "en": "If σ is unknown, use..."
          },
          "answer": 0,
          "hint": {
            "es": "t.",
            "en": "t."
          },
          "solution": {
            "es": "t de Student.",
            "en": "Student's t."
          },
          "choices": [
            {
              "es": "t de Student",
              "en": "t de Student"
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
            "es": "La prueba z requiere σ...",
            "en": "The z-test requires σ..."
          },
          "answer": 0,
          "hint": {
            "es": "Conocida.",
            "en": "Known."
          },
          "solution": {
            "es": "Conocida.",
            "en": "Known."
          },
          "choices": [
            {
              "es": "conocida",
              "en": "conocida"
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
          "es": "**Error común:** usar la prueba z cuando σ es desconocida. Con σ desconocida, usa la t.",
          "en": "**Common mistake:** using z-test when σ is unknown. With unknown σ, use t."
        }
      ],
      "exercises": [
        {
          "id": "C4-L1-E1",
          "type": "mcq",
          "prompt": {
            "es": "z: x̄=105, μ0=100, σ=10, n=25.",
            "en": "z: x̄=105, μ0=100, σ=10, n=25."
          },
          "answer": 1,
          "tol": 0.001,
          "hint": {
            "es": "Resta el valor nulo y divide por el error estándar."
          },
          "solution": {
            "es": "El error estándar es 10 entre 5, es decir, 2; la diferencia es 5, y el cociente da 2,5. El valor está dos desviaciones y media por encima del valor nulo."
          },
          "xp": 10,
          "choices": [
            {
              "es": "3.5",
              "en": "3.5"
            },
            {
              "es": "2.5",
              "en": "2.5"
            },
            {
              "es": "1.5",
              "en": "1.5"
            },
            {
              "es": "5",
              "en": "5"
            }
          ],
          "explain": {
            "es": "Si respondiste 0,5, has dividido por sigma en lugar de por el error estándar. La estandarización usa sigma entre raíz de n, porque la media tiene menos variabilidad que una observación individual. Ese detalle cambia el resultado por un factor de raíz de n."
          }
        },
        {
          "id": "C4-L1-E2",
          "type": "short",
          "prompt": {
            "es": "La prueba z requiere:",
            "en": "z-test requires:"
          },
          "hint": {
            "es": "La prueba z supone que la desviación poblacional no se estima."
          },
          "solution": {
            "es": "La prueba z requiere que la desviación poblacional sea conocida, además de independencia y normalidad o muestra grande. Si sigma se estima con s, la prueba correcta es la t."
          },
          "xp": 10,
          "answers": [
            "s conocida",
            "sigma conocida",
            "desviacion conocida"
          ],
          "explain": {
            "es": "Si respondiste «s desconocida», has invertido la condición. La z se usa cuando no hay que estimar la dispersión, por ejemplo en procesos calibrados. Cuando se estima, aparece una fuente adicional de incertidumbre y la distribución cambia a t. Ese requisito es el que separa el caso didáctico del análisis habitual."
          }
        },
        {
          "id": "C4-L1-E3",
          "type": "mcq",
          "prompt": {
            "es": "Si σ es desconocida, usa la prueba z.",
            "en": "If σ unknown, use z-test."
          },
          "answer": 1,
          "hint": {
            "es": "Estimar la desviación añade incertidumbre."
          },
          "solution": {
            "es": "Falso: si la desviación es desconocida se usa la prueba t, no la z. La t tiene colas más gruesas para compensar la estimación de sigma con los mismos datos."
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
            "es": "Si respondiste «verdadero», has aplicado la prueba del caso ideal a una situación real. Usar z con s produce valores p demasiado pequeños, sobre todo con muestras pequeñas, y aumenta los falsos positivos. La corrección existe porque la incertidumbre se suma."
          }
        },
        {
          "id": "C4-L1-E4",
          "type": "short",
          "prompt": {
            "es": "El estadístico z mide:",
            "en": "z statistic measures:"
          },
          "hint": {
            "es": "Mide la separación en unidades de error estándar."
          },
          "solution": {
            "es": "El estadístico z mide cuántos errores estándar separan la media observada del valor nulo. Su valor absoluto indica la distancia y su signo, la dirección."
          },
          "xp": 10,
          "answers": [
            "cuantas se esta x barra de mu0",
            "cuantas desviaciones estandar",
            "distancia en errores estandar"
          ],
          "explain": {
            "es": "Si respondiste «la media», has descrito la estimación, no la medida de discrepancia. La media tiene unidades del problema; z es adimensional y por eso permite comparar problemas de escalas distintas. Esa normalización es lo que hace posible usar una sola tabla."
          }
        },
        {
          "id": "C4-L1-E5",
          "type": "mcq",
          "prompt": {
            "es": "La prueba z es válida con n grande (TCL) aunque los datos no sean normales.",
            "en": "z-test is valid with large n (CLT) even if data aren't normal."
          },
          "answer": 0,
          "hint": {
            "es": "El teorema central del límite permite la aproximación con muestras grandes."
          },
          "solution": {
            "es": "Verdadero: con n grande, la prueba z es válida aunque los datos no sean normales, porque la media muestral se aproxima a la normal por el teorema central del límite."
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
            "es": "Si respondiste «falso», has exigido normalidad de los datos cuando el supuesto se refiere a la media. Con muestras grandes, la aproximación funciona para distribuciones razonables. El límite aparece con colas muy pesadas o con datos dependientes, donde ninguna tabla salva el análisis."
          }
        }
      ]
    },
    {
      "id": "C4-L2",
      "slug": "prueba-t",
      "minutes": 12,
      "title": {
        "es": "Prueba t para la media",
        "en": "t-test for the mean"
      },
      "hook": {
        "es": "El caso real: σ desconocida. La t de Student es la prueba más usada en la práctica.",
        "en": "The real case: σ unknown. Student's t is the most used test in practice."
      },
      "theory": {
        "es": "**Prueba t** (σ desconocida):\n$$t = \\frac{\\bar x - \\mu_0}{s/\\sqrt{n}}$$\ncon $gl = n-1$ grados de libertad.\n\nSe compara con $t_{\\alpha, gl}$ (unilateral) o $\\pm t_{\\alpha/2, gl}$ (bilateral). O se calcula el p-valor con la distribución t.\n\nSupuestos: datos normales (o n grande) y muestreo aleatorio.",
        "en": "**t-test** (σ unknown):\n$$t = \\frac{\\bar x - \\mu_0}{s/\\sqrt{n}}$$\nwith $df = n-1$ degrees of freedom.\n\nCompare with $t_{\\alpha, df}$ (one-tailed) or $\\pm t_{\\alpha/2, df}$ (two-tailed). Or compute p-value from t distribution.\n\nAssumptions: normal data (or large n) and random sampling."
      },
      "formulas": [
        {
          "latex": "$t = \\frac{\\bar x - \\mu_0}{s/\\sqrt{n}}$",
          "name": {
            "es": "Estadístico t",
            "en": "t statistic"
          }
        },
        {
          "latex": "$gl = n-1$",
          "name": {
            "es": "Grados de libertad",
            "en": "Degrees of freedom"
          }
        }
      ],
      "example": {
        "es": "H0: μ=100, n=10, x̄=105, s=10. t = (105-100)/(10/√10) = 5/3,16 = 1,58. gl=9. Para α=0,05 bilateral, crítico ±2,262. 1,58 < 2,262 → no rechaza H0.",
        "en": "H0: μ=100, n=10, x̄=105, s=10. t = (105-100)/(10/√10) = 5/3.16 = 1.58. df=9. For α=0.05 two-tailed, critical ±2.262. 1.58 < 2.262 → don't reject H0."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Grados de libertad para prueba t de una muestra:",
            "en": "Degrees of freedom for one-sample t:"
          },
          "answer": 0,
          "hint": {
            "es": "n-1.",
            "en": "n-1."
          },
          "solution": {
            "es": "n-1.",
            "en": "n-1."
          },
          "choices": [
            {
              "es": "n-1",
              "en": "n-1"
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
            "es": "Si n es grande, la t se aproxima a...",
            "en": "If n is large, t approximates..."
          },
          "answer": 0,
          "hint": {
            "es": "z.",
            "en": "z."
          },
          "solution": {
            "es": "z (normal).",
            "en": "z (normal)."
          },
          "choices": [
            {
              "es": "z",
              "en": "z"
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
            "es": "La prueba t requiere datos...",
            "en": "The t-test requires data..."
          },
          "answer": 0,
          "hint": {
            "es": "Normales (o n grande).",
            "en": "Normal (or large n)."
          },
          "solution": {
            "es": "Normales (o n grande).",
            "en": "Normal (or large n)."
          },
          "choices": [
            {
              "es": "normales",
              "en": "normales"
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
          "es": "**Error común:** usar la t con datos fuertemente no normales y n pequeño. La t es robusta, pero no milagrosa.",
          "en": "**Common mistake:** using t with strongly non-normal data and small n. t is robust, but not miraculous."
        }
      ],
      "exercises": [
        {
          "id": "C4-L2-E1",
          "type": "mcq",
          "prompt": {
            "es": "t: x̄=102, μ0=100, s=4, n=16.",
            "en": "t: x̄=102, μ0=100, s=4, n=16."
          },
          "answer": 2,
          "tol": 0.001,
          "hint": {
            "es": "Divide la diferencia por s entre raíz de n."
          },
          "solution": {
            "es": "El error estándar es 4 entre 4, es decir, 1; la diferencia es 2, y el estadístico resulta 2. Con 15 grados de libertad, el valor p bilateral ronda 0,06."
          },
          "xp": 10,
          "choices": [
            {
              "es": "3",
              "en": "3"
            },
            {
              "es": "4",
              "en": "4"
            },
            {
              "es": "2",
              "en": "2"
            },
            {
              "es": "1",
              "en": "1"
            }
          ],
          "explain": {
            "es": "Si respondiste 0,5, has dividido por s sin tener en cuenta la raíz de n. El error estándar de la media es s entre raíz de 16, que es 4. Ese paso es el que convierte la diferencia en unidades comparables con la distribución de referencia."
          }
        },
        {
          "id": "C4-L2-E2",
          "type": "mcq",
          "prompt": {
            "es": "gl si n=20.",
            "en": "df if n=20."
          },
          "answer": 2,
          "tol": 0.001,
          "hint": {
            "es": "Se estima la media y por eso se pierde una pieza de información."
          },
          "solution": {
            "es": "Con 20 observaciones, los grados de libertad son 19, porque se estima un parámetro con los mismos datos. El resultado se busca en la tabla t con ese valor."
          },
          "xp": 10,
          "choices": [
            {
              "es": "38",
              "en": "38"
            },
            {
              "es": "18",
              "en": "18"
            },
            {
              "es": "19",
              "en": "19"
            },
            {
              "es": "20",
              "en": "20"
            }
          ],
          "explain": {
            "es": "Si respondiste 20, has usado el tamaño de muestra como grados de libertad. La estimación de la media consume una pieza de información, y esa es la razón del menos uno. El error cambia el valor crítico y, con él, la decisión en los casos límite."
          }
        },
        {
          "id": "C4-L2-E3",
          "type": "short",
          "prompt": {
            "es": "La prueba t se usa cuando:",
            "en": "t-test is used when:"
          },
          "hint": {
            "es": "La t corrige la incertidumbre de estimar la dispersión."
          },
          "solution": {
            "es": "La prueba t se usa cuando la desviación poblacional es desconocida y se estima con la muestra. Es el caso habitual en la práctica, por eso la t es la prueba estándar para medias."
          },
          "xp": 10,
          "answers": [
            "s desconocida",
            "sigma desconocida",
            "desviacion desconocida"
          ],
          "explain": {
            "es": "Si respondiste «s conocida», has descrito cuándo se usa z. La distinción no es formal: con muestras pequeñas, usar la distribución equivocada cambia el valor p de forma visible. La t existe precisamente para el caso en que la dispersión se estima."
          }
        },
        {
          "id": "C4-L2-E4",
          "type": "mcq",
          "prompt": {
            "es": "Con n grande, t ≈ z.",
            "en": "With large n, t ≈ z."
          },
          "answer": 0,
          "hint": {
            "es": "La corrección pierde peso al crecer la muestra."
          },
          "solution": {
            "es": "Verdadero: con n grande, la t de Student se aproxima a la normal estándar porque la estimación de la desviación se vuelve precisa. La diferencia es despreciable a partir de unos cien casos."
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
            "es": "Si respondiste «falso», conviene pensar en el origen de la t: sus colas más gruesas compensan la incertidumbre de estimar sigma. Al aumentar la muestra, esa incertidumbre disminuye y la distribución converge. Por eso los paquetes modernos usan t siempre: con n grande no cuesta nada."
          }
        },
        {
          "id": "C4-L2-E5",
          "type": "short",
          "prompt": {
            "es": "Grados de libertad para prueba t de una muestra:",
            "en": "Degrees of freedom for one-sample t:"
          },
          "hint": {
            "es": "Se estima un solo parámetro con los datos."
          },
          "solution": {
            "es": "Los grados de libertad son n menos uno, porque se estima la media con la misma muestra. En una prueba de dos muestras con varianzas iguales serían n1 más n2 menos dos."
          },
          "xp": 10,
          "answers": [
            "n-1",
            "n menos 1"
          ],
          "explain": {
            "es": "Si respondiste n, has ignorado la estimación de la media. Cada parámetro estimado consume un grado de libertad, y esa pérdida se refleja en la distribución de referencia. Confundir el divisor cambia el valor crítico y puede alterar la conclusión en el límite."
          }
        }
      ]
    },
    {
      "id": "C4-L3",
      "slug": "prueba-dos-muestras",
      "minutes": 12,
      "title": {
        "es": "Prueba t de dos muestras",
        "en": "Two-sample t-test"
      },
      "hook": {
        "es": "'¿Es la media del grupo A mayor que la del B?' La prueba t de dos muestras responde comparando dos grupos independientes.",
        "en": "'Is group A's mean greater than B's?' The two-sample t-test answers by comparing two independent groups."
      },
      "theory": {
        "es": "**Dos muestras independientes**:\n$$t = \\frac{\\bar x_1 - \\bar x_2}{\\sqrt{s_1^2/n_1 + s_2^2/n_2}}$$\n\n**Welch** (varianzas distintas): grados de libertad aproximados por Welch-Satterthwaite.\n**Pooled** (varianzas iguales): $s_p^2 = \\frac{(n_1-1)s_1^2+(n_2-1)s_2^2}{n_1+n_2-2}$, $gl = n_1+n_2-2$.\n\nEn la práctica, usa Welch (más robusto) salvo que tengas razón para asumir varianzas iguales.",
        "en": "**Two independent samples**:\n$$t = \\frac{\\bar x_1 - \\bar x_2}{\\sqrt{s_1^2/n_1 + s_2^2/n_2}}$$\n\n**Welch** (unequal variances): df approximated by Welch-Satterthwaite.\n**Pooled** (equal variances): $s_p^2 = \\frac{(n_1-1)s_1^2+(n_2-1)s_2^2}{n_1+n_2-2}$, $df = n_1+n_2-2$.\n\nIn practice, use Welch (more robust) unless you have reason to assume equal variances."
      },
      "formulas": [
        {
          "latex": "$t = \\frac{\\bar x_1-\\bar x_2}{\\sqrt{s_1^2/n_1+s_2^2/n_2}}$",
          "name": {
            "es": "t de dos muestras",
            "en": "Two-sample t"
          }
        }
      ],
      "example": {
        "es": "Grupo A (n=30, x̄=80, s=10) vs B (n=30, x̄=75, s=12). t = (80-75)/√(100/30+144/30) = 5/√8,13 = 5/2,85 = 1,75. Si |t| > crítico, diferencia significativa.",
        "en": "Group A (n=30, x̄=80, s=10) vs B (n=30, x̄=75, s=12). t = (80-75)/√(100/30+144/30) = 5/√8.13 = 5/2.85 = 1.75. If |t| > critical, significant difference."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Si las varianzas son distintas, usa...",
            "en": "If variances differ, use..."
          },
          "answer": 0,
          "hint": {
            "es": "Welch.",
            "en": "Welch."
          },
          "solution": {
            "es": "Welch (más robusto).",
            "en": "Welch (more robust)."
          },
          "choices": [
            {
              "es": "Welch",
              "en": "Welch"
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
            "es": "Si las varianzas son iguales, usa pooled con gl =",
            "en": "If variances equal, use pooled with df ="
          },
          "answer": 0,
          "hint": {
            "es": "n1+n2-2.",
            "en": "n1+n2-2."
          },
          "solution": {
            "es": "n1+n2-2.",
            "en": "n1+n2-2."
          },
          "choices": [
            {
              "es": "n1+n2-2",
              "en": "n1+n2-2"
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
            "es": "En la práctica, mejor usar...",
            "en": "In practice, better use..."
          },
          "answer": 0,
          "hint": {
            "es": "Welch.",
            "en": "Welch."
          },
          "solution": {
            "es": "Welch (más robusto).",
            "en": "Welch (more robust)."
          },
          "choices": [
            {
              "es": "Welch",
              "en": "Welch"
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
          "es": "**Error común:** asumir varianzas iguales sin verificar. Usa Welch por defecto; es más robusto.",
          "en": "**Common mistake:** assuming equal variances without checking. Use Welch by default; it's more robust."
        }
      ],
      "exercises": [
        {
          "id": "C4-L3-E1",
          "type": "mcq",
          "prompt": {
            "es": "Si las varianzas son distintas, mejor usar:",
            "en": "If variances differ, better use:"
          },
          "choices": [
            {
              "es": "Pooled",
              "en": "Pooled"
            },
            {
              "es": "Welch",
              "en": "Welch"
            },
            {
              "es": "z",
              "en": "z"
            },
            {
              "es": "ANOVA",
              "en": "ANOVA"
            }
          ],
          "answer": 1,
          "hint": {
            "es": "La versión robusta no supone varianzas iguales."
          },
          "solution": {
            "es": "Si las varianzas son distintas conviene la corrección de Welch, que estima cada varianza por separado y ajusta los grados de libertad. Es la opción recomendada por defecto en la práctica."
          },
          "xp": 10,
          "explain": {
            "es": "Si respondiste «pooled», has supuesto igualdad de varianzas, precisamente la condición que falla. Esa suposición infla o desinfla el error estándar según los tamaños, y puede cambiar la decisión. Welch evita el problema con un coste mínimo de potencia cuando la suposición era cierta."
          }
        },
        {
          "id": "C4-L3-E2",
          "type": "short",
          "prompt": {
            "es": "gl para pooled (varianzas iguales):",
            "en": "df for pooled (equal variances):"
          },
          "hint": {
            "es": "Se estiman dos medias y una varianza común."
          },
          "solution": {
            "es": "Con varianzas iguales, los grados de libertad son n1 más n2 menos dos, porque se estiman dos medias a partir de los mismos datos y se combina una varianza común."
          },
          "xp": 10,
          "answers": [
            "n1+n2-2",
            "n1 mas n2 menos 2"
          ],
          "explain": {
            "es": "Si respondiste n1 más n2, has olvidado las dos medias estimadas. Cada media consume un grado de libertad, y la varianza común se calcula con los residuales de ambas. Ese reparto explica por qué el divisor es la suma menos dos y no menos uno."
          }
        },
        {
          "id": "C4-L3-E3",
          "type": "mcq",
          "prompt": {
            "es": "En la práctica, Welch es preferible a pooled.",
            "en": "In practice, Welch is preferred over pooled."
          },
          "answer": 0,
          "hint": {
            "es": "La suposición de igualdad rara vez se cumple exactamente."
          },
          "solution": {
            "es": "Verdadero: en la práctica se prefiere Welch porque no exige igualdad de varianzas y apenas pierde potencia cuando la suposición se cumple. Es la opción robusta y recomendada."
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
            "es": "Si respondiste «falso», conviene pensar en el coste del error: suponer varianzas iguales cuando no lo son produce valores p engañosos, sobre todo con grupos de distinto tamaño. Welch elimina esa dependencia con una corrección de grados de libertad. Con grupos desiguales, el riesgo de la suposición crece."
          }
        },
        {
          "id": "C4-L3-E4",
          "type": "mcq",
          "prompt": {
            "es": "La prueba t de dos muestras compara:",
            "en": "Two-sample t-test compares:"
          },
          "choices": [
            {
              "es": "Una muestra con un valor",
              "en": "One sample with a value"
            },
            {
              "es": "Dos grupos independientes",
              "en": "Two independent groups"
            },
            {
              "es": "Datos pareados",
              "en": "Paired data"
            },
            {
              "es": "Más de dos grupos",
              "en": "More than two groups"
            }
          ],
          "answer": 1,
          "hint": {
            "es": "Se comparan dos grupos distintos con una misma variable."
          },
          "solution": {
            "es": "La prueba t de dos muestras compara las medias de dos grupos independientes. La hipótesis nula es que ambas medias poblacionales son iguales."
          },
          "xp": 10,
          "explain": {
            "es": "Si respondiste «una muestra con un valor», has descrito la prueba de una muestra. La de dos muestras estima una diferencia y evalúa si es compatible con cero. La distinción importa porque el error estándar se construye combinando la variabilidad de ambos grupos."
          }
        },
        {
          "id": "C4-L3-E5",
          "type": "mcq",
          "prompt": {
            "es": "Los grupos deben ser independientes.",
            "en": "Groups must be independent."
          },
          "answer": 0,
          "hint": {
            "es": "Cada unidad pertenece a un solo grupo."
          },
          "solution": {
            "es": "Verdadero: los grupos deben ser independientes, es decir, cada unidad pertenece a uno solo y no hay emparejamiento ni medidas repetidas. Si hay dependencia, la prueba correcta es la pareada."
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
            "es": "Si respondiste «falso», conviene imaginar el caso de medir a la misma persona antes y después: los datos están correlacionados y tratarlos como independientes infla el error estándar. La independencia no se comprueba con una fórmula: se garantiza con el diseño."
          }
        }
      ]
    },
    {
      "id": "C4-L4",
      "slug": "prueba-pareada",
      "minutes": 11,
      "title": {
        "es": "Prueba t pareada",
        "en": "Paired t-test"
      },
      "hook": {
        "es": "'Antes y después' del mismo sujeto. La prueba pareada analiza las diferencias, no los grupos.",
        "en": "'Before and after' the same subject. The paired test analyzes the differences, not the groups."
      },
      "theory": {
        "es": "**Prueba pareada**: para datos emparejados (antes/después, gemelos, mismo sujeto dos condiciones). Se calculan las diferencias $d_i = x_{i,1} - x_{i,2}$ y se hace una prueba t de una muestra sobre las $d_i$.\n\n$$t = \\frac{\\bar d - \\mu_d}{s_d/\\sqrt{n}}$$\n\n$gl = n-1$ (donde n = nº de pares).\n\nMás potente que la prueba de dos muestras independientes cuando hay emparejamiento.",
        "en": "**Paired test**: for paired data (before/after, twins, same subject two conditions). Compute differences $d_i = x_{i,1} - x_{i,2}$ and run a one-sample t on the $d_i$.\n\n$$t = \\frac{\\bar d - \\mu_d}{s_d/\\sqrt{n}}$$\n\n$df = n-1$ (where n = number of pairs).\n\nMore powerful than independent two-sample test when there's pairing."
      },
      "formulas": [
        {
          "latex": "$t = \\frac{\\bar d - \\mu_d}{s_d/\\sqrt{n}}$",
          "name": {
            "es": "t pareada",
            "en": "Paired t"
          }
        }
      ],
      "example": {
        "es": "Presión antes y después de un fármaco en 10 pacientes. Calcula d = antes - después para cada uno, luego x̄_d y s_d. Prueba si μ_d ≠ 0.",
        "en": "Blood pressure before and after a drug in 10 patients. Compute d = before - after for each, then x̄_d and s_d. Test if μ_d ≠ 0."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "La prueba pareada analiza las...",
            "en": "The paired test analyzes the..."
          },
          "answer": 0,
          "hint": {
            "es": "Diferencias.",
            "en": "Differences."
          },
          "solution": {
            "es": "Diferencias d_i.",
            "en": "Differences d_i."
          },
          "choices": [
            {
              "es": "diferencias",
              "en": "diferencias"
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
            "es": "Los datos pareados son...",
            "en": "Paired data are..."
          },
          "answer": 0,
          "hint": {
            "es": "Emparejados.",
            "en": "Matched."
          },
          "solution": {
            "es": "Emparejados (antes/después, mismo sujeto).",
            "en": "Matched (before/after, same subject)."
          },
          "choices": [
            {
              "es": "emparejados",
              "en": "emparejados"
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
            "es": "gl para prueba pareada:",
            "en": "df for paired test:"
          },
          "answer": 0,
          "hint": {
            "es": "n-1 (nº de pares).",
            "en": "n-1 (number of pairs)."
          },
          "solution": {
            "es": "n-1 (nº de pares).",
            "en": "n-1 (number of pairs)."
          },
          "choices": [
            {
              "es": "n-1",
              "en": "n-1"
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
          "es": "**Error común:** usar la prueba de dos muestras independientes para datos pareados. Pierdes potencia y puedes llegar a conclusiones erróneas.",
          "en": "**Common mistake:** using independent two-sample test for paired data. You lose power and may reach wrong conclusions."
        }
      ],
      "exercises": [
        {
          "id": "C4-L4-E1",
          "type": "mcq",
          "prompt": {
            "es": "La prueba pareada se usa para:",
            "en": "Paired test is used for:"
          },
          "choices": [
            {
              "es": "Dos grupos independientes",
              "en": "Two independent groups"
            },
            {
              "es": "Datos emparejados (antes/después",
              "en": "Paired data (before/after)"
            },
            {
              "es": "Más de dos grupos",
              "en": "More than two groups"
            },
            {
              "es": "Datos categóricos",
              "en": "Categorical data"
            }
          ],
          "answer": 1,
          "hint": {
            "es": "La misma unidad se mide dos veces o se compara con su par."
          },
          "solution": {
            "es": "La prueba pareada se usa con datos emparejados: la misma unidad medida dos veces, o pares formados por características similares. Se analiza la diferencia dentro de cada par."
          },
          "xp": 10,
          "explain": {
            "es": "Si respondiste «dos grupos independientes», has descrito la prueba de dos muestras. La pareada gana potencia porque elimina la variabilidad entre unidades y se concentra en el cambio. Elegir mal el diseño desperdicia información y puede ocultar un efecto real."
          }
        },
        {
          "id": "C4-L4-E2",
          "type": "short",
          "prompt": {
            "es": "La prueba pareada analiza:",
            "en": "Paired test analyzes:"
          },
          "hint": {
            "es": "Es una prueba t de una muestra sobre los cambios."
          },
          "solution": {
            "es": "La prueba pareada analiza las diferencias dentro de cada par, no los dos grupos por separado. Se reduce a una prueba t de una muestra sobre esos cambios."
          },
          "xp": 10,
          "answers": [
            "las diferencias",
            "las diferencias dentro de cada par",
            "la diferencia"
          ],
          "explain": {
            "es": "Si respondiste «los grupos originales», has ignorado la estructura del diseño. Al restar dentro del par, las diferencias individuales se cancelan y la variabilidad relevante es la del cambio. Esa reducción es la que hace la prueba más potente. La unidad de análisis deja de ser la persona y pasa a ser el cambio."
          }
        },
        {
          "id": "C4-L4-E3",
          "type": "mcq",
          "prompt": {
            "es": "La prueba pareada es más potente que la de dos muestras independientes con emparejamiento.",
            "en": "Paired test is more powerful than independent two-sample with pairing."
          },
          "answer": 0,
          "hint": {
            "es": "Eliminar la variabilidad entre sujetos aumenta la señal."
          },
          "solution": {
            "es": "Verdadero: la prueba pareada es más potente que la de dos muestras independientes cuando existe emparejamiento, porque la variabilidad entre unidades se cancela al restar."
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
            "es": "Si respondiste «falso», conviene comparar los errores estándar: el de la diferencia pareada depende de la correlación entre medidas, y esa correlación reduce la varianza. Si las medidas no están correlacionadas, la ganancia desaparece y la prueba pareada no aporta nada."
          }
        },
        {
          "id": "C4-L4-E4",
          "type": "short",
          "prompt": {
            "es": "gl para prueba pareada (n pares):",
            "en": "df for paired test (n pairs):"
          },
          "hint": {
            "es": "Cada par aporta una diferencia y se estima su media."
          },
          "solution": {
            "es": "Con n pares, los grados de libertad son n menos uno, porque se analiza una sola serie de diferencias y se estima su media."
          },
          "xp": 10,
          "answers": [
            "n-1",
            "n menos 1",
            "numero de pares menos 1"
          ],
          "explain": {
            "es": "Si respondiste 2n menos uno, has contado dos observaciones por par. La prueba trabaja sobre una diferencia por par, así que el tamaño relevante es el número de pares. Ese detalle cambia los valores críticos y el ancho del intervalo."
          }
        },
        {
          "id": "C4-L4-E5",
          "type": "mcq",
          "prompt": {
            "es": "Usar prueba de dos muestras independientes para datos pareados es un error.",
            "en": "Using independent two-sample test for paired data is an error."
          },
          "answer": 0,
          "hint": {
            "es": "La dependencia entre medidas invalida el error estándar."
          },
          "solution": {
            "es": "Verdadero: usar la prueba de dos muestras independientes con datos pareados es un error, porque ignora la correlación y calcula un error estándar demasiado grande, lo que reduce la potencia."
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
            "es": "Si respondiste «falso», conviene ver el efecto: la prueba independiente trata las mediciones como si vinieran de grupos distintos, perdiendo la información del emparejamiento. El resultado es un intervalo más ancho y una mayor probabilidad de no detectar un efecto que existe."
          }
        }
      ]
    },
    {
      "id": "C4-L5",
      "slug": "tamaño-del-efecto",
      "minutes": 10,
      "title": {
        "es": "Tamaño del efecto",
        "en": "Effect size"
      },
      "hook": {
        "es": "Un p-valor pequeño no significa un efecto grande. El tamaño del efecto te dice cuán importante es la diferencia.",
        "en": "A small p-value doesn't mean a large effect. Effect size tells you how important the difference is."
      },
      "theory": {
        "es": "**Tamaño del efecto** (d de Cohen): $d = \\frac{\\bar x_1 - \\bar x_2}{s_p}$ (para dos grupos).\n\nInterpretación (Cohen):\n- $d \\approx 0,2$: pequeño.\n- $d \\approx 0,5$: mediano.\n- $d \\approx 0,8$: grande.\n\nCon n grande, incluso diferencias triviales son significativas. El tamaño del efecto complementa el p-valor.",
        "en": "**Effect size** (Cohen's d): $d = \\frac{\\bar x_1 - \\bar x_2}{s_p}$ (for two groups).\n\nInterpretation (Cohen):\n- $d \\approx 0.2$: small.\n- $d \\approx 0.5$: medium.\n- $d \\approx 0.8$: large.\n\nWith large n, even trivial differences are significant. Effect size complements the p-value."
      },
      "formulas": [
        {
          "latex": "$d = \\frac{\\bar x_1 - \\bar x_2}{s_p}$",
          "name": {
            "es": "d de Cohen",
            "en": "Cohen's d"
          }
        }
      ],
      "example": {
        "es": "Diferencia de 2 puntos, sd=10 → d=0,2 (pequeño). Con n=1000, p puede ser <0,05, pero el efecto es trivial.",
        "en": "Difference of 2 points, sd=10 → d=0.2 (small). With n=1000, p may be <0.05, but the effect is trivial."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "d de Cohen mide el tamaño del...",
            "en": "Cohen's d measures effect..."
          },
          "answer": 0,
          "hint": {
            "es": "Efecto.",
            "en": "Effect."
          },
          "solution": {
            "es": "Efecto.",
            "en": "Effect."
          },
          "choices": [
            {
              "es": "efecto",
              "en": "efecto"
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
            "es": "d ≈ 0,2 es un efecto...",
            "en": "d ≈ 0.2 is a ... effect."
          },
          "answer": 0,
          "hint": {
            "es": "Pequeño.",
            "en": "Small."
          },
          "solution": {
            "es": "Pequeño.",
            "en": "Small."
          },
          "choices": [
            {
              "es": "pequeño",
              "en": "pequeño"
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
            "es": "d ≈ 0,8 es un efecto...",
            "en": "d ≈ 0.8 is a ... effect."
          },
          "answer": 0,
          "hint": {
            "es": "Grande.",
            "en": "Large."
          },
          "solution": {
            "es": "Grande.",
            "en": "Large."
          },
          "choices": [
            {
              "es": "grande",
              "en": "grande"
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
          "es": "**Error común:** confundir significancia estadística con importancia práctica. Un p-valor pequeño no significa un efecto importante.",
          "en": "**Common mistake:** confusing statistical significance with practical importance. A small p-value doesn't mean an important effect."
        }
      ],
      "exercises": [
        {
          "id": "C4-L5-E1",
          "type": "mcq",
          "prompt": {
            "es": "d de Cohen: diferencia=4, sp=2.",
            "en": "Cohen's d: difference=4, sp=2."
          },
          "answer": 1,
          "tol": 0.001,
          "hint": {
            "es": "Divide la diferencia entre la desviación combinada."
          },
          "solution": {
            "es": "La d de Cohen es 4 entre 2, es decir, 2, un efecto muy grande. La medida estandariza la diferencia para compararla entre escalas distintas."
          },
          "xp": 10,
          "choices": [
            {
              "es": "4",
              "en": "4"
            },
            {
              "es": "2",
              "en": "2"
            },
            {
              "es": "1",
              "en": "1"
            },
            {
              "es": "3",
              "en": "3"
            }
          ],
          "explain": {
            "es": "Si respondiste 2 pero dudaste de su interpretación, el valor es correcto y corresponde a dos desviaciones de diferencia, un efecto poco frecuente en ciencias sociales. La d no tiene unidades y por eso permite comparar intervenciones medidas con instrumentos distintos."
          }
        },
        {
          "id": "C4-L5-E2",
          "type": "short",
          "prompt": {
            "es": "d ≈ 0,2 es:",
            "en": "d ≈ 0.2 is:"
          },
          "hint": {
            "es": "Está en el extremo bajo de la escala convencional."
          },
          "solution": {
            "es": "Una d de 0,2 se considera un efecto pequeño según las convenciones habituales. Explica una parte modesta de la variabilidad y puede ser relevante solo si el coste de la intervención es bajo."
          },
          "xp": 10,
          "answers": [
            "pequeno",
            "efecto pequeno"
          ],
          "explain": {
            "es": "Si respondiste «mediano», has sobreestimado su magnitud. Las convenciones sitúan 0,2 como pequeño, 0,5 como mediano y 0,8 como grande, aunque dependen del campo. En educación, efectos de 0,2 pueden ser relevantes a gran escala; en otras áreas son triviales."
          }
        },
        {
          "id": "C4-L5-E3",
          "type": "short",
          "prompt": {
            "es": "d ≈ 0,8 es:",
            "en": "d ≈ 0.8 is:"
          },
          "hint": {
            "es": "Está en el extremo alto de la escala convencional."
          },
          "solution": {
            "es": "Una d de 0,8 se considera un efecto grande. Implica que el grupo tratado está casi una desviación por encima del grupo de comparación."
          },
          "xp": 10,
          "answers": [
            "grande",
            "efecto grande"
          ],
          "explain": {
            "es": "Si respondiste «mediano», has quedado corto según la convención de Cohen. El valor 0,8 marca el umbral de los efectos grandes, aunque la etiqueta no dice si el efecto importa en un contexto concreto. La magnitud y el coste son los que deciden."
          }
        },
        {
          "id": "C4-L5-E4",
          "type": "mcq",
          "prompt": {
            "es": "Un p-valor pequeño garantiza un efecto importante.",
            "en": "A small p-value guarantees an important effect."
          },
          "answer": 1,
          "hint": {
            "es": "La significación depende del tamaño de muestra, no de la magnitud."
          },
          "solution": {
            "es": "Falso: un valor p pequeño no garantiza un efecto importante, porque con muestras grandes hasta diferencias triviales resultan significativas. El tamaño del efecto es el que informa de la magnitud."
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
            "es": "Si respondiste «verdadero», has confundido detectabilidad con relevancia. El valor p responde a si el efecto es compatible con el azar; la d responde a cuánto cambia. Reportar ambos es lo que permite decidir si merece la pena intervenir. Con diez mil casos, una diferencia de décimas puede tener un p minúsculo."
          }
        },
        {
          "id": "C4-L5-E5",
          "type": "short",
          "prompt": {
            "es": "El tamaño del efecto complementa:",
            "en": "Effect size complements:"
          },
          "hint": {
            "es": "Aporta la magnitud que la significación no da."
          },
          "solution": {
            "es": "El tamaño del efecto complementa al valor p, porque añade la magnitud y permite valorar la relevancia práctica. El valor p solo indica compatibilidad con la hipótesis nula."
          },
          "xp": 10,
          "answers": [
            "el p-valor",
            "el valor p",
            "p-valor"
          ],
          "explain": {
            "es": "Si respondiste «la media», has elegido un resumen descriptivo que no resuelve la comparación entre grupos. El tamaño del efecto estandariza la diferencia y la hace comparable entre estudios. Su combinación con el intervalo es la práctica recomendada en los informes modernos."
          }
        }
      ]
    }
  ]
};
