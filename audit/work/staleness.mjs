// ¿Qué módulos fuente están obsoletos? Señal: ejercicios sin `explain` (campo añadido en fase 5).
import path from "node:path";
import { pathToFileURL } from "node:url";
const ROOT = process.cwd();
const courses = {
  fundamentos: ["f0", "f1"],
  descriptiva: ["a0", "a1", "a2", "a3", "a4", "a5", "a6"],
  probabilidad: ["b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9"],
  inferencial: ["c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9"],
};
for (const [course, mods] of Object.entries(courses)) {
  const out = [];
  for (const mod of mods) {
    const src = (await import(pathToFileURL(path.join(ROOT, "data", course, mod + ".js")).href)).default;
    let n = 0, noExplain = 0;
    for (const l of src.lessons) for (const e of l.exercises || []) { n++; if (!e.explain) noExplain++; }
    out.push(`${src.id}:${noExplain}/${n}`);
  }
  console.log(course.padEnd(13), out.join("  "));
}
