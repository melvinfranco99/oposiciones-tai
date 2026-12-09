import { $, data, esc, pick, progress, save, table, title, empty } from './core.js';
import { play, score } from './quiz.js';
const fmt=n=>n.toLocaleString('es-ES',{maximumFractionDigits:2});
export function proportions(groups,n){
  const total=groups.reduce((sum,g)=>sum+g.length,0);
  if(!total||n<=0)return [];
  n=Math.min(n,total);
  const allocation=groups.map((g,i)=>{const quota=g.length*n/total;return {i,n:Math.floor(quota),remainder:quota%1};});
  const left=n-allocation.reduce((sum,a)=>sum+a.n,0);
  allocation.sort((a,b)=>b.remainder-a.remainder).slice(0,left).forEach(a=>a.n++);
  return pick(allocation.flatMap(a=>pick(groups[a.i],a.n)));
}
export function history(){
  const rows=progress.exams;
  if(!rows.length)return empty('Aún no has completado ningún simulacro.');
  const points=rows.map((r,i)=>[20+i*360/Math.max(1,rows.length-1),120-(r.first+r.second)]);
  return `<svg viewBox="0 0 400 135" role="img" aria-label="Evolución de la puntuación total sobre 100"><path d="M20 20V120H385" fill="none" stroke="currentColor"/><polyline points="${points.map(p=>p.join(',')).join(' ')}" fill="none" stroke="var(--brand)" stroke-width="3"/>${points.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="var(--brand)"/>`).join('')}</svg>`+table(['Fecha','Temario / 50','Supuesto / 50','Total / 100'],[...rows].reverse().map(r=>[new Date(r.date).toLocaleDateString('es-ES'),fmt(r.first),fmt(r.second),fmt(r.first+r.second)]));
}
function blockReport(stats){
  const bars=stats.map(([label,s],index)=>{
    const total=s.right+s.wrong+s.blank;
    const values=[s.right,s.wrong,s.blank];
    let start=0;
    return `<g><title>${esc(label)} · ${s.right} aciertos, ${s.wrong} errores, ${s.blank} en blanco</title>${values.map((n,i)=>{
      const width=n*360/total, x=start;start+=width;
      return `<rect x="${x}" y="${index*23+4}" width="${width}" height="15" fill="${['var(--good)','var(--bad)','var(--line)'][i]}"/>`;
    }).join('')}</g>`;
  });
  return `<svg viewBox="0 0 360 ${stats.length*23}" width="360" role="img" aria-label="Distribución por bloque: aciertos en verde, errores en rojo y preguntas en blanco en gris">${bars.join('')}</svg>`+
    table(['Bloque','Aciertos','Errores','En blanco'],stats.map(([label,s])=>[label,s.right,s.wrong,s.blank]));
}
export async function show(root,{bloques,signal}){
  const [bank,cases]=await Promise.all([data('preguntas'),data('supuestos')]);
  const groups=bloques.filter(b=>/^b[1-4]$/.test(b.id)).map(b=>bank.filter(q=>q.bloque===b.id));
  const options=['II+III','II+IV'].map(type=>cases.filter(s=>s.bloques.replace(/\s/g,'')===type&&s.preguntas.length>=20));
  const size=groups.reduce((sum,g)=>sum+g.length,0);
  const ready=size>=80&&groups.every(g=>g.length)&&options.every(g=>g.length);
  root.innerHTML=title('Simulacro de examen','80 preguntas de temario, 20 de un supuesto y 120 minutos.')+'<section class="panel"><p>Las respuestas correctas suman un punto y cada error resta un tercio. El mínimo es de 25 sobre 50 en cada parte.</p>'+(ready?'<button class="primary">Empezar simulacro</button>':empty('El simulacro se habilita con 80 preguntas de los cuatro bloques y un supuesto de 20 preguntas de cada modalidad. Hay '+size+' preguntas de temario publicadas.'))+'</section><h2>Historial de simulacros</h2><section class="panel">'+history()+'</section>';
  if(!ready)return;
  $('button',root).onclick=()=>play(root,{
    name:'Simulacro de examen',questions:proportions(groups,80),cases:options.map(g=>{
      const selected=pick(g,1)[0], chapter=bloques.flatMap(b=>b.capitulos).find(c=>c.id===selected.id);
      return {...selected,file:chapter?'./libro/'+chapter.archivo:undefined};
    }),seconds:7200,signal,
    onFinish({initial,practical,selected,answers,list}){
      progress.exams.push({date:new Date().toISOString(),first:initial.scaled,second:practical.scaled});save();
      const passed=initial.scaled>=25&&practical.scaled>=25;
      const stats=bloques.filter(b=>list.some(q=>q.bloque===b.id)).map(b=>[b.titulo,score(list.filter(q=>q.bloque===b.id),answers)]);
      return `<h2 class="${passed?'good':'bad'}">${passed?'Aprobado':'No superado'}</h2>`+table(['Parte','Aciertos','Errores','En blanco','Directa','Nota / 50'],[['Temario',initial],[selected?.titulo||'Supuesto sin elegir',{...practical,blank:selected?practical.blank:20}]].map(([label,s])=>[label,s.right,s.wrong,s.blank,fmt(s.direct),fmt(s.scaled)]))+
        '<h3>Resultados por bloque</h3>'+blockReport(stats)+'<h3>Evolución</h3>'+history();
    }
  }).catch(error=>{root.innerHTML=empty(error.message);});
}
