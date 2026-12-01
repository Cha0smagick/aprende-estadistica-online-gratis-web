// F5 — extrae las 61 ocurrencias del patrón P2 «no es X, sino Y» con su archivo.
import fs from "node:fs";
const dir = "content/es";
let n = 0;
const byFile = {};
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".md"))) {
  const lines = fs.readFileSync(`${dir}/${f}`, "utf8").split(/\r?\n/);
  lines.forEach((l, i) => {
    const m = l.match(/[^.]{0,90}\bno (?:es|son|era|fue)\b[^.]{0,60}\bsino\b[^.]{0,60}/gi);
    if (m) {
      n += m.length;
      byFile[f] ??= [];
      for (const h of m) byFile[f].push({ line: i + 1, text: h.replace(/\s+/g, " ").trim() });
    }
  });
}
console.log("ocurrencias:", n, "en", Object.keys(byFile).length, "archivos\n");
for (const [f, list] of Object.entries(byFile)) {
  console.log(`## ${f} (${list.length})`);
  for (const x of list) console.log(`  ${x.line}: ${x.text}`);
}
