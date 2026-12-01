// F5 — frases repetidas dentro de una lección (la que más dup tiene: A4-L4).
import fs from "node:fs";
const f = process.argv[2] || "A4-L4";
const md = fs.readFileSync(`content/es/${f}.md`, "utf8");
const text = md.replace(/```[\s\S]*?```/g, " ").replace(/\$\$[\s\S]*?\$\$/g, " ").replace(/\$[^$\n]+\$/g, " ");
const sentences = text.split(/(?<=[.!?])\s+/).map((s) => s.replace(/\s+/g, " ").trim()).filter((s) => s.split(" ").length >= 6);

console.log(`frases de 6+ palabras: ${sentences.length}`);
const seen = new Map();
for (const s of sentences) {
  const key = s.toLowerCase().replace(/[^a-záéíóúñü0-9 ]/g, "");
  seen.set(key, (seen.get(key) || 0) + 1);
}
let dup = 0;
for (const [k, v] of seen) if (v > 1) { dup += v - 1; console.log(`  x${v}: ${k.slice(0, 110)}`); }
console.log(`repeticiones exactas de frase: ${dup}`);

// n-gramas de 6 palabras repetidos
const words = text.toLowerCase().replace(/[^a-záéíóúñü0-9 ]/g, " ").split(/\s+/).filter(Boolean);
const grams = new Map();
for (let i = 0; i + 6 <= words.length; i++) {
  const g = words.slice(i, i + 6).join(" ");
  grams.set(g, (grams.get(g) || 0) + 1);
}
const rep = [...grams.entries()].filter(([, v]) => v > 1).sort((a, b) => b[1] - a[1]);
console.log(`\nsecuencias de 6 palabras repetidas: ${rep.length}`);
for (const [g, v] of rep.slice(0, 12)) console.log(`  x${v}: ${g}`);
