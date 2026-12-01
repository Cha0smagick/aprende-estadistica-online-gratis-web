// Verifica las cifras citadas en A6-L3 y A6-L6 contra los CSV publicados.
import fs from "node:fs";

const parse = (p) => {
  const [h, ...rows] = fs.readFileSync(p, "utf8").trim().split(/\r?\n/);
  const cols = h.split(",");
  return rows.map((r) => Object.fromEntries(r.split(",").map((v, i) => [cols[i], isNaN(v) || v === "" ? v : Number(v)])));
};
const mean = (a) => a.reduce((s, x) => s + x, 0) / a.length;
const pearson = (x, y) => {
  const mx = mean(x), my = mean(y);
  const num = x.reduce((s, v, i) => s + (v - mx) * (y[i] - my), 0);
  const dx = Math.sqrt(x.reduce((s, v) => s + (v - mx) ** 2, 0));
  const dy = Math.sqrt(y.reduce((s, v) => s + (v - my) ** 2, 0));
  return num / (dx * dy);
};
const ranks = (a) => {
  const idx = a.map((v, i) => [v, i]).sort((p, q) => p[0] - q[0]);
  const r = new Array(a.length);
  for (let i = 0; i < idx.length; ) {
    let j = i;
    while (j + 1 < idx.length && idx[j + 1][0] === idx[i][0]) j++;
    const avg = (i + j) / 2 + 1;
    for (let k = i; k <= j; k++) r[idx[k][1]] = avg;
    i = j + 1;
  }
  return r;
};
const spearman = (x, y) => pearson(ranks(x), ranks(y));
const ols = (x, y) => {
  const mx = mean(x), my = mean(y);
  const sxx = x.reduce((s, v) => s + (v - mx) ** 2, 0);
  const sxy = x.reduce((s, v, i) => s + (v - mx) * (y[i] - my), 0);
  const b1 = sxy / sxx;
  const b0 = my - b1 * mx;
  const res = y.map((v, i) => v - (b0 + b1 * x[i]));
  const sse = res.reduce((s, r) => s + r * r, 0);
  const sst = y.reduce((s, v) => s + (v - my) ** 2, 0);
  return { b1, b0, r2: 1 - sse / sst, res, s: Math.sqrt(sse / (y.length - 2)), meanY: my };
};

const cli = parse("es/datos/clientes.csv");
const edad = cli.map((r) => r.edad), gasto = cli.map((r) => r.gasto_anual);
console.log("clientes.csv n=" + cli.length);
console.log("  pearson edad-gasto:", pearson(edad, gasto).toFixed(3));
console.log("  spearman edad-gasto:", spearman(edad, gasto).toFixed(3));
const m = ols(edad, gasto);
console.log("  pendiente:", m.b1.toFixed(3), "| R2:", m.r2.toFixed(3), "| residuo tipico:", m.s.toFixed(1), "| media gasto:", m.meanY.toFixed(1));

const e2 = [...edad, 40], g2 = [...gasto, 2000];
console.log("  con cliente (40, 2000): pearson", pearson(e2, g2).toFixed(3), "| spearman", spearman(e2, g2).toFixed(3));

const ven = parse("es/datos/ventas-tiendas.csv").filter((r) => r.tienda === "Centro").sort((a, b) => a.semana - b.semana);
const vx = ven.map((r) => r.semana), vy = ven.map((r) => r.ventas);
const v = ols(vx, vy);
const ac = (() => {
  const r = v.res, mr = mean(r);
  const num = r.slice(1).reduce((s, x, i) => s + (x - mr) * (r[i] - mr), 0);
  const den = r.reduce((s, x) => s + (x - mr) ** 2, 0);
  return num / den;
})();
console.log("ventas-tiendas.csv Centro n=" + ven.length);
console.log("  pendiente:", v.b1.toFixed(2), "| R2:", v.r2.toFixed(3));
console.log("  residuo min/max:", Math.min(...v.res).toFixed(1), Math.max(...v.res).toFixed(1), "| tipico:", v.s.toFixed(1));
console.log("  autocorrelacion 1:", ac.toFixed(3));
