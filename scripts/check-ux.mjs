// Auditoría de contraste (WCAG AA), desborde a 360 px y objetivos táctiles en Chrome headless (CDP).
// Uso: node scripts/check-ux.mjs [--port=4180] [--cdp=9337]
// Arranca su propio servidor estático si el puerto está libre y busca Chrome/Chromium/Edge (o CHROME_PATH).
// Sale con 1 si hay un fallo de contraste o desborde horizontal.
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const arg = (name, def) => { const a = process.argv.find((x) => x.startsWith("--" + name + "=")); return a ? a.slice(name.length + 3) : def; };
const HTTP_PORT = Number(arg("port", 4180));
const CDP_PORT = Number(arg("cdp", 9337));
const base = `http://localhost:${HTTP_PORT}`;
const pages = ["/", "/es/", "/es/estadistica-descriptiva/", "/es/estadistica-descriptiva/tendencia-central/media-aritmetica/", "/es/datos/", "/es/repaso/", "/es/lab/", "/es/glosario/", "/es/proyecto/", "/es/privacidad/"];

function findChrome() {
  const c = [process.env.CHROME_PATH, "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe", "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe", "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
    "/usr/bin/google-chrome", "/usr/bin/google-chrome-stable", "/usr/bin/chromium", "/usr/bin/chromium-browser", "/snap/bin/chromium", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"].filter(Boolean);
  return c.find((p) => fs.existsSync(p));
}

const CONTRAST_JS = `(() => {
  const lum = (c) => { const v = c.map(x => { x /= 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
  const parse = (s) => { if (!s) return null; const m = s.match(/rgba?\\(([^)]+)\\)/); if (!m) return null; const p = m[1].split(",").map(Number); return { rgb: p.slice(0, 3), a: p.length > 3 ? p[3] : 1 }; };
  const ratio = (a, b) => { const l1 = lum(a), l2 = lum(b); return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05); };
  const stops = (bgImg) => [...bgImg.matchAll(/rgba?\\([^)]+\\)/g)].map(x => parse(x[0])).filter(Boolean);
  const SEL = "p, a, button, h1, h2, h3, h4, li, td, th, label, .label, .lead, .muted, .kicker, .chip, .badge, .level-banner, .bp-num, .bp-prompt, .bp-hint, .score-line, .feedback, .q-prompt, .card-num, .meta, .fineprint, .btn, .mastery-name, .mastery-pct, .brand, .accent, .card p, .block p, span[style*='color']";
  const out = { fails: [], unmeasured: 0, graded: 0, checked: 0 };
  for (const el of document.querySelectorAll(SEL)) {
    const st = getComputedStyle(el);
    if (st.display === "none" || st.visibility === "hidden" || parseFloat(st.opacity) < 0.5) continue;
    const rect = el.getBoundingClientRect(); if (rect.width < 2 || rect.height < 2) continue;
    const fg = parse(st.color); if (!fg) continue;
    if (fg.a < 0.5) { out.graded++; continue; }
    // fondo: se sube por los ancestros hasta un color opaco o un gradiente
    let bg = null, node = el, gradient = null, clipped = false;
    while (node && node !== document.documentElement) {
      const cs = getComputedStyle(node);
      const bclip = cs.backgroundClip || cs.webkitBackgroundClip || "";
      if (bclip === "text" || (cs.webkitBackgroundClip && cs.webkitBackgroundClip === "text")) { clipped = true; break; } // texto con degradado recortado: no medible con color sólido
      if (cs.backgroundImage && cs.backgroundImage.includes("gradient")) { gradient = stops(cs.backgroundImage); break; }
      const c = parse(cs.backgroundColor); if (c && c.a > 0.9) { bg = c.rgb; break; }
      node = node.parentElement;
    }
    if (clipped) { out.graded++; continue; }
    if (!bg && !gradient) { const b = parse(getComputedStyle(document.body).backgroundColor); bg = b ? b.rgb : [11, 13, 18]; }
    const bgs = gradient && gradient.length ? gradient.filter(g => g.a > 0.5).map(g => g.rgb) : [bg];
    if (!bgs.length) { out.unmeasured++; continue; }
    const size = parseFloat(st.fontSize), bold = Number(st.fontWeight) >= 700;
    const need = (size >= 24 || (size >= 18.66 && bold)) ? 3.0 : 4.5;
    const worst = Math.min(...bgs.map(b => ratio(fg.rgb, b)));
    out.checked++;
    if (worst < need) out.fails.push({ tag: el.tagName.toLowerCase(), cls: String(el.className || "").slice(0, 28), text: (el.textContent || "").trim().replace(/\\s+/g, " ").slice(0, 44), cr: Math.round(worst * 100) / 100, need, size });
  }
  const seen = new Set(), uniq = [];
  for (const o of out.fails) { const k = o.tag + o.cls + o.cr; if (!seen.has(k)) { seen.add(k); uniq.push(o); } }
  out.fails = uniq.slice(0, 12);
  return JSON.stringify(out);
})()`;

const MOBILE_JS = `(() => {
  const cw = document.documentElement.clientWidth;
  const sw = document.documentElement.scrollWidth;
  const over = [];
  if (sw > cw + 1) {
    for (const e of document.querySelectorAll("body *")) {
      const r = e.getBoundingClientRect(); if (r.width === 0 || r.right <= cw + 2) continue;
      let p = e.parentElement, inside = false;
      while (p && p !== document.body) { const ox = getComputedStyle(p).overflowX; if (ox === "auto" || ox === "scroll" || ox === "hidden") { inside = true; break; } p = p.parentElement; }
      if (!inside) { over.push(e.tagName.toLowerCase() + "." + String(e.className || "").slice(0, 24) + " → " + Math.round(r.right) + "px"); if (over.length >= 5) break; }
    }
  }
  const small = [];
  for (const el of document.querySelectorAll("a, button, select, input, textarea")) {
    const r = el.getBoundingClientRect(); if (r.width < 2 || r.height < 2) continue;
    if (r.height < 24 || r.width < 24) small.push(el.tagName.toLowerCase() + " «" + (el.textContent || el.getAttribute("aria-label") || "").trim().slice(0, 22) + "» " + Math.round(r.width) + "×" + Math.round(r.height));
  }
  return JSON.stringify({ cw, sw, over, small: small.slice(0, 6), smallCount: small.length });
})()`;

const chromePath = findChrome();
if (!chromePath) { console.error("check-ux: no se encontró Chrome/Chromium/Edge. Define CHROME_PATH."); process.exit(2); }

let server = null;
try { await fetch(base + "/es/"); } catch {
  server = spawn(process.execPath, [path.join(process.cwd(), "scripts", "serve-site.mjs"), String(HTTP_PORT)], { stdio: "ignore" });
  let up = false; for (let i = 0; i < 40 && !up; i++) { try { up = (await fetch(base + "/es/")).ok; } catch { await sleep(150); } }
  if (!up) { console.error("check-ux: no arrancó el servidor local"); process.exit(2); }
}

let userDir = fs.mkdtempSync(path.join(os.tmpdir(), "ux-"));
let cdpPort = CDP_PORT;
const startChrome = () => spawn(chromePath, ["--headless=new", "--disable-gpu", "--no-sandbox", "--no-first-run", "--remote-debugging-port=" + cdpPort, "--user-data-dir=" + userDir, "about:blank"], { stdio: "ignore" });
let chrome = startChrome();
let failed = 0;
// el arranque de Chrome en CI puede tardar: hasta 30 s y un reintento con otro puerto
const waitCdp = async () => { for (let i = 0; i < 150; i++) { try { if ((await fetch(`http://127.0.0.1:${cdpPort}/json/version`)).ok) return true; } catch {} if (chrome.exitCode !== null) return false; await sleep(200); } return false; };

try {
  let ok = await waitCdp();
  if (!ok) {
    chrome.kill(); try { fs.rmSync(userDir, { recursive: true, force: true }); } catch {}
    userDir = fs.mkdtempSync(path.join(os.tmpdir(), "ux-")); cdpPort = CDP_PORT + 1; chrome = startChrome();
    ok = await waitCdp();
  }
  if (!ok) { console.error("check-ux: Chrome no abrió CDP"); process.exit(2); }
  for (const rel of pages) {
    const target = await (await fetch(`http://127.0.0.1:${cdpPort}/json/new?${encodeURIComponent(base + rel)}`, { method: "PUT" })).json();
    const ws = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((res, rej) => { ws.addEventListener("open", res); ws.addEventListener("error", rej); });
    let id = 0; const pending = new Map();
    ws.addEventListener("message", (ev) => { const m = JSON.parse(ev.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } });
    const send = (method, params = {}) => new Promise((resolve) => { const i = ++id; pending.set(i, resolve); ws.send(JSON.stringify({ id: i, method, params })); });
    await send("Runtime.enable");
    // espera a load + un respiro para que corran los scripts diferidos y los inline de DOMContentLoaded
    for (let i = 0; i < 50; i++) { const r = await send("Runtime.evaluate", { expression: "document.readyState", returnByValue: true }); if (r.result && r.result.result && r.result.result.value === "complete") break; await sleep(100); }
    await sleep(900);
    console.log(`\n${rel}`);
    for (const mode of ["light", "dark"]) {
      await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: mode }] });
      await sleep(250);
      const c = await send("Runtime.evaluate", { expression: CONTRAST_JS, returnByValue: true });
      const res = JSON.parse(c.result.result.value || '{"fails":[]}');
      if (res.fails.length) failed++;
      console.log(`  contraste (${mode}): ${res.fails.length ? "FALLA" : "ok"} · ${res.checked} textos medidos${res.graded ? ` · ${res.graded} con degradado` : ""}`);
      for (const x of res.fails) console.log(`    <${x.tag} class="${x.cls}"> «${x.text}» ${x.cr}:1 (necesita ${x.need}) ${x.size}px`);
    }
    await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: "light" }] });
    await send("Emulation.setDeviceMetricsOverride", { width: 360, height: 740, deviceScaleFactor: 1, mobile: false });
    await sleep(350);
    const m = await send("Runtime.evaluate", { expression: MOBILE_JS, returnByValue: true });
    const mob = JSON.parse(m.result.result.value || "{}");
    const ov = Math.max(0, (mob.sw || 0) - (mob.cw || 0));
    if (ov > 1) { failed++; console.log(`  móvil 360px: DESBORDE ${ov}px (scrollWidth ${mob.sw} vs clientWidth ${mob.cw}) → ${mob.over.join(" · ")}`); }
    else console.log(`  móvil 360px: sin desborde (${mob.cw}px) · objetivos <24px: ${mob.smallCount}${mob.smallCount ? " (" + mob.small.join(" · ") + ")" : ""}`);
    ws.close();
  }
} finally {
  chrome.kill();
  if (server) server.kill();
  try { fs.rmSync(userDir, { recursive: true, force: true }); } catch {}
}
if (failed) { console.log(`\ncheck-ux: ${failed} fallo(s)`); process.exit(1); }
console.log("\ncheck-ux: ok");
