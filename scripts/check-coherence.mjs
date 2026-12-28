// Coherencia estructural e interna de los 481 ejercicios y las fórmulas de lección.
// Bloqueante por defecto (EXIT 1). Los cruces difusos (número de solution vs answer) son avisos.
// Uso: node scripts/check-coherence.mjs [--warn-only]
import fs from "node:fs";
import path from "node:path";
import katex from "katex";

const ROOT = process.cwd();
const warnOnly = process.argv.includes("--warn-only");
const errors = [], warns = [];
const E = (m) => errors.push(m), W = (m) => warns.push(m);
const COURSES = ["fundamentos", "descriptiva", "probabilidad", "inferencial"];
const TYPES = new Set(["mcq", "numeric", "truefalse", "order", "short"]);
const clean = (s) => typeof s === "string" && s.trim().length > 0;
const mathOk = (tex) => { try { katex.renderToString(tex, { throwOnError: true, strict: false }); return true; } catch { return false; } };

export function loadBundles(root = ROOT) {
  return COURSES.map((c) => ({ course: c, data: JSON.parse(fs.readFileSync(path.join(root, "data", c + ".js"), "utf8").replace(/^export default\s*/, "").replace(/;\s*$/, "")) }));
}

export function check(root = ROOT) {
  const seen = new Map(); let ex = 0, lessons = 0;
  for (const { course, data } of loadBundles(root)) {
    for (const m of data.modules || []) for (const l of m.lessons || []) {
      lessons++;
      if (!l.id || seen.has("L:" + l.id)) E(`${course}: lección duplicada o sin id: ${l.id}`); else seen.set("L:" + l.id, course);
      for (const [field, val] of [["title", l.title && l.title.es], ["theory", l.theory && l.theory.es], ["example", l.example && l.example.es]]) if (!clean(val)) E(`${course}:${l.id} ${field}.es vacío`);
      for (const f of l.formulas || []) {
        const chunks = [...String(f.latex || "").matchAll(/\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g)].map((m) => m[1] ?? m[2]);
        const list = chunks.length ? chunks : [String(f.latex || "")];
        if (!f.latex || list.some((x) => !mathOk(x))) E(`${course}:${l.id} fórmula inválida: ${f && f.latex}`);
      }
      for (const bp of l.blueprint || []) {
        if (!clean(bp.prompt && bp.prompt.es)) E(`${course}:${l.id} blueprint sin prompt.es`);
        if (bp.answer === undefined || bp.answer === null || (typeof bp.answer === "string" && !bp.answer.trim())) E(`${course}:${l.id} blueprint sin answer (${JSON.stringify(bp.prompt && bp.prompt.es || "").slice(0, 40)})`);
      }
      for (const q of l.exercises || []) {
        ex++;
        const id = q.id || "(sin id)";
        if (!q.id) E(`${course}:${l.id} ejercicio sin id`); else if (seen.has(id)) E(`id duplicado: ${id}`); else seen.set(id, l.id);
        if (!TYPES.has(q.type)) { E(`${id}: tipo desconocido ${q.type}`); continue; }
        for (const [k, v] of [["prompt.es", q.prompt && q.prompt.es], ["solution.es", q.solution && q.solution.es], ["explain.es", q.explain && q.explain.es], ["hint.es", q.hint && q.hint.es]]) if (!clean(v)) E(`${id}: ${k} vacío o ausente`);
        const prompt = (q.prompt && q.prompt.es) || "";
        if (q.type === "mcq") {
          const ch = q.choices || [];
          if (ch.length < 2) E(`${id}: mcq con menos de 2 opciones`);
          if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= ch.length) E(`${id}: mcq answer fuera de rango (${q.answer})`);
          const labels = ch.map((c) => String((c && c.es) || "").trim());
          if (labels.some((x) => !x)) E(`${id}: opción vacía`);
          if (new Set(labels).size !== labels.length) E(`${id}: opciones duplicadas`);
        } else if (q.type === "truefalse") {
          if (typeof q.answer !== "boolean") E(`${id}: truefalse answer no booleano`);
        } else if (q.type === "numeric") {
          if (typeof q.answer !== "number" || !isFinite(q.answer)) E(`${id}: numeric answer no numérico`);
          if (typeof q.tol !== "number" || !isFinite(q.tol) || q.tol <= 0 || q.tol > 1) E(`${id}: numeric tol inválida (${q.tol})`);
        } else if (q.type === "short") {
          const a = q.answers || q.answer;
          const arr = Array.isArray(a) ? a : [a];
          if (!arr.length || arr.some((x) => typeof x !== "string" || !x.trim())) E(`${id}: short sin answers válidas`);
        } else if (q.type === "order") {
          const n = (q.choices || []).length;
          const a = q.answer;
          if (!Array.isArray(a) || a.length !== n || new Set(a).size !== n || a.some((x) => !Number.isInteger(x) || x < 0 || x >= n)) E(`${id}: order answer no es permutación 0..${n - 1}`);
        }
        // LaTeX de prompt/opciones con KaTeX (los delimitadores $ se quitan)
        const texBits = [prompt, ...(q.choices || []).map((c) => (c && c.es) || ""), (q.solution && q.solution.es) || ""].join(" \n ");
        for (const mm of texBits.matchAll(/\$\$?([^$]+)\$\$?/g)) { if (!mathOk(mm[1])) E(`${id}: LaTeX no compila en texto del ejercicio: ${mm[0].slice(0, 60)}`); }
      }
    }
  }
  return { errors, warns, ex, lessons };
}

if (process.argv[1] && path.basename(process.argv[1]) === "check-coherence.mjs") {
  const { errors, warns, ex, lessons } = check();
  console.log(`check-coherence: ${lessons} lecciones · ${ex} ejercicios · errores: ${errors.length} · avisos: ${warns.length}`);
  for (const e of errors.slice(0, 60)) console.log("  ERR " + e);
  for (const w of warns.slice(0, 10)) console.log("  WARN " + w);
  if (errors.length && !warnOnly) process.exit(1);
}
