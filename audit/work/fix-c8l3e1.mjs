// C8-L3-E1: el ítem short exige la lista LINE en un orden y formato exactos.
// Se añaden variantes naturales (con «y», con «homocedasticidad»).
import fs from "node:fs";

const p = "data/inferencial.js";
const text = fs.readFileSync(p, "utf8");
const json = text.replace(/^\uFEFF?export default\s*/, "").replace(/;\s*$/, "");
const bundle = JSON.parse(json);

const lesson = bundle.modules.find((m) => m.id === "C8").lessons.find((l) => l.id === "C8-L3");
const e = lesson.exercises.find((x) => x.id === "C8-L3-E1");
if (!e) throw new Error("C8-L3-E1 no encontrado");
if (e.type !== "short") throw new Error("se esperaba short, es " + e.type);

e.answers = [
  "linealidad independencia normalidad varianza igual",
  "linealidad, independencia, normalidad, varianza constante",
  "linealidad independencia normalidad homocedasticidad",
  "linealidad independencia normalidad y homocedasticidad",
  "linealidad independencia normalidad y varianza constante",
  "linealidad independencia de los errores normalidad varianza constante",
];

fs.writeFileSync(p, `export default ${JSON.stringify(bundle, null, 2)};\n`, "utf8");
console.log("C8-L3-E1: " + e.answers.length + " variantes aceptadas");
