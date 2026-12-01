// Distribución de longitudes frente al umbral de 2500 palabras.
import fs from "node:fs";
const inv = JSON.parse(fs.readFileSync("audit/baseline/inventory.json", "utf8"));
const w = inv.rows.map((r) => r.words).sort((a, b) => a - b);
const at = (n) => w.filter((x) => x === n).length;
const between = (a, b) => w.filter((x) => x >= a && x <= b).length;
const med = w[Math.floor(w.length / 2)];
console.log(`n=${w.length}`);
console.log(`=2500: ${at(2500)} · =2501: ${at(2501)} · 2502-2510: ${between(2502, 2510)}`);
console.log(`<=2510: ${between(0, 2510)} · <=2600: ${between(0, 2600)}`);
console.log(`min=${w[0]} mediana=${med} max=${w[w.length - 1]}`);
