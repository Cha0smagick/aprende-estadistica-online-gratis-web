// F6 — etiquetado de controles y regiones vivas en las páginas generadas.
import fs from "node:fs";
import path from "node:path";

const SITE = "_site";
const pages = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith(".html")) pages.push(p.replace(/\\/g, "/"));
  }
})(SITE);

const issues = [];
for (const p of pages) {
  const html = fs.readFileSync(p, "utf8");
  const rel = p.replace(SITE, "");
  const inputs = [...html.matchAll(/<input\b[^>]*>/g)].map((m) => m[0]);
  for (const i of inputs) {
    const hasAria = /aria-label=|aria-labelledby=/.test(i);
    const id = (i.match(/id="([^"]+)"/) || [])[1];
    const hasLabel = id && new RegExp(`<label[^>]*for="${id}"`).test(html);
    const hidden = /type="hidden"/.test(i);
    if (!hasAria && !hasLabel && !hidden) issues.push([rel, "input sin etiqueta", i.slice(0, 90)]);
  }
  const selects = [...html.matchAll(/<select\b[^>]*>/g)].map((m) => m[0]);
  for (const s of selects) {
    const hasAria = /aria-label=|aria-labelledby=/.test(s);
    const id = (s.match(/id="([^"]+)"/) || [])[1];
    const hasLabel = id && new RegExp(`<label[^>]*for="${id}"`).test(html);
    if (!hasAria && !hasLabel) issues.push([rel, "select sin etiqueta", s.slice(0, 90)]);
  }
  if (/id="quiz"/.test(html) && !/aria-live=/.test(html)) issues.push([rel, "sin aria-live en página con quiz", ""]);
  const buttons = [...html.matchAll(/<button\b[^>]*>([\s\S]{0,40}?)<\/button>/g)];
  for (const b of buttons) {
    const tag = b[0];
    const text = b[1].replace(/<[^>]+>/g, "").trim();
    if (!text && !/aria-label=/.test(tag)) issues.push([rel, "botón sin nombre accesible", tag.slice(0, 90)]);
  }
}

console.log(`páginas: ${pages.length} · incidencias: ${issues.length}`);
const byKind = {};
for (const [p, k] of issues) byKind[k] = (byKind[k] || 0) + 1;
console.log(JSON.stringify(byKind, null, 1));
for (const i of issues.slice(0, 12)) console.log(" ", i.join(" | "));
