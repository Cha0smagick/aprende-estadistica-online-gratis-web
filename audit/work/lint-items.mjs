// F4.1/F4.2 — defectos de construcción de ítems según las reglas clásicas de Haladyna.
// No juzga el contenido: detecta patrones que delatan un ítem mal escrito o adivinable.
// Uso: node audit/work/lint-items.mjs
import path from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = process.cwd();
const files = ["fundamentos.js", "descriptiva.js", "probabilidad.js", "inferencial.js"];
const norm = (s) => s.replace(/\s+/g, " ").trim().toLowerCase();

const issues = [];
const add = (id, rule, detail) => issues.push({ id, rule, detail });

let total = 0;
const answerIdx = {};

for (const f of files) {
  const c = (await import(pathToFileURL(path.join(ROOT, "data", f)).href)).default;
  for (const m of c.modules) for (const l of m.lessons) for (const e of l.exercises || []) {
    total++;
    if (e.type !== "mcq") continue;
    const opts = (e.choices || []).map((o) => o.es || "");
    const prompt = norm(e.prompt?.es || "");

    answerIdx[e.answer] = (answerIdx[e.answer] || 0) + 1;

    if (opts.length !== 4) add(e.id, "num-opciones", `${opts.length} opciones`);

    const dup = opts.map(norm).filter((o, i, a) => a.indexOf(o) !== i);
    if (dup.length) add(e.id, "opciones-duplicadas", dup[0].slice(0, 60));

    const len = opts.map((o) => o.length);
    const ratio = Math.max(...len) / Math.max(1, Math.min(...len));
    if (ratio > 2.5) add(e.id, "longitudes-desequilibradas", `ratio ${ratio.toFixed(1)}`);

    const always = opts.find((o) => /todas las anteriores|ninguna de las anteriores|todas son correctas|ninguna es correcta|all of the above|none of the above/i.test(o));
    if (always) add(e.id, "opcion-todas-ninguna", always);

    const correct = norm(opts[e.answer] || "");
    if (correct.length > 12 && prompt.includes(correct)) add(e.id, "respuesta-en-el-enunciado", correct.slice(0, 60));

    for (const o of opts) {
      const t = norm(o);
      if (t.length > 20 && prompt.includes(t) && t !== correct) {
        add(e.id, "opcion-eco-del-enunciado", o.slice(0, 60));
        break;
      }
    }

    if (/\b(no|ninguno|ninguna|nunca|excepto|salvo)\b/i.test(prompt) && prompt.length < 90) {
      add(e.id, "negacion-en-el-enunciado", e.prompt.es.slice(0, 70));
    }
  }
}

const pct = (n) => ((n / total) * 100).toFixed(1);
console.log(`mcq revisados: ${Object.values(answerIdx).reduce((a, b) => a + b, 0)} de ${total} ítems\n`);

console.log("Distribución del índice de respuesta correcta:");
for (const k of Object.keys(answerIdx).sort()) console.log(`  índice ${k}: ${answerIdx[k]}`);

const byRule = {};
for (const i of issues) byRule[i.rule] = (byRule[i.rule] || 0) + 1;
console.log("\nDefectos por regla:");
for (const [r, n] of Object.entries(byRule).sort((a, b) => b[1] - a[1])) console.log(`  ${r.padEnd(30)} ${n}`);

console.log("\nDetalle:");
for (const i of issues) console.log(`  ${i.id.padEnd(11)} ${i.rule.padEnd(28)} ${i.detail}`);
console.log(`\nTOTAL defectos: ${issues.length}`);
