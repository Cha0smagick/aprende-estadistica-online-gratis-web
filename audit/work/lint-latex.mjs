// F2 — detecta LaTeX corrupto por sustituciones de $ (p. ej. \frac -> $frac).
// Uso: node audit/work/lint-latex.mjs [carpeta]
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const dir = path.join(ROOT, "content", process.argv[2] || "es");
// Un comando LaTeX precedido de $ dentro de una fórmula: "$frac{", "$mu", "$bar{".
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

let total = 0;
for (const f of (await fs.readdir(dir)).filter((x) => x.endsWith(".md"))) {
  const lines = (await fs.readFile(path.join(dir, f), "utf8")).split(/\r?\n/);
  lines.forEach((line, i) => {
    for (const [re, why] of PATTERNS) {
      if (re.test(line)) {
        total++;
        console.log(`${f}:${i + 1} [${why}] ${line.trim().slice(0, 120)}`);
      }
    }
  });
}
console.log(`\nTOTAL incidencias: ${total} en ${dir}`);
