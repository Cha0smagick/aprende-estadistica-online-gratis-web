// Similitud Jaccard entre parrafos de dos secciones 6.
import fs from "node:fs";

const read = (id) => {
  const md = fs.readFileSync(`content/es/${id}.md`, "utf8");
  const s6 = (md.split(/^##\s+6\./m)[1] || "").split(/^##\s+7\./m)[0] || "";
  return s6.split(/\r?\n\r?\n/).map((p) => p.replace(/\s+/g, " ").trim()).filter((p) => p.length > 120);
};
const words = (s) => new Set(s.toLowerCase().match(/[a-záéíóúñü0-9]+/gi) || []);
const jac = (a, b) => {
  const A = words(a), B = words(b);
  let i = 0;
  for (const w of A) if (B.has(w)) i++;
  return i / (A.size + B.size - i);
};

for (const [x, y] of [["A4-L2", "A4-L5"], ["A3-L1", "A3-L5"], ["A6-L1", "A6-L2"]]) {
  const A = read(x), B = read(y);
  const pairs = [];
  for (const a of A) for (const b of B) {
    const j = jac(a, b);
    if (j > 0.55) pairs.push({ j, a: a.slice(0, 90) });
  }
  console.log(`\n${x} vs ${y}: ${pairs.length} parrafos con Jaccard > 0,55`);
  pairs.sort((p, q) => q.j - p.j).slice(0, 4).forEach((p) => console.log(`   ${p.j.toFixed(2)} · ${p.a}…`));
}
