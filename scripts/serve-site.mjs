// Servidor estático mínimo para validar el sitio generado.
// Uso: node scripts/serve-site.mjs [puerto] [--base=/aprende-estadistica-online-gratis-web/]
// Con --base imita a GitHub Pages bajo subruta: todo lo que no cuelgue de la base da 404.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(process.cwd(), "_site");
const args = process.argv.slice(2);
const PORT = Number(args.find((a) => /^\d+$/.test(a)) || 4173);
let base = (args.find((a) => a.startsWith("--base=")) || "").slice(7) || "/";
if (!base.startsWith("/")) base = "/" + base;
if (!base.endsWith("/")) base += "/";
const TYPES = { ".html": "text/html; charset=utf-8", ".webmanifest": "application/manifest+json; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".json": "application/json; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".ico": "image/x-icon", ".woff2": "font/woff2", ".woff": "font/woff", ".ttf": "font/ttf", ".pdf": "application/pdf" };

http.createServer((req, res) => {
  let url = decodeURIComponent((req.url || "/").split("?")[0]);
  if (base !== "/") {
    if (!url.startsWith(base)) {
      if (url + "/" === base) { res.writeHead(302, { location: base }).end(); return; }
      res.writeHead(404, { "content-type": "text/plain; charset=utf-8" }).end("not found (fuera de la base " + base + ")");
      return;
    }
    url = "/" + url.slice(base.length);
  }
  let file = path.join(ROOT, url);
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
  if (!file.startsWith(ROOT)) { res.writeHead(403).end("forbidden"); return; }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404, { "content-type": "text/plain; charset=utf-8" }).end("not found"); return; }
    res.writeHead(200, { "content-type": TYPES[path.extname(file)] || "application/octet-stream" }).end(data);
  });
}).listen(PORT, () => console.log(`http://localhost:${PORT}${base === "/" ? "" : base}`));
