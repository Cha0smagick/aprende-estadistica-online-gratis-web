// Escanea los bundles de datos en busca de macros LaTeX con $ en lugar de \.
import fs from "node:fs";
const files = ["data/fundamentos.js", "data/descriptiva.js", "data/probabilidad.js", "data/inferencial.js"];
const NEEDLES = ["$frac", "$mu", "$bar{", "$sigma", "$$$"];
let total = 0;
for (const f of files) {
  const t = fs.readFileSync(f, "utf8");
  for (const n of NEEDLES) {
    const c = t.split(n).length - 1;
    if (c) { total += c; console.log(`${f}: ${c} x ${n}`); }
  }
}
console.log(`total: ${total}`);
