// Compara dos secciones 6 y reporta similitud por línea.
import fs from "node:fs";

const read = (id) => {
  const md = fs.readFileSync(`content/es/${id}.md`, "utf8");
  return (md.split(/^##\s+6\./m)[1] || "").split(/^##\s+7\./m)[0] || "";
};

const pairs = [["A4-L2", "A4-L5"], ["A3-L1", "A3-L5"], ["A6-L1", "A6-L2"]];
for (const [a, b] of pairs) {
  const la = read(a).split(/\r?\n/).map((s) => s.trim()).filter((s) => s.length > 60);
  const lb = new Set(read(b).split(/\r?\n/).map((s) => s.trim()).filter((s) => s.length > 60));
  const dup = la.filter((s) => lb.has(s));
  console.log(`${a} -> ${b}: ${dup.length} de ${la.length} parrafos identicos`);
  dup.slice(0, 3).forEach((s) => console.log("   ·", s.slice(0, 100)));
}
