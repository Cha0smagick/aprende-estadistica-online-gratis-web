// F5 — solo rayas tipográficas y las dos ocurrencias detectadas.
import fs from "node:fs";
const dir = "content/es";
let raya = 0, rayaFiles = 0;
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".md"))) {
  const t = fs.readFileSync(`${dir}/${f}`, "utf8");
  const m = t.match(/[—–]/g);
  if (m) { raya += m.length; rayaFiles++; }
  for (const re of [/no solo\b.{0,90}\bsino tambi[eé]n/gi, /revolucionari\w*|disruptiv\w*/gi]) {
    for (const hit of t.match(re) || []) {
      const i = t.indexOf(hit);
      const line = t.slice(0, i).split(/\r?\n/).length;
      console.log(`${f}:${line}  ${hit.replace(/\s+/g, " ").slice(0, 110)}`);
    }
  }
}
console.log(`\nrayas (— –): ${raya} en ${rayaFiles} archivos · ${(raya / 313896 * 1000).toFixed(2)} por 1000 palabras`);
