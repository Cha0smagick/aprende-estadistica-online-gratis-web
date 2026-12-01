// F6 — verifica en Chrome real el nombre accesible de los controles que crea quiz.js.
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 9411;
const sleeps = (ms) => new Promise((r) => setTimeout(r, ms));

const userDir = fs.mkdtempSync(path.join(os.tmpdir(), "a11y-ax-"));
const chrome = spawn(CHROME, [
  "--headless=new", "--disable-gpu", "--no-first-run", "--no-default-browser-check",
  "--remote-debugging-port=" + PORT, "--user-data-dir=" + userDir, "about:blank",
], { stdio: "ignore" });

async function waitJson(url, tries = 40) {
  for (let i = 0; i < tries; i++) {
    try { const r = await fetch(url); if (r.ok) return r.json(); } catch {}
    await sleeps(250);
  }
  throw new Error("CDP no responde");
}

class CDP {
  constructor(ws) {
    this.ws = ws; this.id = 0; this.pending = new Map();
    ws.addEventListener("message", (ev) => {
      const m = JSON.parse(ev.data);
      if (m.id && this.pending.has(m.id)) {
        const { resolve, reject } = this.pending.get(m.id);
        this.pending.delete(m.id);
        m.error ? reject(new Error(m.error.message)) : resolve(m.result);
      }
    });
  }
  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((res, rej) => { this.pending.set(id, { resolve: res, reject: rej }); this.ws.send(JSON.stringify({ id, method, params })); });
  }
}

const url = "http://localhost:4178/es/estadistica-descriptiva/tendencia-central/media-aritmetica/";
try {
  await waitJson(`http://127.0.0.1:${PORT}/json/version`);
  const target = await (await fetch(`http://127.0.0.1:${PORT}/json/new?${encodeURIComponent(url)}`, { method: "PUT" })).json();
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.addEventListener("open", res); ws.addEventListener("error", rej); });
  const cdp = new CDP(ws);
  await cdp.send("Runtime.enable");
  await sleeps(2500);

  const expr = `(() => {
    const out = [];
    document.querySelectorAll("input,select,textarea").forEach(el => {
      const labelled = (el.labels && el.labels.length) || el.getAttribute("aria-label") || el.getAttribute("aria-labelledby");
      out.push({ type: el.type || el.tagName.toLowerCase(), hasName: !!labelled, placeholder: el.placeholder || "", value: (el.value||"").slice(0,20) });
    });
    return { total: out.length, sinNombre: out.filter(x => !x.hasName).length, muestra: out.filter(x => !x.hasName).slice(0,6), todas: out.slice(0,12) };
  })()`;
  const r = await cdp.send("Runtime.evaluate", { expression: expr, returnByValue: true });
  console.log(JSON.stringify(r.result.value, null, 1));
  ws.close();
} finally {
  chrome.kill();
  try { fs.rmSync(userDir, { recursive: true, force: true }); } catch {}
}
