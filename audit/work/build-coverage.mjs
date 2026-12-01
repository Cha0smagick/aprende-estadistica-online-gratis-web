// F1.1 — genera coverage-icfes.md a partir de icfes.tsv y verifica que cada cita existe en la lección.
// Uso: node audit/work/build-coverage.mjs
import fs from "node:fs/promises";
import path from "node:path";
import assert from "node:assert";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const norm = (s) => s.replace(/\s+/g, " ").toLowerCase();

const rows = (await fs.readFile(path.join(ROOT, "audit", "alignment", "icfes.tsv"), "utf8"))
  .split(/\r?\n/).filter(Boolean).slice(1)
  .map((line) => {
    const [id, IR, FE, AR, ...ev] = line.split("\t");
    return { id, IR: +IR, FE: +FE, AR: +AR, ev: ev.join(" ").trim() };
  });

assert.equal(rows.length, 115, `esperaba 115 filas, hay ${rows.length}`);
assert.equal(new Set(rows.map((r) => r.id)).size, 115, "ids duplicados");

const lessons = [];
for (const f of ["fundamentos.js", "descriptiva.js", "probabilidad.js", "inferencial.js"]) {
  const c = (await import(pathToFileURL(path.join(ROOT, "data", f)).href)).default;
  for (const m of c.modules) for (const l of m.lessons) lessons.push({ ...l, course: c.id, module: m.id });
}
assert.equal(lessons.length, 115);

const bad = [];
for (const r of rows) {
  const l = lessons.find((x) => x.id === r.id);
  assert.ok(l, `id ${r.id} no existe en data/`);
  const md = await fs.readFile(path.join(ROOT, "content", "es", r.id + ".md"), "utf8");
  const sec1 = norm((md.split(/^##\s+1\./m)[1] || "").split(/^##\s+2\./m)[0] || "");
  if (!sec1.includes(norm(r.ev))) bad.push(r.id);
}
assert.deepEqual(bad, [], `citas no encontradas en la sección 1 de: ${bad.join(", ")}`);

const label = (v) => (v === 2 ? "2 central" : v === 1 ? "1 parcial" : "0 ausente");
const K = ["IR", "FE", "AR"];
const pool = { IR: 0, FE: 0, AR: 0 };
const byCourse = {};

for (const r of rows) {
  const l = lessons.find((x) => x.id === r.id);
  r.course = l.course; r.module = l.module; r.title = l.title.es;
  byCourse[l.course] ??= { n: 0, IR: 0, FE: 0, AR: 0, gaps: 0 };
  byCourse[l.course].n++;
  for (const k of K) {
    byCourse[l.course][k] += r[k];
    pool[k] += r[k];
    if (r[k] === 0) byCourse[l.course].gaps++;
  }
}

const pct = (v, n) => `${Math.round((v / (2 * n)) * 100)} %`;
const out = [];
out.push("# Cobertura de competencias ICFES Saber 11 — 115 lecciones", "");
out.push("Generado por `audit/work/build-coverage.mjs` desde `audit/alignment/icfes.tsv`.", "");
out.push("Escala por lección: **2** = la competencia es el eje declarado en los objetivos; **1** = aparece de forma subordinada; **0** = no aparece.", "");
out.push("Evidencia obligatoria: la cita de cada fila se verifica contra la sección 1 del `.md`; si no aparece, el generador falla. Ninguna fila es una impresión.", "");

out.push("## Resumen", "");
out.push("| Curso | Lecciones | IR | FE | AR | Celdas en 0 |");
out.push("|---|---:|---:|---:|---:|---:|");
for (const [c, v] of Object.entries(byCourse)) {
  out.push(`| ${c} | ${v.n} | ${pct(v.IR, v.n)} | ${pct(v.FE, v.n)} | ${pct(v.AR, v.n)} | ${v.gaps} / ${v.n * 3} |`);
}
out.push(`| **Total** | 115 | ${pct(pool.IR, 115)} | ${pct(pool.FE, 115)} | ${pct(pool.AR, 115)} | — |`);
out.push("");

let cur = null;
for (const r of rows) {
  if (r.course !== cur) {
    cur = r.course;
    out.push(`## ${cur}`, "");
    out.push("| Lección | Título | IR | FE | AR | Evidencia (objetivos) |");
    out.push("|---|---|---:|---:|---:|---|");
  }
  out.push(`| ${r.id} | ${r.title.slice(0, 42)} | ${label(r.IR)} | ${label(r.FE)} | ${label(r.AR)} | «${r.ev}» |`);
}
out.push("");

const zeros = K.map((k) => ({ k, ids: rows.filter((r) => r[k] === 0).map((r) => r.id) }));
out.push("## Lecciones sin la competencia (valor 0)", "");
for (const z of zeros) out.push(`- **${z.k}** (${z.ids.length}): ${z.ids.join(", ") || "ninguna"}`);
out.push("");

const file = path.join(ROOT, "audit", "alignment", "coverage-icfes.md");
await fs.writeFile(file, out.join("\n"), "utf8");
console.log(`coverage-icfes.md escrito. IR ${pool.IR} · FE ${pool.FE} · AR ${pool.AR} (de ${115 * 3 * 2} puntos posibles)`);
