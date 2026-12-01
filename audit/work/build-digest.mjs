// F1.1 — digesto de evidencia para clasificar competencias ICFES.
// Extrae de cada lección: objetivos (§1), enunciados de ejercicios y pregunta 1 de §9.
// Uso: node audit/work/build-digest.mjs
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

const cut = (s, n) => {
  const t = s.replace(/\s+/g, " ").trim();
  return t.length > n ? t.slice(0, n).replace(/\s+\S*$/, "") + "…" : t;
};

const out = [];
for (const f of ["fundamentos.js", "descriptiva.js", "probabilidad.js", "inferencial.js"]) {
  const course = (await import(pathToFileURL(path.join(ROOT, "data", f)).href)).default;
  for (const m of course.modules) {
    for (const l of m.lessons) {
      const md = await fs.readFile(path.join(ROOT, "content", "es", l.id + ".md"), "utf8").catch(() => "");
      const sec1 = (md.split(/^##\s+1\./m)[1] || "").split(/^##\s+2\./m)[0] || "";
      const bullets = [...sec1.matchAll(/^\s*[-*]\s+(.+)$/gm)].map((x) => x[1]);
      const sec9 = (md.split(/^##\s+9\./m)[1] || "");
      const q1 = (sec9.match(/^\s*\d+\.\s+(.+)$/m) || [])[1] || "";
      out.push({
        id: l.id,
        course: course.id,
        title: l.title.es,
        objectives: bullets.map((b) => cut(b, 140)).slice(0, 6),
        goals: cut(sec1.replace(/^\s*[-*]\s+.*$/gm, "").replace(/^#+.*$/gm, ""), 300),
        q1: cut(q1, 160),
        prompts: (l.exercises || []).map((e) => `${e.type}: ${cut(e.prompt.es, 120)}`).slice(0, 4),
      });
    }
  }
}

await fs.writeFile(path.join(ROOT, "audit", "work", "digest.json"), JSON.stringify(out, null, 1), "utf8");
console.log(`digest.json: ${out.length} lecciones`);
