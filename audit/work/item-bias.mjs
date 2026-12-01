// F4.1 — sesgos de posición y de longitud por curso, con detalle de ítems explotables.
import path from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = process.cwd();
const files = ["fundamentos.js", "descriptiva.js", "probabilidad.js", "inferencial.js"];
const rows = [];
let dupReal = [];

for (const f of files) {
  const c = (await import(pathToFileURL(path.join(ROOT, "data", f)).href)).default;
  for (const m of c.modules) for (const l of m.lessons) for (const e of l.exercises || []) {
    if (e.type !== "mcq") continue;
    const opts = (e.choices || []).map((o) => o.es || "");
    const lens = opts.map((o) => o.length);
    const L = lens[e.answer], max = Math.max(...lens), min = Math.min(...lens);
    if (new Set(opts.map((o) => o.trim())).size !== opts.length) dupReal.push(e.id);
    rows.push({
      course: f.replace(".js", ""),
      id: e.id,
      n: opts.length,
      idx: e.answer,
      longest: L === max && max !== min,
      shortest: L === min && max !== min,
    });
  }
}

const pct = (a, b) => `${((a / b) * 100).toFixed(1)} %`;
console.log("curso".padEnd(13), "mcq", "idx0", "idx1", "idx2", "idx3", "más larga", "2 opciones");
for (const f of files) {
  const r = rows.filter((x) => x.course === f.replace(".js", ""));
  const idx = [0, 1, 2, 3].map((i) => r.filter((x) => x.idx === i).length);
  console.log(
    f.replace(".js", "").padEnd(13),
    String(r.length).padStart(3),
    ...idx.map((n) => `${n} (${Math.round((n / r.length) * 100)}%)`.padStart(9)),
    pct(r.filter((x) => x.longest).length, r.length).padStart(9),
    String(r.filter((x) => x.n === 2).length).padStart(9)
  );
}
const n = rows.length;
console.log(
  "\nTOTAL".padEnd(13),
  String(n).padStart(3),
  ...([0, 1, 2, 3].map((i) => rows.filter((x) => x.idx === i).length)),
  "| más larga:", pct(rows.filter((x) => x.longest).length, n),
  "| más corta:", pct(rows.filter((x) => x.shortest).length, n)
);
console.log("duplicados reales (sin ignorar mayúsculas):", dupReal.length ? dupReal.join(", ") : "ninguno");
