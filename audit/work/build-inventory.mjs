// P0.2 — inventario congelado. Métrica de palabras idéntica a scripts/validate-content.mjs.
// Uso: node audit/work/build-inventory.mjs
import fs from "node:fs/promises";
import path from "node:path";
import assert from "node:assert";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const CONTENT = path.join(ROOT, "content", "es");

function proseWords(md) {
  const plain = md
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/\$\$[\s\S]*?\$\$/g, " ")
    .replace(/\$[^$\n]+\$/g, " ")
    .replace(/^\s{0,3}#{1,6}\s+/gm, "")
    .replace(/^\s*[-*+]\s+/gm, "")
    .replace(/^\s*\d+\.\s+/gm, "")
    .replace(/[|>_*`#]/g, " ");
  return plain.split(/\s+/).filter((w) => /[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9]/.test(w)).length;
}

const rows = [];
for (const f of ["fundamentos.js", "descriptiva.js", "probabilidad.js", "inferencial.js"]) {
  const course = (await import(pathToFileURL(path.join(ROOT, "data", f)).href)).default;
  for (const m of course.modules) {
    for (const l of m.lessons) {
      let md = "";
      try { md = await fs.readFile(path.join(CONTENT, l.id + ".md"), "utf8"); } catch {}
      rows.push({
        course: course.id,
        module: m.id,
        moduleTitle: m.title.es,
        lessonId: l.id,
        slug: l.slug,
        title: l.title.es,
        minutes: l.minutes ?? null,
        words: md ? proseWords(md) : 0,
        chars: md.length,
        exercises: (l.exercises || []).length,
        types: [...new Set((l.exercises || []).map((e) => e.type))].sort(),
        formulas: (l.formulas || []).length,
        blueprintSteps: (l.blueprint || []).length,
        misconceptions: (l.misconceptions || []).length,
      });
    }
  }
}

assert.equal(rows.length, 115, `esperaba 115 lecciones, hay ${rows.length}`);
assert.equal(new Set(rows.map((r) => r.lessonId)).size, 115, "ids de lección duplicados");
assert.ok(rows.every((r) => r.words >= 2500), "alguna lección por debajo de 2500 palabras");
assert.ok(rows.every((r) => r.exercises >= 1), "lección sin ejercicios");

const total = {
  lessons: rows.length,
  modules: new Set(rows.map((r) => r.module)).size,
  words: rows.reduce((a, r) => a + r.words, 0),
  exercises: rows.reduce((a, r) => a + r.exercises, 0),
  byType: rows.reduce((acc, r) => {
    for (const t of r.types) acc[t] = (acc[t] || 0) + 0;
    return acc;
  }, {}),
};

await fs.writeFile(
  path.join(ROOT, "audit", "baseline", "inventory.json"),
  JSON.stringify({ generatedAt: new Date().toISOString(), gitTag: "audit-baseline", total, rows }, null, 2),
  "utf8"
);
console.log(`inventory.json: ${rows.length} lecciones, ${total.modules} módulos, ${total.words} palabras de prosa, ${total.exercises} ejercicios`);
