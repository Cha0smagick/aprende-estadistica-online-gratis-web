// F5 — rastrea muletillas de escritura automática que el linter del proyecto no cubre.
import fs from "node:fs";
const dir = "content/es";
const PATTERNS = [
  [/en (resumen|conclusi[oó]n),/gi, "en resumen/conclusión"],
  [/es importante (destacar|se[ñn]alar)/gi, "es importante destacar"],
  [/cabe (se[ñn]alar|destacar|mencionar)/gi, "cabe señalar"],
  [/no solo\b.{0,80}\bsino tambi[eé]n/gi, "no solo... sino también"],
  [/sum[eé]rgete|sumerj[aá]monos|profundicemos/gi, "invitación a sumergirse"],
  [/en el mundo (de|del)/gi, "en el mundo de"],
  [/revolucionari|disruptiv/gi, "lenguaje de folleto"],
  [/como (todos|todos nosotros) sabemos/gi, "como todos sabemos"],
  [/en la era (digital|de)/gi, "en la era de"],
  [/es fundamental (entender|comprender)/gi, "es fundamental entender"],
  [/juega un papel (clave|crucial|fundamental)/gi, "juega un papel clave"],
  [/de manera (significativa|notable)/gi, "de manera significativa"],
  [/[-–—]{1}\s/g, "guion largo"],
];
const counts = {};
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".md"))) {
  const t = fs.readFileSync(`${dir}/${f}`, "utf8");
  for (const [re, name] of PATTERNS) {
    const m = t.match(re);
    if (m) {
      counts[name] = counts[name] || { n: 0, files: new Set() };
      counts[name].n += m.length;
      counts[name].files.add(f);
    }
  }
}
for (const [name, v] of Object.entries(counts).sort((a, b) => b[1].n - a[1].n)) {
  console.log(`${String(v.n).padStart(4)}  ${name.padEnd(28)} ${v.files.size} archivos`);
}
