export default {
  "id": "A3",
  "slug": "tendencia-central",
  "title": {
    "es": "A3 — Tendencia central",
    "en": "A3 — Central tendency"
  },
  "summary": {
    "es": "Media, mediana, moda y cuándo usar cada una.",
    "en": "Mean, median, mode and when to use each."
  },
  "lessons": [
    {
      "id": "A3-L1",
      "slug": "media-aritmetica",
      "minutes": 12,
      "title": {
        "es": "La media aritmética",
        "en": "The arithmetic mean"
      },
      "hook": {
        "es": "La media es el 'punto de equilibrio' de los datos: si pones todos los valores en una balanza, la media es donde se equilibra.",
        "en": "The mean is the 'balance point' of the data: if you put all values on a scale, the mean is where it balances."
      },
      "theory": {
        "es": "**Media aritmética**: $\\bar x = \\frac{1}{n}\\sum_{i=1}^{n} x_i$.\n\nPropiedades:\n- Suma de desviaciones a la media = 0.\n- Sensible a outliers (un valor extremo la mueve mucho).\n- Mínimo de la suma de cuadrados de las desviaciones.",
        "en": "**Arithmetic mean**: $\\bar x = \\frac{1}{n}\\sum_{i=1}^{n} x_i$.\n\nProperties:\n- Sum of deviations from the mean = 0.\n- Sensitive to outliers (an extreme value moves it a lot).\n- Minimizes the sum of squared deviations."
      },
      "formulas": [
        {
          "latex": "$\\bar x = \\frac{1}{n}\\sum_{i=1}^{n} x_i$",
          "name": {
            "es": "Media aritmética",
            "en": "Arithmetic mean"
          }
        }
      ],
      "example": {
        "es": "Sueldos (miles €): 20, 22, 24, 26, 200. Media = (20+22+24+26+200)/5 = 58,4. ¡Un solo sueldo alto dispara la media!",
        "en": "Salaries (thousand €): 20, 22, 24, 26, 200. Mean = (20+22+24+26+200)/5 = 58.4. One high salary spikes the mean!"
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Media de 4, 8, 12.",
            "en": "Mean of 4, 8, 12."
          },
          "answer": 3,
          "tol": 0.01,
          "hint": {
            "es": "(4+8+12)/3.",
            "en": "(4+8+12)/3."
          },
          "solution": {
            "es": "24/3 = 8.",
            "en": "24/3 = 8."
          },
          "choices": [
            {
              "es": "16",
              "en": "16"
            },
            {
              "es": "7",
              "en": "7"
            },
            {
              "es": "9",
              "en": "9"
            },
            {
              "es": "8",
              "en": "8"
            }
          ]
        },
        {
          "prompt": {
            "es": "Suma de desviaciones a la media es...",
            "en": "Sum of deviations from the mean is..."
          },
          "answer": 2,
          "tol": 0.01,
          "hint": {
            "es": "Propiedad.",
            "en": "Property."
          },
          "solution": {
            "es": "0.",
            "en": "0."
          },
          "choices": [
            {
              "es": "1",
              "en": "1"
            },
            {
              "es": "0.5",
              "en": "0.5"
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
        },
        {
          "prompt": {
            "es": "Si añado un outlier muy alto, la media...",
            "en": "If I add a very high outlier, the mean..."
          },
          "answer": 0,
          "hint": {
            "es": "Sensible a outliers.",
            "en": "Sensitive to outliers."
          },
          "solution": {
            "es": "Sube mucho.",
            "en": "Rises a lot."
          },
          "choices": [
            {
              "es": "sube",
              "en": "sube"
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
          "es": "**Error común:** usar la media para datos asimétricos (sueldos, precios de vivienda). La media se deja arrastrar por los ricos; la mediana no.",
          "en": "**Common mistake:** using the mean for skewed data (salaries, house prices). The mean is dragged by the rich; the median isn't."
        }
      ],
      "exercises": [
        {
          "id": "A3-L1-E1",
          "type": "numeric",
          "prompt": {
            "es": "Media de 5, 10, 15.",
            "en": "Mean of 5, 10, 15."
          },
          "answer": 10,
          "tol": 0.01,
          "hint": {
            "es": "Suma los tres valores y divide entre tres."
          },
          "solution": {
            "es": "5 más 10 más 15 son 30, y 30 entre 3 es 10. La media aritmética reparte el total en partes iguales y coincide con el valor central porque los datos son simétricos."
          },
          "explain": {
            "es": "Si respondiste 30, has dado la suma sin dividir. La media siempre divide entre el número de observaciones; sin esa división, el resultado crece con el tamaño del conjunto y no permite comparar. Aquí la simetría hace que la media coincida con el dato central."
          },
          "xp": 10
        },
        {
          "id": "A3-L1-E2",
          "type": "numeric",
          "prompt": {
            "es": "Media de 2, 4, 6, 8, 10.",
            "en": "Mean of 2, 4, 6, 8, 10."
          },
          "answer": 6,
          "tol": 0.01,
          "hint": {
            "es": "Suma los cinco valores y divide entre cinco."
          },
          "solution": {
            "es": "La suma es 30 y hay cinco valores, así que la media es 6. Al ser una progresión simétrica, la media coincide con el valor central de la serie."
          },
          "explain": {
            "es": "Si obtuviste 30, has dejado la suma sin dividir. Con cinco datos, el divisor es cinco: la media de una progresión aritmética siempre es su término central. Ese atajo sirve para comprobar el cálculo, no para sustituirlo en casos generales."
          },
          "xp": 10
        },
        {
          "id": "A3-L1-E3",
          "type": "truefalse",
          "prompt": {
            "es": "La media es sensible a outliers.",
            "en": "The mean is sensitive to outliers."
          },
          "answer": true,
          "hint": {
            "es": "Piensa qué ocurre al añadir un valor muy grande."
          },
          "solution": {
            "es": "Verdadero: la media es sensible a los valores atípicos, porque suma todos los datos y un valor extremo desplaza el total. La mediana, en cambio, apenas cambia ante un outlier."
          },
          "explain": {
            "es": "Si respondiste «falso», conviene ver el efecto con un ejemplo: en 1, 2, 3 la media es 2; si se añade 100, la media pasa a 26,5 aunque tres de los cuatro datos siguen siendo pequeños. Esa sensibilidad explica por qué los sueldos y los ingresos se resumen con la mediana."
          },
          "xp": 10
        },
        {
          "id": "A3-L1-E4",
          "type": "numeric",
          "prompt": {
            "es": "Datos 10, 20, 30: ¿qué valor x hace que la media sea 25?",
            "en": "Data 10, 20, 30: what x makes mean 25?"
          },
          "answer": 40,
          "tol": 0.01,
          "hint": {
            "es": "Plantea la media de los cuatro valores e iguala a 25."
          },
          "solution": {
            "es": "La suma debe ser 100 para que la media de cuatro datos sea 25. Los tres conocidos suman 60, así que x vale 40."
          },
          "explain": {
            "es": "Si respondiste 25, has confundido la media con el valor que falta. Con cuatro datos, la media de 25 implica una suma total de 100; restando los 60 ya conocidos quedan 40. Ese razonamiento inverso se usa para reconstruir totales a partir de medias."
          },
          "xp": 10
        },
        {
          "id": "A3-L1-E5",
          "type": "short",
          "prompt": {
            "es": "La media minimiza:",
            "en": "The mean minimizes:"
          },
          "answers": [
            "la suma de cuadrados de las desviaciones",
            "suma de cuadrados de desviaciones",
            "la suma de cuadrados",
            "suma de cuadrados"
          ],
          "hint": {
            "es": "Es la misma cantidad que minimiza la recta de mínimos cuadrados."
          },
          "solution": {
            "es": "La media minimiza la suma de cuadrados de las desviaciones respecto a ella. Esa propiedad la convierte en la base de la varianza y de la recta de mínimos cuadrados."
          },
          "explain": {
            "es": "Si respondiste «la suma de desviaciones», esa suma es cero para cualquier valor central, así que no permite elegir. Al elevar al cuadrado, las desviaciones no se cancelan y la media resulta ser el valor que minimiza el total. La mediana, en cambio, minimiza la suma de distancias absolutas."
          },
          "xp": 10
        }
      ]
    },
    {
      "id": "A3-L2",
      "slug": "mediana",
      "minutes": 11,
      "title": {
        "es": "La mediana",
        "en": "The median"
      },
      "hook": {
        "es": "La mediana es el 'ciudadano del medio': la mitad gana más que ella, la mitad menos. Por eso los sueldos se reportan con mediana.",
        "en": "The median is the 'middle citizen': half earn more, half less. That's why salaries are reported with the median."
      },
      "theory": {
        "es": "**Mediana** ($\\tilde x$): valor que divide los datos ordenados en dos mitades.\n- $n$ impar: el valor central.\n- $n$ par: media de los dos centrales.\n\nRobusta a outliers (un millonario no la mueve). Ideal para distribuciones asimétricas (sueldos, precios).",
        "en": "**Median** ($\\tilde x$): value splitting sorted data into two halves.\n- $n$ odd: the central value.\n- $n$ even: mean of the two central values.\n\nRobust to outliers (a millionaire doesn't move it). Ideal for skewed distributions (salaries, prices)."
      },
      "formulas": [
        {
          "latex": "$\\tilde x$",
          "name": {
            "es": "Mediana",
            "en": "Median"
          }
        }
      ],
      "example": {
        "es": "Sueldos (miles €): 20, 22, 24, 26, 200. Mediana = 24 (el central). La media era 58,4. La mediana refleja mejor al 'típico'.",
        "en": "Salaries (thousand €): 20, 22, 24, 26, 200. Median = 24 (central). Mean was 58.4. Median better reflects the 'typical'."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Mediana de 3, 5, 9.",
            "en": "Median of 3, 5, 9."
          },
          "answer": 2,
          "tol": 0.01,
          "hint": {
            "es": "Central.",
            "en": "Central."
          },
          "solution": {
            "es": "5.",
            "en": "5."
          },
          "choices": [
            {
              "es": "4",
              "en": "4"
            },
            {
              "es": "10",
              "en": "10"
            },
            {
              "es": "5",
              "en": "5"
            },
            {
              "es": "6",
              "en": "6"
            }
          ]
        },
        {
          "prompt": {
            "es": "Mediana de 2, 4, 6, 8.",
            "en": "Median of 2, 4, 6, 8."
          },
          "answer": 0,
          "tol": 0.01,
          "hint": {
            "es": "(4+6)/2.",
            "en": "(4+6)/2."
          },
          "solution": {
            "es": "5.",
            "en": "5."
          },
          "choices": [
            {
              "es": "5",
              "en": "5"
            },
            {
              "es": "4",
              "en": "4"
            },
            {
              "es": "10",
              "en": "10"
            },
            {
              "es": "6",
              "en": "6"
            }
          ]
        },
        {
          "prompt": {
            "es": "¿La mediana es robusta a outliers?",
            "en": "Is the median robust to outliers?"
          },
          "answer": 0,
          "hint": {
            "es": "Sí.",
            "en": "Yes."
          },
          "solution": {
            "es": "Sí.",
            "en": "Yes."
          },
          "choices": [
            {
              "es": "sí",
              "en": "sí"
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
          "es": "**Error común:** confundir mediana con media. La mediana es un valor *de los datos* (o su media); la media puede no ser ningún dato real.",
          "en": "**Common mistake:** confusing median with mean. The median is a *data value* (or its mean); the mean may not be any real data point."
        }
      ],
      "exercises": [
        {
          "id": "A3-L2-E1",
          "type": "numeric",
          "prompt": {
            "es": "Mediana de 1, 3, 5, 7, 9.",
            "en": "Median of 1, 3, 5, 7, 9."
          },
          "answer": 5,
          "tol": 0.01,
          "hint": {
            "es": "Ordena los datos y busca el central."
          },
          "solution": {
            "es": "Con cinco valores ordenados, la mediana es el tercero: 5. Deja dos datos por debajo y dos por encima, con independencia de lo extremos que sean."
          },
          "explain": {
            "es": "Si respondiste 5 por intuición, el resultado es correcto, pero el criterio importa: la mediana ocupa la posición central tras ordenar, no la mitad aritmética del rango. Con un número impar de datos siempre es un valor observado, lo que la hace robusta frente a valores extremos."
          },
          "xp": 10
        },
        {
          "id": "A3-L2-E2",
          "type": "numeric",
          "prompt": {
            "es": "Mediana de 10, 20, 30, 40.",
            "en": "Median of 10, 20, 30, 40."
          },
          "answer": 25,
          "tol": 0.01,
          "hint": {
            "es": "Con un número par de datos, promedia los dos centrales."
          },
          "solution": {
            "es": "Con cuatro valores ordenados, los centrales son 20 y 30; su promedio es 25. La mediana queda entre ambos y puede no coincidir con ningún dato observado."
          },
          "explain": {
            "es": "Si respondiste 20 o 30, has elegido uno de los dos centrales en lugar de promediarlos. Con un número par de observaciones no existe un único valor central, así que la convención es promediar los dos del medio. Esa es la razón por la que la mediana puede ser un valor que no aparece en los datos."
          },
          "xp": 10
        },
        {
          "id": "A3-L2-E3",
          "type": "truefalse",
          "prompt": {
            "es": "La mediana es robusta a outliers.",
            "en": "The median is robust to outliers."
          },
          "answer": true,
          "hint": {
            "es": "Piensa cuánto se mueve la posición central al añadir un valor extremo."
          },
          "solution": {
            "es": "Verdadero: la mediana es robusta a los valores atípicos porque depende de la posición y no de la magnitud. Un dato extremo cambia poco su valor, aunque desplace mucho la media."
          },
          "explain": {
            "es": "Si respondiste «falso», has supuesto que todo resumen se ve afectado por los extremos. La mediana solo mira qué valor ocupa el centro: si se añade un dato gigantesco, la posición central se desplaza como mucho una posición. Por eso se usa en ingresos, precios de vivienda y tiempos de espera."
          },
          "xp": 10
        },
        {
          "id": "A3-L2-E4",
          "type": "short",
          "prompt": {
            "es": "Para sueldos (asimétricos) se prefiere:",
            "en": "For salaries (skewed) prefer:"
          },
          "answers": [
            "la mediana",
            "mediana"
          ],
          "hint": {
            "es": "Elige el resumen que no se desplaza con unos pocos sueldos altos."
          },
          "solution": {
            "es": "Para sueldos, que suelen ser asimétricos, se prefiere la mediana porque no se deja arrastrar por los salarios extremos. La media quedaría por encima del sueldo típico de la mayoría."
          },
          "explain": {
            "es": "Si respondiste «la media», has elegido el resumen más sensible a la cola alta. En una distribución de ingresos, unos pocos salarios muy altos elevan la media por encima del valor que separa a la mitad de la población. La mediana describe mejor la situación del trabajador típico."
          },
          "xp": 10
        },
        {
          "id": "A3-L2-E5",
          "type": "numeric",
          "prompt": {
            "es": "Mediana de 5, 5, 5, 5.",
            "en": "Median of 5, 5, 5, 5."
          },
          "answer": 5,
          "tol": 0.01,
          "hint": {
            "es": "Todos los valores son idénticos."
          },
          "solution": {
            "es": "Si todos los valores son 5, la mediana es 5: cualquier posición central contiene ese valor. La media y la moda también coinciden en este caso."
          },
          "explain": {
            "es": "Si dudaste, piensa que la mediana no depende de la dispersión sino del orden. Cuando no hay dispersión, todos los resúmenes coinciden. Esa coincidencia es una buena comprobación: si en datos constantes los resúmenes difieren, hay un error de cálculo."
          },
          "xp": 10
        }
      ]
    },
    {
      "id": "A3-L3",
      "slug": "moda",
      "minutes": 10,
      "title": {
        "es": "La moda",
        "en": "The mode"
      },
      "hook": {
        "es": "La moda es el 'más popular': el valor que más se repite. En datos cualitativos es la única medida de tendencia central que tiene sentido.",
        "en": "The mode is the 'most popular': the value that appears most. For qualitative data it's the only meaningful central tendency measure."
      },
      "theory": {
        "es": "**Moda**: valor con mayor frecuencia. Puede haber varias (bimodal, multimodal) o ninguna.\n\nÚtil para:\n- Datos categóricos (color favorito, marca más vendida).\n- Detectar picos en distribuciones.\n\nPara datos cuantitativos continuos se usa la **clase modal** (el bin con más frecuencia).",
        "en": "**Mode**: value with highest frequency. There can be several (bimodal, multimodal) or none.\n\nUseful for:\n- Categorical data (favorite color, best-selling brand).\n- Detecting peaks in distributions.\n\nFor continuous quantitative data use the **modal class** (the bin with highest frequency)."
      },
      "formulas": [],
      "example": {
        "es": "Ventas por talla: S=10, M=45, L=30, XL=15. Moda = M (45). Es la talla que más se vende.",
        "en": "Sales by size: S=10, M=45, L=30, XL=15. Mode = M (45). The best-selling size."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Moda de 2, 3, 3, 5.",
            "en": "Mode of 2, 3, 3, 5."
          },
          "answer": 0,
          "tol": 0.01,
          "hint": {
            "es": "El que más se repite.",
            "en": "The most repeated."
          },
          "solution": {
            "es": "3.",
            "en": "3."
          },
          "choices": [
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
            },
            {
              "es": "6",
              "en": "6"
            }
          ]
        },
        {
          "prompt": {
            "es": "Si dos valores empatan en frecuencia máxima, la distribución es...",
            "en": "If two values tie for max frequency, the distribution is..."
          },
          "answer": 0,
          "hint": {
            "es": "Bimodal.",
            "en": "Bimodal."
          },
          "solution": {
            "es": "Bimodal.",
            "en": "Bimodal."
          },
          "choices": [
            {
              "es": "bimodal",
              "en": "bimodal"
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
            "es": "Para datos categóricos (color favorito), la medida adecuada es...",
            "en": "For categorical data (favorite color), the right measure is..."
          },
          "answer": 0,
          "hint": {
            "es": "Moda.",
            "en": "Mode."
          },
          "solution": {
            "es": "La moda.",
            "en": "The mode."
          },
          "choices": [
            {
              "es": "moda",
              "en": "moda"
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
          "es": "**Error común:** decir que la moda 'no sirve' para números. Sí sirve para detectar picos y modas en distribuciones (ej. distribución bimodal).",
          "en": "**Common mistake:** saying the mode 'is useless' for numbers. It does detect peaks and modes in distributions (e.g. bimodal)."
        }
      ],
      "exercises": [
        {
          "id": "A3-L3-E1",
          "type": "numeric",
          "prompt": {
            "es": "Moda de 1, 2, 2, 3, 4.",
            "en": "Mode of 1, 2, 2, 3, 4."
          },
          "answer": 2,
          "tol": 0.01,
          "hint": {
            "es": "Cuenta cuántas veces aparece cada valor."
          },
          "solution": {
            "es": "El valor 2 aparece dos veces y el resto una, así que la moda es 2. La moda es el valor más frecuente y no requiere ordenar los datos."
          },
          "explain": {
            "es": "Si respondiste 1 o 4, has elegido un extremo en lugar del más repetido. La moda se define por frecuencia, no por posición ni por magnitud. Es el único resumen aplicable a datos categóricos, donde no existe un orden aritmético que permita calcular medias."
          },
          "xp": 10
        },
        {
          "id": "A3-L3-E2",
          "type": "mcq",
          "prompt": {
            "es": "Una distribución con dos picos se llama:",
            "en": "A distribution with two peaks is called:"
          },
          "choices": [
            {
              "es": "Unimodal",
              "en": "Unimodal"
            },
            {
              "es": "Bimodal",
              "en": "Bimodal"
            },
            {
              "es": "Uniforme",
              "en": "Uniform"
            },
            {
              "es": "Normal",
              "en": "Normal"
            }
          ],
          "answer": 1,
          "hint": {
            "es": "Cuenta cuántos máximos locales tiene la distribución."
          },
          "solution": {
            "es": "Una distribución con dos picos se llama bimodal, porque presenta dos valores o zonas de máxima frecuencia. La forma sugiere que los datos podrían mezclar dos poblaciones distintas."
          },
          "explain": {
            "es": "Si respondiste «unimodal», has contado un solo pico. La bimodalidad es una pista importante: a menudo indica que se han juntado dos grupos con medias distintas, y analizarlos por separado puede revelar una estructura que el resumen global oculta. Separar los grupos suele ser más informativo que describir la mezcla."
          },
          "xp": 10
        },
        {
          "id": "A3-L3-E3",
          "type": "truefalse",
          "prompt": {
            "es": "La moda se puede usar con datos categóricos.",
            "en": "The mode can be used with categorical data."
          },
          "answer": true,
          "hint": {
            "es": "Piensa qué resumen admite categorías sin números."
          },
          "solution": {
            "es": "Verdadero: la moda puede usarse con datos categóricos, porque solo requiere contar frecuencias. Es el único resumen de tendencia central aplicable a variables nominales."
          },
          "explain": {
            "es": "Si respondiste «falso», conviene recordar que la media exige sumar y la mediana exige ordenar. Ninguna de las dos tiene sentido con categorías como colores o canales. La moda responde a la pregunta de qué categoría es la más frecuente, y esa pregunta sí tiene sentido."
          },
          "xp": 10
        },
        {
          "id": "A3-L3-E4",
          "type": "mcq",
          "prompt": {
            "es": "Si ningún valor se repite, la moda es:",
            "en": "If no value repeats, the mode is:"
          },
          "choices": [
            {
              "es": "0",
              "en": "0"
            },
            {
              "es": "La media",
              "en": "The mean"
            },
            {
              "es": "No existe",
              "en": "Doesn't exist"
            },
            {
              "es": "La mediana",
              "en": "The median"
            }
          ],
          "answer": 2,
          "hint": {
            "es": "Si todas las frecuencias valen uno, ninguna destaca."
          },
          "solution": {
            "es": "Si ningún valor se repite, no existe moda, porque no hay un valor más frecuente que los demás. Algunos autores hablan de distribución amodal en ese caso."
          },
          "explain": {
            "es": "Si respondiste 0, has confundido ausencia de moda con un valor numérico. La moda es el valor que más se repite, y si todos aparecen una vez no hay ninguno que destaque. Escribir 0 sería afirmar que el valor cero es el más frecuente, algo que los datos no dicen."
          },
          "xp": 10
        },
        {
          "id": "A3-L3-E5",
          "type": "numeric",
          "prompt": {
            "es": "Moda de 7, 7, 7, 3, 3.",
            "en": "Mode of 7, 7, 7, 3, 3."
          },
          "answer": 7,
          "tol": 0.01,
          "hint": {
            "es": "Compara las frecuencias de 7 y de 3."
          },
          "solution": {
            "es": "El 7 aparece tres veces y el 3 dos veces, así que la moda es 7. La distribución es bimodal en sentido amplio, pero la moda principal es el valor con mayor frecuencia."
          },
          "explain": {
            "es": "Si respondiste 3, has contado mal las repeticiones. La moda principal es siempre el valor con la frecuencia más alta; cuando dos valores empatan, se habla de distribución bimodal. Distinguir la moda principal de las secundarias evita conclusiones ambiguas. Esa distinción es la que evita reportar una moda que representa solo a una parte de los datos."
          },
          "xp": 10
        }
      ]
    },
    {
      "id": "A3-L4",
      "slug": "media-ponderada-y-geometrica",
      "minutes": 11,
      "title": {
        "es": "Media ponderada, geométrica y armónica",
        "en": "Weighted, geometric and harmonic means"
      },
      "hook": {
        "es": "No toda media es la aritmética. El crecimiento de una inversión se mide con la geométrica; las velocidades, con la armónica.",
        "en": "Not every mean is arithmetic. Investment growth is measured with geometric; speeds with harmonic."
      },
      "theory": {
        "es": "- **Ponderada**: $\\bar x_w = \\frac{\\sum w_i x_i}{\\sum w_i}$ (vista en A0-L5).\n- **Geométrica**: $G = (\\prod x_i)^{1/n}$. Para tasas de crecimiento, rentabilidades compuestas.\n- **Armónica**: $H = \\frac{n}{\\sum 1/x_i}$. Para velocidades, ratios, $/km$.\n\nRelación (para valores positivos): $H \\le G \\le \\bar x$ (la igualdad solo se da si todos los valores son iguales).",
        "en": "- **Weighted**: $\\bar x_w = \\frac{\\sum w_i x_i}{\\sum w_i}$ (seen in A0-L5).\n- **Geometric**: $G = (\\prod x_i)^{1/n}$. For growth rates, compound returns.\n- **Harmonic**: $H = \\frac{n}{\\sum 1/x_i}$. For speeds, ratios, $/km$.\n\nRelationship (positive values): $H \\le G \\le \\bar x$ (harmonic ≤ geometric ≤ arithmetic)."
      },
      "formulas": [
        {
          "latex": "$G=(\\prod x_i)^{1/n}$",
          "name": {
            "es": "Media geométrica",
            "en": "Geometric mean"
          }
        },
        {
          "latex": "$H=\\frac{n}{\\sum 1/x_i}$",
          "name": {
            "es": "Media armónica",
            "en": "Harmonic mean"
          }
        }
      ],
      "example": {
        "es": "Inversión: +10 % y -10 %. Media aritmética = 0 %. Media geométrica = √(1,10·0,90) = √0,99 ≈ 0,995 → -0,5 %. La geométrica refleja la pérdida real.",
        "en": "Investment: +10% and -10%. Arithmetic mean = 0%. Geometric = √(1.10·0.90) = √0.99 ≈ 0.995 → -0.5%. Geometric reflects real loss."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Media geométrica de 2 y 8.",
            "en": "Geometric mean of 2 and 8."
          },
          "answer": 1,
          "tol": 0.01,
          "hint": {
            "es": "√(2·8).",
            "en": "√(2·8)."
          },
          "solution": {
            "es": "√16 = 4.",
            "en": "√16 = 4."
          },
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
              "es": "5",
              "en": "5"
            },
            {
              "es": "8",
              "en": "8"
            }
          ]
        },
        {
          "prompt": {
            "es": "Media armónica de 2 y 8.",
            "en": "Harmonic mean of 2 and 8."
          },
          "answer": 3,
          "tol": 0.01,
          "hint": {
            "es": "2/(1/2+1/8).",
            "en": "2/(1/2+1/8)."
          },
          "solution": {
            "es": "2/(0,5+0,125)=2/0,625=3,2.",
            "en": "2/(0.5+0.125)=2/0.625=3.2."
          },
          "choices": [
            {
              "es": "2.2",
              "en": "2.2"
            },
            {
              "es": "6.4",
              "en": "6.4"
            },
            {
              "es": "4.2",
              "en": "4.2"
            },
            {
              "es": "3.2",
              "en": "3.2"
            }
          ]
        },
        {
          "prompt": {
            "es": "Para rentabilidades compuestas usa la media...",
            "en": "For compound returns use the mean..."
          },
          "answer": 0,
          "hint": {
            "es": "Geométrica.",
            "en": "Geometric."
          },
          "solution": {
            "es": "Geométrica.",
            "en": "Geometric."
          },
          "choices": [
            {
              "es": "geométrica",
              "en": "geométrica"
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
          "es": "**Error común:** calcular la media aritmética de rentabilidades anuales. Si un año +50 % y otro -50 %, la media aritmética es 0 %, pero el capital final es 0,75 del inicial (-25 %). Usa la geométrica.",
          "en": "**Common mistake:** averaging annual returns arithmetically. If one year +50% and another -50%, arithmetic mean is 0% but final capital is 0.75 of initial (-25%). Use geometric."
        }
      ],
      "exercises": [
        {
          "id": "A3-L4-E1",
          "type": "numeric",
          "prompt": {
            "es": "Media geométrica de 4 y 9.",
            "en": "Geometric mean of 4 and 9."
          },
          "answer": 6,
          "tol": 0.01,
          "hint": {
            "es": "Multiplica los dos valores y saca la raíz cuadrada."
          },
          "solution": {
            "es": "El producto de 4 y 9 es 36, y su raíz cuadrada es 6. La media geométrica se usa con factores multiplicativos y con tasas de crecimiento."
          },
          "explain": {
            "es": "Si respondiste 6,5, has calculado la media aritmética. La geométrica no promedia la suma sino el producto, y por eso es menor o igual que la aritmética cuando los valores son positivos. Su uso correcto aparece con tasas acumuladas, no con magnitudes aditivas."
          },
          "xp": 10
        },
        {
          "id": "A3-L4-E2",
          "type": "numeric",
          "prompt": {
            "es": "Media armónica de 3 y 6.",
            "en": "Harmonic mean of 3 and 6."
          },
          "answer": 4,
          "tol": 0.01,
          "hint": {
            "es": "Suma los inversos, divide el número de datos entre esa suma."
          },
          "solution": {
            "es": "Los inversos son un tercio y un sexto, que suman un medio. Dos dividido entre un medio da 4, que es la media armónica de 3 y 6."
          },
          "explain": {
            "es": "Si respondiste 4,5, has promediado de forma aritmética. La armónica aparece cuando se promedian cocientes con denominador variable, como velocidades o rendimientos por unidad de tiempo. Su valor es siempre menor o igual que la geométrica y que la aritmética."
          },
          "xp": 10
        },
        {
          "id": "A3-L4-E3",
          "type": "short",
          "prompt": {
            "es": "Para velocidades medias usa la media:",
            "en": "For average speeds use the mean:"
          },
          "answers": [
            "armonica",
            "media armonica",
            "la armonica"
          ],
          "hint": {
            "es": "El tiempo total manda, no la distancia total."
          },
          "solution": {
            "es": "Para velocidades medias se usa la media armónica, porque la velocidad es una razón entre distancia y tiempo y los tiempos se acumulan al recorrer tramos iguales."
          },
          "explain": {
            "es": "Si respondiste «aritmética», has promediado velocidades como si fueran magnitudes aditivas. Recorrer dos tramos iguales a 60 y a 40 km/h no da una media de 50, sino de 48: se tarda más en el tramo lento y ese tiempo pesa más en el total. La armónica recoge ese efecto."
          },
          "xp": 10
        },
        {
          "id": "A3-L4-E4",
          "type": "truefalse",
          "prompt": {
            "es": "Para valores positivos, la media armónica es menor o igual que la geométrica, y esta menor o igual que la aritmética.",
            "en": "For positive values, the harmonic mean is less than or equal to the geometric mean, and this to the arithmetic mean."
          },
          "answer": true,
          "hint": {
            "es": "Piensa en el orden de las tres medias, no en una igualdad."
          },
          "solution": {
            "es": "Para valores positivos se cumple que la armónica es menor o igual que la geométrica, y esta menor o igual que la aritmética. La igualdad solo se da cuando todos los valores son idénticos."
          },
          "explain": {
            "es": "La desigualdad entre medias es una regla matemática, no una coincidencia: la armónica castiga los valores pequeños, la geométrica los compensa multiplicativamente y la aritmética los suma sin más. Por eso la armónica nunca supera a la geométrica, ni esta a la aritmética, salvo cuando todos los datos son iguales."
          },
          "xp": 10
        },
        {
          "id": "A3-L4-E5",
          "type": "numeric",
          "prompt": {
            "es": "Inversión: +20 % y -20 %. Media geométrica (factor).",
            "en": "Investment: +20% and -20%. Geometric mean (factor)."
          },
          "answer": 0.9798,
          "tol": 0.001,
          "hint": {
            "es": "Convierte las tasas en factores y multiplícalos antes de sacar raíz."
          },
          "solution": {
            "es": "Los factores son 1,2 y 0,8, cuyo producto es 0,96. La raíz cuadrada de 0,96 es aproximadamente 0,9798, es decir, una pérdida media del 2 % anual."
          },
          "explain": {
            "es": "Si promediaste 20 % y menos 20 % y obtuviste cero, has usado la aritmética. En rentabilidades compuestas los factores se multiplican, y una subida del 20 % seguida de una caída del 20 % deja menos capital que al principio. La media geométrica capta esa asimetría."
          },
          "xp": 10
        }
      ]
    },
    {
      "id": "A3-L5",
      "slug": "cuando-usar-cada-media",
      "minutes": 10,
      "title": {
        "es": "Cuándo usar cada media",
        "en": "When to use each mean"
      },
      "hook": {
        "es": "Elegir la media equivocada es como usar un destornillador como martillo: funciona, pero mal.",
        "en": "Choosing the wrong mean is like using a screwdriver as a hammer: it works, but badly."
      },
      "theory": {
        "es": "**Aritmética**: datos simétricos, sin outliers, unidades aditivas (altura, peso).\n**Mediana**: datos asimétricos o con outliers (sueldos, precios).\n**Moda**: datos categóricos, detectar picos.\n**Geométrica**: tasas de crecimiento compuestas (rentabilidades, población).\n**Armónica**: velocidades, ratios (km/h, €/unidad).\n**Ponderada**: cuando los valores tienen importancias distintas.",
        "en": "**Arithmetic**: symmetric data, no outliers, additive units (height, weight).\n**Median**: skewed data or outliers (salaries, prices).\n**Mode**: categorical data, detecting peaks.\n**Geometric**: compound growth rates (returns, population).\n**Harmonic**: speeds, ratios (km/h, €/unit).\n**Weighted**: when values have different importance."
      },
      "formulas": [],
      "example": {
        "es": "Velocidad media de un viaje: 60 km a 30 km/h y 60 km a 60 km/h. Media aritmética = 45 km/h (mal). Armónica = 2/(1/30+1/60) = 40 km/h (correcto).",
        "en": "Average speed of a trip: 60 km at 30 km/h and 60 km at 60 km/h. Arithmetic mean = 45 km/h (wrong). Harmonic = 2/(1/30+1/60) = 40 km/h (correct)."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Para sueldos (asimétricos) usa...",
            "en": "For salaries (skewed) use..."
          },
          "answer": 0,
          "hint": {
            "es": "Robusta.",
            "en": "Robust."
          },
          "solution": {
            "es": "Mediana.",
            "en": "Median."
          },
          "choices": [
            {
              "es": "mediana",
              "en": "mediana"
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
            "es": "Para rentabilidades anuales compuestas usa...",
            "en": "For compound annual returns use..."
          },
          "answer": 0,
          "hint": {
            "es": "Geométrica.",
            "en": "Geometric."
          },
          "solution": {
            "es": "Geométrica.",
            "en": "Geometric."
          },
          "choices": [
            {
              "es": "geométrica",
              "en": "geométrica"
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
            "es": "Para color favorito usa...",
            "en": "For favorite color use..."
          },
          "answer": 0,
          "hint": {
            "es": "Moda.",
            "en": "Mode."
          },
          "solution": {
            "es": "Moda.",
            "en": "Mode."
          },
          "choices": [
            {
              "es": "moda",
              "en": "moda"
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
          "es": "**Error común:** reportar solo la media. Siempre reporta media + mediana (y desviación) para que el lector vea la asimetría.",
          "en": "**Common mistake:** reporting only the mean. Always report mean + median (+ spread) so the reader sees skewness."
        }
      ],
      "exercises": [
        {
          "id": "A3-L5-E1",
          "type": "short",
          "prompt": {
            "es": "Para datos simétricos sin outliers usa:",
            "en": "For symmetric data without outliers use:"
          },
          "answers": [
            "la media aritmetica",
            "media aritmetica",
            "la media",
            "aritmetica"
          ],
          "hint": {
            "es": "Con datos simétricos, la media no se deja arrastrar."
          },
          "solution": {
            "es": "Para datos simétricos sin valores atípicos se usa la media aritmética, porque aprovecha toda la información y coincide aproximadamente con la mediana. Su sensibilidad a los extremos no importa cuando no los hay."
          },
          "explain": {
            "es": "Si respondiste «mediana», has elegido el resumen robusto por precaución innecesaria. Cuando la distribución es simétrica, media y mediana coinciden y la media usa mejor la información disponible. La mediana se prefiere cuando hay asimetría o valores extremos que podrían distorsionar."
          },
          "xp": 10
        },
        {
          "id": "A3-L5-E2",
          "type": "mcq",
          "prompt": {
            "es": "Para velocidad media usa:",
            "en": "For average speed use:"
          },
          "choices": [
            {
              "es": "Aritmética",
              "en": "Arithmetic"
            },
            {
              "es": "Geométrica",
              "en": "Geometric"
            },
            {
              "es": "Armónica",
              "en": "Harmonic"
            },
            {
              "es": "Moda",
              "en": "Mode"
            }
          ],
          "answer": 2,
          "hint": {
            "es": "Es la media que aparece al promediar cocientes con tiempos en el denominador."
          },
          "solution": {
            "es": "Para una velocidad media se usa la media armónica, porque la velocidad es una razón entre distancia y tiempo y el tiempo se acumula tramo a tramo."
          },
          "explain": {
            "es": "Si respondiste «aritmética», has tratado las velocidades como si fueran aditivas. La media correcta depende de la estructura del problema: si se recorren distancias iguales, los tiempos desiguales hacen que la armónica describa la velocidad efectiva del trayecto. Por eso el resultado depende de si los tramos son iguales en distancia o en tiempo."
          },
          "xp": 10
        },
        {
          "id": "A3-L5-E3",
          "type": "short",
          "prompt": {
            "es": "Para datos categóricos usa:",
            "en": "For categorical data use:"
          },
          "answers": [
            "la moda",
            "moda"
          ],
          "hint": {
            "es": "Solo necesita contar frecuencias, sin sumar ni ordenar."
          },
          "solution": {
            "es": "Para datos categóricos se usa la moda, porque es el único resumen que no exige operaciones aritméticas ni un orden entre categorías. Indica la categoría más frecuente."
          },
          "explain": {
            "es": "Si respondiste «media», has aplicado una operación que no tiene sentido con etiquetas. La media exige sumar y la mediana exige ordenar; ninguna de las dos es posible con categorías como canal de compra o color. La moda responde a la pregunta correcta: qué categoría aparece más."
          },
          "xp": 10
        },
        {
          "id": "A3-L5-E4",
          "type": "truefalse",
          "prompt": {
            "es": "Reportar solo la media puede ocultar asimetría.",
            "en": "Reporting only the mean can hide skewness."
          },
          "answer": true,
          "hint": {
            "es": "Piensa qué información se pierde al reducir una distribución a un número."
          },
          "solution": {
            "es": "Verdadero: reportar solo la media puede ocultar asimetría, valores atípicos y diferencias entre grupos. Acompañarla de la mediana, la dispersión y un gráfico da una imagen más fiel."
          },
          "explain": {
            "es": "Si respondiste «falso», conviene recordar que dos conjuntos muy distintos pueden compartir media. Un informe que solo cita el promedio invita a imaginar una distribución simétrica que puede no existir. La transparencia exige al menos un resumen de dispersión y una idea de la forma."
          },
          "xp": 10
        },
        {
          "id": "A3-L5-E5",
          "type": "short",
          "prompt": {
            "es": "Para rentabilidades compuestas usa:",
            "en": "For compound returns use:"
          },
          "answers": [
            "geometrica",
            "media geometrica",
            "la geometrica"
          ],
          "hint": {
            "es": "Las rentabilidades se acumulan multiplicando factores."
          },
          "solution": {
            "es": "Para rentabilidades compuestas se usa la media geométrica, porque el capital se multiplica periodo a periodo y la media aritmética sobreestima el rendimiento real."
          },
          "explain": {
            "es": "Si respondiste «aritmética», has promediado tasas como si se sumaran. Una subida del 50 % y una caída del 50 % dan una media aritmética de cero, pero el capital final es un 25 % menor. La geométrica, calculada sobre los factores, refleja la pérdida real."
          },
          "xp": 10
        }
      ]
    },
    {
      "id": "A3-L6",
      "slug": "relacion-media-mediana",
      "minutes": 10,
      "title": {
        "es": "Relación entre media y mediana",
        "en": "Mean vs median relationship"
      },
      "hook": {
        "es": "La diferencia entre media y mediana es un detector de asimetría gratis.",
        "en": "The gap between mean and median is a free skewness detector."
      },
      "theory": {
        "es": "- **Simétrica**: media ≈ mediana ≈ moda.\n- **Asimétrica a la derecha** (cola derecha, ej. sueldos): media > mediana > moda.\n- **Asimétrica a la izquierda** (cola izquierda, ej. edades de jubilación): media < mediana < moda.\n\n**Coeficiente de asimetría de Pearson**: $g_1 = 3(\\bar x - \\tilde x)/s$. Signo indica dirección.",
        "en": "- **Symmetric**: mean ≈ median ≈ mode.\n- **Right-skewed** (right tail, e.g. salaries): mean > median > mode.\n- **Left-skewed** (left tail, e.g. retirement ages): mean < median < mode.\n\n**Pearson's skewness**: $g_1 = 3(\\bar x - \\tilde x)/s$. Sign indicates direction."
      },
      "formulas": [
        {
          "latex": "$g_1 = \\frac{3(\\bar x - \\tilde x)}{s}$",
          "name": {
            "es": "Asimetría de Pearson",
            "en": "Pearson skewness"
          }
        }
      ],
      "example": {
        "es": "Sueldos: media 58,4, mediana 24 → media > mediana → asimetría a la derecha (hay ricos que estiran la cola).",
        "en": "Salaries: mean 58.4, median 24 → mean > median → right-skewed (rich stretch the tail)."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Si media > mediana, la asimetría es...",
            "en": "If mean > median, skewness is..."
          },
          "answer": 0,
          "hint": {
            "es": "A la derecha.",
            "en": "Right."
          },
          "solution": {
            "es": "A la derecha (positiva).",
            "en": "Right (positive)."
          },
          "choices": [
            {
              "es": "derecha",
              "en": "derecha"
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
            "es": "Si media = mediana = moda, la distribución es...",
            "en": "If mean = median = mode, the distribution is..."
          },
          "answer": 0,
          "hint": {
            "es": "Simétrica.",
            "en": "Symmetric."
          },
          "solution": {
            "es": "Simétrica.",
            "en": "Symmetric."
          },
          "choices": [
            {
              "es": "simétrica",
              "en": "simétrica"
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
            "es": "Asimetría de Pearson: media 10, mediana 8, s=2: g1.",
            "en": "Pearson skewness: mean 10, median 8, s=2: g1."
          },
          "answer": 0,
          "tol": 0.01,
          "hint": {
            "es": "3·(10-8)/2.",
            "en": "3·(10-8)/2."
          },
          "solution": {
            "es": "3·2/2 = 3.",
            "en": "3·2/2 = 3."
          },
          "choices": [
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
            },
            {
              "es": "6",
              "en": "6"
            }
          ]
        }
      ],
      "misconceptions": [
        {
          "es": "**Error común:** asumir que asimetría = 'malo'. Es solo una forma; muchas variables naturales son asimétricas (ingresos, tiempos de espera).",
          "en": "**Common mistake:** assuming skewness = 'bad'. It's just a shape; many natural variables are skewed (incomes, waiting times)."
        }
      ],
      "exercises": [
        {
          "id": "A3-L6-E1",
          "type": "short",
          "prompt": {
            "es": "Si media > mediana, la asimetría es:",
            "en": "If mean > median, skewness is:"
          },
          "answers": [
            "derecha",
            "a la derecha",
            "asimetria a la derecha"
          ],
          "hint": {
            "es": "La cola larga tira de la media hacia arriba."
          },
          "solution": {
            "es": "Si la media supera a la mediana, la asimetría es hacia la derecha, porque los valores altos estiran la media mientras la mediana permanece en el centro."
          },
          "explain": {
            "es": "Si respondiste «izquierda», has invertido la relación. En una distribución con cola derecha, unos pocos valores muy altos elevan la media por encima de la mediana. La regla práctica es sencilla: la cola tira del lado hacia el que apunta, y la media la sigue."
          },
          "xp": 10
        },
        {
          "id": "A3-L6-E2",
          "type": "mcq",
          "prompt": {
            "es": "Distribución simétrica: media vs mediana:",
            "en": "Symmetric distribution: mean vs median:"
          },
          "choices": [
            {
              "es": "Media > mediana",
              "en": "Mean > median"
            },
            {
              "es": "Media < mediana",
              "en": "Mean < median"
            },
            {
              "es": "Media ≈ mediana",
              "en": "Mean ≈ median"
            },
            {
              "es": "No se puede saber",
              "en": "Cannot know"
            }
          ],
          "answer": 2,
          "hint": {
            "es": "Piensa qué ocurre con los extremos cuando la distribución es simétrica."
          },
          "solution": {
            "es": "En una distribución simétrica, la media y la mediana coinciden aproximadamente, porque los extremos se compensan a ambos lados. Las diferencias aparecen con la asimetría."
          },
          "explain": {
            "es": "Si respondiste que no se puede saber, conviene recordar la definición de simetría: la mitad izquierda refleja a la derecha, así que el centro de gravedad y el valor central caen en el mismo punto. La igualdad es aproximada en muestras y exacta en distribuciones teóricas simétricas."
          },
          "xp": 10
        },
        {
          "id": "A3-L6-E3",
          "type": "numeric",
          "prompt": {
            "es": "Pearson: media 12, mediana 10, s=4: g1.",
            "en": "Pearson: mean 12, median 10, s=4: g1."
          },
          "answer": 1.5,
          "tol": 0.01,
          "hint": {
            "es": "Aplica la fórmula de Pearson con la desviación dada."
          },
          "solution": {
            "es": "La diferencia entre media y mediana es 2, multiplicada por 3 da 6, y dividida entre 4 resulta 1,5. Un valor positivo indica asimetría hacia la derecha."
          },
          "explain": {
            "es": "Si obtuviste 0,5, olvidaste multiplicar por tres. El coeficiente de Pearson usa el factor tres para aproximar el tercer momento y facilitar la comparación. Su signo es lo más informativo: positivo indica cola derecha y negativo, cola izquierda. Conviene acompañarlo del histograma para confirmar la forma que sugiere el número."
          },
          "xp": 10
        },
        {
          "id": "A3-L6-E4",
          "type": "truefalse",
          "prompt": {
            "es": "La asimetría siempre es 'mala'.",
            "en": "Skewness is always 'bad'."
          },
          "answer": false,
          "hint": {
            "es": "Piensa si una distribución asimétrica es un error o una forma."
          },
          "solution": {
            "es": "Falso: la asimetría no es buena ni mala, es una propiedad de la forma de la distribución. Lo que importa es reconocerla y elegir resúmenes adecuados, no eliminarla."
          },
          "explain": {
            "es": "Si respondiste «verdadero», has confundido una característica con un defecto. Los ingresos o los tiempos de espera son asimétricos por naturaleza, y eso no los invalida. El problema aparece cuando se aplican métodos que suponen simetría sin comprobarla. La asimetría se describe y se declara; corregirla exige transformar o cambiar de modelo."
          },
          "xp": 10
        },
        {
          "id": "A3-L6-E5",
          "type": "short",
          "prompt": {
            "es": "Sueldos típicamente tienen asimetría:",
            "en": "Salaries typically have skewness:"
          },
          "answers": [
            "derecha",
            "a la derecha",
            "asimetria a la derecha"
          ],
          "hint": {
            "es": "Hay muchos sueldos medios y unos pocos muy altos."
          },
          "solution": {
            "es": "Los sueldos suelen tener asimetría hacia la derecha, porque la mayoría se concentra en valores medios y bajos, mientras unos pocos salarios muy altos forman una cola larga."
          },
          "explain": {
            "es": "Si respondiste «izquierda», has imaginado una cola de sueldos muy bajos. En la práctica, el mínimo está acotado por la legislación y el máximo no, así que la cola se extiende hacia arriba. Esa forma explica por qué el sueldo mediano es más representativo que el medio."
          },
          "xp": 10
        }
      ]
    }
  ]
};
