export default {
  "id": "A0",
  "slug": "aritmetica-minima-vital",
  "title": {
    "es": "A0 — Aritmética mínima vital",
    "en": "A0 — Minimum vital arithmetic"
  },
  "summary": {
    "es": "De qué es un número a porcentajes y órdenes de magnitud. La base de todo lo demás.",
    "en": "From what a number is to percentages and orders of magnitude. The base for everything else."
  },
  "lessons": [
    {
      "id": "A0-L1",
      "slug": "que-es-un-numero",
      "minutes": 12,
      "title": {
        "es": "¿Qué es un número?",
        "en": "What is a number?"
      },
      "hook": {
        "es": "Antes de calcular nada, hay que saber qué estamos contando. Un número no es un símbolo: es una cantidad, y la cantidad depende de lo que midamos.",
        "en": "Before calculating anything, know what you are counting. A number is not a symbol: it is a quantity, and the quantity depends on what you measure."
      },
      "theory": {
        "es": "Un **número** representa una cantidad. Contar objetos nos da los **naturales** (1, 2, 3...). Medir puede darnos **fracciones** (1/2 litro) o **decimales** (0,5). El mismo objeto puede ser 1 (una manzana) o 150 (gramos). Por eso en estadística primero preguntamos: *¿qué variable mido y en qué unidades?*\n\nHay dos ideas distintas:\n- **Cardinal**: cuántos hay («hay 3 dados»).\n- **Ordinal**: en qué posición («tercer puesto»).\n\nEn estadística la mayoría de los datos son **cardinales** (cantidades), pero las escalas (nominal, ordinal, intervalo, razón) se estudian en el módulo A1.",
        "en": "A **number** represents a quantity. Counting objects gives **naturals** (1, 2, 3...). Measuring may give **fractions** (1/2 liter) or **decimals** (0.5). The same object can be 1 (an apple) or 150 (grams). That is why in statistics we first ask: *what variable do I measure and in what units?*\n\nTwo distinct ideas:\n- **Cardinal**: how many (\"3 dice\").\n- **Ordinal**: what position (\"third place\").\n\nIn statistics most data are **cardinal** (quantities), but scales (nominal, ordinal, interval, ratio) are studied in module A1."
      },
      "formulas": [
        {
          "latex": "$\\mathbb{N}=\\{1,2,3,\\dots\\}$",
          "name": {
            "es": "Naturales",
            "en": "Naturals"
          }
        }
      ],
      "example": {
        "es": "En una partida de Minecraft tienes 3 cofres con 12 lingotes cada uno. La cantidad total es 3 × 12 = 36 lingotes. El '3' cuenta cofres (cardinal), el '12' cuenta lingotes por cofre y el '36' es la cantidad total. Cambiar de unidad (lingotes → kilos) cambia el número pero no la cantidad.",
        "en": "In a Minecraft game you have 3 chests with 12 ingots each. The total quantity is 3 × 12 = 36 ingots. The '3' counts chests (cardinal), '12' counts ingots per chest and '36' is the total quantity. Changing units (ingots → kg) changes the number but not the quantity."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Si tengo 4 cajas con 7 manzanas cada una, ¿cuántas manzanas en total?",
            "en": "If I have 4 boxes with 7 apples each, total apples?"
          },
          "answer": 3,
          "tol": 0.01,
          "hint": {
            "es": "Multiplica cajas por manzanas por caja.",
            "en": "Multiply boxes by apples per box."
          },
          "solution": {
            "es": "4 × 7 = 28 manzanas.",
            "en": "4 × 7 = 28 apples."
          },
          "choices": [
            {
              "es": "56",
              "en": "56"
            },
            {
              "es": "29",
              "en": "29"
            },
            {
              "es": "27",
              "en": "27"
            },
            {
              "es": "28",
              "en": "28"
            }
          ]
        },
        {
          "prompt": {
            "es": "¿El resultado anterior es cardinal u ordinal?",
            "en": "Is the previous result cardinal or ordinal?"
          },
          "answer": 0,
          "hint": {
            "es": "¿Cuenta 'cuántos' o 'en qué posición'?",
            "en": "Does it count 'how many' or 'what position'?"
          },
          "solution": {
            "es": "Cardinal: cuenta cuántas manzanas hay.",
            "en": "Cardinal: it counts how many apples there are."
          },
          "choices": [
            {
              "es": "cardinal",
              "en": "cardinal"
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
            "es": "Si cada manzana pesa 150 g, ¿cuántos gramos en total?",
            "en": "If each apple weighs 150 g, total grams?"
          },
          "answer": 0,
          "tol": 0.01,
          "hint": {
            "es": "28 × 150.",
            "en": "28 × 150."
          },
          "solution": {
            "es": "28 × 150 = 4200 g. Mismo objeto, número distinto por unidad.",
            "en": "28 × 150 = 4200 g. Same object, different number by unit."
          },
          "choices": [
            {
              "es": "4200",
              "en": "4200"
            },
            {
              "es": "4201",
              "en": "4201"
            },
            {
              "es": "4199",
              "en": "4199"
            },
            {
              "es": "8400",
              "en": "8400"
            }
          ]
        }
      ],
      "misconceptions": [
        {
          "es": "**Error común:** creer que el número 'es' el objeto. No: el número mide una propiedad (cantidad, peso, longitud) en una unidad elegida. Cambiar de unidad cambia el número sin cambiar la realidad.",
          "en": "**Common mistake:** thinking the number 'is' the object. No: the number measures a property (quantity, weight, length) in a chosen unit. Changing units changes the number without changing reality."
        }
      ],
      "exercises": [
        {
          "id": "A0-L1-E1",
          "type": "mcq",
          "prompt": {
            "es": "¿Cuál es un ejemplo de dato cardinal?",
            "en": "Which is a cardinal datum?"
          },
          "choices": [
            {
              "es": "3er puesto en una carrera",
              "en": "3rd place in a race"
            },
            {
              "es": "150 cm de altura",
              "en": "150 cm height"
            },
            {
              "es": "Nota 'B'",
              "en": "Grade 'B'"
            },
            {
              "es": "Color rojo",
              "en": "Red color"
            }
          ],
          "answer": 1,
          "hint": {
            "es": "Busca una magnitud que se pueda medir y sumar."
          },
          "solution": {
            "es": "150 cm de altura es un dato cardinal porque expresa una cantidad medible. El tercer puesto es ordinal (posición) y la nota o el color son categorías, no cantidades."
          },
          "explain": {
            "es": "Has confundido cantidad con posición: el ordinal indica orden, no cuánto hay. Un dato cardinal se puede sumar y promediar; un ordinal solo se puede ordenar. La distinción importa porque solo las cantidades admiten operaciones aritméticas con sentido. Ordinal y cardinal se distinguen por lo que puedes hacer con el número."
          },
          "xp": 10
        },
        {
          "id": "A0-L1-E2",
          "type": "truefalse",
          "prompt": {
            "es": "'7' y '7,0' representan la misma cantidad.",
            "en": "'7' and '7.0' represent the same quantity."
          },
          "answer": true,
          "hint": {
            "es": "Fíjate en el valor, no en cuántos decimales se escriben."
          },
          "solution": {
            "es": "Verdadero: 7 y 7,0 representan la misma cantidad. El cero a la derecha no altera el valor, aunque sí puede indicar precisión en un contexto de medición."
          },
          "explain": {
            "es": "Si respondiste «falso», has confundido la escritura con el valor. Los ceros a la derecha no cambian la cantidad, pero en metrología pueden comunicar cuántos decimales son fiables. En un informe, sin embargo, escribir 7,0 puede indicar que la medición llegó a esa décima."
          },
          "xp": 10
        },
        {
          "id": "A0-L1-E3",
          "type": "numeric",
          "prompt": {
            "es": "Tengo 5 cajas con 8 caramelos cada una. ¿Cuántos caramelos en total?",
            "en": "5 boxes with 8 candies each. Total candies?"
          },
          "answer": 40,
          "tol": 0.01,
          "hint": {
            "es": "Multiplica el número de cajas por los caramelos de cada una."
          },
          "solution": {
            "es": "5 cajas por 8 caramelos dan 40 caramelos. La operación es una multiplicación de una razón (caramelos por caja) por un recuento (cajas), y el resultado está en caramelos."
          },
          "explain": {
            "es": "Si obtuviste otro número, revisa qué representa cada factor: cinco cuenta cajas y ocho cuenta caramelos por caja. Al multiplicarlos, las cajas se cancelan y quedan caramelos como unidad final. Comprobar las unidades del resultado es la forma más rápida de detectar una operación invertida."
          },
          "xp": 10
        },
        {
          "id": "A0-L1-E4",
          "type": "mcq",
          "prompt": {
            "es": "¿Qué cambia si paso de contar 'manzanas' a contar 'kilos de manzana'?",
            "en": "What changes if I switch from counting 'apples' to 'kg of apples'?"
          },
          "choices": [
            {
              "es": "La cantidad real de manzanas",
              "en": "The real amount of apples"
            },
            {
              "es": "El número usado para representarla",
              "en": "The number used to represent it"
            },
            {
              "es": "El color de las manzanas",
              "en": "The color of the apples"
            },
            {
              "es": "Nada",
              "en": "Nothing"
            }
          ],
          "answer": 1,
          "hint": {
            "es": "La fruta es la misma; lo que cambia es cómo la cuentas."
          },
          "solution": {
            "es": "Cambia el número usado para representar la cantidad, no la cantidad real. Contar manzanas y contar kilos son dos formas de medir la misma realidad con unidades distintas."
          },
          "explain": {
            "es": "Has confundido la medida con el objeto. La realidad no depende de la unidad elegida; solo cambia el número que la representa y su escala. Por eso los informes serios declaran siempre la unidad junto al número que la acompaña."
          },
          "xp": 10
        },
        {
          "id": "A0-L1-E5",
          "type": "numeric",
          "prompt": {
            "es": "Un cofre tiene 64 bloques de piedra. Si vacío 3 cofres iguales, ¿cuántos bloques?",
            "en": "A chest has 64 stone blocks. Empty 3 identical chests: blocks?"
          },
          "answer": 192,
          "tol": 0.01,
          "hint": {
            "es": "Cada cofre aporta la misma cantidad de bloques."
          },
          "solution": {
            "es": "Tres cofres con 64 bloques cada uno suman 192 bloques. Es una multiplicación de un recuento por una razón constante, y la unidad del resultado son bloques."
          },
          "explain": {
            "es": "Si sumaste 64 tres veces y obtuviste 192, el resultado es correcto. El error típico es multiplicar por dos o sumar 64 más 3, que mezclaría el recuento con el tamaño del cofre. La multiplicación sustituye a una suma repetida y evita contar cofre por cofre."
          },
          "xp": 10
        }
      ]
    },
    {
      "id": "A0-L2",
      "slug": "fracciones-decimales-porcentajes",
      "minutes": 14,
      "title": {
        "es": "Fracciones, decimales y porcentajes",
        "en": "Fractions, decimals and percentages"
      },
      "hook": {
        "es": "Un descuento del 25 % es lo mismo que 'un cuarto menos'. Tres formas de escribir la misma cantidad.",
        "en": "A 25% discount is the same as 'a quarter off'. Three ways to write the same quantity."
      },
      "theory": {
        "es": "Tres representaciones equivalentes:\n- **Fracción**: $\\frac{a}{b}$ (parte sobre total).\n- **Decimal**: coma/punto decimal.\n- **Porcentaje**: por cada 100.\n\nConversiones:\n- Fracción → decimal: divide $a\\div b$.\n- Decimal → porcentaje: multiplica por 100.\n- Porcentaje → decimal: divide entre 100.\n\nEjemplos: $\\frac{1}{4}=0,25=25\\%$. $\\frac{3}{8}=0,375=37,5\\%$.",
        "en": "Three equivalent representations:\n- **Fraction**: $\\frac{a}{b}$ (part over total).\n- **Decimal**: decimal point.\n- **Percentage**: per 100.\n\nConversions:\n- Fraction → decimal: divide $a\\div b$.\n- Decimal → percentage: multiply by 100.\n- Percentage → decimal: divide by 100.\n\nExamples: $\\frac{1}{4}=0.25=25\\%$. $\\frac{3}{8}=0.375=37.5\\%$."
      },
      "formulas": [
        {
          "latex": "$\\frac{a}{b}=a\\div b$",
          "name": {
            "es": "Fracción a decimal",
            "en": "Fraction to decimal"
          }
        },
        {
          "latex": "$p\\% = \\frac{p}{100}$",
          "name": {
            "es": "Porcentaje a fracción",
            "en": "Percentage to fraction"
          }
        }
      ],
      "example": {
        "es": "Un juego cuesta 60 € con un 15 % de descuento. El descuento es 60 × 0,15 = 9 €. Precio final 60 − 9 = 51 €. Equivalente: 60 × (1 − 0,15) = 60 × 0,85 = 51 €.",
        "en": "A game costs €60 with 15% off. Discount = 60 × 0.15 = €9. Final price 60 − 9 = €51. Equivalent: 60 × (1 − 0.15) = 60 × 0.85 = 51."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Convierte 3/5 a decimal.",
            "en": "Convert 3/5 to decimal."
          },
          "answer": 1,
          "tol": 0.001,
          "hint": {
            "es": "3 ÷ 5.",
            "en": "3 ÷ 5."
          },
          "solution": {
            "es": "3 ÷ 5 = 0,6.",
            "en": "3 ÷ 5 = 0.6."
          },
          "choices": [
            {
              "es": "1.2",
              "en": "1.2"
            },
            {
              "es": "0.6",
              "en": "0.6"
            },
            {
              "es": "-0.4",
              "en": "-0.4"
            },
            {
              "es": "1.6",
              "en": "1.6"
            }
          ]
        },
        {
          "prompt": {
            "es": "Convierte 0,375 a porcentaje.",
            "en": "Convert 0.375 to percentage."
          },
          "answer": 0,
          "tol": 0.01,
          "hint": {
            "es": "× 100.",
            "en": "× 100."
          },
          "solution": {
            "es": "0,375 × 100 = 37,5 %.",
            "en": "0.375 × 100 = 37.5%."
          },
          "choices": [
            {
              "es": "37.5",
              "en": "37.5"
            },
            {
              "es": "75",
              "en": "75"
            },
            {
              "es": "36.5",
              "en": "36.5"
            },
            {
              "es": "38.5",
              "en": "38.5"
            }
          ]
        },
        {
          "prompt": {
            "es": "Un item de 80 € con 20 % de descuento: precio final.",
            "en": "An €80 item with 20% off: final price."
          },
          "answer": 2,
          "tol": 0.01,
          "hint": {
            "es": "80 × 0,80.",
            "en": "80 × 0.80."
          },
          "solution": {
            "es": "80 × 0,80 = 64 €.",
            "en": "80 × 0.80 = €64."
          },
          "choices": [
            {
              "es": "63",
              "en": "63"
            },
            {
              "es": "65",
              "en": "65"
            },
            {
              "es": "64",
              "en": "64"
            },
            {
              "es": "128",
              "en": "128"
            }
          ]
        }
      ],
      "misconceptions": [
        {
          "es": "**Error común:** confundir 'porcentaje de' con 'porcentaje más'. Un aumento del 20 % y un descuento del 20 % no se cancelan: 100 → 120 → 96. Los porcentajes se multiplican, no se suman.",
          "en": "**Common mistake:** confusing 'percentage of' with 'percentage plus'. A 20% increase and 20% discount don't cancel: 100 → 120 → 96. Percentages multiply, not add."
        }
      ],
      "exercises": [
        {
          "id": "A0-L2-E1",
          "type": "numeric",
          "prompt": {
            "es": "Convierte 7/8 a decimal (en tanto por uno, no en %).",
            "en": "Convert 7/8 to decimal."
          },
          "answer": 0.875,
          "tol": 0.001,
          "hint": {
            "es": "Divide el numerador entre el denominador."
          },
          "solution": {
            "es": "Siete octavos equivalen a 0,875 porque 7 dividido entre 8 da exactamente 0,875. La fracción y el decimal son dos escrituras de la misma cantidad."
          },
          "explain": {
            "es": "Si obtuviste 1,142, has dividido al revés. La fracción a/b se convierte en decimal dividiendo a entre b, no b entre a; el resultado debe quedar entre cero y uno cuando el numerador es menor. Conviene recordar que una fracción propia siempre da un decimal menor que uno."
          },
          "xp": 10
        },
        {
          "id": "A0-L2-E2",
          "type": "numeric",
          "prompt": {
            "es": "Convierte 0,04 a porcentaje.",
            "en": "Convert 0.04 to percentage."
          },
          "answer": 4,
          "tol": 0.01,
          "hint": {
            "es": "Pasar de decimal a porcentaje es multiplicar por cien."
          },
          "solution": {
            "es": "0,04 equivale al 4 % porque se multiplica por 100. El porcentaje es una forma de expresar una proporción tomando como referencia cien partes."
          },
          "explain": {
            "es": "Si respondiste 0,4 %, has movido la coma una posición de menos. Multiplicar por cien desplaza la coma dos lugares: 0,04 pasa a 4, y el símbolo % sustituye al factor cien. El símbolo de porcentaje equivale a dividir entre cien, y por eso se puede multiplicar directamente."
          },
          "xp": 10
        },
        {
          "id": "A0-L2-E3",
          "type": "numeric",
          "prompt": {
            "es": "¿Qué porcentaje de 200 es 50?",
            "en": "What percent of 200 is 50?"
          },
          "answer": 25,
          "tol": 0.01,
          "hint": {
            "es": "Divide la parte entre el total y multiplica por cien."
          },
          "solution": {
            "es": "50 sobre 200 es 0,25, que equivale al 25 %. La parte es la cuarta parte del total, y esa relación se expresa como porcentaje multiplicando por cien."
          },
          "explain": {
            "es": "Si respondiste 50 %, has dividido entre cien en lugar de entre el total. El porcentaje se calcula con la parte sobre el total, y aquí el total es 200, no 100. Identificar correctamente el total es el paso que más errores evita en los cálculos de porcentajes."
          },
          "xp": 10
        },
        {
          "id": "A0-L2-E4",
          "type": "mcq",
          "prompt": {
            "es": "0,125 equivale a:",
            "en": "0.125 equals:"
          },
          "choices": [
            {
              "es": "1/4",
              "en": "1/4"
            },
            {
              "es": "1/8",
              "en": "1/8"
            },
            {
              "es": "1/5",
              "en": "1/5"
            },
            {
              "es": "1,25 %",
              "en": "1.25%"
            }
          ],
          "answer": 1,
          "hint": {
            "es": "Piensa en una fracción cuyo denominador sea una potencia de dos."
          },
          "solution": {
            "es": "0,125 equivale a 1/8, porque 1 dividido entre 8 da 0,125. El 1,25 % de la última opción es 0,0125, diez veces menor."
          },
          "explain": {
            "es": "Has duplicado el valor: 1/4 es 0,25. La confusión es frecuente porque 0,125 parece cercano a 0,25, pero basta dividir para comprobar que 1/8 es la mitad de 1/4. Conocer las equivalencias básicas entre fracciones y decimales ahorra cálculos y errores."
          },
          "xp": 10
        },
        {
          "id": "A0-L2-E5",
          "type": "numeric",
          "prompt": {
            "es": "Precio 120 €, descuento 15 %. Precio final.",
            "en": "Price €120, 15% off. Final price."
          },
          "answer": 102,
          "tol": 0.01,
          "hint": {
            "es": "Un descuento del 15 % deja el 85 % del precio."
          },
          "solution": {
            "es": "El precio final es 102, porque 120 multiplicado por 0,85 da 102. El descuento es de 18 unidades y el resultado conserva la unidad monetaria del precio original."
          },
          "explain": {
            "es": "Si restaste 15 al precio, has confundido puntos porcentuales con unidades monetarias. El 15 % se calcula sobre 120 y son 18, no 15, así que el precio final es 102. Aplicar el descuento sobre el precio original evita el error de acumular porcentajes."
          },
          "xp": 10
        }
      ]
    },
    {
      "id": "A0-L3",
      "slug": "ordenes-magnitud-notacion-cientifica",
      "minutes": 12,
      "title": {
        "es": "Órdenes de magnitud y notación científica",
        "en": "Orders of magnitude and scientific notation"
      },
      "hook": {
        "es": "La población mundial es ~8 × 10⁹. Un átomo mide ~10⁻¹⁰ m. Sin notación científica, los ceros nos comen.",
        "en": "World population ~8 × 10⁹. An atom ~10⁻¹⁰ m. Without scientific notation, zeros eat us."
      },
      "theory": {
        "es": "**Notación científica**: $a \\times 10^n$ con $1 \\le a < 10$ y $n$ entero.\n\n- $n>0$: número grande (mueve la coma a la derecha).\n- $n<0$: número pequeño (mueve la coma a la izquierda).\n\n**Orden de magnitud**: potencia de 10 más cercana. Sirve para *sentir* tamaños: un millón (10⁶) es mil veces mil (10³×10³).",
        "en": "**Scientific notation**: $a \\times 10^n$ with $1 \\le a < 10$ and integer $n$.\n\n- $n>0$: large number (move decimal right).\n- $n<0$: small number (move decimal left).\n\n**Order of magnitude**: nearest power of 10. Used to *feel* sizes: a million (10⁶) is a thousand thousands (10³×10³)."
      },
      "formulas": [
        {
          "latex": "$a\\times 10^n,\\; 1\\le a<10$",
          "name": {
            "es": "Notación científica",
            "en": "Scientific notation"
          }
        }
      ],
      "example": {
        "es": "Distancia Tierra-Sol ≈ 149 600 000 km = 1,496 × 10⁸ km. Un glóbulo rojo ≈ 0,000007 m = 7 × 10⁻⁶ m.",
        "en": "Earth-Sun distance ≈ 149,600,000 km = 1.496 × 10⁸ km. A red blood cell ≈ 0.000007 m = 7 × 10⁻⁶ m."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Escribe 5 400 000 en notación científica.",
            "en": "Write 5,400,000 in scientific notation."
          },
          "answer": 0,
          "hint": {
            "es": "5,4 × 10^?",
            "en": "5.4 × 10^?"
          },
          "solution": {
            "es": "5,4 × 10⁶.",
            "en": "5.4 × 10⁶."
          },
          "choices": [
            {
              "es": "5.4e6",
              "en": "5.4e6"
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
            "es": "Escribe 0,000083 en notación científica.",
            "en": "Write 0.000083 in scientific notation."
          },
          "answer": 0,
          "hint": {
            "es": "8,3 × 10^(-5).",
            "en": "8.3 × 10^(-5)."
          },
          "solution": {
            "es": "8,3 × 10⁻⁵.",
            "en": "8.3 × 10⁻⁵."
          },
          "choices": [
            {
              "es": "8.3e-5",
              "en": "8.3e-5"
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
            "es": "¿Cuántas veces más grande es 10⁶ que 10³?",
            "en": "How many times larger is 10⁶ than 10³?"
          },
          "answer": 0,
          "tol": 0.01,
          "hint": {
            "es": "10⁶ / 10³ = 10³.",
            "en": "10⁶ / 10³ = 10³."
          },
          "solution": {
            "es": "10⁶ / 10³ = 10³ = 1000.",
            "en": "10⁶ / 10³ = 10³ = 1000."
          },
          "choices": [
            {
              "es": "1000",
              "en": "1000"
            },
            {
              "es": "2000",
              "en": "2000"
            },
            {
              "es": "1001",
              "en": "1001"
            },
            {
              "es": "999",
              "en": "999"
            }
          ]
        }
      ],
      "misconceptions": [
        {
          "es": "**Error común:** escribir 54 × 10⁵ (no es notación científica porque 54 no está entre 1 y 10). Normaliza siempre la mantisa.",
          "en": "**Common mistake:** writing 54 × 10⁵ (not scientific notation because 54 is not between 1 and 10). Always normalize the mantissa."
        }
      ],
      "exercises": [
        {
          "id": "A0-L3-E1",
          "type": "mcq",
          "prompt": {
            "es": "¿Cuál está en notación científica correcta?",
            "en": "Which is correct scientific notation?"
          },
          "choices": [
            {
              "es": "54 × 10⁵",
              "en": "54 × 10⁵"
            },
            {
              "es": "5,4 × 10⁶",
              "en": "5.4 × 10⁶"
            },
            {
              "es": "0,54 × 10⁷",
              "en": "0.54 × 10⁷"
            },
            {
              "es": "0,54 × 10⁴",
              "en": "0.54 × 10⁴"
            }
          ],
          "answer": 1,
          "hint": {
            "es": "La mantisa debe estar entre 1 y 10."
          },
          "solution": {
            "es": "5,4 por 10 elevado a 6 es la única opción con mantisa entre 1 y 10. Las demás tienen mantisa mayor que 10 o menor que 1, y por tanto no están en forma normalizada."
          },
          "explain": {
            "es": "Si elegiste 54 por 10 elevado a 5, el número es equivalente pero no está en notación científica correcta. La forma normalizada exige una mantisa entre 1 y 10 y un exponente entero. La notación científica sirve para comparar magnitudes muy distintas de un vistazo."
          },
          "xp": 10
        },
        {
          "id": "A0-L3-E2",
          "type": "numeric",
          "prompt": {
            "es": "Escribe 0,0032 en notación científica como a×10ⁿ. Da solo 'a' (mantisa).",
            "en": "Write 0.0032 in scientific notation a×10ⁿ. Give only 'a'."
          },
          "answer": 3.2,
          "tol": 0.01,
          "hint": {
            "es": "Desplaza la coma hasta dejar una sola cifra entera."
          },
          "solution": {
            "es": "0,0032 se escribe como 3,2 por 10 elevado a menos 3, así que la mantisa es 3,2. El exponente es negativo porque el número original es menor que uno."
          },
          "explain": {
            "es": "Si diste 32 o 0,32, la mantisa no está normalizada. Hay que mover la coma tres lugares a la derecha hasta obtener 3,2, y compensar con un exponente de menos tres. El exponente negativo indica cuántos lugares se desplazó la coma hacia la derecha."
          },
          "xp": 10
        },
        {
          "id": "A0-L3-E3",
          "type": "numeric",
          "prompt": {
            "es": "¿Cuántos ceros tiene un millón (10⁶)?",
            "en": "How many zeros in a million (10⁶)?"
          },
          "answer": 6,
          "tol": 0.01,
          "hint": {
            "es": "Escribe el número completo y cuenta los ceros."
          },
          "solution": {
            "es": "Un millón se escribe 1 000 000, con seis ceros. El exponente de la potencia de diez coincide con el número de ceros cuando la base es diez."
          },
          "explain": {
            "es": "Si contaste cinco, has pensado en cien mil. La regla práctica es que el exponente indica cuántos ceros acompañan a la unidad, y un millón tiene seis. Esa correspondencia permite pasar de la potencia al número completo sin contar a mano."
          },
          "xp": 10
        },
        {
          "id": "A0-L3-E4",
          "type": "truefalse",
          "prompt": {
            "es": "10⁰ = 1.",
            "en": "10⁰ = 1."
          },
          "answer": true,
          "hint": {
            "es": "Piensa en el exponente, no en el número cien."
          },
          "solution": {
            "es": "Verdadero: diez elevado a cero es uno. Cualquier base distinta de cero elevada a cero vale uno, y esa convención mantiene coherentes las reglas de los exponentes."
          },
          "explain": {
            "es": "Si respondiste «falso», probablemente leíste cien en lugar de diez elevado a cero. La notación del ejercicio se refiere a una potencia, y toda potencia con exponente cero vale uno. La convención evita contradicciones al dividir potencias de la misma base."
          },
          "xp": 10
        },
        {
          "id": "A0-L3-E5",
          "type": "numeric",
          "prompt": {
            "es": "Un GB son 10⁹ bytes. ¿Cuántos MB (10⁶) es eso?",
            "en": "1 GB = 10⁹ bytes. How many MB (10⁶) is that?"
          },
          "answer": 1000,
          "tol": 0.01,
          "hint": {
            "es": "Un gigabyte son mil megabytes en la escala decimal."
          },
          "solution": {
            "es": "Un GB equivale a 1000 MB en la convención decimal, porque 10 elevado a 9 dividido entre 10 elevado a 6 es 10 elevado a 3. En informática se usa también la base binaria, que da 1024."
          },
          "explain": {
            "es": "Si respondiste 1024, has usado la convención binaria de los sistemas operativos. La escala decimal del enunciado usa potencias de diez, y en ella el factor entre gigabyte y megabyte es mil. La diferencia entre las dos convenciones explica discrepancias de capacidad en discos y memorias."
          },
          "xp": 10
        }
      ]
    },
    {
      "id": "A0-L4",
      "slug": "redondeo-precision",
      "minutes": 10,
      "title": {
        "es": "Redondeo y precisión",
        "en": "Rounding and precision"
      },
      "hook": {
        "es": "π = 3,14159265… pero con 3,14 basta para la mayoría de los cálculos. El truco está en saber cuándo basta.",
        "en": "π = 3.14159265… but 3.14 is enough for most calculations. The trick is knowing when enough is enough."
      },
      "theory": {
        "es": "**Redondeo**: aproximar a $k$ decimales. Regla: mira el dígito siguiente; si es ≥5, sube el último dígito.\n\n**Cifras significativas**: los dígitos que aportan precisión. 0,00450 tiene 3 cifras significativas (4,5,0). Los ceros a la izquierda no cuentan; los finales sí, si hay decimal.\n\n**Precisión vs. exactitud**: precisión = reproducibilidad; exactitud = cercanía al valor real. Puedes ser preciso y no exacto (calibración mal).",
        "en": "**Rounding**: approximate to $k$ decimals. Rule: look at the next digit; if ≥5, raise the last digit.\n\n**Significant figures**: digits that carry precision. 0.00450 has 3 significant figures (4,5,0). Leading zeros don't count; trailing ones do if there's a decimal point.\n\n**Precision vs. accuracy**: precision = reproducibility; accuracy = closeness to true value. You can be precise but not accurate (bad calibration)."
      },
      "formulas": [
        {
          "latex": "$\\text{redondeo}(x,k)$",
          "name": {
            "es": "Redondeo a k decimales",
            "en": "Rounding to k decimals"
          }
        }
      ],
      "example": {
        "es": "Redondea 3,14159 a 2 decimales: el 3er decimal es 1 (<5), queda 3,14. Redondea 2,71828 a 2 decimales: 3er decimal 8 (≥5), queda 2,72.",
        "en": "Round 3.14159 to 2 decimals: 3rd decimal is 1 (<5), gives 3.14. Round 2.71828: 3rd decimal 8 (≥5), gives 2.72."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Redondea 4,567 a 2 decimales.",
            "en": "Round 4.567 to 2 decimals."
          },
          "answer": 0,
          "tol": 0.001,
          "hint": {
            "es": "3er decimal 7 ≥ 5 → sube.",
            "en": "3rd decimal 7 ≥ 5 → round up."
          },
          "solution": {
            "es": "4,57.",
            "en": "4.57."
          },
          "choices": [
            {
              "es": "4.57",
              "en": "4.57"
            },
            {
              "es": "3.57",
              "en": "3.57"
            },
            {
              "es": "9.14",
              "en": "9.14"
            },
            {
              "es": "5.57",
              "en": "5.57"
            }
          ]
        },
        {
          "prompt": {
            "es": "¿Cuántas cifras significativas tiene 0,004050?",
            "en": "Significant figures in 0.004050?"
          },
          "answer": 3,
          "tol": 0.01,
          "hint": {
            "es": "4,0,5,0 → 4. Los ceros iniciales no cuentan.",
            "en": "4,0,5,0 → 4. Leading zeros don't count."
          },
          "solution": {
            "es": "4 cifras significativas.",
            "en": "4 significant figures."
          },
          "choices": [
            {
              "es": "5",
              "en": "5"
            },
            {
              "es": "8",
              "en": "8"
            },
            {
              "es": "3",
              "en": "3"
            },
            {
              "es": "4",
              "en": "4"
            }
          ]
        },
        {
          "prompt": {
            "es": "Redondea 9,99 a 1 decimal.",
            "en": "Round 9.99 to 1 decimal."
          },
          "answer": 1,
          "tol": 0.01,
          "hint": {
            "es": "9,99 → 10,0 (acarreo).",
            "en": "9.99 → 10.0 (carry)."
          },
          "solution": {
            "es": "10,0.",
            "en": "10.0."
          },
          "choices": [
            {
              "es": "11",
              "en": "11"
            },
            {
              "es": "10",
              "en": "10"
            },
            {
              "es": "9",
              "en": "9"
            },
            {
              "es": "20",
              "en": "20"
            }
          ]
        }
      ],
      "misconceptions": [
        {
          "es": "**Error común:** redondear en cada paso intermedio. Redondea solo al final; si redondeas antes, acumulas error (error de redondeo).",
          "en": "**Common mistake:** rounding at every intermediate step. Round only at the end; rounding earlier accumulates error (rounding error)."
        }
      ],
      "exercises": [
        {
          "id": "A0-L4-E1",
          "type": "numeric",
          "prompt": {
            "es": "Redondea 3,14159 a 3 decimales.",
            "en": "Round 3.14159 to 3 decimals."
          },
          "answer": 3.142,
          "tol": 0.0001,
          "hint": {
            "es": "Mira la cuarta cifra decimal para decidir."
          },
          "solution": {
            "es": "3,14159 redondeado a tres decimales es 3,142 porque la cuarta cifra es 5, y la convención habitual sube la última cifra conservada cuando la siguiente es cinco o más."
          },
          "explain": {
            "es": "Si dejaste 3,141, no aplicaste la regla del cinco. La cifra siguiente al tercer decimal es 5, así que el tercer decimal pasa de 1 a 2 y el resto se descarta. Anotar el número de decimales antes de redondear evita perder precisión sin darse cuenta."
          },
          "xp": 10
        },
        {
          "id": "A0-L4-E2",
          "type": "numeric",
          "prompt": {
            "es": "Redondea 7,849 a 1 decimal.",
            "en": "Round 7.849 to 1 decimal."
          },
          "answer": 7.8,
          "tol": 0.001,
          "hint": {
            "es": "La segunda cifra decimal es menor que cinco."
          },
          "solution": {
            "es": "7,849 redondeado a un decimal es 7,8 porque la segunda cifra decimal es 4, menor que cinco. En ese caso la cifra conservada no cambia."
          },
          "explain": {
            "es": "Si respondiste 7,9, redondeaste hacia arriba sin comprobar la cifra siguiente. La regla solo sube cuando la cifra que se descarta es cinco o mayor, y aquí es cuatro. Redondear no es aproximar al alza: la dirección depende de la cifra que se descarta."
          },
          "xp": 10
        },
        {
          "id": "A0-L4-E3",
          "type": "mcq",
          "prompt": {
            "es": "¿Cuántas cifras significativas tiene 0,02030?",
            "en": "Significant figures in 0.02030?"
          },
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
              "es": "5",
              "en": "5"
            }
          ],
          "answer": 2,
          "hint": {
            "es": "Los ceros iniciales no cuentan; los finales tras la coma sí."
          },
          "solution": {
            "es": "0,02030 tiene cuatro cifras significativas: 2, 0, 3 y el cero final. Los ceros iniciales solo marcan la posición de la coma y no se consideran significativos."
          },
          "explain": {
            "es": "Si contaste dos, ignoraste los ceros intermedios y finales. Entre las cifras significativas se cuentan las que aportan información sobre la precisión, incluidos los ceros situados entre cifras distintas de cero o al final. Los ceros finales tras la coma sí cuentan porque indican precisión medida."
          },
          "xp": 10
        },
        {
          "id": "A0-L4-E4",
          "type": "truefalse",
          "prompt": {
            "es": "Redondear en cada paso intermedio es buena práctica.",
            "en": "Rounding at every intermediate step is good practice."
          },
          "answer": false,
          "hint": {
            "es": "Cada redondeo intermedio descarta información."
          },
          "solution": {
            "es": "Falso: redondear en pasos intermedios acumula error. La práctica correcta es conservar los decimales durante los cálculos y redondear solo el resultado final, indicando la precisión."
          },
          "explain": {
            "es": "Si respondiste «verdadero», has supuesto que redondear simplifica sin coste. Cada redondeo elimina información y, repetido, puede desplazar el resultado varias décimas respecto al valor exacto. En cálculos largos, guardar decimales de más cuesta poco y evita desviaciones visibles en el resultado."
          },
          "xp": 10
        },
        {
          "id": "A0-L4-E5",
          "type": "numeric",
          "prompt": {
            "es": "Redondea 12,345 a 2 decimales.",
            "en": "Round 12.345 to 2 decimals."
          },
          "answer": 12.35,
          "tol": 0.0001,
          "hint": {
            "es": "La tercera cifra decimal decide."
          },
          "solution": {
            "es": "12,345 redondeado a dos decimales es 12,35 porque la tercera cifra decimal es 5 y se aplica la regla de subir. El resultado conserva dos decimales y no tres."
          },
          "explain": {
            "es": "Si dejaste 12,34, no aplicaste la regla del cinco. La cifra que se descarta es 5, de modo que el segundo decimal sube de 4 a 5 y el número queda en 12,35. La regla del cinco es una convención, y conviene declararla cuando la precisión importa."
          },
          "xp": 10
        }
      ]
    },
    {
      "id": "A0-L5",
      "slug": "sumas-medias-ponderadas",
      "minutes": 12,
      "title": {
        "es": "Sumas y medias ponderadas",
        "en": "Sums and weighted means"
      },
      "hook": {
        "es": "Tu nota final no es la media simple de los exámenes: los parciales pesan distinto. Eso es una media ponderada.",
        "en": "Your final grade isn't the simple average of exams: partials weigh differently. That's a weighted mean."
      },
      "theory": {
        "es": "La **suma** $\\sum_{i=1}^{n} x_i$ suma todos los valores. La **media simple** divide entre $n$.\n\nLa **media ponderada** da pesos $w_i$ a cada valor:\n$$\\bar x_w = \\frac{\\sum w_i x_i}{\\sum w_i}$$\n\nCuando los pesos son iguales, la ponderada coincide con la simple. Cuando no, la ponderada refleja la importancia real.",
        "en": "The **sum** $\\sum_{i=1}^{n} x_i$ adds all values. The **simple mean** divides by $n$.\n\nThe **weighted mean** gives weights $w_i$ to each value:\n$$\\bar x_w = \\frac{\\sum w_i x_i}{\\sum w_i}$$\n\nWhen weights are equal, the weighted equals the simple. When not, the weighted reflects real importance."
      },
      "formulas": [
        {
          "latex": "$\\sum_{i=1}^{n} x_i$",
          "name": {
            "es": "Suma",
            "en": "Sum"
          }
        },
        {
          "latex": "$\\bar x_w = \\frac{\\sum w_i x_i}{\\sum w_i}$",
          "name": {
            "es": "Media ponderada",
            "en": "Weighted mean"
          }
        }
      ],
      "example": {
        "es": "Notas: parcial 1 (peso 30 %) = 6; parcial 2 (peso 30 %) = 8; final (peso 40 %) = 9. Media ponderada = (0,3·6 + 0,3·8 + 0,4·9)/(0,3+0,3+0,4) = (1,8+2,4+3,6)/1 = 7,8.",
        "en": "Grades: midterm1 (weight 30%) = 6; midterm2 (30%) = 8; final (40%) = 9. Weighted mean = (0.3·6+0.3·8+0.4·9)/(0.3+0.3+0.4) = (1.8+2.4+3.6)/1 = 7.8."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Suma de 4, 7, 9.",
            "en": "Sum of 4, 7, 9."
          },
          "answer": 1,
          "tol": 0.01,
          "hint": {
            "es": "4+7+9.",
            "en": "4+7+9."
          },
          "solution": {
            "es": "20.",
            "en": "20."
          },
          "choices": [
            {
              "es": "19",
              "en": "19"
            },
            {
              "es": "20",
              "en": "20"
            },
            {
              "es": "21",
              "en": "21"
            },
            {
              "es": "40",
              "en": "40"
            }
          ]
        },
        {
          "prompt": {
            "es": "Media simple de 4, 7, 9.",
            "en": "Simple mean of 4, 7, 9."
          },
          "answer": 1,
          "tol": 0.01,
          "hint": {
            "es": "20/3.",
            "en": "20/3."
          },
          "solution": {
            "es": "20/3 ≈ 6,67.",
            "en": "20/3 ≈ 6.67."
          },
          "choices": [
            {
              "es": "5.6667",
              "en": "5.6667"
            },
            {
              "es": "6.6667",
              "en": "6.6667"
            },
            {
              "es": "13.3334",
              "en": "13.3334"
            },
            {
              "es": "7.6667",
              "en": "7.6667"
            }
          ]
        },
        {
          "prompt": {
            "es": "Pesos 2,1,1 para valores 4,7,9: media ponderada.",
            "en": "Weights 2,1,1 for values 4,7,9: weighted mean."
          },
          "answer": 2,
          "tol": 0.01,
          "hint": {
            "es": "(2·4+1·7+1·9)/(2+1+1).",
            "en": "(2·4+1·7+1·9)/(2+1+1)."
          },
          "solution": {
            "es": "(8+7+9)/4 = 24/4 = 6.",
            "en": "(8+7+9)/4 = 24/4 = 6."
          },
          "choices": [
            {
              "es": "7",
              "en": "7"
            },
            {
              "es": "5",
              "en": "5"
            },
            {
              "es": "6",
              "en": "6"
            },
            {
              "es": "12",
              "en": "12"
            }
          ]
        }
      ],
      "misconceptions": [
        {
          "es": "**Error común:** usar media simple cuando los grupos tienen tamaños distintos. Si un curso tiene 30 alumnos con nota 5 y 10 con nota 9, la media no es (5+9)/2 = 7; es (30·5+10·9)/40 = 6.",
          "en": "**Common mistake:** using simple mean when groups have different sizes. If a class has 30 students with grade 5 and 10 with grade 9, the mean isn't (5+9)/2 = 7; it's (30·5+10·9)/40 = 6."
        }
      ],
      "exercises": [
        {
          "id": "A0-L5-E1",
          "type": "numeric",
          "prompt": {
            "es": "Suma de 12, 15, 18, 21.",
            "en": "Sum of 12, 15, 18, 21."
          },
          "answer": 66,
          "tol": 0.01,
          "hint": {
            "es": "Suma los cuatro valores en orden."
          },
          "solution": {
            "es": "12 más 15 son 27; más 18 son 45; más 21 son 66. La suma conserva la unidad de los sumandos y no cambia porque el orden se altere."
          },
          "explain": {
            "es": "Si obtuviste otro total, revisa el acarreo al pasar de 45 a 66: sumar 21 exige añadir dos decenas y una unidad. Un error frecuente es olvidar una de las cuatro cantidades o sumar dos veces la misma. Ese total será la base de la media y de cualquier comprobación posterior."
          },
          "xp": 10
        },
        {
          "id": "A0-L5-E2",
          "type": "numeric",
          "prompt": {
            "es": "Media simple de 2, 4, 6, 8.",
            "en": "Simple mean of 2, 4, 6, 8."
          },
          "answer": 5,
          "tol": 0.01,
          "hint": {
            "es": "Suma los valores y divide entre cuatro."
          },
          "solution": {
            "es": "La suma es 20 y hay cuatro valores, así que la media es 20 dividido entre 4, es decir, 5. La media simple reparte el total en partes iguales."
          },
          "explain": {
            "es": "Si respondiste 20, has dado la suma en lugar de la media. La media exige dividir entre el número de observaciones; sin esa división, el resultado depende del tamaño del conjunto y no es comparable. La media es sensible a los valores extremos, aunque aquí todos los datos son pequeños y regulares."
          },
          "xp": 10
        },
        {
          "id": "A0-L5-E3",
          "type": "numeric",
          "prompt": {
            "es": "Pesos 1,2,1 para valores 10,20,30: media ponderada.",
            "en": "Weights 1,2,1 for values 10,20,30: weighted mean."
          },
          "answer": 20,
          "tol": 0.01,
          "hint": {
            "es": "Multiplica cada valor por su peso antes de dividir."
          },
          "solution": {
            "es": "Los productos son 10, 40 y 30; suman 80. Los pesos suman 4, así que la media ponderada es 80 entre 4, es decir, 20. El valor 20 pesa el doble y arrastra el resultado."
          },
          "explain": {
            "es": "Si promediaste los valores sin pesos, obtendrías 20 por casualidad en este caso, pero el método sería incorrecto. La media ponderada exige multiplicar cada valor por su peso y dividir entre la suma de los pesos. Si los pesos suman otro total, el cálculo cambia aunque los valores sean los mismos."
          },
          "xp": 10
        },
        {
          "id": "A0-L5-E4",
          "type": "mcq",
          "prompt": {
            "es": "Si todos los pesos son iguales, la media ponderada...",
            "en": "If all weights are equal, the weighted mean..."
          },
          "choices": [
            {
              "es": "es mayor que la simple",
              "en": "is greater than simple"
            },
            {
              "es": "coincide con la simple",
              "en": "equals the simple"
            },
            {
              "es": "es menor",
              "en": "is smaller"
            },
            {
              "es": "no se puede calcular",
              "en": "cannot be calculated"
            }
          ],
          "answer": 1,
          "hint": {
            "es": "Prueba con pesos 2, 2 y 2 y simplifica."
          },
          "solution": {
            "es": "Cuando todos los pesos son iguales, la media ponderada coincide con la media simple, porque el factor común se cancela en el numerador y en el denominador. La ponderación solo cambia el resultado si los pesos difieren."
          },
          "explain": {
            "es": "Si pensaste que la ponderada siempre es mayor, confundes ponderar con dar más importancia a los valores altos. Ponderar es asignar pesos, y si todos son iguales no se favorece a ningún valor. La ponderación solo altera el resultado cuando reparte importancia de forma desigual."
          },
          "xp": 10
        },
        {
          "id": "A0-L5-E5",
          "type": "numeric",
          "prompt": {
            "es": "Curso: 20 alumnos nota 6, 10 alumnos nota 9. Media final.",
            "en": "Class: 20 students grade 6, 10 students grade 9. Final mean."
          },
          "answer": 7,
          "tol": 0.01,
          "hint": {
            "es": "Pondera cada nota por el número de alumnos."
          },
          "solution": {
            "es": "Veinte alumnos con 6 aportan 120 puntos y diez con 9 aportan 90; el total es 210 sobre 30 alumnos, es decir, 7. La nota media queda más cerca de 6 porque ese grupo es el doble de numeroso."
          },
          "explain": {
            "es": "Si promediaste 6 y 9 y obtuviste 7,5, ignoraste los tamaños de los grupos. La media correcta pondera por número de alumnos, y como hay el doble con nota 6, el resultado se desplaza hacia ese valor. Este ejemplo muestra por qué promediar medias de grupos desiguales da un resultado engañoso."
          },
          "xp": 10
        }
      ]
    },
    {
      "id": "A0-L6",
      "slug": "leer-una-tabla",
      "minutes": 10,
      "title": {
        "es": "Leer una tabla",
        "en": "Reading a table"
      },
      "hook": {
        "es": "Antes de hacer cuentas, hay que saber leer los datos. Una tabla bien leída evita la mitad de los errores.",
        "en": "Before doing math, learn to read data. A well-read table avoids half the errors."
      },
      "theory": {
        "es": "Una **tabla** organiza datos en filas (observaciones) y columnas (variables). Antes de calcular:\n1. Lee el **título** y las **unidades**.\n2. Identifica qué es **fila** (caso) y qué es **columna** (variable).\n3. Fíjate en el **total** (marginal) y si hay **porcentajes por fila o por columna**.\n4. Detecta **valores faltantes** (NA) y **outliers**.\n\nRegla de oro: *nunca calcules sin entender qué mide cada número*.",
        "en": "A **table** organizes data in rows (observations) and columns (variables). Before calculating:\n1. Read the **title** and **units**.\n2. Identify what is a **row** (case) and what is a **column** (variable).\n3. Check the **total** (marginal) and whether percentages are **by row or by column**.\n4. Spot **missing values** (NA) and **outliers**.\n\nGolden rule: *never calculate without understanding what each number measures*."
      },
      "formulas": [],
      "example": {
        "es": "Tabla de ventas por plataforma. Si el total de la fila es 1000 y una celda dice 250, esa celda es el 25 % de la fila (porcentaje por fila). Si el total de la columna es 5000, la misma celda es el 5 % de la columna. ¡El mismo número, dos lecturas distintas!",
        "en": "Sales table by platform. If the row total is 1000 and a cell says 250, that cell is 25% of the row (row percentage). If the column total is 5000, the same cell is 5% of the column. Same number, two different readings!"
      },
      "blueprint": [
        {
          "prompt": {
            "es": "En una tabla, las filas suelen ser...",
            "en": "In a table, rows usually are..."
          },
          "answer": 0,
          "hint": {
            "es": "Cada fila = un caso/observación.",
            "en": "Each row = one case/observation."
          },
          "solution": {
            "es": "Observaciones (casos).",
            "en": "Observations (cases)."
          },
          "choices": [
            {
              "es": "observaciones",
              "en": "observaciones"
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
            "es": "Si una celda es 30 y el total de su fila es 120, ¿qué % de la fila?",
            "en": "Cell 30, row total 120: what % of row?"
          },
          "answer": 3,
          "tol": 0.01,
          "hint": {
            "es": "30/120 × 100.",
            "en": "30/120 × 100."
          },
          "solution": {
            "es": "25 %.",
            "en": "25%."
          },
          "choices": [
            {
              "es": "24",
              "en": "24"
            },
            {
              "es": "50",
              "en": "50"
            },
            {
              "es": "26",
              "en": "26"
            },
            {
              "es": "25",
              "en": "25"
            }
          ]
        },
        {
          "prompt": {
            "es": "¿Por qué importa saber si el porcentaje es por fila o por columna?",
            "en": "Why does row vs column % matter?"
          },
          "answer": 0,
          "hint": {
            "es": "El mismo número significa cosas distintas.",
            "en": "Same number, different meaning."
          },
          "solution": {
            "es": "Cambia la interpretación del dato.",
            "en": "It changes the data's interpretation."
          },
          "choices": [
            {
              "es": "cambia la interpretacion",
              "en": "cambia la interpretacion"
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
          "es": "**Error común:** calcular porcentajes sobre el total general cuando la pregunta pide por fila (o viceversa). Lee siempre qué total se usa.",
          "en": "**Common mistake:** computing percentages over the grand total when the question asks by row (or vice versa). Always check which total is used."
        }
      ],
      "exercises": [
        {
          "id": "A0-L6-E1",
          "type": "mcq",
          "prompt": {
            "es": "En una tabla, las columnas suelen representar:",
            "en": "In a table, columns usually represent:"
          },
          "choices": [
            {
              "es": "Observaciones",
              "en": "Observations"
            },
            {
              "es": "Variables",
              "en": "Variables"
            },
            {
              "es": "Totales",
              "en": "Totals"
            },
            {
              "es": "Unidades",
              "en": "Units"
            }
          ],
          "answer": 1,
          "hint": {
            "es": "Piensa en una fila de datos frente a una columna de datos."
          },
          "solution": {
            "es": "En una tabla de datos, las columnas suelen representar variables y las filas, observaciones. Esa convención permite leer cada columna como una serie de valores de la misma característica medida en unidades distintas."
          },
          "explain": {
            "es": "Has intercambiado filas y columnas. La confusión es habitual porque algunas tablas se transponen; lo importante es identificar qué representa cada eje antes de calcular. Identificar filas y columnas evita sumar magnitudes que no son comparables entre sí. Antes de calcular, di en voz alta qué representa cada fila y cada columna."
          },
          "xp": 10
        },
        {
          "id": "A0-L6-E2",
          "type": "numeric",
          "prompt": {
            "es": "Celda 45, total de columna 150: ¿% de la columna?",
            "en": "Cell 45, column total 150: % of column?"
          },
          "answer": 30,
          "tol": 0.01,
          "hint": {
            "es": "Divide la celda entre el total de su columna."
          },
          "solution": {
            "es": "45 sobre 150 es 0,3, que equivale al 30 % de la columna. El porcentaje se calcula siempre sobre el total correspondiente, en este caso el de la columna, no el de la tabla completa."
          },
          "explain": {
            "es": "Si dividiste entre el total de la tabla, el porcentaje sería otro. Cada porcentaje tiene un denominador, y confundirlo es el error más frecuente al leer tablas: hay que preguntar siempre porcentaje de qué. Declarar el denominador convierte un porcentaje ambiguo en una cifra interpretable."
          },
          "xp": 10
        },
        {
          "id": "A0-L6-E3",
          "type": "truefalse",
          "prompt": {
            "es": "Los valores faltantes (NA) pueden ignorarse sin consecuencias.",
            "en": "Missing values (NA) can be ignored without consequences."
          },
          "answer": false,
          "hint": {
            "es": "Pregunta quién falta cuando hay valores vacíos."
          },
          "solution": {
            "es": "Falso: ignorar los valores faltantes puede sesgar el resultado si quienes faltan difieren sistemáticamente de quienes están. Antes de excluirlos hay que analizar cuántos son y qué características tienen."
          },
          "explain": {
            "es": "Si respondiste que pueden ignorarse, has supuesto que la ausencia es aleatoria, y eso rara vez se cumple. Los datos faltantes suelen concentrarse en ciertos perfiles, y excluirlos cambia la composición de la muestra. Comparar a quienes faltan con quienes están es el primer paso de cualquier análisis de datos incompletos."
          },
          "xp": 10
        },
        {
          "id": "A0-L6-E4",
          "type": "mcq",
          "prompt": {
            "es": "Antes de calcular, lo primero es:",
            "en": "Before calculating, first:"
          },
          "choices": [
            {
              "es": "Sumar todo",
              "en": "Sum everything"
            },
            {
              "es": "Leer título y unidades",
              "en": "Read title and units"
            },
            {
              "es": "Hacer la media",
              "en": "Compute the mean"
            },
            {
              "es": "Redondear",
              "en": "Round"
            }
          ],
          "answer": 1,
          "hint": {
            "es": "Sin saber qué mide cada columna, cualquier cálculo es una conjetura."
          },
          "solution": {
            "es": "Antes de calcular hay que leer el título, las unidades y la definición de cada columna, porque determinan qué se puede sumar y qué no. Sumar magnitudes incompatibles produce números sin significado."
          },
          "explain": {
            "es": "Si empezaste sumando, el cálculo puede ser aritméticamente correcto y conceptualmente inútil. Comprender la tabla es parte del análisis, no un trámite previo: define qué operaciones tienen sentido. Las unidades indican qué operaciones tienen sentido y cuáles producen resultados absurdos."
          },
          "xp": 10
        },
        {
          "id": "A0-L6-E5",
          "type": "numeric",
          "prompt": {
            "es": "Fila total 200, celda 50: ¿% de la fila?",
            "en": "Row total 200, cell 50: % of row?"
          },
          "answer": 25,
          "tol": 0.01,
          "hint": {
            "es": "Divide la celda entre el total de su fila."
          },
          "solution": {
            "es": "50 sobre 200 es 0,25, es decir, el 25 % de la fila. La celda representa una cuarta parte de esa fila, y el porcentaje se interpreta respecto al total de la fila indicada."
          },
          "explain": {
            "es": "Si dividiste entre otro total, el porcentaje no corresponde a la fila. En una tabla hay varios denominadores posibles y cada uno responde a una pregunta distinta; hay que declarar cuál se usa. El mismo número puede ser un porcentaje de fila o de columna, y solo el contexto lo decide."
          },
          "xp": 10
        }
      ]
    },
    {
      "id": "A0-L7",
      "slug": "proporciones-y-tasas",
      "minutes": 11,
      "title": {
        "es": "Proporciones y tasas",
        "en": "Proportions and rates"
      },
      "hook": {
        "es": "«1 de cada 5» y «20 %» dicen lo mismo. Las proporciones son el puente a la probabilidad.",
        "en": "\"1 in 5\" and \"20%\" say the same thing. Proportions are the bridge to probability."
      },
      "theory": {
        "es": "Una **proporción** es parte/total: $\\hat p = \\frac{x}{n}$. Un **porcentaje** es la proporción × 100.\n\nUna **tasa** es eventos por unidad de tiempo o población: accidentes por 1000 habitantes, goles por partido.\n\nLa proporción es el bloque básico de la estadística inferencial (módulo C5): estimar proporciones poblacionales a partir de muestras.",
        "en": "A **proportion** is part/total: $\\hat p = \\frac{x}{n}$. A **percentage** is the proportion × 100.\n\nA **rate** is events per unit of time or population: accidents per 1000 inhabitants, goals per match.\n\nThe proportion is the basic block of inferential statistics (module C5): estimating population proportions from samples."
      },
      "formulas": [
        {
          "latex": "$\\hat p = \\frac{x}{n}$",
          "name": {
            "es": "Proporción muestral",
            "en": "Sample proportion"
          }
        }
      ],
      "example": {
        "es": "En 200 tiradas de dado sale 6 un total de 38 veces. Proporción de seises: 38/200 = 0,19 = 19 %. Tasa de seises: 0,19 por tirada.",
        "en": "In 200 die rolls, 6 appears 38 times. Proportion of sixes: 38/200 = 0.19 = 19%. Rate of sixes: 0.19 per roll."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "De 50 encuestados, 12 juegan a diario. Proporción.",
            "en": "Of 50 surveyed, 12 play daily. Proportion."
          },
          "answer": 2,
          "tol": 0.001,
          "hint": {
            "es": "12/50.",
            "en": "12/50."
          },
          "solution": {
            "es": "12/50 = 0,24.",
            "en": "12/50 = 0.24."
          },
          "choices": [
            {
              "es": "0.48",
              "en": "0.48"
            },
            {
              "es": "1.24",
              "en": "1.24"
            },
            {
              "es": "0.24",
              "en": "0.24"
            },
            {
              "es": "-0.76",
              "en": "-0.76"
            }
          ]
        },
        {
          "prompt": {
            "es": "Convierte 0,24 a porcentaje.",
            "en": "Convert 0.24 to percentage."
          },
          "answer": 3,
          "tol": 0.01,
          "hint": {
            "es": "× 100.",
            "en": "× 100."
          },
          "solution": {
            "es": "24 %.",
            "en": "24%."
          },
          "choices": [
            {
              "es": "25",
              "en": "25"
            },
            {
              "es": "48",
              "en": "48"
            },
            {
              "es": "23",
              "en": "23"
            },
            {
              "es": "24",
              "en": "24"
            }
          ]
        },
        {
          "prompt": {
            "es": "Tasa de victorias: 15 victorias en 60 partidas. ¿Por partida?",
            "en": "Win rate: 15 wins in 60 games. Per game?"
          },
          "answer": 1,
          "tol": 0.001,
          "hint": {
            "es": "15/60.",
            "en": "15/60."
          },
          "solution": {
            "es": "0,25 victorias/partida.",
            "en": "0.25 wins/game."
          },
          "choices": [
            {
              "es": "-0.75",
              "en": "-0.75"
            },
            {
              "es": "0.25",
              "en": "0.25"
            },
            {
              "es": "0.5",
              "en": "0.5"
            },
            {
              "es": "1.25",
              "en": "1.25"
            }
          ]
        }
      ],
      "misconceptions": [
        {
          "es": "**Error común:** confundir proporción (0–1) con porcentaje (0–100). En fórmulas estadísticas se usan proporciones; en comunicación, porcentajes. Convierte con cuidado.",
          "en": "**Common mistake:** confusing proportion (0–1) with percentage (0–100). Statistical formulas use proportions; communication uses percentages. Convert carefully."
        }
      ],
      "exercises": [
        {
          "id": "A0-L7-E1",
          "type": "numeric",
          "prompt": {
            "es": "De 80 personas, 20 son zurdas. Proporción de zurdos.",
            "en": "Of 80 people, 20 are left-handed. Proportion."
          },
          "answer": 0.25,
          "tol": 0.001,
          "hint": {
            "es": "Divide el número de zurdos entre el total de personas."
          },
          "solution": {
            "es": "20 entre 80 es 0,25, así que la proporción de zurdos es 0,25, equivalente al 25 %. Una proporción es un cociente entre una parte y el total y siempre queda entre cero y uno."
          },
          "explain": {
            "es": "Si respondiste 25, has dado el porcentaje en lugar de la proporción. Ambas cifras describen lo mismo, pero en escalas distintas: la proporción va de 0 a 1 y el porcentaje, de 0 a 100. Escribir 0,25 y 25 % es equivalente, pero conviene no mezclar las dos escalas en un mismo informe."
          },
          "xp": 10
        },
        {
          "id": "A0-L7-E2",
          "type": "numeric",
          "prompt": {
            "es": "Convierte 0,08 a porcentaje.",
            "en": "Convert 0.08 to percentage."
          },
          "answer": 8,
          "tol": 0.01,
          "hint": {
            "es": "Multiplica por cien y añade el símbolo."
          },
          "solution": {
            "es": "0,08 multiplicado por 100 es 8, así que equivale al 8 %. El porcentaje expresa la misma proporción tomando cien como referencia, y por eso se obtiene desplazando la coma dos lugares."
          },
          "explain": {
            "es": "Si respondiste 0,8 %, has desplazado la coma una sola posición. Multiplicar por cien mueve la coma dos lugares a la derecha: 0,08 pasa a 8, no a 0,8. La conversión inversa, de porcentaje a proporción, se hace dividiendo entre cien."
          },
          "xp": 10
        },
        {
          "id": "A0-L7-E3",
          "type": "numeric",
          "prompt": {
            "es": "En 120 partidas gané 36. Tasa de victoria por partida (en tanto por uno, no en %).",
            "en": "In 120 games I won 36. Win rate per game."
          },
          "answer": 0.3,
          "tol": 0.001,
          "hint": {
            "es": "Divide las victorias entre las partidas jugadas."
          },
          "solution": {
            "es": "36 entre 120 es 0,30, de modo que la tasa de victoria es 0,30 por partida, equivalente al 30 %. La tasa es una proporción y se interpreta como la fracción de partidas ganadas."
          },
          "explain": {
            "es": "Si respondiste 3,3, has dividido al revés. La tasa se calcula con las victorias en el numerador y el total en el denominador; invertir los términos produce un número mayor que uno, imposible para una proporción. Una tasa de 0,30 indica que tres de cada diez partidas terminaron en victoria."
          },
          "xp": 10
        },
        {
          "id": "A0-L7-E4",
          "type": "mcq",
          "prompt": {
            "es": "Una proporción siempre está entre:",
            "en": "A proportion is always between:"
          },
          "choices": [
            {
              "es": "0 y 1",
              "en": "0 and 1"
            },
            {
              "es": "0 y 100",
              "en": "0 and 100"
            },
            {
              "es": "-1 y 1",
              "en": "-1 and 1"
            },
            {
              "es": "0 e infinito",
              "en": "0 and infinity"
            }
          ],
          "answer": 0,
          "hint": {
            "es": "Es una parte dividida por un total mayor o igual."
          },
          "solution": {
            "es": "Una proporción está siempre entre 0 y 1, porque el numerador es una parte del total y nunca lo supera. Multiplicada por cien se expresa como porcentaje entre 0 y 100."
          },
          "explain": {
            "es": "Si elegiste el intervalo de menos uno a uno, estás pensando en una correlación. Las proporciones no pueden ser negativas ni superar la unidad, y esa restricción es clave para detectar cálculos imposibles. Esa restricción permite detectar de inmediato un cociente mal planteado."
          },
          "xp": 10
        },
        {
          "id": "A0-L7-E5",
          "type": "numeric",
          "prompt": {
            "es": "Si la proporción es 0,4 y el total es 50, ¿cuántos casos?",
            "en": "If proportion is 0.4 and total is 50, how many cases?"
          },
          "answer": 20,
          "tol": 0.01,
          "hint": {
            "es": "Multiplica la proporción por el total."
          },
          "solution": {
            "es": "0,4 por 50 es 20, así que hay 20 casos. La operación invierte el cálculo de la proporción: si se conoce la fracción y el total, se recupera la parte multiplicando."
          },
          "explain": {
            "es": "Si dividiste 50 entre 0,4, obtendrías 125, un número mayor que el total, lo cual es imposible. La parte se obtiene multiplicando la proporción por el total, no dividiendo. Comprobar que la parte no supera el total es una verificación rápida y eficaz."
          },
          "xp": 10
        }
      ]
    },
    {
      "id": "A0-L8",
      "slug": "unidades-sentido-comun",
      "minutes": 10,
      "title": {
        "es": "Unidades y sentido común",
        "en": "Units and common sense"
      },
      "hook": {
        "es": "El Mars Climate Orbiter se perdió en 1999 porque un equipo usó libras y otro newtons. Las unidades importan.",
        "en": "The Mars Climate Orbiter was lost in 1999 because one team used pounds and another newtons. Units matter."
      },
      "theory": {
        "es": "Toda cantidad lleva **unidad**: metros, segundos, euros, puntos. Antes de calcular:\n- ¿Las unidades son **compatibles** (mismo sistema)?\n- ¿El resultado tiene **sentido** (orden de magnitud razonable)?\n- ¿Un cambio de unidad cambia el número pero no la realidad?\n\n**Estimación**: redondea los datos y calcula mentalmente para tener un 'número esperado'. Si tu resultado difiere mucho, hay un error.",
        "en": "Every quantity has **units**: meters, seconds, euros, points. Before calculating:\n- Are units **compatible** (same system)?\n- Does the result make **sense** (reasonable order of magnitude)?\n- Does changing units change the number but not reality?\n\n**Estimation**: round the data and compute mentally to get an 'expected number'. If your result differs a lot, there's an error."
      },
      "formulas": [],
      "example": {
        "es": "Estima: 49 tiendas × 198 €/tienda ≈ 50 × 200 = 10 000 €. El cálculo exacto da 9702 €. La estimación detecta errores de un orden de magnitud.",
        "en": "Estimate: 49 stores × €198/store ≈ 50 × 200 = €10,000. Exact gives €9,702. Estimation catches order-of-magnitude errors."
      },
      "blueprint": [
        {
          "prompt": {
            "es": "Estima 198 × 51.",
            "en": "Estimate 198 × 51."
          },
          "answer": 0,
          "hint": {
            "es": "200 × 50.",
            "en": "200 × 50."
          },
          "solution": {
            "es": "≈ 10 000 (exacto 10 098).",
            "en": "≈ 10,000 (exact 10,098)."
          },
          "choices": [
            {
              "es": "10000",
              "en": "10000"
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
            "es": "¿Es razonable que la media de alturas de una clase sea 17 cm?",
            "en": "Is a class height mean of 17 cm reasonable?"
          },
          "answer": 0,
          "hint": {
            "es": "Un adulto mide ~170 cm.",
            "en": "An adult is ~170 cm."
          },
          "solution": {
            "es": "No: falta un cero (≈170 cm).",
            "en": "No: missing a zero (≈170 cm)."
          },
          "choices": [
            {
              "es": "no",
              "en": "no"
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
            "es": "Convierte 2,5 km a metros.",
            "en": "Convert 2.5 km to meters."
          },
          "answer": 0,
          "tol": 0.01,
          "hint": {
            "es": "× 1000.",
            "en": "× 1000."
          },
          "solution": {
            "es": "2500 m.",
            "en": "2500 m."
          },
          "choices": [
            {
              "es": "2500",
              "en": "2500"
            },
            {
              "es": "2501",
              "en": "2501"
            },
            {
              "es": "2499",
              "en": "2499"
            },
            {
              "es": "5000",
              "en": "5000"
            }
          ]
        }
      ],
      "misconceptions": [
        {
          "es": "**Error común:** confiar ciegamente en la calculadora. La calculadora no sabe si te equivocaste de unidad o de decimal. Siempre estima antes.",
          "en": "**Common mistake:** blindly trusting the calculator. The calculator doesn't know if you used the wrong unit or decimal. Always estimate first."
        }
      ],
      "exercises": [
        {
          "id": "A0-L8-E1",
          "type": "numeric",
          "prompt": {
            "es": "Convierte 3,2 km a metros.",
            "en": "Convert 3.2 km to meters."
          },
          "answer": 3200,
          "tol": 0.01,
          "hint": {
            "es": "Un kilómetro son mil metros."
          },
          "solution": {
            "es": "3,2 kilómetros equivalen a 3200 metros, porque cada kilómetro contiene mil metros. La cantidad física es la misma; solo cambia la unidad y, con ella, el número que la expresa."
          },
          "explain": {
            "es": "Si respondiste 320, has multiplicado por cien. El prefijo kilo significa mil, no cien; confundirlo con hecto produce errores de un factor diez que después se arrastran en todos los cálculos. Expresar el resultado en metros facilita compararlo con otras distancias cotidianas."
          },
          "xp": 10
        },
        {
          "id": "A0-L8-E2",
          "type": "mcq",
          "prompt": {
            "es": "La media de pesos de una clase es 650 kg. Lo más probable es:",
            "en": "Class weight mean is 650 kg. Most likely:"
          },
          "choices": [
            {
              "es": "Correcto",
              "en": "Correct"
            },
            {
              "es": "Falta un decimal (≈65,0 kg)",
              "en": "Missing a decimal (≈65.0 kg)"
            },
            {
              "es": "Falta multiplicar por 10 (≈6.500 kg)",
              "en": "Missing a factor of 10 (≈6,500 kg)"
            },
            {
              "es": "No se puede saber",
              "en": "Cannot know"
            }
          ],
          "answer": 1,
          "hint": {
            "es": "Compara la cifra con el peso razonable de una persona."
          },
          "solution": {
            "es": "Una media de 650 kg por alumno es imposible, así que lo más probable es que falte un decimal y la media real sea de 65,0 kg. La comprobación de sentido común detecta el error de escala."
          },
          "explain": {
            "es": "Si aceptaste el dato, has confiado en el número sin contrastarlo con la realidad. Estimar el orden de magnitud esperado es una comprobación barata que detecta errores de unidad, de coma o de transcripción. Ese contraste entre el dato y la expectativa es la base del control de sentido común."
          },
          "xp": 10
        },
        {
          "id": "A0-L8-E3",
          "type": "numeric",
          "prompt": {
            "es": "Estima 199 × 51 (redondea a 200 × 50).",
            "en": "Estimate 199 × 51 (round to 200 × 50)."
          },
          "answer": 10000,
          "tol": 0.01,
          "hint": {
            "es": "Redondea ambos factores y multiplica."
          },
          "solution": {
            "es": "199 por 51 se aproxima a 200 por 50, que da 10 000. La estimación es algo menor que el valor real (10 149): 199 subió a 200 (+0,5 %) pero 51 bajó a 50 (−2 %), y la bajada pesa más. Sirve para comprobar el orden de magnitud, no como resultado exacto."
          },
          "explain": {
            "es": "Si calculaste 10 000 y te parece exacto, recuerda que es una estimación. Redondear 199 a 200 y 51 a 50 introduce un error pequeño que conviene declarar cuando el resultado se usa para decidir. La estimación sirve para detectar errores de coma en el cálculo exacto, no para sustituirlo."
          },
          "xp": 10
        },
        {
          "id": "A0-L8-E4",
          "type": "truefalse",
          "prompt": {
            "es": "Cambiar de metros a centímetros cambia la cantidad física.",
            "en": "Changing from meters to centimeters changes the physical quantity."
          },
          "answer": false,
          "hint": {
            "es": "La distancia recorrida no depende de la regla con que se mida."
          },
          "solution": {
            "es": "Falso: cambiar de metros a centímetros no altera la cantidad física, solo el número que la representa. La unidad es una convención de medida y no modifica la realidad que se está describiendo."
          },
          "explain": {
            "es": "Si respondiste que sí cambia, has confundido la medida con la magnitud. La longitud es la misma; lo que cambia es cuántas veces cabe la unidad elegida, y por eso el número se multiplica por cien. La unidad correcta depende del contexto, y el número se ajusta a ella sin alterar la realidad."
          },
          "xp": 10
        },
        {
          "id": "A0-L8-E5",
          "type": "numeric",
          "prompt": {
            "es": "Convierte 4500 g a kg.",
            "en": "Convert 4500 g to kg."
          },
          "answer": 4.5,
          "tol": 0.01,
          "hint": {
            "es": "Un kilogramo son mil gramos."
          },
          "solution": {
            "es": "4500 gramos equivalen a 4,5 kilogramos, porque se divide entre mil. La cantidad de masa es la misma y solo cambia la unidad empleada para expresarla."
          },
          "explain": {
            "es": "Si respondiste 450, has dividido entre diez. El factor entre gramo y kilogramo es mil, así que hay que desplazar la coma tres lugares; un error de factor diez es frecuente al cambiar de prefijo. Elegir la unidad adecuada mejora la legibilidad y reduce los errores de escala."
          },
          "xp": 10
        }
      ]
    }
  ]
};
