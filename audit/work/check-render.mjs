// Verifica que el HTML generado no contenga los fragmentos de LaTeX corrupto.
import fs from "node:fs";

const NEEDLES = ["z = $frac", "z = $bar", "$mu}", "$$$z", "\\sigma$ /"];
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => {
  const p = d + "/" + e.name;
  return e.isDirectory() ? walk(p) : e.name === "index.html" ? [p] : [];
});

let hits = 0;
for (const p of walk("_site")) {
  const t = fs.readFileSync(p, "utf8");
  for (const n of NEEDLES) if (t.includes(n)) { hits++; console.log(p, "->", JSON.stringify(n)); }
}
console.log(`paginas con corrupcion literal: ${hits}`);
