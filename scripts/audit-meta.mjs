// Auditoría de metadatos del sitio generado: title/description únicos y con longitud, canonical absoluto,
// og:image, un solo h1, lang=es y JSON-LD válido.
// Uso: node scripts/audit-meta.mjs
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve("_site");
const SITE = "https://cha0smagick.github.io/aprende-estadistica-online-gratis-web/";
const walk = (d) => { const a = []; for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) a.push(...walk(p)); else a.push(p); } return a; };
const files = walk(ROOT).filter((f) => f.endsWith(".html"));
const bad = [];
const titles = new Map(), descs = new Map();
for (const f of files) {
  const rel = path.relative(ROOT, f).replace(/\\/g, "/");
  const t = fs.readFileSync(f, "utf8");
  const is404 = rel === "404.html";
  const title = (t.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || "";
  const desc = (t.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  const canon = (t.match(/<link rel="canonical" href="([^"]*)"/) || [])[1] || "";
  const h1 = (t.match(/<h1[\s>]/g) || []).length;
  const errs = [];
  if (!/lang="es"/.test(t)) errs.push("lang≠es");
  if (title.length < 10 || title.length > 85) errs.push(`title ${title.length} chars`);
  if (!desc) errs.push("sin description"); else if (desc.length < 30 || desc.length > 220) errs.push(`description ${desc.length} chars`);
  if (h1 !== 1) errs.push(`${h1} h1`);
  if (!is404) {
    if (!canon.startsWith("https://")) errs.push("canonical ausente o relativo");
    else if (!canon.startsWith(SITE)) errs.push("canonical fuera del sitio");
    if (!/property="og:image" content="https:\/\/[^"]+\/assets\/img\/og\.png"/.test(t)) errs.push("sin og:image");
    titles.set(title, (titles.get(title) || []).concat(rel));
    descs.set(desc, (descs.get(desc) || []).concat(rel));
  }
  for (const m of t.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch { errs.push("JSON-LD inválido"); }
  }
  if (errs.length) bad.push(`${rel}: ${errs.join("; ")}`);
}
for (const [k, v] of titles) if (v.length > 1) bad.push(`title duplicado «${k.slice(0, 50)}» → ${v.join(", ")}`);
for (const [k, v] of descs) if (v.length > 1) bad.push(`description duplicada «${k.slice(0, 50)}» → ${v.join(", ")}`);
console.log(`audit-meta: ${files.length} páginas · incidencias: ${bad.length}`);
for (const b of bad.slice(0, 30)) console.log("  " + b);
if (bad.length) process.exit(1);
