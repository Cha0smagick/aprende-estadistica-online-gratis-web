// Comprueba enlaces internos, anclas (#id) y los CSV citados en el contenido.
// Los enlaces externos solo se cuentan (no se hace red): una red caída no debe romper el gate.
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve("_site");
const files = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith(".html")) files.push(p);
  }
})(ROOT);

// ids por archivo HTML destino (para validar anclas)
const idsOf = new Map();
const htmlOf = (f) => { if (!idsOf.has(f)) { const h = fs.readFileSync(f, "utf8"); idsOf.set(f, new Set([...h.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))); } return idsOf.get(f); };

const missing = new Map();
const badAnchors = new Map();
const external = new Set();
let anchorsChecked = 0;
for (const f of files) {
  const html = fs.readFileSync(f, "utf8");
  for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    let u = m[1];
    if (/^(mailto:|tel:|javascript:|data:)/.test(u)) continue;
    if (/^https?:/.test(u)) { external.add(u); continue; }
    // rutas absolutas del dominio de Pages y vendor (se copia en deploy) se aceptan
    if (u.startsWith("/aprende-estadistica-online-gratis-web/")) continue;
    if (u.includes("vendor/katex/")) continue;
    const [pathPart, frag] = u.split("#");
    const clean = pathPart.split("?")[0];
    let target = clean ? (clean.startsWith("/") ? path.join(ROOT, clean) : path.resolve(path.dirname(f), clean)) : f;
    if (!clean) target = f;
    let targetFile = null;
    if (fs.existsSync(target)) targetFile = fs.statSync(target).isFile() ? target : path.join(target, "index.html");
    if (!targetFile || !fs.existsSync(targetFile)) {
      const rel = path.relative(ROOT, f);
      const key = clean || "(vacío)";
      if (!missing.has(key)) missing.set(key, []);
      missing.get(key).push(rel);
      continue;
    }
    if (frag && targetFile.endsWith(".html")) {
      anchorsChecked++;
      if (!htmlOf(targetFile).has(frag)) {
        const rel = path.relative(ROOT, f) + "#" + frag;
        if (!badAnchors.has(rel)) badAnchors.set(rel, []);
        badAnchors.get(rel).push(path.relative(ROOT, f));
      }
    }
  }
}

// CSV nombrados en el contenido (entre backticks o enlaces) que no existen en es/datos
const csvBad = new Set();
const datos = path.resolve("es/datos");
for (const f of fs.readdirSync(path.resolve("content/es")).filter((x) => x.endsWith(".md"))) {
  const t = fs.readFileSync(path.join("content/es", f), "utf8");
  for (const m of t.matchAll(/([A-Za-z0-9_\-]+\.csv)/g)) {
    const name = m[1];
    if (!fs.existsSync(path.join(datos, name)) && !fs.existsSync(path.join(ROOT, "es/datos", name))) csvBad.add(`${name} (${f})`);
  }
}

console.log(`HTML: ${files.length} · enlaces externos distintos: ${external.size} · anclas comprobadas: ${anchorsChecked} · CSV citados que faltan: ${csvBad.size}`);
let bad = 0;
if (missing.size) { bad += missing.size; console.log(`Enlaces internos roto(s): ${missing.size}`); for (const [u, from] of [...missing].slice(0, 20)) console.log(`  ${u}  ← ${from.slice(0, 2).join(", ")}${from.length > 2 ? " …" : ""}`); }
if (badAnchors.size) { bad += badAnchors.size; console.log(`Anclas rotas: ${badAnchors.size}`); for (const [a, from] of [...badAnchors].slice(0, 20)) console.log(`  ${a}  ← ${from.slice(0, 2).join(", ")}`); }
if (csvBad.size) { bad += csvBad.size; console.log("CSV citados que no existen en es/datos:"); for (const c of [...csvBad].slice(0, 20)) console.log("  " + c); }
if (!bad) { console.log("Enlaces internos, anclas y CSV: todos resuelven"); process.exit(0); }
process.exit(1);
