// Recorrido de teclado, árbol de accesibilidad y nombres accesibles de los controles dinámicos por CDP (Chrome headless).
// Arranca su propio servidor estático (serve-site.mjs) si no hay uno en el puerto. Devuelve la lista de fallos.
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

function sleep(ms) { return new Promise((r) => setTimeout(r, ms)); }
function findChrome() {
  const c = [process.env.CHROME_PATH, "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe", "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe", "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
    "/usr/bin/google-chrome", "/usr/bin/google-chrome-stable", "/usr/bin/chromium", "/usr/bin/chromium-browser", "/snap/bin/chromium", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"].filter(Boolean);
  return c.find((p) => fs.existsSync(p));
}
async function waitJson(url, tries = 150) {
  for (let i = 0; i < tries; i++) { try { const r = await fetch(url); if (r.ok) return await r.json(); } catch {} await sleep(250); }
  throw new Error("no responde el depurador en " + url);
}

class CDP {
  constructor(ws) {
    this.ws = ws; this.id = 0; this.pending = new Map(); this.handlers = [];
    ws.addEventListener("message", (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id); this.pending.delete(msg.id);
        msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result);
      } else if (msg.method) for (const h of this.handlers) h(msg);
    });
  }
  send(method, params = {}) { const id = ++this.id; return new Promise((resolve, reject) => { this.pending.set(id, { resolve, reject }); this.ws.send(JSON.stringify({ id, method, params })); }); }
}

const NAMES_JS = `(() => {
  const scope = document.querySelector('#exercises-box, #review-quiz, #exam-box');
  if (!scope) return JSON.stringify({ controls: 0, unnamed: [] });
  const controls = [...scope.querySelectorAll('input:not([type=hidden]), select, textarea, button')];
  const unnamed = [];
  for (const el of controls) {
    const r = el.getBoundingClientRect(); if (r.width < 2 || r.height < 2) continue;
    const al = el.getAttribute('aria-label');
    const lb = el.getAttribute('aria-labelledby');
    const lbText = lb ? lb.split(/\\s+/).map(id => (document.getElementById(id) || {}).textContent || '').join(' ').trim() : '';
    const text = (el.tagName === 'INPUT' || el.tagName === 'SELECT' || el.tagName === 'TEXTAREA') ? '' : (el.textContent || '').trim();
    const title = el.getAttribute('title') || '';
    const wrap = el.closest('label');
    const wrapText = wrap ? (wrap.textContent || '').trim() : '';
    const ok = (al && al.trim()) || lbText || text || title || wrapText;
    if (!ok) unnamed.push(el.tagName.toLowerCase() + (el.type ? '[' + el.type + ']' : '') + ' data-qid=' + (el.dataset.qid || el.name || '-'));
  }
  return JSON.stringify({ controls: controls.length, unnamed: unnamed.slice(0, 8), unnamedCount: unnamed.length });
})()`;

export async function keyboardAudit(limit = 4, httpPort = 4178, cdpPort = 9333) {
  const base = `http://localhost:${httpPort}`;
  let server = null;
  try { await fetch(base + "/es/"); } catch {
    server = spawn(process.execPath, [path.join(process.cwd(), "scripts", "serve-site.mjs"), String(httpPort)], { stdio: "ignore" });
    let up = false; for (let i = 0; i < 50 && !up; i++) { try { up = (await fetch(base + "/es/")).ok; } catch {} if (!up) await sleep(150); }
    if (!up) { console.log("  a11y-browser: no arrancó el servidor local"); if (server) server.kill(); return ["servidor"]; }
  }
  const chromePath = findChrome();
  if (!chromePath) { console.log("  a11y-browser: no se encontró Chrome/Chromium/Edge"); if (server) server.kill(); return ["sin-chrome"]; }
  const userDir = fs.mkdtempSync(path.join(os.tmpdir(), "a11y-"));
  const chrome = spawn(chromePath, ["--headless=new", "--disable-gpu", "--no-sandbox", "--no-first-run", "--remote-debugging-port=" + cdpPort, "--user-data-dir=" + userDir, "about:blank"], { stdio: "ignore" });
  const fails = [];
  try {
    await waitJson(`http://127.0.0.1:${cdpPort}/json/version`);
    const pages = ["/es/estadistica-descriptiva/tendencia-central/media-aritmetica/", "/es/estadistica-descriptiva/", "/es/repaso/", "/es/proyecto/"].slice(0, limit);
    for (const rel of pages) {
      const target = await (await fetch(`http://127.0.0.1:${cdpPort}/json/new?${encodeURIComponent(base + rel)}`, { method: "PUT" })).json();
      const ws = new WebSocket(target.webSocketDebuggerUrl);
      await new Promise((res, rej) => { ws.addEventListener("open", res); ws.addEventListener("error", rej); });
      const cdp = new CDP(ws);
      await cdp.send("Page.enable"); await cdp.send("Runtime.enable"); await cdp.send("Accessibility.enable");
      await sleep(1100);

      const ax = await cdp.send("Accessibility.getFullAXTree");
      const roles = ax.nodes.map((n) => n.role && n.role.value).filter(Boolean);
      const landmarks = roles.filter((r) => ["main", "navigation", "banner", "contentinfo"].includes(r));
      const headings = ax.nodes.filter((n) => n.role && n.role.value === "heading").map((n) => ({ level: n.properties && (n.properties.find((p) => p.name === "level") || {}).value && (n.properties.find((p) => p.name === "level") || {}).value.value, name: n.name && n.name.value }));
      const h1 = headings.filter((h) => h.level === 1).length;

      const focused = [];
      for (let i = 0; i < 14; i++) {
        await cdp.send("Input.dispatchKeyEvent", { type: "rawKeyDown", windowsVirtualKeyCode: 9, key: "Tab", code: "Tab" });
        await cdp.send("Input.dispatchKeyEvent", { type: "keyUp", windowsVirtualKeyCode: 9, key: "Tab", code: "Tab" });
        const r = await cdp.send("Runtime.evaluate", { expression: `(() => { const a = document.activeElement; if (!a || a === document.body) return null; return { tag: a.tagName.toLowerCase(), label: (a.getAttribute('aria-label') || a.textContent || a.value || '').trim().replace(/\\s+/g,' ').slice(0, 48), visible: a.matches(':focus-visible') }; })()`, returnByValue: true });
        const v = r.result.value; if (!v) break; focused.push(v);
      }
      const first = focused[0];
      const okFirst = first && first.tag === "a" && /saltar al contenido/i.test(first.label);
      const noMain = !landmarks.includes("main"), noNav = !landmarks.includes("navigation");
      const hiddenFocus = focused.filter((f) => !f.visible).length;

      console.log(`\n${rel}`);
      console.log(`  landmarks: ${landmarks.join(", ") || "ninguno"} · h1: ${h1} · encabezados: ${headings.length}`);
      console.log(`  primer foco: ${first ? first.tag + " «" + first.label + "»" : "sin foco"} · focos: ${focused.length} · sin :focus-visible: ${hiddenFocus}`);
      if (noMain) fails.push(`${rel}: sin landmark main`);
      if (noNav) fails.push(`${rel}: sin landmark navigation`);
      if (h1 !== 1) fails.push(`${rel}: ${h1} h1 en el árbol AX`);
      if (!okFirst) fails.push(`${rel}: el primer foco no es el enlace «Saltar al contenido»`);
      if (focused.length < 5) fails.push(`${rel}: solo ${focused.length} focos con Tab`);
      if (hiddenFocus) fails.push(`${rel}: ${hiddenFocus} focos sin :focus-visible`);

      // controles dinámicos del quiz/repaso/examen: nombre accesible
      const names = await cdp.send("Runtime.evaluate", { expression: NAMES_JS, returnByValue: true });
      if (names.result.value) {
        const nm = JSON.parse(names.result.value);
        console.log(`  controles dinámicos: ${nm.controls} · sin nombre accesible: ${nm.unnamedCount}${nm.unnamedCount ? " (" + nm.unnamed.join(", ") + ")" : ""}`);
        if (nm.unnamedCount) fails.push(`${rel}: ${nm.unnamedCount} controles sin nombre accesible (${nm.unnamed.slice(0, 3).join(", ")})`);
      }
      ws.close();
    }
  } finally {
    chrome.kill();
    if (server) server.kill();
    try { fs.rmSync(userDir, { recursive: true, force: true }); } catch {}
  }
  return fails;
}
