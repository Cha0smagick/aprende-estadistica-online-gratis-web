// Comprueba que todas las páginas publicadas enlazan a Privacidad y Aviso legal y llevan el aviso de juego responsable.
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve("_site");
const files = [];
(function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (e.name.endsWith(".html")) files.push(p); } })(ROOT);

const bad = [];
for (const f of files) {
  const t = fs.readFileSync(f, "utf8");
  const missing = [];
  if (!/href="[^"]*privacidad\//.test(t)) missing.push("privacidad");
  if (!/href="[^"]*aviso-legal\//.test(t)) missing.push("aviso-legal");
  if (!/Juego responsable/.test(t)) missing.push("juego-responsable");
  if (missing.length) bad.push(path.relative(ROOT, f) + " → falta " + missing.join(", "));
}
for (const p of ["es/privacidad/index.html", "es/aviso-legal/index.html"]) if (!fs.existsSync(path.join(ROOT, p))) bad.push("no existe " + p);
console.log(`check-legal: ${files.length} páginas · incidencias: ${bad.length}`);
for (const b of bad.slice(0, 30)) console.log("  " + b);
if (bad.length) process.exit(1);
