// Calidad de ítems: posición de la clave (tras el barajado de quiz.js), pista de longitud,
// explicaciones que citan distractores inexistentes, respuesta escrita en el enunciado, duplicados.
// Uso: node scripts/check-items.mjs [--warn-only]
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const warnOnly = process.argv.includes("--warn-only");
const load = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, "data", f + ".js"), "utf8").replace(/^export default\s*/, "").replace(/;\s*$/, ""));
const norm = (s) => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
// mismo barajado que assets/js/quiz.js
function optionOrder(id, n) {
  let h = (2166136261 ^ 53) >>> 0; for (let k = 0; k < id.length; k++) { h ^= id.charCodeAt(k); h = Math.imul(h, 16777619) >>> 0; }
  const a = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) { h = (Math.imul(h, 1664525) + 1013904223) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

const all = [];
for (const c of ["fundamentos", "descriptiva", "probabilidad", "inferencial"]) {
  const b = load(c);
  for (const m of b.modules) for (const l of m.lessons) for (const q of l.exercises || []) all.push({ course: c, lesson: l.id, q });
}

const problems = [], warns = [];
const hard = (m) => problems.push(m);
const soft = (m) => warns.push(m);

// 1) posición de la clave tras el barajado + longitud
const pos = {}; let mcq4 = 0, longest = 0, keyLong = 0, keyShort = 0;
for (const { q } of all) {
  if (q.type !== "mcq") continue;
  const n = q.choices.length;
  const order = optionOrder(q.id, n);
  const idx = order.indexOf(q.answer);
  if (idx < 0) hard(`${q.id}: answer no corresponde a ninguna opción`);
  pos[n] = pos[n] || Array(n).fill(0); pos[n][idx]++;
  if (n === 4) {
    mcq4++;
    const len = q.choices.map((c) => String(c.es).length);
    const maxLen = Math.max(...len), minLen = Math.min(...len);
    if (len[q.answer] === maxLen) { longest++; if (len.filter((x) => x === maxLen).length === 1) keyLong++; }
    if (len[q.answer] === minLen) keyShort++;
    const others = len.filter((_, i) => i !== q.answer);
    if (len[q.answer] >= 2 * Math.max(...others)) soft(`${q.id}: la clave mide ${len[q.answer]} vs ${Math.max(...others)} de la siguiente (≥2×)`);
  }
}
let posBad = 0;
for (const [n, arr] of Object.entries(pos)) {
  const total = arr.reduce((a, b) => a + b, 0);
  const maxShare = Math.max(...arr) / total;
  console.log(`  mcq ${n} opciones: ${total} ítems · clave tras barajar [${arr.join(", ")}] · máx ${(100 * maxShare).toFixed(1)} %`);
  if (maxShare > 0.40 && total >= 20) posBad++;
}
if (posBad) hard(`sesgo de posición tras barajar: ${posBad} tamaño(s) con una opción >40 %`);
if (mcq4) { console.log(`  longitud (mcq 4 opciones): clave más larga ${(100 * longest / mcq4).toFixed(1)} % · única más larga ${(100 * keyLong / mcq4).toFixed(1)} % · más corta ${(100 * keyShort / mcq4).toFixed(1)} %`); if (longest / mcq4 > 0.40) soft(`pista de longitud: la clave es la opción más larga en ${(100 * longest / mcq4).toFixed(1)} % (objetivo ≤40 %)`); }

// 2) explicaciones que citan algo que no es ninguna opción («Si respondiste 36…»)
let explainBad = 0;
for (const { q } of all) {
  if (q.type !== "mcq") continue;
  const ex = String(q.explain && q.explain.es || "");
  const m = /Si (?:respondiste|elegiste) (?:la opción )?[«"']?([^»"']{1,30})[»"']?/i.exec(ex);
  if (!m) continue;
  const quoted = norm(m[1]);
  if (!quoted) continue;
  const inChoices = q.choices.some((c) => { const n = norm(c.es); return n.includes(quoted) || quoted.includes(n); });
  if (!inChoices && !/^eso|algo|otra|ninguna/.test(quoted)) { explainBad++; soft(`${q.id}: explain cita «${m[1]}» y no está entre las opciones`); }
}
console.log(`  explains que citan distractores que no están en las opciones: ${explainBad}`);

// 3) respuesta escrita en el enunciado (short/numeric, coincidencia por palabra completa)
const wordIn = (hay, needle) => { const n = norm(needle); if (n.length < 3) return false; return (" " + norm(hay) + " ").includes(" " + n + " "); };
let answerInPrompt = 0;
for (const { q } of all) {
  const p = q.prompt && q.prompt.es || "";
  if (q.type === "short") {
    for (const a of [].concat(q.answers || q.answer || [])) if (wordIn(p, a)) { answerInPrompt++; hard(`${q.id}: la respuesta aceptada «${a}» aparece en el enunciado`); break; }
  } else if (q.type === "numeric") {
    const s = String(q.answer).replace(".", ","); if (wordIn(p, s) || wordIn(p, String(q.answer))) { answerInPrompt++; hard(`${q.id}: el valor ${q.answer} aparece en el enunciado`); }
  }
}

// 4) duplicados de enunciado
const byPrompt = new Map();
for (const { lesson, q } of all) { const k = norm(q.prompt && q.prompt.es || ""); if (!k) continue; if (!byPrompt.has(k)) byPrompt.set(k, []); byPrompt.get(k).push(`${q.id} (${lesson})`); }
const dups = [...byPrompt.values()].filter((v) => v.length > 1);
for (const g of dups) hard(`enunciado duplicado: ${g.join(" = ")}`);
console.log(`  duplicados de enunciado: ${dups.length} grupo(s)`);

// 5) truefalse balance
const tf = all.filter(({ q }) => q.type === "truefalse");
const tfTrue = tf.filter(({ q }) => q.answer === true).length;
console.log(`  truefalse: ${tf.length} · verdaderas ${tfTrue} (${(100 * tfTrue / Math.max(1, tf.length)).toFixed(1)} %)`);
if (tf.length && Math.abs(tfTrue / tf.length - 0.5) > 0.15) soft(`truefalse desequilibrado: ${(100 * tfTrue / tf.length).toFixed(1)} % verdaderas`);

console.log(`check-items: ${all.length} ejercicios · problemas: ${problems.length} · avisos: ${warns.length}`);
for (const p of problems.slice(0, 40)) console.log("  ERR " + p);
for (const w of warns.slice(0, 40)) console.log("  WARN " + w);
if (problems.length && !warnOnly) process.exit(1);
