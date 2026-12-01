// Marca como fixed la segunda ronda y corrige la afirmacion de F2-QUANT-001.
import fs from "node:fs";

const FIXED = {
  "F2-A4-001": "eliminada la vacilacion 'espera' en A4-L1 ej5",
  "F2-QUANT-001": "A4-L1 ej6 pasa a 6 datos (Q1 22, Q3 28, IQR 6), A5-L5 recalculado y A5-L5 practica 1 alineada: las tres usan mitades excluyentes",
  "F2-A5-002": "seccion 6 de A5-L5 reescrita con markdown valido: titulos, tabla fuera de los $ y ejemplo 5 con cabecera",
  "F2-A5-003": "A5-L5 ej1/3/4 recalculados: Q3 20/30/9, medianas 16/26/6; coincide con A5-L1 ej7",
  "F2-A5-004": "A5-L2 ej6: media 16,375 y s 33,82; z pasa a 2,47",
  "F2-A5-005": "A5-L3 ej1: s 79,2 y g1 1,30; A5-L4 ej4 hereda 79,2 y limites -100,0 / 216,8",
  "F2-A6-001": "A6-L4 ej1: media de y 75, b0 41,65; ej3 y ej5 recalculados",
  "F2-A6-002": "A6-L4 ej2: covarianza -33,33, b1 -5, b0 150",
  "F2-A6-003": "A6-L2 ej3 y A6-L5 ej5 usan (-2..2, 4,1,0,1,4): r = 0 con parabola exacta",
};

const lines = fs.readFileSync("audit/findings.jsonl", "utf8").split(/\r?\n/).filter(Boolean);
const out = lines.map((l) => {
  const o = JSON.parse(l);
  if (o.id === "F2-QUANT-001") {
    o.claim = "A4-L1 declara la convencion de mitades excluyentes, pero dos ejemplos la incumplian (A4-L1 ej6 y A5-L5 ej1/3/4), y A5-L5 practica 1 tambien. Con los mismos datos el IQR iba de 4 a 92.";
    o.evidence = "A4-L1:45-49 declara la convencion; A4-L1 ej6 y A5-L5 ej1/3/4 daban Q3 distinto para el mismo calculo";
  }
  if (FIXED[o.id]) { o.status = "fixed"; o.fixedAt = "2026-12-01"; o.fixDone = FIXED[o.id]; }
  else o.status ??= "open";
  return JSON.stringify(o);
});
fs.writeFileSync("audit/findings.jsonl", out.join("\n") + "\n", "utf8");
const s = {};
for (const l of out) { const o = JSON.parse(l); s[o.severity + "/" + o.status] = (s[o.severity + "/" + o.status] || 0) + 1; }
console.log(Object.entries(s).map(([k, v]) => `${k}=${v}`).join(" "));
