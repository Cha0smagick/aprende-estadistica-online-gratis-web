// Aplica las correcciones de C1, C2, C3, C4, C5, C6 y C7 verificadas en F2.
import fs from "node:fs";

const fixes = [
  ["content/es/C1-L2.md",
   "hace el suceso diez veces menos probable",
   "hace el suceso unas setenta y siete veces menos probable"],

  ["content/es/C2-L3.md",
   "Agresti-Coull da [0,012; 0,075]",
   "Agresti-Coull da [0,007; 0,088]"],
  ["content/es/C2-L3.md",
   "Agresti-Coull da [0; 0,139]",
   "Agresti-Coull da [0; 0,190]"],
  ["content/es/C2-L3.md",
   "Con 500 casos, $n\\hat{p}=10$, justo en el límite.",
   "Con 150 casos, $n\\hat{p}=3$, muy por debajo del límite."],

  ["content/es/C3-L2.md",
   "$SE=0{,}0158$, $z=1{,}27$, $p=0{,}204$.",
   "$SE=0{,}0158$, $z=1{,}265$, $p=0{,}206$."],

  ["content/es/C4-L3.md",
   "El intervalo al 95 % va de 0,0 a 0,4, es decir, roza el cero.",
   "El intervalo al 95 % va de −0,02 a 0,42: contiene el cero por muy poco."],
  ["content/es/C4-L3.md",
   "| Intervalo 95 % | [0,00; 0,40] | — |",
   "| Intervalo 95 % | [−0,02; 0,42] | — |"],

  ["content/es/C5-L2.md",
   "La diferencia es de cinco puntos y el resultado probablemente rechaza la nula, porque el grupo pequeño aporta poco al error total y el grande domina.",
   "La diferencia es de cinco puntos, pero el estadístico ronda 1,36 y el valor p es 0,17: no se rechaza. El grupo grande domina el error y el desequilibrio resta precisión en vez de sumarla."],

  ["content/es/C6-L2.md",
   "El estadístico ronda 11,4",
   "El estadístico ronda 11,9"],

  ["content/es/C7-L4.md",
   "Se comparan con 0,0167, 0,025 y 0,05. El primero y el segundo se rechazan; el tercero no.",
   "Se comparan con 0,0167, 0,025 y 0,05. Los tres quedan por debajo de su umbral, así que se rechazan las tres hipótesis nulas."],
  ["content/es/C7-L4.md",
   "Con Tukey, la diferencia entre el primero y el tercero es la única que supera el umbral.",
   "Con Tukey, las dos comparaciones contra el tercer método superan el umbral; la que enfrenta a los dos primeros no."],
];

for (const [file, from, to] of fixes) {
  const t = fs.readFileSync(file, "utf8");
  if (!t.includes(from)) { console.error("NO ENCONTRADO en " + file + ": " + from.slice(0, 60)); continue; }
  fs.writeFileSync(file, t.replace(from, to), "utf8");
  console.log("ok " + file);
}
