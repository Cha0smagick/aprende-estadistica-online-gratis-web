import fs from "node:fs";
const dir = "content/es";
let all = 0, skippedSol = 0, skippedTable = 0, counted = 0;
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".md"))) {
  const t = fs.readFileSync(`${dir}/${f}`, "utf8");
  for (const line of t.split(/\r?\n/)) {
    const n = (line.match(/—/g) || []).length;
    if (!n) continue;
    all += n;
    if (line.includes("**Solución:**")) skippedSol += n;
    else if (line.trim().startsWith("|")) skippedTable += n;
    else counted += n;
  }
}
console.log({ all, skippedSol, skippedTable, counted });
