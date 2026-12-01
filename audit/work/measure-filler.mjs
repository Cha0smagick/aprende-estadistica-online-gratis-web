// Mide la cola redundante de dos ejemplos concretos.
import fs from "node:fs";

const cases = [
  { id: "A0-L4", marker: "en la prensa cuando cita cifras" },
  { id: "A1-L1", marker: "el informe debe decirlo para no prometer" },
];

for (const c of cases) {
  const md = fs.readFileSync(`content/es/${c.id}.md`, "utf8").replace(/\s+/g, " ");
  const i = md.indexOf(c.marker);
  const tail = md.slice(i).split(/(?<=\.)\s/)[0] || "";
  console.log(`${c.id}: ${tail.split(/\s+/).length} palabras desde «${c.marker}»`);
  console.log(`   ${tail.slice(0, 240)}...`);
  console.log(`   repeticiones de "contexto": ${(tail.match(/contexto/gi) || []).length}`);
}
