// Inventario de fórmulas y respuestas numeric del curso inferencial.
import path from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = process.cwd();
const c = (await import(pathToFileURL(path.join(ROOT, "data", "inferencial.js")).href)).default;
for (const m of c.modules) {
  console.log("##### " + m.id);
  for (const l of m.lessons) {
    const f = (l.formulas || []).map((x) => x.latex).join(" ; ") || "—";
    const n = (l.exercises || []).filter((e) => e.type === "numeric").map((e) => e.id + "=" + e.answer).join(", ");
    console.log(` ${l.id} | ${f}${n ? " | N: " + n : ""}`);
  }
}
