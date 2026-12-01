// F4.2 — ¿la respuesta correcta es la más larga? Es la pista más explotable de un mcq.
import path from "node:path";
import { pathToFileURL } from "node:url";
const ROOT = process.cwd();
const files = ["fundamentos.js", "descriptiva.js", "probabilidad.js", "inferencial.js"];
let mcq = 0, longest = 0, shortest = 0;
const rows = [];
for (const f of files) {
  const c = (await import(pathToFileURL(path.join(ROOT, "data", f)).href)).default;
  for (const m of c.modules) for (const l of m.lessons) for (const e of l.exercises || []) {
    if (e.type !== "mcq") continue;
    mcq++;
    const opts = (e.choices || []).map((o) => (o.es || "").length);
    const L = opts[e.answer];
    const max = Math.max(...opts), min = Math.min(...opts);
    if (L === max && max !== min) { longest++; rows.push([e.id, "más larga", L, `${min}-${max}`]); }
    else if (L === min && max !== min) { shortest++; rows.push([e.id, "más corta", L, `${min}-${max}`]); }
  }
}
console.log(`mcq: ${mcq}`);
console.log(`respuesta correcta = opción más larga: ${longest} (${((longest / mcq) * 100).toFixed(1)} %)`);
console.log(`respuesta correcta = opción más corta: ${shortest} (${((shortest / mcq) * 100).toFixed(1)} %)`);
console.log(`azar esperado en un 4-opciones: 25 %`);
console.log("\nprimeros 12:");
for (const r of rows.slice(0, 12)) console.log(" ", r.join(" | "));
