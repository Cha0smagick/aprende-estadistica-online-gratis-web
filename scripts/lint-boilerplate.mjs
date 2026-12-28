// Detecta prosa degenerada y markdown roto en content/es/*.md:
// - colas de repetición (frases largas con n-gramas repetidos y muchas palabras repetidas)
// - encabezados que absorben un párrafo ("### Título.** Texto…" o encabezados > 90 caracteres)
// - líneas sueltas que son solo "**", "$**", "#" o similares
// Uso: node scripts/lint-boilerplate.mjs
import fs from "node:fs";
import path from "node:path";

const dir = path.join(process.cwd(), "content", "es");
let total = 0;
const out = (f, n, why, text) => { total++; console.log(`${f}:${n} [${why}] ${String(text).trim().slice(0, 100)}`); };
const STOP = new Set(["de", "la", "el", "los", "las", "y", "o", "en", "del", "al", "un", "una", "que", "por", "para", "con", "sin", "se", "es", "como", "su", "sus", "a", "e", "lo", "más", "no", "si", "ya", "pero"]);

for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".md"))) {
  const lines = fs.readFileSync(path.join(dir, f), "utf8").split(/\r?\n/);
  lines.forEach((line, i) => {
    const n = i + 1, t = line.trim();
    // 1) encabezados
    const h = /^(#{2,4})\s+(.*)$/.exec(t);
    if (h) {
      if (/^\*\*|\*\*\s+\S/.test(h[2]) || h[2].length > 90) out(f, n, "encabezado que absorbe texto", t);
    }
    // 2) líneas sueltas raras
    if (/^(\*\*|\$|\$\*?|#|\*|-)$/.test(t) || /^\*\*\$$/.test(t)) out(f, n, "línea suelta", t);
    // 3) colas degeneradas: oraciones muy largas con repeticiones
    if (t && !t.startsWith("|") && !t.startsWith("#") && !t.startsWith("```") && !t.startsWith("$$")) {
      const sentences = t.split(/(?<=[.!?])\s+/);
      for (const s of sentences) {
        // fuera las fórmulas: los símbolos repetidos disparan falsos positivos
        const plain = s.replace(/\$\$?[^$]+\$\$?/g, " ");
        const words = plain.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, " ").split(/\s+/).filter(Boolean);
        if (words.length < 55) continue;
        const counts = {}; for (const w of words) if (!STOP.has(w) && w.length >= 5) counts[w] = (counts[w] || 0) + 1;
        const maxCount = Math.max(0, ...Object.values(counts));
        const top = Object.entries(counts).filter(([, c]) => c === maxCount && c >= 2).map(([w]) => w).slice(0, 3).join(",");
        if (maxCount >= 4) out(f, n, `oración de ${words.length} palabras; «${top}» repetida ${maxCount} veces`, s);
      }
    }
  });
}
console.log(`lint-boilerplate: incidencias: ${total}`);
if (total) process.exit(1);
