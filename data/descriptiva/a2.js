export default {
  "id": "A2",
  "slug": "tablas-y-graficos",
  "title": {
    "es": "A2 — Tablas y gráficos",
    "en": "A2 — Tables and graphs"
  },
  "summary": {
    "es": "Frecuencias, histogramas, series temporales y cómo mienten los gráficos.",
    "en": "Frequencies, histograms, time series and how graphs lie."
  },
  "lessons": [
    {
      "id": "A2-L1",
      "slug": "frecuencias",
      "minutes": 11,
      "title": {
        "es": "Frecuencias absolutas, relativas y acumuladas",
        "en": "Absolute, relative and cumulative frequencies"
      },
      "hook": {
        "es": "Antes de dibujar nada, cuenta. La frecuencia es el primer resumen de cualquier dato.",
        "en": "Before drawing anything, count. Frequency is the first summary of any data."
      },
      "theory": {
        "es": "**Frecuencia absoluta** $n_i$: cuántas veces aparece el valor $i$.\n**Frecuencia relativa** $f_i = n_i/N$: proporción del total.\n**Frecuencia acumulada** $F_k = \\sum_{i\\le k} f_i$: proporción hasta el valor $k$.\n\nLa relativa permite comparar grupos de distinto tamaño. La acumulada responde '¿qué porcentaje está por debajo de X?'.",
        "en": "**Absolute frequency** $n_i$: how many times value $i$ appears.\n**Relative frequency** $f_i = n_i/N$: proportion of total.\n**Cumulative frequency** $F_k = \\sum_{i\\le k} f_i$: proportion up to value $k$.\n\nRelative lets you compare groups of different sizes. Cumulative answers 'what percentage is below X?'."
      },
      "formulas": [
        {
          "latex": "$f_i = n_i/N$",
          "name": {
            "es": "Frecuencia relativa",
            "en": "Relative frequency"
          }
        },
        {
          "latex": "$F_k = \\sum_{i\\le k} f_i$",
          "name": {
            "es": "Frecuencia acumulada",
            "en": "Cumulative frequency"
          }
        }
      ],
      "example": {
        "es": "Notas de 20 alumnos: 5 sacan 5, 8 sacan 6, 7 sacan 7. Frec. relativa del 6 = 8/20 = 0,40 (40 %). Acumulada hasta 6 = (5+8)/20 = 0,65.",
        "en": "Grades of 20 students: 5 get 5, 8 get 6, 7 get 7. Relative freq of 6 = 8/20 = 0.40 (40%). Cumulative up to 6 = (5+8)/20 = 0.65."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Total 50, valor aparece 10 veces: frec. relativa.",
            "en": "Total 50, value appears 10 times: relative freq."
          },
          "answer": 3,
          "tol": 0.001,
          "hint": {
            "es": "10/50.",
            "en": "10/50."
          },
          "solution": {
            "es": "0,20 (20 %).",
            "en": "0.20 (20%)."
          },
          "choices": [
            {
              "es": "-0.8",
              "en": "-0.8"
            },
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
            }
          ]
        },
        {
          "prompt": {
            "es": "Frecuencias relativas 0,3 y 0,5: acumulada.",
            "en": "Relative freqs 0.3 and 0.5: cumulative."
          },
          "answer": 1,
          "tol": 0.001,
          "hint": {
            "es": "0,3+0,5.",
            "en": "0.3+0.5."
          },
          "solution": {
            "es": "0,80.",
            "en": "0.80."
          },
          "choices": [
            {
              "es": "1.6",
              "en": "1.6"
            },
            {
              "es": "0.8",
              "en": "0.8"
            },
            {
              "es": "-0.2",
              "en": "-0.2"
            },
            {
              "es": "1.8",
              "en": "1.8"
            }
          ]
        },
        {
          "prompt": {
            "es": "¿Para qué sirve la frecuencia acumulada?",
            "en": "What is cumulative frequency for?"
          },
          "answer": 0,
          "hint": {
            "es": "Porcentaje por debajo de X.",
            "en": "Percentage below X."
          },
          "solution": {
            "es": "Saber qué % está por debajo de un valor.",
            "en": "Know what % is below a value."
          },
          "choices": [
            {
              "es": "percentil",
              "en": "percentil"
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
          "es": "**Error común:** sumar frecuencias relativas y obtener algo distinto de 1 (o 100 %). Si no suma 1, hay un error de cálculo o faltan categorías.",
          "en": "**Common mistake:** summing relative frequencies and not getting 1 (or 100%). If it doesn't sum to 1, there's a calculation error or missing categories."
        }
      ],
      "exercises": [
        {
          "id": "A2-L1-E1",
          "type": "numeric",
          "prompt": {
            "es": "Total 40, valor aparece 8 veces: frecuencia relativa (tanto por uno, no en %).",
            "en": "Total 40, value appears 8 times: relative freq."
          },
          "answer": 0.2,
          "tol": 0.001,
          "hint": {
            "es": "Divide el recuento entre el total de observaciones."
          },
          "solution": {
            "es": "8 entre 40 es 0,20, así que la frecuencia relativa es 0,20, equivalente al 20 %. La frecuencia relativa reparte el total en partes y siempre suma uno."
          },
          "explain": {
            "es": "Si respondiste 8, has dado la frecuencia absoluta, no la relativa. La absoluta cuenta cuántas veces aparece un valor; la relativa lo divide entre el total para comparar entre conjuntos de distinto tamaño. Con 40 observaciones, ocho casos representan una quinta parte."
          },
          "xp": 10
        },
        {
          "id": "A2-L1-E2",
          "type": "numeric",
          "prompt": {
            "es": "Frecuencias relativas 0,25 y 0,35: acumulada (tanto por uno, no en %).",
            "en": "Relative freqs 0.25 and 0.35: cumulative."
          },
          "answer": 0.6,
          "tol": 0.001,
          "hint": {
            "es": "La acumulada suma las frecuencias relativas hasta ese punto."
          },
          "solution": {
            "es": "0,25 más 0,35 es 0,60, así que la frecuencia acumulada hasta ese valor es 0,60. Esa cifra indica que el 60 % de las observaciones son iguales o menores que ese valor."
          },
          "explain": {
            "es": "Si restaste en lugar de sumar, has calculado la diferencia entre frecuencias. La acumulada se construye sumando de menor a mayor y termina en uno cuando se recorre toda la tabla. Su interpretación es la de un porcentaje acumulado de casos."
          },
          "xp": 10
        },
        {
          "id": "A2-L1-E3",
          "type": "truefalse",
          "prompt": {
            "es": "La suma de frecuencias relativas siempre es 1.",
            "en": "Sum of relative frequencies is always 1."
          },
          "answer": true,
          "hint": {
            "es": "Piensa qué pasa si divides todos los recuentos entre el total."
          },
          "solution": {
            "es": "Verdadero: la suma de las frecuencias relativas es siempre 1, porque cada observación se reparte entre las categorías y no sobra ni falta ninguna. Expresada en porcentaje, suma 100 %."
          },
          "explain": {
            "es": "Si respondiste «falso», probablemente pensaste en datos con valores faltantes o en errores de redondeo. En una tabla completa, la suma debe dar uno; si no da, hay una categoría omitida o un error de cálculo. Esa comprobación es un control de calidad básico."
          },
          "xp": 10
        },
        {
          "id": "A2-L1-E4",
          "type": "short",
          "prompt": {
            "es": "La frecuencia absoluta es:",
            "en": "Absolute frequency is:"
          },
          "answers": [
            "el conteo",
            "conteo",
            "cuantas veces"
          ],
          "hint": {
            "es": "Cuenta casos, no proporciones."
          },
          "solution": {
            "es": "La frecuencia absoluta es el conteo: cuántas veces aparece cada valor en el conjunto de datos. La relativa divide ese conteo entre el total y la porcentual lo multiplica por cien."
          },
          "explain": {
            "es": "Si respondiste «la proporción», has descrito la frecuencia relativa. La absoluta es un número de casos y depende del tamaño de la muestra; la relativa permite comparar entre muestras distintas. Confundirlas lleva a comparar recuentos de conjuntos que no son comparables."
          },
          "xp": 10
        },
        {
          "id": "A2-L1-E5",
          "type": "numeric",
          "prompt": {
            "es": "Total 100, acumulada hasta X es 0,7: ¿cuántos casos por debajo?",
            "en": "Total 100, cumulative to X is 0.7: cases below?"
          },
          "answer": 70,
          "tol": 0.01,
          "hint": {
            "es": "La acumulada es una proporción: multiplícala por el total."
          },
          "solution": {
            "es": "0,7 por 100 es 70, así que hay 70 casos por debajo de ese valor. La frecuencia acumulada se interpreta como la proporción de observaciones que no superan el valor indicado."
          },
          "explain": {
            "es": "Si respondiste 30, has calculado el complementario: los casos por encima. La acumulada indica lo que queda por debajo o igual, y su complemento es lo que queda por encima. Distinguir ambos lados evita invertir la interpretación de percentiles y medianas."
          },
          "xp": 10
        }
      ]
    },
    {
      "id": "A2-L2",
      "slug": "histogramas",
      "minutes": 12,
      "title": {
        "es": "Histogramas y bins",
        "en": "Histograms and bins"
      },
      "hook": {
        "es": "Un histograma es una foto de la forma de tus datos. La elección de bins cambia la foto.",
        "en": "A histogram is a photo of your data's shape. The bin choice changes the photo."
      },
      "theory": {
        "es": "**Histograma**: barras contiguas que muestran la distribución de una variable cuantitativa continua. El eje X son **bins** (intervalos); el eje Y es frecuencia o densidad.\n\n**Regla de Sturges**: $k \\approx 1 + 3,322 \\log_{10}(n)$ bins.\n**Regla de la raíz**: $k \\approx \\sqrt{n}$.\n\nDemasiados bins → ruido; demasiado pocos → pierdes forma. No hay una única respuesta correcta.",
        "en": "**Histogram**: contiguous bars showing the distribution of a quantitative continuous variable. X-axis are **bins** (intervals); Y-axis is frequency or density.\n\n**Sturges' rule**: $k \\approx 1 + 3.322 \\log_{10}(n)$ bins.\n**Square-root rule**: $k \\approx \\sqrt{n}$.\n\nToo many bins → noise; too few → lose shape. No single right answer."
      },
      "formulas": [
        {
          "latex": "$k \\approx 1+3,322\\log_{10}(n)$",
          "name": {
            "es": "Regla de Sturges",
            "en": "Sturges' rule"
          }
        }
      ],
      "example": {
        "es": "Con n=100 datos, Sturges da k ≈ 1+3,322×2 = 7,6 → 8 bins. Raíz da 10 bins. Ambos razonables.",
        "en": "With n=100 data, Sturges gives k ≈ 1+3.322×2 = 7.6 → 8 bins. Square root gives 10. Both reasonable."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Sturges para n=1000: k ≈ ?",
            "en": "Sturges for n=1000: k ≈ ?"
          },
          "answer": 1,
          "tol": 0.5,
          "hint": {
            "es": "1+3,322×3.",
            "en": "1+3.322×3."
          },
          "solution": {
            "es": "≈ 11 bins.",
            "en": "≈ 11 bins."
          },
          "choices": [
            {
              "es": "10",
              "en": "10"
            },
            {
              "es": "11",
              "en": "11"
            },
            {
              "es": "22",
              "en": "22"
            },
            {
              "es": "12",
              "en": "12"
            }
          ]
        },
        {
          "prompt": {
            "es": "Raíz cuadrada para n=64: k ≈ ?",
            "en": "Square root for n=64: k ≈ ?"
          },
          "answer": 1,
          "tol": 0.5,
          "hint": {
            "es": "√64.",
            "en": "√64."
          },
          "solution": {
            "es": "8 bins.",
            "en": "8 bins."
          },
          "choices": [
            {
              "es": "16",
              "en": "16"
            },
            {
              "es": "8",
              "en": "8"
            },
            {
              "es": "7",
              "en": "7"
            },
            {
              "es": "9",
              "en": "9"
            }
          ]
        },
        {
          "prompt": {
            "es": "Si un histograma tiene barras separadas, es en realidad un...",
            "en": "If a histogram has separated bars, it's really a..."
          },
          "answer": 0,
          "hint": {
            "es": "Barras separadas = categórico.",
            "en": "Separated bars = categorical."
          },
          "solution": {
            "es": "Diagrama de barras (categórico), no histograma.",
            "en": "Bar chart (categorical), not histogram."
          },
          "choices": [
            {
              "es": "diagrama de barras",
              "en": "diagrama de barras"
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
          "es": "**Error común:** usar histograma para datos categóricos (barras separadas) o diagrama de barras para continuos (barras pegadas). La diferencia visual importa.",
          "en": "**Common mistake:** using histogram for categorical data (separated bars) or bar chart for continuous (touching bars). The visual difference matters."
        }
      ],
      "exercises": [
        {
          "id": "A2-L2-E1",
          "type": "numeric",
          "prompt": {
            "es": "Sturges para n=100: k ≈ (1+3,322·log10(100)).",
            "en": "Sturges for n=100: k ≈ (1+3.322·log10(100))."
          },
          "answer": 7.644,
          "tol": 0.5,
          "hint": {
            "es": "Sustituye n por 100 y calcula el logaritmo decimal."
          },
          "solution": {
            "es": "El logaritmo decimal de 100 es 2, así que 1 más 3,322 por 2 da 7,644. La regla de Sturges sugiere unos ocho intervalos para cien observaciones. El número de intervalos es entero: 7,644 se redondea a 8, así que se aceptan tanto 7,644 como 8."
          },
          "explain": {
            "es": "Si obtuviste 4,644, olvidaste el término inicial. Si obtuviste un número muy distinto, usaste logaritmo natural en lugar de decimal. La regla es una orientación, no una obligación: el número de intervalos se ajusta después según la forma de los datos."
          },
          "xp": 10
        },
        {
          "id": "A2-L2-E2",
          "type": "numeric",
          "prompt": {
            "es": "Raíz cuadrada para n=225: k ≈ ?",
            "en": "Square root for n=225: k ≈ ?"
          },
          "answer": 15,
          "tol": 0.5,
          "hint": {
            "es": "Calcula la raíz cuadrada del número de observaciones."
          },
          "solution": {
            "es": "La raíz cuadrada de 225 es 15, así que la regla sugiere unos 15 intervalos. Es una heurística sencilla que crece con el tamaño de la muestra."
          },
          "explain": {
            "es": "Si respondiste 112,5, dividiste entre dos en lugar de sacar la raíz. La regla de la raíz produce un número de intervalos que aumenta lentamente con n, evitando histogramas con demasiadas barras cuando hay muchos datos. Como toda heurística, se ajusta después."
          },
          "xp": 10
        },
        {
          "id": "A2-L2-E3",
          "type": "short",
          "prompt": {
            "es": "En un histograma, las barras son:",
            "en": "In a histogram, bars are:"
          },
          "answers": [
            "contiguas",
            "barras contiguas",
            "pegadas"
          ],
          "hint": {
            "es": "La variable es continua: no hay huecos entre intervalos."
          },
          "solution": {
            "es": "En un histograma las barras son contiguas, porque representan intervalos de una variable continua y no deben sugerir huecos entre valores. Las barras separadas se reservan para variables categóricas."
          },
          "explain": {
            "es": "Si respondiste «separadas», has aplicado la convención de un gráfico de barras a un histograma. La separación visual implica que entre dos categorías no hay valores intermedios; en una variable continua sí los hay. Esa diferencia es la que distingue ambos gráficos."
          },
          "xp": 10
        },
        {
          "id": "A2-L2-E4",
          "type": "truefalse",
          "prompt": {
            "es": "Demasiados bins siempre mejoran el histograma.",
            "en": "More bins always improve the histogram."
          },
          "answer": false,
          "hint": {
            "es": "Piensa en el ruido que aparece al dividir demasiado."
          },
          "solution": {
            "es": "Falso: demasiados intervalos producen un histograma ruidoso que oculta la forma de la distribución. Pocos intervalos la suavizan en exceso; el equilibrio depende del tamaño y de la dispersión."
          },
          "explain": {
            "es": "Si respondiste «verdadero», has confundido detalle con información. Con muchos intervalos, cada barra tiene pocos casos y las fluctuaciones aleatorias dominan el dibujo. El objetivo es ver la forma, y eso exige agrupar lo suficiente para que el ruido no la tape."
          },
          "xp": 10
        },
        {
          "id": "A2-L2-E5",
          "type": "short",
          "prompt": {
            "es": "El eje Y de un histograma suele ser:",
            "en": "The Y-axis of a histogram is usually:"
          },
          "answers": [
            "frecuencia o densidad",
            "frecuencia",
            "densidad"
          ],
          "hint": {
            "es": "Mide cuántos casos caen en cada intervalo."
          },
          "solution": {
            "es": "El eje vertical de un histograma representa la frecuencia o la densidad de los intervalos, es decir, cuántos casos caen en cada uno. El eje horizontal contiene la variable agrupada en intervalos."
          },
          "explain": {
            "es": "Si respondiste «la variable», has colocado los ejes al revés. La variable continua va en el eje horizontal y el recuento en el vertical. Esa convención permite comparar la forma de la distribución y detectar asimetrías, picos y valores extremos."
          },
          "xp": 10
        }
      ]
    },
    {
      "id": "A2-L3",
      "slug": "series-temporales",
      "minutes": 11,
      "title": {
        "es": "Series temporales",
        "en": "Time series"
      },
      "hook": {
        "es": "El tiempo lo cambia todo. Una media anual puede ocultar un pico en julio.",
        "en": "Time changes everything. An annual mean can hide a July peak."
      },
      "theory": {
        "es": "**Serie temporal**: datos ordenados en el tiempo. Gráfico de líneas.\n\n**Tendencia**: dirección a largo plazo (crecimiento, caída).\n**Estacionalidad**: patrón que se repite (ventas en Navidad).\n**Ruido**: fluctuación irregular.\n\n**Media móvil**: suaviza la serie para ver la tendencia. Cuidado: la media móvil 'retrasa' la señal.",
        "en": "**Time series**: data ordered in time. Line chart.\n\n**Trend**: long-term direction (growth, decline).\n**Seasonality**: repeating pattern (Christmas sales).\n**Noise**: irregular fluctuation.\n\n**Moving average**: smooths the series to see the trend. Caution: moving average 'lags' the signal."
      },
      "formulas": [
        {
          "latex": "$MA_t = \\frac{x_{t-k+1}+...+x_t}{k}$",
          "name": {
            "es": "Media móvil de k",
            "en": "k-period moving average"
          }
        }
      ],
      "example": {
        "es": "Ventas mensuales con pico en diciembre. La media móvil de 3 meses suaviza el pico pero lo muestra un mes después.",
        "en": "Monthly sales with December peak. 3-month moving average smooths the peak but shows it one month later."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Patrón que se repite cada año:",
            "en": "Pattern repeating every year:"
          },
          "answer": 0,
          "hint": {
            "es": "Estacional.",
            "en": "Seasonal."
          },
          "solution": {
            "es": "Estacionalidad.",
            "en": "Seasonality."
          },
          "choices": [
            {
              "es": "estacionalidad",
              "en": "estacionalidad"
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
            "es": "Media móvil de 3 con datos 10,20,30: resultado.",
            "en": "3-period moving average of 10,20,30: result."
          },
          "answer": 1,
          "tol": 0.01,
          "hint": {
            "es": "(10+20+30)/3.",
            "en": "(10+20+30)/3."
          },
          "solution": {
            "es": "20.",
            "en": "20."
          },
          "choices": [
            {
              "es": "40",
              "en": "40"
            },
            {
              "es": "20",
              "en": "20"
            },
            {
              "es": "19",
              "en": "19"
            },
            {
              "es": "21",
              "en": "21"
            }
          ]
        },
        {
          "prompt": {
            "es": "La media móvil tiene el defecto de...",
            "en": "Moving average's drawback is..."
          },
          "answer": 0,
          "hint": {
            "es": "Retrasa la señal.",
            "en": "Lags the signal."
          },
          "solution": {
            "es": "Retrasa la señal.",
            "en": "Lags the signal."
          },
          "choices": [
            {
              "es": "retraso",
              "en": "retraso"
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
          "es": "**Error común:** confundir correlación temporal con causalidad. 'Las ventas de helados y los ahogamientos suben en verano' no significa que uno cause el otro.",
          "en": "**Common mistake:** confusing temporal correlation with causation. 'Ice cream sales and drownings rise in summer' doesn't mean one causes the other."
        }
      ],
      "exercises": [
        {
          "id": "A2-L3-E1",
          "type": "short",
          "prompt": {
            "es": "Una serie temporal se grafica mejor con:",
            "en": "A time series is best plotted with:"
          },
          "answers": [
            "lineas",
            "con lineas",
            "grafico de lineas"
          ],
          "hint": {
            "es": "El orden temporal importa y debe verse como continuidad."
          },
          "solution": {
            "es": "Una serie temporal se representa con líneas, porque el orden cronológico es parte de la información y la línea muestra la continuidad entre periodos. Las barras separadas rompen esa idea de secuencia."
          },
          "explain": {
            "es": "Si respondiste «barras», has perdido la noción de continuidad temporal. En una serie, cada punto está condicionado por el anterior y el gráfico debe reflejarlo. El gráfico circular, además, no permite representar el paso del tiempo en absoluto. Sin continuidad visual, la comparación entre periodos consecutivos se pierde."
          },
          "xp": 10
        },
        {
          "id": "A2-L3-E2",
          "type": "numeric",
          "prompt": {
            "es": "Media móvil de 3: (12+15+18)/3.",
            "en": "3-period moving average: (12+15+18)/3."
          },
          "answer": 15,
          "tol": 0.01,
          "hint": {
            "es": "Suma los tres valores y divide entre tres."
          },
          "solution": {
            "es": "12 más 15 más 18 son 45, y 45 entre 3 es 15. La media móvil de tres periodos suaviza la serie y se asigna al centro de la ventana o al final, según la convención elegida."
          },
          "explain": {
            "es": "Si respondiste 45, has dado la suma sin dividir. La media móvil promedia la ventana para eliminar parte del ruido; sin la división, la cifra crece con el número de periodos y no es comparable entre ventanas. La elección de la ventana cambia el grado de suavizado y el retraso."
          },
          "xp": 10
        },
        {
          "id": "A2-L3-E3",
          "type": "short",
          "prompt": {
            "es": "Un patrón que se repite cada año se llama:",
            "en": "A pattern repeating every year is called:"
          },
          "answers": [
            "estacionalidad",
            "patron estacional"
          ],
          "hint": {
            "es": "El patrón vuelve con un periodo fijo, como cada año."
          },
          "solution": {
            "es": "Un patrón que se repite cada año se llama estacionalidad, porque tiene un periodo fijo y se repite con regularidad. La tendencia, en cambio, es la dirección a largo plazo."
          },
          "explain": {
            "es": "Si respondiste «tendencia», has descrito el movimiento general en lugar del ciclo. La estacionalidad se reconoce porque el patrón reaparece en el mismo periodo y se repite; la tendencia puede ser creciente o decreciente sin repetirse. Confundirlas lleva a interpretar una caída estacional como un problema estructural."
          },
          "xp": 10
        },
        {
          "id": "A2-L3-E4",
          "type": "truefalse",
          "prompt": {
            "es": "La media móvil suaviza la serie.",
            "en": "Moving average smooths the series."
          },
          "answer": true,
          "hint": {
            "es": "Promediar ventanas reduce las fluctuaciones puntuales."
          },
          "solution": {
            "es": "Verdadero: la media móvil suaviza la serie al promediar ventanas consecutivas, lo que reduce los picos y valles de corto plazo. El precio es un cierto retraso en la señal."
          },
          "explain": {
            "es": "Si respondiste «falso», conviene distinguir suavizar de eliminar. La media móvil reduce el ruido, pero no lo hace desaparecer ni corrige la estacionalidad si la ventana no cubre el ciclo completo. Además, introduce un retraso que puede confundirse con una caída real."
          },
          "xp": 10
        },
        {
          "id": "A2-L3-E5",
          "type": "short",
          "prompt": {
            "es": "Un aumento a largo plazo se llama:",
            "en": "A long-term increase is called:"
          },
          "answers": [
            "tendencia"
          ],
          "hint": {
            "es": "Es la dirección general, no el patrón que se repite."
          },
          "solution": {
            "es": "Un aumento sostenido a largo plazo se llama tendencia, porque describe la dirección general de la serie sin atender a las fluctuaciones de corto plazo. La estacionalidad sería un patrón que se repite."
          },
          "explain": {
            "es": "Si respondiste «estacionalidad», has confundido dirección con repetición. La tendencia indica hacia dónde va la serie en el largo plazo; la estacionalidad indica qué patrón vuelve cada periodo. Distinguirlas permite decidir si una subida es estructural o simplemente parte del ciclo anual."
          },
          "xp": 10
        }
      ]
    },
    {
      "id": "A2-L4",
      "slug": "diagrama-de-pareto",
      "minutes": 10,
      "title": {
        "es": "Diagrama de Pareto",
        "en": "Pareto chart"
      },
      "hook": {
        "es": "El 80 % de los problemas vienen del 20 % de las causas. Pareto lo hace visible.",
        "en": "80% of problems come from 20% of causes. Pareto makes it visible."
      },
      "theory": {
        "es": "**Pareto**: barras ordenadas de mayor a menor frecuencia + línea de acumulado. Identifica las 'pocas vitales' (vital few) frente a las 'muchas triviales' (trivial many).\n\n**Regla 80/20**: empírica, no ley. Sirve para priorizar: arregla primero lo que más pesa.",
        "en": "**Pareto**: bars sorted from highest to lowest frequency + cumulative line. Identifies the 'vital few' vs 'trivial many'.\n\n**80/20 rule**: empirical, not a law. Useful to prioritize: fix first what weighs most."
      },
      "formulas": [],
      "example": {
        "es": "Defectos de fabricación: arañazos (45 %), golpes (25 %), manchas (15 %), otros (15 %). Los dos primeros suman el 70 %: atácalos primero.",
        "en": "Manufacturing defects: scratches (45%), dents (25%), stains (15%), others (15%). The first two sum to 70%: tackle them first."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "En un Pareto, las barras se ordenan de...",
            "en": "In a Pareto, bars are sorted from..."
          },
          "answer": 0,
          "hint": {
            "es": "Mayor primero.",
            "en": "Largest first."
          },
          "solution": {
            "es": "Mayor a menor frecuencia.",
            "en": "Highest to lowest frequency."
          },
          "choices": [
            {
              "es": "mayor a menor",
              "en": "mayor a menor"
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
            "es": "La línea añadida es la frecuencia...",
            "en": "The added line is the... frequency."
          },
          "answer": 0,
          "hint": {
            "es": "Acumulada.",
            "en": "Cumulative."
          },
          "solution": {
            "es": "Acumulada.",
            "en": "Cumulative."
          },
          "choices": [
            {
              "es": "acumulada",
              "en": "acumulada"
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
            "es": "Pareto sirve para...",
            "en": "Pareto is for..."
          },
          "answer": 0,
          "hint": {
            "es": "Priorizar.",
            "en": "Prioritize."
          },
          "solution": {
            "es": "Priorizar acciones.",
            "en": "Prioritizing actions."
          },
          "choices": [
            {
              "es": "priorizar",
              "en": "priorizar"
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
          "es": "**Error común:** tomar el 80/20 como ley física. Es una heurística: a veces es 70/30 o 90/10. Mira los datos.",
          "en": "**Common mistake:** treating 80/20 as a physical law. It's a heuristic: sometimes 70/30 or 90/10. Look at the data."
        }
      ],
      "exercises": [
        {
          "id": "A2-L4-E1",
          "type": "short",
          "prompt": {
            "es": "Un Pareto ordena las barras de:",
            "en": "A Pareto sorts bars from:"
          },
          "answers": [
            "mayor a menor",
            "de mayor a menor"
          ],
          "hint": {
            "es": "El gráfico empieza por la categoría que más pesa."
          },
          "solution": {
            "es": "Un Pareto ordena las barras de mayor a menor frecuencia, para que la concentración se vea de inmediato. Si se ordenan de otra forma, el gráfico deja de ser un Pareto y se convierte en un diagrama de barras cualquiera."
          },
          "explain": {
            "es": "Si respondiste «menor a mayor», has invertido el orden que da sentido al gráfico. La lectura del Pareto depende de que la primera barra sea la mayor: así la línea acumulada sube rápido al principio y muestra cuántas pocas categorías concentran el total. Con otro orden, esa interpretación se pierde."
          },
          "xp": 10
        },
        {
          "id": "A2-L4-E2",
          "type": "truefalse",
          "prompt": {
            "es": "La regla 80/20 es una ley física exacta.",
            "en": "The 80/20 rule is an exact physical law."
          },
          "answer": false,
          "hint": {
            "es": "Piensa si siempre se cumple el 80/20 exacto."
          },
          "solution": {
            "es": "Falso: la regla 80/20 es una heurística, no una ley física. En algunos casos tres categorías concentran el 85 %, y en otros hacen falta diez para llegar al 80 %. Lo importante es identificar dónde se aplana la curva."
          },
          "explain": {
            "es": "Si respondiste «verdadero», has convertido una orientación en una obligación. Forzar el corte para que cuadre con la regla es un error frecuente: el gráfico debe mostrar la concentración real, sea 70/30, 90/10 o cualquier otra. La regla ayuda a esperar, no a concluir."
          },
          "xp": 10
        },
        {
          "id": "A2-L4-E3",
          "type": "short",
          "prompt": {
            "es": "La línea del Pareto representa:",
            "en": "The Pareto line represents:"
          },
          "answers": [
            "la frecuencia acumulada",
            "frecuencia acumulada",
            "acumulada"
          ],
          "hint": {
            "es": "Sube de izquierda a derecha y termina en el total."
          },
          "solution": {
            "es": "La línea del Pareto representa la frecuencia acumulada: suma las frecuencias relativas de izquierda a derecha y permite ver cuántas categorías hacen falta para alcanzar un porcentaje del total."
          },
          "explain": {
            "es": "Si respondiste «la media», has confundido un gráfico de concentración con un resumen de tendencia central. La línea acumulada responde a la pregunta de cuántas categorías concentran qué proporción, y su punto de aplanamiento indica dónde termina el grupo de categorías relevantes."
          },
          "xp": 10
        },
        {
          "id": "A2-L4-E4",
          "type": "mcq",
          "prompt": {
            "es": "Pareto se usa para:",
            "en": "Pareto is used to:"
          },
          "choices": [
            {
              "es": "Calcular medias",
              "en": "Compute means"
            },
            {
              "es": "Priorizar",
              "en": "Prioritize"
            },
            {
              "es": "Predecir",
              "en": "Predict"
            },
            {
              "es": "Normalizar",
              "en": "Normalize"
            }
          ],
          "answer": 1,
          "hint": {
            "es": "El gráfico responde a la pregunta de qué atacar primero."
          },
          "solution": {
            "es": "El Pareto se usa para priorizar: identifica las pocas categorías que concentran la mayor parte del problema o del valor. No explica causas ni predice, pero ordena el esfuerzo donde más pesa."
          },
          "explain": {
            "es": "Si respondiste «predecir», has pedido al gráfico algo que no puede dar. El Pareto describe la concentración actual de unas categorías y sirve para decidir dónde intervenir primero. La explicación causal exige otro análisis, y la predicción requiere un modelo con datos históricos y supuestos."
          },
          "xp": 10
        },
        {
          "id": "A2-L4-E5",
          "type": "truefalse",
          "prompt": {
            "es": "En Pareto, las pocas categorías vitales pesan más que las muchas triviales.",
            "en": "In Pareto, the vital few outweigh the trivial many."
          },
          "answer": true,
          "hint": {
            "es": "Contrasta el peso acumulado de la cabeza con el de la cola."
          },
          "solution": {
            "es": "Verdadero: en un Pareto, pocas categorías concentran la mayor parte del total y muchas aportan poco. Esa asimetría es la que justifica priorizar la cabeza y no repartir el esfuerzo por igual."
          },
          "explain": {
            "es": "Si respondiste «falso», conviene mirar la curva acumulada: sube rápido en las primeras barras y se aplana después. Esa forma muestra que las categorías vitales pesan más que las triviales. Cuando la curva es casi recta, no hay concentración y el principio no se aplica."
          },
          "xp": 10
        }
      ]
    },
    {
      "id": "A2-L5",
      "slug": "como-mienten-los-graficos",
      "minutes": 11,
      "title": {
        "es": "Cómo mienten los gráficos",
        "en": "How graphs lie"
      },
      "hook": {
        "es": "Un gráfico puede decir la verdad y aun así engañarte. El truco está en los ejes.",
        "en": "A graph can tell the truth and still deceive you. The trick is in the axes."
      },
      "theory": {
        "es": "**Trucos comunes**:\n- **Eje Y truncado**: empieza en 50 en vez de 0 → diferencias exageradas.\n- **Barras 3D**: distorsionan áreas.\n- **Escala logarítmica sin avisar**: parece lineal.\n- **Selección de periodo**: elegir el tramo que conviene.\n- **Gráfico circular con muchas categorías**: ilegible.\n\n**Defensa**: siempre mira los ejes, las unidades, el rango y la fuente.",
        "en": "**Common tricks**:\n- **Truncated Y-axis**: starts at 50 instead of 0 → exaggerated differences.\n- **3D bars**: distort areas.\n- **Log scale unannounced**: looks linear.\n- **Period selection**: pick the convenient stretch.\n- **Pie with many categories**: unreadable.\n\n**Defense**: always check axes, units, range and source."
      },
      "formulas": [],
      "example": {
        "es": "Dos gráficos de la misma subida del 5 %: uno con eje Y de 0 a 110 muestra una línea casi plana; otro de 95 a 105 muestra una subida dramática. Mismos datos.",
        "en": "Two charts of the same 5% rise: one with a Y axis from 0 to 110 shows an almost flat line; the other from 95 to 105 shows a dramatic rise. Same data."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Un eje Y que empieza en 50 exagera...",
            "en": "A Y-axis starting at 50 exaggerates..."
          },
          "answer": 0,
          "hint": {
            "es": "Diferencias.",
            "en": "Differences."
          },
          "solution": {
            "es": "Las diferencias.",
            "en": "The differences."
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
            "es": "Las barras 3D distorsionan...",
            "en": "3D bars distort..."
          },
          "answer": 0,
          "hint": {
            "es": "Áreas/volúmenes.",
            "en": "Areas/volumes."
          },
          "solution": {
            "es": "Áreas y volúmenes.",
            "en": "Areas and volumes."
          },
          "choices": [
            {
              "es": "areas",
              "en": "areas"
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
            "es": "Defensa principal al ver un gráfico:",
            "en": "Main defense when seeing a graph:"
          },
          "answer": 0,
          "hint": {
            "es": "Ejes.",
            "en": "Axes."
          },
          "solution": {
            "es": "Mirar los ejes y unidades.",
            "en": "Check axes and units."
          },
          "choices": [
            {
              "es": "mirar ejes",
              "en": "mirar ejes"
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
          "es": "**Error común:** creer que un gráfico 'miente' solo si los datos son falsos. Pueden ser verdaderos y aun así engañar por la presentación.",
          "en": "**Common mistake:** thinking a graph 'lies' only if data is false. Data can be true and still deceive through presentation."
        }
      ],
      "exercises": [
        {
          "id": "A2-L5-E1",
          "type": "mcq",
          "prompt": {
            "es": "Un eje Y truncado (empieza en 50) hace que:",
            "en": "A truncated Y-axis (starts at 50) makes:"
          },
          "choices": [
            {
              "es": "Las diferencias parezcan menores",
              "en": "Differences look smaller"
            },
            {
              "es": "Las diferencias parezcan mayores",
              "en": "Differences look larger"
            },
            {
              "es": "Los datos cambien",
              "en": "Data changes"
            },
            {
              "es": "Nada",
              "en": "Nothing"
            }
          ],
          "answer": 1,
          "hint": {
            "es": "Compara una subida de cinco puntos con un eje completo y con uno recortado."
          },
          "solution": {
            "es": "Un eje truncado hace que las diferencias parezcan mayores, porque el rango visible es más pequeño y cualquier variación ocupa una porción grande del gráfico. Los datos no cambian; cambia la impresión."
          },
          "explain": {
            "es": "Si respondiste que las diferencias parecen menores, has invertido el efecto. Al empezar el eje en 50, una subida de 50 a 55 ocupa todo el alto del gráfico, cuando en realidad es un aumento del 10 %. El truncamiento no miente en las cifras, pero exagera la pendiente visual."
          },
          "xp": 10
        },
        {
          "id": "A2-L5-E2",
          "type": "truefalse",
          "prompt": {
            "es": "Un gráfico con datos verdaderos puede engañar.",
            "en": "A graph with true data can deceive."
          },
          "answer": true,
          "hint": {
            "es": "Piensa en el eje, el periodo y la escala."
          },
          "solution": {
            "es": "Verdadero: un gráfico con datos verdaderos puede engañar por la presentación, por ejemplo con un eje truncado, una escala logarítmica no declarada o un periodo elegido para exagerar un cambio."
          },
          "explain": {
            "es": "Si respondiste «falso», has supuesto que la veracidad de los datos garantiza la del mensaje. La forma de representar también comunica: recortar el eje, cambiar la escala u ocultar el periodo altera la lectura sin falsificar ninguna cifra. Por eso la defensa es revisar ejes, unidades y contexto."
          },
          "xp": 10
        },
        {
          "id": "A2-L5-E3",
          "type": "short",
          "prompt": {
            "es": "Para defenderse, lo primero es mirar:",
            "en": "To defend yourself, first look at:"
          },
          "answers": [
            "los ejes y unidades",
            "ejes y unidades",
            "los ejes",
            "ejes"
          ],
          "hint": {
            "es": "Sin ellos no se sabe qué se está comparando."
          },
          "solution": {
            "es": "Lo primero es mirar los ejes y las unidades, porque determinan qué se está representando y en qué escala. Después conviene revisar el periodo, la fuente y el rango, pero sin ejes claros la lectura es provisional."
          },
          "explain": {
            "es": "Si respondiste «los colores» o «el título», has empezado por lo accesorio. Los colores y el título orientan, pero no permiten reconstruir la magnitud. Los ejes y las unidades son la información mínima para saber si una diferencia es grande o pequeña en la escala real."
          },
          "xp": 10
        },
        {
          "id": "A2-L5-E4",
          "type": "mcq",
          "prompt": {
            "es": "Las barras 3D son problemáticas porque:",
            "en": "3D bars are problematic because:"
          },
          "choices": [
            {
              "es": "Son bonitas",
              "en": "They are pretty"
            },
            {
              "es": "Distorsionan áreas",
              "en": "They distort areas"
            },
            {
              "es": "Son lentas",
              "en": "They are slow"
            },
            {
              "es": "No tienen color",
              "en": "They lack color"
            }
          ],
          "answer": 1,
          "hint": {
            "es": "Piensa en cómo crece el volumen al duplicar una dimensión."
          },
          "solution": {
            "es": "Las barras 3D son problemáticas porque distorsionan áreas y volúmenes: un valor el doble de alto no debería parecer mucho más grande. La percepción compara volumen, no solo altura, y la etiqueta no corrige esa impresión."
          },
          "explain": {
            "es": "Si respondiste que son bonitas, has descrito el motivo por el que se usan, no el problema. El 3D añade una dimensión que no existe en los datos y hace que las diferencias parezcan mayores de lo que son. La solución es usar barras planas con longitudes proporcionales."
          },
          "xp": 10
        },
        {
          "id": "A2-L5-E5",
          "type": "truefalse",
          "prompt": {
            "es": "Un gráfico circular con 12 categorías es fácil de leer.",
            "en": "A pie chart with 12 categories is easy to read."
          },
          "answer": false,
          "hint": {
            "es": "Cuenta cuántas porciones tendrías que comparar a ojo."
          },
          "solution": {
            "es": "Falso: un gráfico circular con doce categorías es difícil de leer porque las porciones son pequeñas y similares, y el ojo no compara ángulos con precisión. Las barras ordenadas comunican mejor en ese caso."
          },
          "explain": {
            "es": "Si respondiste «verdadero», has confiado en la familiaridad del gráfico. El problema no es el diseño sino la percepción: comparar doce ángulos es mucho más difícil que comparar doce longitudes. Cuando hay muchas categorías, el gráfico circular deja de informar y se convierte en decoración."
          },
          "xp": 10
        }
      ]
    },
    {
      "id": "A2-L6",
      "slug": "graficos-bivariados",
      "minutes": 11,
      "title": {
        "es": "Gráficos bivariados",
        "en": "Bivariate graphs"
      },
      "hook": {
        "es": "Una variable cuenta una historia; dos variables cuentan una relación.",
        "en": "One variable tells a story; two variables tell a relationship."
      },
      "theory": {
        "es": "**Scatter plot (nube de puntos)**: dos variables cuantitativas. Busca forma (lineal, curva), dirección (positiva/negativa) y fuerza.\n**Tabla de contingencia**: dos variables categóricas. Muestra frecuencias conjuntas.\n**Gráfico de barras agrupadas**: comparar categorías entre grupos.\n\nSiempre: etiqueta ejes con unidades, añade título y fuente.",
        "en": "**Scatter plot**: two quantitative variables. Look for shape (linear, curved), direction (positive/negative) and strength.\n**Contingency table**: two categorical variables. Shows joint frequencies.\n**Grouped bar chart**: compare categories across groups.\n\nAlways: label axes with units, add title and source."
      },
      "formulas": [],
      "example": {
        "es": "Altura vs peso de 100 personas: scatter plot. Si los puntos suben hacia la derecha, correlación positiva (más alto → más peso).",
        "en": "Height vs weight of 100 people: scatter plot. If points rise to the right, positive correlation (taller → heavier)."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Dos variables cuantitativas se grafican con:",
            "en": "Two quantitative variables are plotted with:"
          },
          "answer": 0,
          "hint": {
            "es": "Scatter plot.",
            "en": "Scatter plot."
          },
          "solution": {
            "es": "Scatter plot (nube de puntos).",
            "en": "Scatter plot."
          },
          "choices": [
            {
              "es": "scatter",
              "en": "scatter"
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
            "es": "Dos variables categóricas se resumen en:",
            "en": "Two categorical variables are summarized in:"
          },
          "answer": 0,
          "hint": {
            "es": "Tabla cruzada.",
            "en": "Cross table."
          },
          "solution": {
            "es": "Tabla de contingencia.",
            "en": "Contingency table."
          },
          "choices": [
            {
              "es": "tabla de contingencia",
              "en": "tabla de contingencia"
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
            "es": "Si al aumentar X, Y disminuye: correlación...",
            "en": "If as X increases, Y decreases: correlation..."
          },
          "answer": 0,
          "hint": {
            "es": "Negativa.",
            "en": "Negative."
          },
          "solution": {
            "es": "Negativa.",
            "en": "Negative."
          },
          "choices": [
            {
              "es": "negativa",
              "en": "negativa"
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
          "es": "**Error común:** ver un patrón en un scatter y concluir causalidad. La correlación no implica causalidad (confusores).",
          "en": "**Common mistake:** seeing a pattern in a scatter and concluding causation. Correlation does not imply causation (confounders)."
        }
      ],
      "exercises": [
        {
          "id": "A2-L6-E1",
          "type": "short",
          "prompt": {
            "es": "Altura vs peso se grafica con:",
            "en": "Height vs weight is plotted with:"
          },
          "answers": [
            "dispersion",
            "diagrama de dispersion",
            "scatter",
            "nube de puntos"
          ],
          "hint": {
            "es": "Dos variables cuantitativas piden puntos en un plano."
          },
          "solution": {
            "es": "Altura y peso se representan con un diagrama de dispersión, porque son dos variables cuantitativas y cada persona aporta un punto con dos coordenadas. El gráfico muestra dirección, forma y fuerza de la relación."
          },
          "explain": {
            "es": "Si respondiste «barras», has tratado una variable cuantitativa como categoría. Las barras comparan categorías; la dispersión muestra cómo se mueven juntas dos magnitudes. Elegir mal el gráfico oculta la relación o inventa una que no existe. Además, el gráfico permite detectar valores atípicos y grupos ocultos que un resumen numérico pasaría por alto."
          },
          "xp": 10
        },
        {
          "id": "A2-L6-E2",
          "type": "short",
          "prompt": {
            "es": "Género vs fumador/no se resume en:",
            "en": "Gender vs smoker/non is summarized in:"
          },
          "answers": [
            "tabla de contingencia",
            "contingencia",
            "tabla de doble entrada"
          ],
          "hint": {
            "es": "Dos variables categóricas se cruzan en una tabla."
          },
          "solution": {
            "es": "Género y hábito de fumar se resumen en una tabla de contingencia, que cruza las categorías de ambas variables y muestra el recuento de cada combinación. Después se comparan las proporciones por fila o por columna."
          },
          "explain": {
            "es": "Si respondiste «dispersión», has aplicado un gráfico para variables cuantitativas a dos categóricas. Los puntos no tienen coordenadas numéricas con sentido, así que el gráfico no informa. La tabla de contingencia es la herramienta correcta y permite calcular proporciones condicionadas."
          },
          "xp": 10
        },
        {
          "id": "A2-L6-E3",
          "type": "truefalse",
          "prompt": {
            "es": "Correlación implica causalidad.",
            "en": "Correlation implies causation."
          },
          "answer": false,
          "hint": {
            "es": "Piensa en el helado y los ahogamientos."
          },
          "solution": {
            "es": "Falso: la correlación no implica causalidad, porque puede existir un confusor que explique ambas variables, causalidad inversa o simple coincidencia. El diseño del estudio es lo que permite distinguir esos casos."
          },
          "explain": {
            "es": "Si respondiste «verdadero», has repetido el error más común del análisis de datos. Dos variables pueden moverse juntas porque una tercera influye en ambas, como el calor en el helado y los ahogamientos. Sin un diseño adecuado, la asociación es una pista, no una explicación."
          },
          "xp": 10
        },
        {
          "id": "A2-L6-E4",
          "type": "short",
          "prompt": {
            "es": "En un scatter, los puntos que suben a la derecha indican correlación:",
            "en": "In a scatter, points rising to the right indicate correlation:"
          },
          "answers": [
            "positiva",
            "correlacion positiva"
          ],
          "hint": {
            "es": "Al crecer X, crece Y."
          },
          "solution": {
            "es": "Si los puntos suben hacia la derecha, la correlación es positiva: al aumentar una variable, la otra tiende a aumentar. La dirección se lee de izquierda a derecha, y la fuerza depende de cuánto se estreche la nube."
          },
          "explain": {
            "es": "Si respondiste «negativa», has invertido la lectura: una correlación negativa dibuja la nube bajando hacia la derecha. La dirección indica el signo de la relación, no su fuerza; una nube muy dispersa puede ser positiva y apenas informar sobre el valor de la otra variable."
          },
          "xp": 10
        },
        {
          "id": "A2-L6-E5",
          "type": "truefalse",
          "prompt": {
            "es": "Siempre se deben etiquetar los ejes con unidades.",
            "en": "Axes should always be labeled with units."
          },
          "answer": true,
          "hint": {
            "es": "Sin unidades, un número del eje no se puede interpretar."
          },
          "solution": {
            "es": "Verdadero: los ejes deben etiquetarse con sus unidades, porque un valor sin unidad no es interpretable. La misma cifra puede significar metros, kilómetros o euros, y la conclusión cambia con la escala."
          },
          "explain": {
            "es": "Si respondiste «falso», conviene imaginar un eje con valores de 0 a 100 sin decir de qué. No se puede saber si es una puntuación, un porcentaje o una temperatura. La etiqueta y la unidad son parte del dato, no un adorno del gráfico."
          },
          "xp": 10
        }
      ]
    }
  ]
};
