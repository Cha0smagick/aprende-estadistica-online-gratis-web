// F7 — anclaje cultural: moneda y referentes por lección.
import fs from "node:fs";
const dir = "content/es";
let euros = 0, euroFiles = new Set(), pesos = 0, pesoFiles = new Set(), dane = 0, colombia = 0;
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".md"))) {
  const t = fs.readFileSync(`${dir}/${f}`, "utf8");
  const e = (t.match(/€|euros?/g) || []).length;
  if (e) { euros += e; euroFiles.add(f); }
  const p = (t.match(/pesos|COP\b|DANE|Colombia/gi) || []).length;
  if (p) { pesos += p; pesoFiles.add(f); }
  if (/DANE/.test(t)) dane++;
  if (/Colombia/i.test(t)) colombia++;
}
console.log(`menciones de euro: ${euros} en ${euroFiles.size} lecciones`);
console.log(`menciones de peso/COP/DANE/Colombia: ${pesos} en ${pesoFiles.size} lecciones (DANE en ${dane}, Colombia en ${colombia})`);
console.log("lecciones con contexto colombiano:", [...pesoFiles].join(", ") || "ninguna");
