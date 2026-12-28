// Detecta LaTeX corrupto en content/es/*.md y en las fórmulas de los bundles.
// - Macros de LaTeX escritos sin barra invertida (p. ej. "$frac" en vez de "\\frac").
// - Caracteres de control (form-feed, backspace) que delatan un \f o \b comido.
// - Cada fórmula de formulas[] del bundle debe compilar en KaTeX (throwOnError).
// Uso: node scripts/lint-latex.mjs [--warn-only]
import fs from "node:fs";
import path from "node:path";
import katex from "katex";

const ROOT = process.cwd();
const warnOnly = process.argv.includes("--warn-only");
let total = 0;
const bad = (msg) => { total++; console.log(msg); };

// 1) markdown
const dir = path.join(ROOT, "content", "es");
const PATTERNS = [
  [/\$frac\b/, "\\frac escrito como $frac"],
  [/\$mu(?![a-z])/, "\\mu escrito como $mu"],
  [/\$sigma\b/, "\\sigma escrito como $sigma"],
  [/\$bar\b/, "\\bar escrito como $bar"],
  [/\$sum\b/, "\\sum escrito como $sum"],
  [/\$hat\b/, "\\hat escrito como $hat"],
  [/\$ar\{/, "\\bar escrito como $ar"],
  [/\$\$\$/, "triple $$ (bloque mal cerrado)"],
];
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".md"))) {
  const lines = fs.readFileSync(path.join(dir, f), "utf8").split(/\r?\n/);
  lines.forEach((line, i) => {
    for (const [re, why] of PATTERNS) if (re.test(line)) bad(`${f}:${i + 1} [${why}] ${line.trim().slice(0, 110)}`);
    for (let k = 0; k < line.length; k++) {
      const c = line.charCodeAt(k);
      if (c < 32 && c !== 9) bad(`${f}:${i + 1} [carácter de control U+${c.toString(16).padStart(4, "0")}] ${line.slice(Math.max(0, k - 20), k + 20)}`);
    }
  });
}

function mathChunks(tex) {
  const s = String(tex || "");
  const chunks = [...s.matchAll(/\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g)].map((m) => m[1] ?? m[2]);
  return chunks.length ? chunks : [s];
}

// 2) fórmulas de los bundles
let formulas = 0;
for (const file of ["fundamentos", "descriptiva", "probabilidad", "inferencial"]) {
  const b = JSON.parse(fs.readFileSync(path.join(ROOT, "data", file + ".js"), "utf8").replace(/^export default\s*/, "").replace(/;\s*$/, ""));
  for (const m of b.modules || []) for (const l of m.lessons || []) {
    for (const f of l.formulas || []) {
      formulas++;
      for (const tex of mathChunks(f.latex)) {
        try { katex.renderToString(tex, { throwOnError: true, strict: false }); }
        catch (e) { bad(`${file}:${l.id} fórmula no compila: ${f.latex} — ${String(e.message).slice(0, 80)}`); }
      }
    }
  }
}
console.log(`LaTeX: ${formulas} fórmulas de bundle revisadas · incidencias: ${total}`);
if (total && !warnOnly) process.exit(1);
