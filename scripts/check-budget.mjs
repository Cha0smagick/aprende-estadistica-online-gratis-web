// Presupuestos de peso y reglas de carga del sitio generado (regresión de rendimiento).
// Uso: node scripts/check-budget.mjs
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const ROOT = path.resolve("_site");
const walk = (d) => { const a = []; for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) a.push(...walk(p)); else a.push(p); } return a; };
const gz = (buf) => zlib.gzipSync(buf).length;
const kb = (b) => Math.round(b / 1024 * 10) / 10;

const BUDGET = {
  lessonGzKb: 25, lessonRawKb: 70,
  anyHtmlGzKb: 25, anyHtmlRawKb: 65, // portada de curso ya no embebe el banco (18,5 KB); si vuelve, falla
  exercisesIndexGzKb: 110, jsTotalGzKb: 60,
};
const fails = [];
const html = walk(ROOT).filter((f) => f.endsWith(".html"));
let maxLesson = { gz: 0, raw: 0, f: "" }, maxCourse = { gz: 0, raw: 0, f: "" }, maxAny = { gz: 0, raw: 0, f: "" };
for (const f of html) {
  const buf = fs.readFileSync(f), g = gz(buf), raw = buf.length, rel = path.relative(ROOT, f).replace(/\\/g, "/");
  if (g > maxAny.gz) maxAny = { gz: g, raw, f: rel };
  if (/^es\/[^/]+\/[^/]+\/[^/]+\/index\.html$/.test(rel)) { if (g > maxLesson.gz) maxLesson = { gz: g, raw, f: rel }; if (g > BUDGET.lessonGzKb * 1024 || raw > BUDGET.lessonRawKb * 1024) fails.push(`lección fuera de presupuesto: ${rel} (${kb(g)} KB gz / ${kb(raw)} KB)`); }
  else if (/^es\/[^/]+\/index\.html$/.test(rel)) { if (g > maxCourse.gz) maxCourse = { gz: g, raw, f: rel }; }
  if (g > BUDGET.anyHtmlGzKb * 1024 || raw > BUDGET.anyHtmlRawKb * 1024) fails.push(`HTML fuera de presupuesto: ${rel} (${kb(g)} KB gz / ${kb(raw)} KB)`);
  const txt = buf.toString("utf8");
  const isLesson = /^es\/[^/]+\/[^/]+\/[^/]+\/index\.html$/.test(rel);
  const allowsKatex = isLesson || rel === "es/lab/index.html";
  if (!allowsKatex && txt.includes("vendor/katex/katex.min.css")) fails.push(`KaTeX CSS en página sin lección: ${rel}`);
  if (txt.includes("casino-bg.js")) fails.push(`casino-bg.js sigue referenciado en ${rel}`);
}
const exIdx = fs.readFileSync(path.join(ROOT, "exercises-index.js"));
if (gz(exIdx) > BUDGET.exercisesIndexGzKb * 1024) fails.push(`exercises-index.js fuera de presupuesto: ${kb(gz(exIdx))} KB gz`);
const jsFiles = walk(path.join(ROOT, "assets", "js")).filter((f) => f.endsWith(".js"));
const jsGz = jsFiles.reduce((s, f) => s + gz(fs.readFileSync(f)), 0);
if (jsGz > BUDGET.jsTotalGzKb * 1024) fails.push(`JS total fuera de presupuesto: ${kb(jsGz)} KB gz`);

console.log(`budget: lección máx ${kb(maxLesson.gz)} KB gz / ${kb(maxLesson.raw)} KB (${maxLesson.f})`);
console.log(`budget: página /es/<x>/ máx ${kb(maxCourse.gz)} KB gz / ${kb(maxCourse.raw)} KB (${maxCourse.f})`);
console.log(`budget: HTML máx ${kb(maxAny.gz)} KB gz / ${kb(maxAny.raw)} KB (${maxAny.f}) · exercises-index ${kb(gz(exIdx))} KB gz · JS propio ${kb(jsGz)} KB gz`);
if (fails.length) { for (const f of fails.slice(0, 20)) console.log("  " + f); console.log(`check-budget: ${fails.length} fallo(s)`); process.exit(1); }
console.log("check-budget: ok (dentro de presupuesto, sin KaTeX en páginas sin lección, sin casino-bg)");
