/* Generates an honorary diploma as a downloadable PDF. */
(function(){
  function allLessons(course){ const out=[]; for(const m of course.modules) for(const l of m.lessons) out.push(typeof l==="string"?l:l.id); return out; }
  function isComplete(course){ const g=window.Progress.get(); return allLessons(course).every(id=>!!g.completed[id]); }
  function allCoursesComplete(courses){ return courses.every(c=>isComplete(c)); }

  function loadJsPDF(cb){
    if(window.jspdf && window.jspdf.jsPDF){ cb(); return; }
    const s=document.createElement("script");
    s.src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js";
    s.onload=cb; s.onerror=()=>{ alert("No se pudo cargar el generador de PDF. Intenta de nuevo."); };
    document.head.appendChild(s);
  }

  function generate(opts){
    loadJsPDF(()=>{
      const { jsPDF } = window.jspdf;
      const doc = new jsPDF({orientation:"landscape", unit:"mm", format:"a4"});
      const W=doc.internal.pageSize.getWidth(), H=doc.internal.pageSize.getHeight();
      // background
      doc.setFillColor(11,13,18); doc.rect(0,0,W,H,"F");
      // borders
      doc.setDrawColor(255,183,3); doc.setLineWidth(2); doc.rect(8,8,W-16,H-16);
      doc.setDrawColor(251,133,0); doc.setLineWidth(0.5); doc.rect(12,12,W-24,H-24);
      // title
      doc.setTextColor(255,183,3); doc.setFont("helvetica","bold"); doc.setFontSize(20);
      doc.text("JACKPOT ESTADÍSTICO", W/2, 28, {align:"center"});
      doc.setFontSize(11); doc.setTextColor(154,163,178); doc.setFont("helvetica","normal");
      doc.text("DIPLOMA HONORÍFICO", W/2, 36, {align:"center"});
      // divider
      doc.setDrawColor(255,183,3); doc.setLineWidth(0.5);
      doc.line(W/2-40, 40, W/2+40, 40);
      // certifies
      doc.setTextColor(230,233,239); doc.setFontSize(12);
      doc.text("Se hace constar que el portador de este documento ha completado con éxito", W/2, 52, {align:"center"});
      doc.setTextColor(255,183,3); doc.setFont("helvetica","bold"); doc.setFontSize(22);
      doc.text(opts.title, W/2, 66, {align:"center"});
      doc.setTextColor(230,233,239); doc.setFont("helvetica","normal"); doc.setFontSize(13);
      doc.text(opts.subtitle, W/2, 76, {align:"center"});
      doc.setTextColor(154,163,178); doc.setFontSize(10);
      doc.text(opts.stats, W/2, 88, {align:"center"});
      // date
      const d=new Date().toLocaleDateString(window.SITE_LANG==="en"?"en-US":"es-ES",{year:"numeric",month:"long",day:"numeric"});
      doc.setTextColor(230,233,239); doc.setFontSize(11);
      doc.text((window.SITE_LANG==="en"?"Awarded on: ":"Otorgado el: ")+d, W/2, 100, {align:"center"});
      // signature
      doc.setDrawColor(154,163,178); doc.line(W/2-35, 112, W/2+35, 112);
      doc.setTextColor(154,163,178); doc.setFontSize(9);
      doc.text("Adeptus Vinictus II · Jackpot Estadístico", W/2, 118, {align:"center"});
      // badge
      // badge: marcador vectorial (los emoji no existen en las fuentes estandar de jsPDF y salen corruptos)
      doc.setFillColor(255,183,3);
      doc.circle(W/2, 143, 9, "F");
      doc.setDrawColor(251,133,0); doc.setLineWidth(1.5); doc.circle(W/2, 143, 11, "S");
      doc.setTextColor(154,163,178); doc.setFontSize(8);
      doc.text("Documento honorífico no oficial: no acredita estudios, título ni competencia profesional.", W/2, H-18, {align:"center"});
      doc.text("Juego responsable: aquí solo se apuesta conocimiento. Las fichas no valen dinero.", W/2, H-12, {align:"center"});
      doc.save(opts.filename||"diploma.pdf");
      window.Game.confetti();
    });
  }

  const COURSE_META_DIP={
    fundamentos:{title:"Fundamentos e Historia", subtitle:"De dónde viene la estadística · Curso completo"},
    descriptiva:{title:"Estadística Descriptiva", subtitle:"El Contador de Fichas · Curso completo"},
    probabilidad:{title:"Probabilidad y Estadística", subtitle:"La Casa Siempre Gana · Curso completo"},
    inferencial:{title:"Estadística Inferencial", subtitle:"Contando Cartas · Curso completo"}
  };

  window.Diploma = {
    isComplete, allCoursesComplete,
    courseDiploma(course){
      const m=COURSE_META_DIP[course.id]||{title:course.id,subtitle:"Curso completo"};
      const g=window.Progress.get();
      const done=allLessons(course).filter(id=>!!g.completed[id]).length;
      const total=allLessons(course).length;
      generate({title:m.title, subtitle:m.subtitle, stats:`${done}/${total} lecciones · Nivel ${g.level} · ${g.xp} XP`, filename:`diploma-${course.id}.pdf`});
    },
    megaDiploma(courses){
      const g=window.Progress.get();
      generate({title:"MEGADIPLOMA ESTADÍSTICO", subtitle:`${courses.length} cursos completados · De cero a hero`, stats:`${courses.length} cursos · ${Object.keys(g.completed).length} lecciones · ${g.xp} XP · Nivel ${g.level}`, filename:"megadiploma.pdf"});
    },
    checkAndOffer(courses){
      const P=window.Progress;
      const examOk=(id)=> !P.examInfo || (P.examInfo(id)||{}).passed===true;
      const projOk=()=> !P.projectInfo || (P.projectInfo()||{}).passed===true;
      for(const c of courses){
        if(!isComplete(c)) continue;
        const missing=[];
        if(!examOk(c.id)) missing.push("el examen final");
        if(!projOk()) missing.push("el proyecto final");
        if(missing.length){
          const banner=document.getElementById("diploma-banner");
          if(banner){
            banner.style.display="block";
            banner.innerHTML=`<div class="level-banner">Curso completado. Para el diploma falta ${missing.join(" y ")}. <a href="${window.SITE_BASE}es/proyecto/">Ver el proyecto</a></div>`;
          }
          continue;
        }
        if(!P.get().diplomas?.includes(c.id)){
          const g=P.get();
          if(!g.diplomas) g.diplomas=[];
          if(!g.diplomas.includes(c.id)){ g.diplomas.push(c.id); P.save(); }
          setTimeout(()=>{ if(confirm((window.SITE_LANG==="en"?"You completed a course! Download your PDF diploma?":"¡Completaste un curso! ¿Descargar tu diploma en PDF?"))){ this.courseDiploma(c); } }, 800);
        }
      }
      if(allCoursesComplete(courses) && courses.every(c=>examOk(c.id)) && projOk() && !window.Progress.get().diplomas?.includes("mega")){
        const g=window.Progress.get();
        if(!g.diplomas) g.diplomas=[];
        if(!g.diplomas.includes("mega")){ g.diplomas.push("mega"); window.Progress.save(); }
        setTimeout(()=>{ if(confirm((window.SITE_LANG==="en"?"You completed ALL courses! Download your MEGADIPLOMA PDF?":"¡Completaste TODOS los cursos! ¿Descargar tu MEGADIPLOMA en PDF?"))){ this.megaDiploma(courses); } }, 1200);
      }
    }
  };
})();
