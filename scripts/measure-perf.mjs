// Mide CLS, DCL/load y bytes de recursos por página en Chrome headless (móvil 360x740, CPU x4).
// Uso: node scripts/measure-perf.mjs [--port=4180] [--cdp=9337] [--json]
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const arg = (name, def) => { const a = process.argv.find((x) => x.startsWith("--" + name + "=")); return a ? a.slice(name.length + 3) : def; };
const HTTP_PORT = Number(arg("port", 4197));
const CDP_PORT = Number(arg("cdp", 9391));
const base = `http://localhost:${HTTP_PORT}`;
const pages = ["/es/", "/es/estadistica-descriptiva/", "/es/estadistica-descriptiva/tendencia-central/media-aritmetica/", "/es/lab/", "/es/glosario/", "/es/repaso/"];
const findChrome = () => [process.env.CHROME_PATH, "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe", "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe", "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "/usr/bin/google-chrome", "/usr/bin/google-chrome-stable", "/usr/bin/chromium", "/usr/bin/chromium-browser", "/snap/bin/chromium", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"].filter(Boolean).find((p) => fs.existsSync(p));

// CLS bruto: en esta navegación automatizada no hay input de usuario (Chrome marca hadRecentInput en algunos shifts de carga)
const OBSERVER = `window.__cls=0;window.__shifts=[];new PerformanceObserver((l)=>{for(const e of l.getEntries()){ window.__cls+=e.value; window.__shifts.push({v:Math.round(e.value*10000)/10000,t:Math.round(e.startTime),src:(e.sources||[]).map(s=>s.node?((s.node.className||s.node.tagName||"")+"").slice(0,36):"?").slice(0,3)}); }}).observe({type:"layout-shift",buffered:true});`;

const chromePath = findChrome();
if (!chromePath) { console.error("measure-perf: no se encontró Chrome. Define CHROME_PATH."); process.exit(2); }

let server = null;
try { await fetch(base + "/es/"); } catch {
  server = spawn(process.execPath, [path.join(process.cwd(), "scripts", "serve-site.mjs"), String(HTTP_PORT)], { stdio: "ignore" });
  let up = false; for (let i = 0; i < 50 && !up; i++) { try { up = (await fetch(base + "/es/")).ok; } catch { await sleep(150); } }
  if (!up) { console.error("measure-perf: no arrancó el servidor local"); process.exit(2); }
}

const userDir = fs.mkdtempSync(path.join(os.tmpdir(), "perf-"));
const chrome = spawn(chromePath, ["--headless=new", "--disable-gpu", "--no-sandbox", "--no-first-run", "--remote-debugging-port=" + CDP_PORT, "--user-data-dir=" + userDir, "about:blank"], { stdio: "ignore" });
const rows = [];
try {
  let up = false; for (let i = 0; i < 150 && !up; i++) { try { up = (await fetch(`http://127.0.0.1:${CDP_PORT}/json/version`)).ok; } catch { await sleep(200); } }
  if (!up) { console.error("measure-perf: Chrome no abrió CDP"); process.exit(2); }
  for (const rel of pages) {
    const t = await (await fetch(`http://127.0.0.1:${CDP_PORT}/json/new?about:blank`, { method: "PUT" })).json();
    const ws = new WebSocket(t.webSocketDebuggerUrl);
    await new Promise((res, rej) => { ws.addEventListener("open", res); ws.addEventListener("error", rej); });
    let id = 0; const pending = new Map();
    ws.addEventListener("message", (ev) => { const m = JSON.parse(ev.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } });
    const send = (method, params = {}) => new Promise((resolve) => { const i = ++id; pending.set(i, resolve); ws.send(JSON.stringify({ id: i, method, params })); });
    await send("Page.enable"); await send("Runtime.enable");
    await send("Page.addScriptToEvaluateOnNewDocument", { source: OBSERVER });
    await send("Emulation.setDeviceMetricsOverride", { width: 360, height: 740, deviceScaleFactor: 2, mobile: true });
    await send("Emulation.setCPUThrottlingRate", { rate: 4 });
    await send("Page.navigate", { url: base + rel });
    await sleep(4000);
    const r = await send("Runtime.evaluate", { expression: `(() => { const nav=performance.getEntriesByType("navigation")[0]||{}; const res=performance.getEntriesByType("resource"); const js=res.filter(x=>/\\.js(\\?|$)/.test(x.name)); return JSON.stringify({ cls: Math.round(window.__cls*1000)/1000, shifts: window.__shifts.sort((a,b)=>b.v-a.v).slice(0,4), dcl: Math.round(nav.domContentLoadedEventEnd||0), load: Math.round(nav.loadEventEnd||0), res: res.length, kb: Math.round(res.reduce((s,x)=>s+(x.transferSize||0),0)/1024), jsKb: Math.round(js.reduce((s,x)=>s+(x.transferSize||0),0)/1024), jsN: js.length }); })()`, returnByValue: true });
    const v = JSON.parse(r.result.result.value);
    rows.push({ page: rel, ...v });
    ws.close();
  }
} finally {
  chrome.kill();
  if (server) server.kill();
  try { fs.rmSync(userDir, { recursive: true, force: true }); } catch {}
}
if (process.argv.includes("--json")) console.log(JSON.stringify(rows, null, 2));
else {
  for (const r of rows) {
    console.log(`${r.page}\n  CLS ${r.cls} · DCL ${r.dcl} ms · load ${r.load} ms · recursos ${r.res} (${r.kb} KB) · JS ${r.jsN} (${r.jsKb} KB)`);
    if (r.cls > 0) for (const s of r.shifts) console.log(`    shift ${s.v} @${s.t} ms ← ${s.src.join(" | ")}`);
  }
}
