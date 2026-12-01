// F4.4 — fragilidad del tipo short: respuestas largas con pocas variantes aceptadas.
import path from "node:path";
import { pathToFileURL } from "node:url";
const ROOT = process.cwd();
const files = ["fundamentos.js", "descriptiva.js", "probabilidad.js", "inferencial.js"];
const frag = [], single = [];
for (const f of files) {
  const c = (await import(pathToFileURL(path.join(ROOT, "data", f)).href)).default;
  for (const m of c.modules) for (const l of m.lessons) for (const e of l.exercises || []) {
    if (e.type !== "short") continue;
    const list = [].concat(e.answers || e.answer || []).map(String);
    const words = Math.max(...list.map((a) => a.trim().split(/\s+/).length));
    if (list.length === 1) single.push({ id: e.id, a: list[0], prompt: e.prompt.es });
    if (words >= 4 && list.length <= 2) frag.push({ id: e.id, n: list.length, words, list, prompt: e.prompt.es });
  }
}
console.log(`short con 4+ palabras y <=2 variantes: ${frag.length}`);
for (const f of frag.slice(0, 14)) console.log(`  ${f.id.padEnd(10)} n=${f.n} w=${f.words} :: ${JSON.stringify(f.list)}`);
console.log(`\nshort con una sola variante aceptada: ${single.length}`);
for (const s of single) console.log(`  ${s.id.padEnd(10)} -> ${JSON.stringify(s.a)}`);
