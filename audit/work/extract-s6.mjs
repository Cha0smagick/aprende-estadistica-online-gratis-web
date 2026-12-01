// Extrae la sección 6 (ejemplos resueltos) de las lecciones indicadas.
// Uso: node audit/work/extract-s6.mjs A0-L1 A0-L2 ... > salida
import fs from "node:fs";

const out = [];
for (const id of process.argv.slice(2)) {
  const md = fs.readFileSync(`content/es/${id}.md`, "utf8");
  const s6 = (md.split(/^##\s+6\./m)[1] || "").split(/^##\s+7\./m)[0] || "";
  out.push(`\n######## ${id}\n${s6}`);
}
process.stdout.write(out.join("\n"));
