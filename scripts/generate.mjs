import fs from "node:fs/promises";
import vm from "node:vm";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import render, { SITE_URL } from "./lib/render.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE = path.join(ROOT, "_site");

async function exists(p){ try{ await fs.access(p); return true;}catch{return false;} }
async function rm(p){ await fs.rm(p,{recursive:true,force:true}); }
async function mkdir(p){ await fs.mkdir(p,{recursive:true}); }
async function writeFile(p,c){ await mkdir(path.dirname(p)); await fs.writeFile(p,c,"utf8"); }
async function copyFile(s,d){ await mkdir(path.dirname(d)); await fs.copyFile(s,d); }
async function copyDir(s,d){
  if(!(await exists(s))) return;
  await mkdir(d);
  for(const e of await fs.readdir(s,{withFileTypes:true})){
    const sp=path.join(s,e.name), dp=path.join(d,e.name);
    if(e.isDirectory()) await copyDir(sp,dp); else await copyFile(sp,dp);
  }
}

const courseFiles = ["fundamentos.js","descriptiva.js","probabilidad.js","inferencial.js"];
const langs = ["es"];
const CONTENT = path.join(ROOT,"content");

// deep dive opcional: content/<lang>/<lessonId>.md
async function loadDeepDive(lang,id){
  try{ return await fs.readFile(path.join(CONTENT,lang,id+".md"),"utf8"); }
  catch{ return null; }
}

function flatLessons(course){ const out=[]; for(const m of course.modules) for(const l of m.lessons) out.push({module:m,lesson:l}); return out; }

function pickReview(course, idx, prevCourse){
  const flat=flatLessons(course);
  const prev=flat.slice(0,idx).slice(-3);
  // R2: rota el ejercicio elegido dentro de cada lección (no siempre el primero)
  // y evita repetir tipo mientras haya variedad disponible.
  // R3 (intercalado): añade dos ejercicios del curso anterior para no practicar
  // siempre el mismo tema seguido.
  const sources=prev.slice();
  if(prevCourse){
    const pf=flatLessons(prevCourse);
    sources.push(...pf.slice(-2));
  }
  const used=new Set();
  const picked=[];
  for(const x of sources){
    const exs=(x.lesson.exercises||[]).slice();
    if(!exs.length) continue;
    const fresh=exs.filter(e=>!used.has(e.type));
    const pool=fresh.length?fresh:exs;
    let ex=pool[idx % pool.length];
    // evita dos tipos iguales seguidos cuando hay alternativa en la misma lección
    if(picked.length && ex.type===picked[picked.length-1].type){
      const alt=exs.find(e=>e.type!==ex.type && !used.has(e.type)) || exs.find(e=>e.type!==ex.type);
      if(alt) ex=alt;
    }
    used.add(ex.type);
    picked.push({ id:ex.id, type:ex.type, prompt:ex.prompt, choices:ex.choices, answers:ex.answers,
      answer:ex.answer, tol:ex.tol, hint:ex.hint, solution:ex.solution, explain:ex.explain, xp:ex.xp||10, jackpot:false });
  }
  return picked;
}

async function main(){
  // fallback: en Windows un handle externo puede bloquear el rmdir; se vacía y se reutiliza la carpeta
  try { await rm(SITE); } catch { for (const e of await fs.readdir(SITE).catch(()=>[])) await fs.rm(path.join(SITE,e),{recursive:true,force:true}).catch(()=>{}); }
  await mkdir(SITE,{recursive:true});
  // copiar paginas manuales (lab, glosario, repaso) ANTES de generar: si hubiera colision futura, gana el generado
  await copyDir(path.join(ROOT,"es"), path.join(SITE,"es"));
  const courses=[];
  for(const f of courseFiles){
    const mod = await import(pathToFileURL(path.join(ROOT,"data",f)).href);
    courses.push(mod.default);
  }
  const totalLessons = courses.reduce((s,c)=>s+(c.modules||[]).reduce((s2,m)=>s2+(m.lessons||[]).length,0),0);

  // F7.06: tabla del glosario generada en build (antes se inyectaba en DOMContentLoaded → CLS)
  await (async () => {
    const symSrc = await fs.readFile(path.join(ROOT,"assets","js","symbols.js"),"utf8");
    const ctx = { window:{}, document:{ readyState:"complete", querySelector:()=>null, addEventListener(){}, createElement:()=>({style:{},addEventListener(){}}), createTextNode:()=>({}), body:{appendChild(){}}, createTreeWalker:()=>({}) }, setTimeout(){}, NodeFilter:{SHOW_TEXT:4} };
    vm.runInNewContext(symSrc, ctx);
    const dict = ctx.window.Symbols.dict;
    const esc = (s)=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
    const cell = "padding:8px;border-bottom:1px solid var(--line)";
    let rows = "";
    for (const sym in dict) {
      const info = dict[sym];
      rows += `<tr><td style='${cell};font-size:1.4rem;color:var(--accent)'>${esc(sym)}</td><td style='${cell}'>${esc(info.name.es)}</td><td style='${cell};font-family:var(--mono);color:var(--accent);font-size:.85rem'>${esc(info.latex)}</td><td style='${cell};color:var(--muted)'>${esc(info.desc.es)}</td></tr>`;
    }
    const table = `<div class="table-wrap"><table style="width:100%;border-collapse:collapse"><thead><tr><th style="text-align:left;${cell}">Símbolo</th><th style="text-align:left;${cell}">Nombre</th><th style="text-align:left;${cell}">LaTeX</th><th style="text-align:left;${cell}">Descripción</th></tr></thead><tbody>${rows}</tbody></table></div>`;
    const gp = path.join(SITE,"es","glosario","index.html");
    let gt = await fs.readFile(gp,"utf8");
    if (!gt.includes('<div id="glossary"></div>')) throw new Error("glosario: falta el marcador <div id=\"glossary\"></div>");
    gt = gt.replace('<div id="glossary"></div>', `<div id="glossary">${table}</div>`);
    await fs.writeFile(gp, gt, "utf8");
    console.log("Glosario: " + Object.keys(dict).length + " símbolos generados en build");
  })();

  for(const lang of langs){
    await writeFile(path.join(SITE,lang,"index.html"), render.indexPage({lang,base:"../",courses,totalLessons}));
    for(const [ci,course] of courses.entries()){
      await writeFile(path.join(SITE,lang,course.slug,"index.html"), render.coursePage({lang,base:"../../",course,totalLessons}));
      // banco del examen fuera del HTML: se pide al abrir el examen
      const bank={lessons:{}};
      for(const m of course.modules) for(const l of m.lessons) if((l.exercises||[]).length)
        bank.lessons[l.id]=l.exercises.map(e=>JSON.parse(JSON.stringify(e,(k,v)=>k==="en"?undefined:v)));
      await writeFile(path.join(SITE,lang,course.slug,"examen.json"), JSON.stringify(bank));
      const flat=flatLessons(course);
      for(let i=0;i<flat.length;i++){
        const item=flat[i];
        const {module,lesson}=item;
        const base = "../../../.."; // 4 levels up to _site root from lesson dir? adjust: lesson dir depth 4
        // Actually compute: _site/<lang>/<course>/<module>/<lesson>/index.html -> to _site root = 4 ups
        const b = "../../../../";
        // prev/next urls (site-relative without lang prefix; render prefixes base+lang)
        const prev = i>0 ? flat[i-1] : null;
        const next = i<flat.length-1 ? flat[i+1] : null;
        const navObj = {
          prev: prev ? { url: `${lang}/${course.slug}/${prev.module.slug}/${prev.lesson.slug}/`, title: prev.lesson.title } : null,
          next: next ? { url: `${lang}/${course.slug}/${next.module.slug}/${next.lesson.slug}/`, title: next.lesson.title } : null,
          courseUrl: `${lang}/${course.slug}/`
        };
        const review = pickReview(course,i,courses[ci-1]);
        const deepDive = await loadDeepDive(lang, lesson.id);
        const page = render.lessonPage({
          lang, base:b, lesson, course, module,
          navInfo: navObj, reviewItems: review, deepDive, totalLessons
        });
        await writeFile(path.join(SITE,lang,course.slug,module.slug,lesson.slug,"index.html"), page);
      }
    }
  }

  // exercises index for spaced-repetition review
  const exIndex={};
  for(const course of courses){
    for(const m of course.modules){
      for(const l of m.lessons){
        for(const q of (l.exercises||[])){
          exIndex[q.id]={id:q.id,type:q.type,prompt:q.prompt,choices:q.choices,answers:q.answers,answer:q.answer,tol:q.tol,hint:q.hint,solution:q.solution,explain:q.explain,xp:q.xp||10,jackpot:!!q.jackpot,course:course.id,lesson:l.id};
        }
      }
    }
  }
  await writeFile(path.join(SITE,"exercises-index.js"), "window.EXERCISES="+JSON.stringify(exIndex,(k,v)=>k==="en"?undefined:v)+";");

  // sitemap (URLs absolutas: el protocolo exige dominio completo; incluye home y paginas manuales)
  const urls=["/"];
  for(const lang of langs){
    urls.push(`/${lang}/`);
    for(const p of ["lab","glosario","repaso","proyecto","datos","privacidad","aviso-legal"]) urls.push(`/${lang}/${p}/`);
    for(const course of courses){
      urls.push(`/${lang}/${course.slug}/`);
      for(const m of course.modules) for(const l of m.lessons) urls.push(`/${lang}/${course.slug}/${m.slug}/${l.slug}/`);
    }
  }
  await writeFile(path.join(SITE,"sitemap.xml"), render.sitemap(urls.map(u=>SITE_URL+u)));

  // copy static assets
  for(const f of ["index.html","404.html","robots.txt",".nojekyll","LICENSE","THIRD-PARTY-NOTICES.md"]){
    if(await exists(path.join(ROOT,f))) await copyFile(path.join(ROOT,f), path.join(SITE,f));
  }
  await copyDir(path.join(ROOT,"assets"), path.join(SITE,"assets"));
  if(await exists(path.join(ROOT,"vendor"))) await copyDir(path.join(ROOT,"vendor"), path.join(SITE,"vendor"));

  console.log("Generated site in", SITE);
}

main().catch(e=>{ console.error(e); process.exit(1); });
