import path from "node:path";
import { pathToFileURL } from "node:url";
const c = (await import(pathToFileURL(path.join(process.cwd(), "data", "inferencial.js")).href)).default;
for (const m of c.modules) {
  const t = {};
  for (const l of m.lessons) for (const e of l.exercises || []) t[e.type] = (t[e.type] || 0) + 1;
  console.log(m.id.padEnd(3), JSON.stringify(t));
}
