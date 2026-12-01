// F2 — cruza `answer` con el número que aparece en `solution` para los ítems numeric.
// No prueba corrección matemática: detecta contradicción interna, que es lo que se puede automatizar.
// Uso: node audit/work/check-answers.mjs
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const WORDS = { cero: 0, un: 1, uno: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5, seis: 6, siete: 7, ocho: 8, nueve: 9, diez: 10, once: 11, doce: 12, veinte: 20, cien: 100, mil: 1000 };
const num = (s) =>
  (s.replace(/(\d)\s+(?=\d{3}\b)/g, "$1") // 10 000 -> 10000
    .replace(/\bmenos\b/gi, "-")
    .replace(/\b(cero|un|uno|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce|veinte|cien|mil)\b/gi, (w) => String(WORDS[w.toLowerCase()]))
    .match(/-?\d+(?:[.,]\d+)?/g) || []).map((x) => Number(x.replace(",", ".")));
const near = (a, b, tol) => Math.abs(a - b) <= Math.max(tol, 1e-9) * 1.0001;

let checked = 0;
const suspect = [];

for (const f of ["fundamentos.js", "descriptiva.js", "probabilidad.js", "inferencial.js"]) {
  const c = (await import(pathToFileURL(path.join(ROOT, "data", f)).href)).default;
  for (const m of c.modules) for (const l of m.lessons) {
    for (const e of l.exercises || []) {
      if (e.type !== "numeric") continue;
      checked++;
      const given = num(e.solution?.es || "");
      if (!given.length) { suspect.push({ id: e.id, why: "solución sin números" }); continue; }
      if (!given.some((g) => near(g, e.answer, e.tol))) {
        suspect.push({
          id: e.id,
          answer: e.answer,
          numsInSolution: given.slice(-3),
          tail: (e.solution?.es || "").slice(-90),
        });
      }
    }
  }
}

console.log(`numeric revisados: ${checked} · sospechosos: ${suspect.length}`);
for (const s of suspect) {
  console.log(`\n${s.id}  answer=${s.answer ?? "—"}  ${s.why || ""}`);
  if (s.numsInSolution) console.log(`   solution: ...${s.tail}`);
}
