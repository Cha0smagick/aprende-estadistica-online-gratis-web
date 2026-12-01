// Actualiza F2-B-001 con la precision descubierta en F4.5: los 55 numeric existieron y se convirtieron en mcq.
import fs from "node:fs";
const lines = fs.readFileSync("audit/findings.jsonl", "utf8").split(/\r?\n/).filter(Boolean);
const out = lines.map((l) => {
  const o = JSON.parse(l);
  if (o.id === "F2-B-001") {
    o.claim = "El curso de probabilidad y el de inferencia (241 ejercicios) no tienen ningun item numeric en el bundle publicado: todos son mcq o short, y los short piden frases. El banco original de octubre si tenia 55 numeric; la reescritura de noviembre los convirtio en mcq (ver F4-005).";
    o.evidence = "validate-feedback: probabilidad 102 + inferencial 139, numeric 0; audit/work/bundle-vs-module.mjs: 55 numeric->mcq entre modulo y bundle";
    o.fix = "Recuperar los 55 items numeric de los modulos obsoletos, revisar sus tolerancias y anadir 2 numeric por leccion en B1, B3, B4, C2 y C4.";
  }
  return JSON.stringify(o);
});
fs.writeFileSync("audit/findings.jsonl", out.join("\n") + "\n", "utf8");
console.log("F2-B-001 actualizado");
