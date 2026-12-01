// Marca como fixed los hallazgos corregidos hoy, sin perder el registro.
import fs from "node:fs";
const FIXED = {
  "F2-A3-001": "answer 45 -> 40 en data/descriptiva/a3.js; bundle resincronizado; check-answers.mjs ya no lo marca",
  "F2-A3-002": "content/es/A3-L3.md: media 46,7 y mediana 65, con la conclusion corregida",
  "F2-LATEX-001": "16 incidencias corregidas en A4-L2, A5-L4, A5-L5, A6-L1, A6-L2; lint-latex.mjs -> 0",
  "F2-A3-003": "content/es/A3-L6.md: cinco numeros recalculados, g1 pasa a 1,21",
  "F2-A3-004": "content/es/A3-L5.md: 'la equivocada'",
};
const lines = fs.readFileSync("audit/findings.jsonl", "utf8").split(/\r?\n/).filter(Boolean);
const out = lines.map((l) => {
  const o = JSON.parse(l);
  if (FIXED[o.id]) { o.status = "fixed"; o.fixedAt = "2026-12-01"; o.fixDone = FIXED[o.id]; }
  else o.status ??= "open";
  return JSON.stringify(o);
});
fs.writeFileSync("audit/findings.jsonl", out.join("\n") + "\n", "utf8");
const s = {};
for (const l of out) { const o = JSON.parse(l); s[o.status] = (s[o.status] || 0) + 1; }
console.log(`hallazgos ${out.length}`, JSON.stringify(s));
