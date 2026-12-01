// F4.2/F4.4 — auditoría de ítems short y truefalse.
import path from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = process.cwd();
const files = ["fundamentos.js", "descriptiva.js", "probabilidad.js", "inferencial.js"];
const norm = (s) => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();

let shorts = [], tfs = [];
for (const f of files) {
  const c = (await import(pathToFileURL(path.join(ROOT, "data", f)).href)).default;
  for (const m of c.modules) for (const l of m.lessons) for (const e of l.exercises || []) {
    if (e.type === "short") {
      const list = [].concat(e.answers || e.answer || []);
      shorts.push({
        id: e.id,
        course: f.replace(".js", ""),
        prompt: e.prompt.es,
        n: list.length,
        words: Math.max(...list.map((a) => String(a).split(/\s+/).length)),
        open: /^(¿?(por qu|explica|justifica|describe|argumenta|compara|comenta|interpreta))/i.test(e.prompt.es.trim()),
        numericExpect: /¿(cu[aá]nt|calcul|cu[aá]l es el valor)/i.test(e.prompt.es),
      });
    }
    if (e.type === "truefalse") tfs.push({ id: e.id, course: f.replace(".js", ""), answer: e.answer, prompt: e.prompt.es });
  }
}

const pct = (a, b) => `${((a / b) * 100).toFixed(1)} %`;
console.log(`short: ${shorts.length} | truefalse: ${tfs.length}\n`);

const open = shorts.filter((s) => s.open);
const longAns = shorts.filter((s) => s.words >= 4);
const numShort = shorts.filter((s) => s.numericExpect);
const oneVariant = shorts.filter((s) => s.n === 1);

console.log("SHORT");
console.log(`  enunciado abierto (por qué / explica / justifica): ${open.length} (${pct(open.length, shorts.length)})`);
console.log(`  respuesta aceptada de 4+ palabras: ${longAns.length} (${pct(longAns.length, shorts.length)})`);
console.log(`  enunciado pide un número pero el tipo es short: ${numShort.length}`);
console.log(`  una sola variante aceptada: ${oneVariant.length} (${pct(oneVariant.length, shorts.length)})`);
console.log("\n  abiertos con respuesta corta y exacta (frágiles):");
for (const s of open.filter((x) => x.words <= 3).slice(0, 12)) console.log(`   ${s.id.padEnd(10)} n=${s.n} ${s.prompt.slice(0, 80)}`);

console.log("\n  piden número pero son short:");
for (const s of numShort.slice(0, 15)) console.log(`   ${s.id.padEnd(10)} ${s.prompt.slice(0, 90)}`);
const numLong = shorts.filter((s) => s.numericExpect && s.words >= 4);
console.log(`  de esos, con respuesta de 4+ palabras: ${numLong.length}`);

console.log("\nTRUEFALSE");
const v = tfs.filter((t) => t.answer === true).length;
console.log(`  verdaderas: ${v} (${pct(v, tfs.length)}) · falsas: ${tfs.length - v} (${pct(tfs.length - v, tfs.length)})`);
const neg = tfs.filter((t) => /\b(no|nunca|jam[aá]s|excepto|salvo|ning[uú]n)\b/i.test(t.prompt));
console.log(`  enunciados con negación: ${neg.length}`);
for (const t of neg.slice(0, 8)) console.log(`   ${t.id.padEnd(10)} ${t.answer} | ${t.prompt.slice(0, 90)}`);
