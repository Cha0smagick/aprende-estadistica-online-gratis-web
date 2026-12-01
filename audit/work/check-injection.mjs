// F8 — texto que se inyecta con innerHTML y contiene "<" seguido de letra:
// el navegador lo interpreta como etiqueta y el fragmento desaparece.
import path from "node:path";
import { pathToFileURL } from "node:url";
const ROOT = process.cwd();
const files = ["fundamentos.js", "descriptiva.js", "probabilidad.js", "inferencial.js"];
const hits = [];
for (const f of files) {
  const c = (await import(pathToFileURL(path.join(ROOT, "data", f)).href)).default;
  for (const m of c.modules) for (const l of m.lessons) for (const e of l.exercises || []) {
    for (const field of ["prompt", "hint", "solution", "explain"]) {
      const s = e[field]?.es || "";
      const m2 = s.match(/<[A-Za-z][^>]{0,40}/g);
      if (m2) hits.push({ id: e.id, field, frag: m2[0], ctx: s.slice(Math.max(0, s.indexOf(m2[0]) - 30), s.indexOf(m2[0]) + 40) });
    }
    for (const [i, ch] of (e.choices || []).entries()) {
      const m2 = (ch.es || "").match(/<[A-Za-z][^>]{0,40}/g);
      if (m2) hits.push({ id: e.id, field: `choice[${i}]`, frag: m2[0], ctx: (ch.es || "").slice(0, 60) });
    }
  }
}
console.log(`fragmentos con "<letra" en texto inyectado: ${hits.length}`);
for (const h of hits.slice(0, 20)) console.log(`  ${h.id} ${h.field}: ${JSON.stringify(h.ctx)}`);
