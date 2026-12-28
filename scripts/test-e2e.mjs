// E2E de humo con Chrome headless por CDP: navegación bajo subruta, quiz, repaso, examen y consola limpia.
// Uso: node scripts/test-e2e.mjs [--port=4181] [--cdp=9371]
// Arranca su propio servidor con --base=/aprende-estadistica-online-gratis-web/ (como GitHub Pages de proyecto).
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const arg = (name, def) => { const a = process.argv.find((x) => x.startsWith("--" + name + "=")); return a ? a.slice(name.length + 3) : def; };
const PORT = Number(arg("port", 4181));
const CDP = Number(arg("cdp", 9371));
const BASE = `http://localhost:${PORT}/aprende-estadistica-online-gratis-web`;
const L1 = `${BASE}/es/estadistica-descriptiva/tendencia-central/media-aritmetica/`;
const NEXT = `${BASE}/es/estadistica-descriptiva/tendencia-central/mediana/`;

function findChrome() {
  const c = [process.env.CHROME_PATH, "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe", "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe", "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
    "/usr/bin/google-chrome", "/usr/bin/google-chrome-stable", "/usr/bin/chromium", "/usr/bin/chromium-browser", "/snap/bin/chromium", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"].filter(Boolean);
  return c.find((p) => fs.existsSync(p));
}

const results = [];
const ok = (name, cond, detail = "") => { results.push([name, !!cond, detail]); console.log(`${cond ? "OK  " : "FALLA"} ${name}${detail ? " — " + detail : ""}`); };

let server = null;
try { await fetch(BASE + "/es/"); } catch {
  server = spawn(process.execPath, [path.join(process.cwd(), "scripts", "serve-site.mjs"), String(PORT), "--base=/aprende-estadistica-online-gratis-web/"], { stdio: "ignore" });
  let up = false; for (let i = 0; i < 60 && !up; i++) { try { up = (await fetch(BASE + "/es/")).ok; } catch { await sleep(150); } }
  if (!up) { console.error("test-e2e: no arrancó el servidor local"); process.exit(2); }
}

const chromePath = findChrome();
if (!chromePath) { console.error("test-e2e: no se encontró Chrome/Chromium/Edge (define CHROME_PATH)"); process.exit(2); }
const userDir = fs.mkdtempSync(path.join(os.tmpdir(), "e2e-"));
const chrome = spawn(chromePath, ["--headless=new", "--disable-gpu", "--no-sandbox", "--no-first-run", "--remote-debugging-port=" + CDP, "--user-data-dir=" + userDir, "about:blank"], { stdio: "ignore" });

try {
  let up = false; for (let i = 0; i < 150 && !up; i++) { try { up = (await fetch(`http://127.0.0.1:${CDP}/json/version`)).ok; } catch { await sleep(200); } }
  if (!up) { console.error("test-e2e: Chrome no abrió CDP"); process.exit(2); }
  const target = await (await fetch(`http://127.0.0.1:${CDP}/json/new?about:blank`, { method: "PUT" })).json();
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.addEventListener("open", res); ws.addEventListener("error", rej); });
  let id = 0; const pending = new Map(); let exceptions = [];
  ws.addEventListener("message", (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); return; }
    if (m.method === "Runtime.exceptionThrown") exceptions.push((m.params.exceptionDetails.exception && m.params.exceptionDetails.exception.description || m.params.exceptionDetails.text || "").slice(0, 160));
  });
  const send = (method, params = {}) => new Promise((res) => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async (expr) => { const r = await send("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true }); return r.result && r.result.result ? r.result.result.value : undefined; };
  const go = async (url, wait = 1100) => { exceptions = []; await send("Page.navigate", { url }); await sleep(wait); };

  await send("Runtime.enable"); await send("Page.enable");

  // 1) Lección: enlace Siguiente bajo subruta, chip, sin excepciones
  await go(L1);
  const nextHref = await ev("(document.querySelector('.next-title')||{}).href || ''");
  ok("siguiente lección apunta a la mediana bajo la subruta", nextHref === NEXT, nextHref);
  ok("chip de progreso pintado", await ev("(document.getElementById('progress-chip')||{}).textContent.trim().length > 0"));
  ok("consola sin excepciones en la lección", exceptions.length === 0, exceptions.join(" | "));

  // 2) Navegar con el enlace Siguiente real
  await go(nextHref);
  ok("el enlace Siguiente carga la mediana", await ev("document.title.includes('La mediana')"));
  ok("consola sin excepciones tras navegar", exceptions.length === 0, exceptions.join(" | "));

  // 3) Quiz: responder bien sube el chip y registra intento (estado limpio)
  await ev("localStorage.removeItem('jackpot-progress-v1')");
  await go(L1);
  await ev("(() => { const it = document.querySelector('#exercises-box .quiz-item'); if(!it) return 'no-item'; const inp = it.querySelector('input[type=text]'); if(!inp) return 'no-input'; inp.value='10'; const b=[...it.querySelectorAll('button')].find(x=>x.textContent.includes('Comprobar')); b.click(); return 'ok'; })()");
  await sleep(350);
  const fb = await ev("(document.querySelector('#exercises-box .feedback')||{}).textContent || ''");
  ok("respuesta correcta da feedback positivo", /Correcto/i.test(fb), fb.slice(0, 60));
  ok("el chip sube tras acertar", /10\s*Fichas/.test(await ev("document.getElementById('progress-chip').textContent") || ""), await ev("document.getElementById('progress-chip').textContent"));
  ok("consola sin excepciones tras responder", exceptions.length === 0, exceptions.join(" | "));

  // 4) Repaso: una pregunta short vencida se puede resolver
  await go(`${BASE}/es/repaso/`);
  await ev("localStorage.setItem('jackpot-progress-v1', JSON.stringify({xp:0,chips:0,streak:0,bestStreak:0,level:1,badges:[],srs:{'F0-L1-E1':{due:'2020-01-01',days:0}},completed:{},diplomas:[],lastDay:null,answers:{}}))");
  await go(`${BASE}/es/repaso/`, 1300);
  await ev("(() => { const it = document.querySelector('#review-quiz .quiz-item'); if(!it) return 'no-item'; const inp = it.querySelector('input[type=text]'); if(!inp) return 'no-input'; inp.value='razonamiento con datos'; const b=[...it.querySelectorAll('button')].find(x=>x.textContent.includes('Comprobar')); b.click(); return 'ok'; })()");
  await sleep(350);
  const fbR = await ev("(document.querySelector('#review-quiz .feedback')||{}).textContent || ''");
  ok("repaso: short vencida se corrige como correcta", /Correcto/i.test(fbR), fbR.slice(0, 60));
  ok("consola sin excepciones en repaso", exceptions.length === 0, exceptions.join(" | "));

  // 5) Examen: monta 20 preguntas
  await go(`${BASE}/es/estadistica-descriptiva/`);
  ok("consola sin excepciones en la portada de curso", exceptions.length === 0, exceptions.join(" | "));
  await ev("(() => { const b = document.querySelector('#exam-box button'); if (b) b.click(); return !!b; })()");
  let n = 0;
  for (let i = 0; i < 30 && n !== 20; i++) { await sleep(200); n = await ev("document.querySelectorAll('#exam-box .quiz-item').length"); }
  ok("examen monta 20 preguntas", n === 20, "n=" + n);

  // Umbrales: 100 % y 80 % aprueban; 75 % y 0 % no
  const runExam = async (correctCount) => {
    await ev("(() => { const b = document.querySelector('#exam-box > button'); if (b) b.click(); return !!b; })()");
    let m = 0;
    for (let i = 0; i < 40 && m !== 20; i++) { await sleep(150); m = await ev("document.querySelectorAll('#exam-box .quiz-item').length"); }
    if (m !== 20) return { m, status: "" };
    const dbg = await ev(`(async (K) => {
      try {
        const bank = await (await fetch('examen.json')).json();
        const byId = {}; for (const l of Object.values(bank.lessons)) for (const q of l) byId[q.id] = q;
        const items = [...document.querySelectorAll('#exam-box .quiz-item')];
        for (let i = 0; i < items.length; i++) {
          const it = items[i];
          const qid = it.querySelector('.q-prompt').id.replace(/^prompt-/, '');
          const q = byId[qid]; const ok = i < K;
          if (!q) return 'no-q:' + qid;
          if (q.type === 'numeric') it.querySelector('input[type=text]').value = ok ? String(q.answer) : String(Number(q.answer) + 12345.678);
          else if (q.type === 'short') it.querySelector('input[type=text]').value = ok ? String([].concat(q.answers || q.answer)[0]) : 'zzxx';
          else if (q.type === 'mcq' || q.type === 'truefalse') {
            const labels = [...it.querySelectorAll('label.choice')];
            const right = q.type === 'truefalse' ? (q.answer ? 'Verdadero' : 'Falso') : q.choices[q.answer].es;
            const target = ok ? labels.find((l) => l.textContent.trim() === right) : labels.find((l) => l.textContent.trim() !== right);
            if (!target) return 'no-label:' + qid;
            target.querySelector('input').click();
          }
        }
        for (const it of items) { const b = [...it.querySelectorAll('button')].find((x) => /Comprobar|Check/.test(x.textContent)); if (b) b.click(); }
        return 'clicked:' + items.length;
      } catch (e) { return 'ERR:' + (e && e.message); }
    })(${correctCount})`);
    await sleep(300);
    return { m, dbg, ids: await ev(`[...document.querySelectorAll("#exam-box .q-prompt")].map((p) => p.id.replace(/^prompt-/, ""))`) || [], status: await ev("(document.querySelector('#exam-box > .score-line')||{}).textContent || ''") };
  };
  const r100 = await runExam(20);
  ok("examen 100 % aprueba", /100%/.test(r100.status) && /aprobado/i.test(r100.status) && !/no alcanza/i.test(r100.status), r100.dbg + " | " + r100.status);
  const r80 = await runExam(16);
  ok("examen 80 % aprueba", /80%/.test(r80.status) && /aprobado/i.test(r80.status) && !/no alcanza/i.test(r80.status), r80.dbg + " | " + r80.status);
  const r75 = await runExam(15);
  ok("examen 75 % no aprueba", /75%/.test(r75.status) && /no alcanza/i.test(r75.status), r75.status);
  const r0 = await runExam(0);
  ok("examen 0 % no aprueba", /0%/.test(r0.status) && /no alcanza/i.test(r0.status), r0.dbg + " | " + r0.status);
  ok("consola sin excepciones en los intentos de examen", exceptions.length === 0, exceptions.join(" | "));

  // Guardrail y reparto: dos intentos seguidos no comparten preguntas (210 en Descriptiva) y cada uno toca ≥10 lecciones
  const startExam = async () => {
    await ev("(() => { const b = document.querySelector('#exam-box > button'); if (b) b.click(); return !!b; })()");
    let m = 0;
    for (let i = 0; i < 40 && m !== 20; i++) { await sleep(150); m = await ev("document.querySelectorAll('#exam-box .quiz-item').length"); }
    return await ev(`(async () => {
      const bank = await (await fetch('examen.json')).json();
      const byId = {}; for (const [lid, qs] of Object.entries(bank.lessons)) for (const q of qs) byId[q.id] = lid;
      const ids = [...document.querySelectorAll('#exam-box .quiz-item .q-prompt')].map((p) => p.id.replace(/^prompt-/, ''));
      return JSON.stringify({ ids, lessons: [...new Set(ids.map((id) => byId[id]))].length });
    })()`);
  };
  const a1 = JSON.parse((await startExam()) || "{}"); const a0 = r0.ids || [];
  ok("examen: 20 preguntas de al menos 10 lecciones", (a1.ids || []).length === 20 && a1.lessons >= 10, `lecciones=${a1.lessons}`);
  const rep = (a1.ids || []).filter((id) => a0.includes(id)).length;
  ok("examen: dos intentos seguidos no repiten pregunta", rep === 0, `repetidas=${rep}`);

  // 6) Portada: sin excepciones
  await go(`${BASE}/es/`);
  ok("consola sin excepciones en /es/", exceptions.length === 0, exceptions.join(" | "));
  ws.close();
} finally {
  chrome.kill();
  if (server) server.kill();
  try { fs.rmSync(userDir, { recursive: true, force: true }); } catch {}
}
const fails = results.filter(([, c]) => !c);
console.log(`\ntest-e2e: ${results.length} comprobaciones · fallos: ${fails.length}`);
if (fails.length) process.exit(1);
