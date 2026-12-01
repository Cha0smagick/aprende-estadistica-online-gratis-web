// F5 — raya larga (—) sola, y sin contar tablas ni fórmulas.
import fs from "node:fs";
const dir = "content/es";
let em = 0, emProse = 0, en = 0, words = 0;
const worst = [];
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".md"))) {
  const raw = fs.readFileSync(`${dir}/${f}`, "utf8");
  em += (raw.match(/—/g) || []).length;
  en += (raw.match(/–/g) || []).length;
  const prose = raw
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/\$\$[\s\S]*?\$\$/g, " ")
    .replace(/\$[^$\n]+\$/g, " ")
    .split(/\r?\n/).filter((l) => !/^\s*\|/.test(l)).join(" ");
  const n = (prose.match(/—/g) || []).length;
  emProse += n;
  words += prose.split(/\s+/).filter(Boolean).length;
  if (n) worst.push([n, f]);
}
worst.sort((a, b) => b[0] - a[0]);
console.log(`raya larga — total: ${em} · en prosa sin tablas ni fórmulas: ${emProse} · ${((emProse / words) * 1000).toFixed(2)} por 1000 palabras`);
console.log(`raya media – (rangos): ${en}`);
console.log("peores lecciones:", worst.slice(0, 8).map(([n, f]) => `${f}(${n})`).join(" "));
