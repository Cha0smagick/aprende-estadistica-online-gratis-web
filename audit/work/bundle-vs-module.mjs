// Compara los ejercicios del bundle publicado con los del módulo fuente.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = process.cwd();
const courses = [
  ["fundamentos", ["f0", "f1"]],
  ["descriptiva", ["a0", "a1", "a2", "a3", "a4", "a5", "a6"]],
  ["probabilidad", ["b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9"]],
  ["inferencial", ["c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9"]],
];

let same = 0;
const diffs = [];
const missing = [];
for (const [course, mods] of courses) {
  const bundle = (await import(pathToFileURL(path.join(ROOT, "data", course + ".js")).href)).default;
  for (const mod of mods) {
    const src = (await import(pathToFileURL(path.join(ROOT, "data", course, mod + ".js")).href)).default;
    for (const l of src.lessons) {
      const bl = bundle.modules.find((m) => m.id === src.id)?.lessons.find((x) => x.id === l.id);
      if (!bl) { missing.push(l.id); continue; }
      for (const e of l.exercises || []) {
        const be = (bl.exercises || []).find((x) => x.id === e.id);
        if (!be) { missing.push(e.id); continue; }
        if (JSON.stringify(be) === JSON.stringify(e)) same++;
        else diffs.push({ id: e.id, bundleType: be.type, moduleType: e.type });
      }
    }
  }
}
console.log(`idénticos: ${same} · distintos: ${diffs.length} · ausentes en el bundle: ${missing.length}`);
const byType = {};
for (const d of diffs) {
  const k = `${d.moduleType} -> ${d.bundleType}`;
  byType[k] = (byType[k] || 0) + 1;
}
console.log("cambios de tipo:", JSON.stringify(byType));
console.log("\nprimeros 15 distintos:");
for (const d of diffs.slice(0, 15)) console.log(`  ${d.id.padEnd(11)} módulo=${d.moduleType} bundle=${d.bundleType}`);
