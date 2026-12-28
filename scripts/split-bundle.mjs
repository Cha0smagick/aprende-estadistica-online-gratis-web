// Regenera un archivo por módulo (data/<curso>/<mod>.js) desde el bundle publicado (data/<curso>.js).
// El bundle es la única fuente: los módulos solo existen para que sync-module.mjs no diverja.
// Uso: node scripts/split-bundle.mjs [curso ...]   (sin argumentos: los cuatro cursos)
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = process.cwd();
const ALL = ["fundamentos", "descriptiva", "probabilidad", "inferencial"];
const courses = process.argv.slice(2).length ? process.argv.slice(2) : ALL;

for (const course of courses) {
  const bundle = (await import(pathToFileURL(path.join(ROOT, "data", course + ".js")).href)).default;
  const dir = path.join(ROOT, "data", course);
  fs.mkdirSync(dir, { recursive: true });
  let n = 0;
  for (const mod of bundle.modules || []) {
    const file = path.join(dir, String(mod.id).toLowerCase() + ".js");
    fs.writeFileSync(file, `export default ${JSON.stringify(mod, null, 2)};\n`, "utf8");
    n++;
  }
  console.log(`${course}: ${n} módulos escritos desde el bundle`);
}
