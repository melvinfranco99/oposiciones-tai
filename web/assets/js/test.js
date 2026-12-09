import { $, data, esc, title, empty, progress, pick } from './core.js';
import { play } from './quiz.js';
export async function show(root,{bloques,id,signal}){
  const [questions,cases]=await Promise.all([data('preguntas'),data('supuestos')]);
  const all=[...questions,...cases.flatMap(s=>s.preguntas)];
  const opts=bloques.flatMap(b=>b.capitulos.filter(c=>questions.some(q=>q.capitulo===c.id)));
  root.innerHTML=title('Tests de práctica','Configura una sesión o repasa las preguntas que has fallado.')+`<form class="panel row lab-form"><label>Selección <select name="scope"><option value="all">Aleatorio</option><option value="wrong">Repaso de falladas</option><optgroup label="Por bloque">${bloques.filter(b=>questions.some(q=>q.bloque===b.id)).map(b=>`<option value="${esc(b.id)}">${esc(b.titulo)}</option>`).join('')}</optgroup><optgroup label="Por tema">${opts.map(c=>`<option value="${esc(c.id)}">${esc(c.titulo)}</option>`).join('')}</optgroup>${id&&!opts.some(c=>c.id===id)?'<option value="'+esc(id)+'">Este tema</option>':''}</select></label><label>Número de preguntas <input name="number" type="number" min="1" value="10" required></label><label>Modalidad <select name="mode"><option value="study">Estudio</option><option value="exam">Examen</option></select></label><button class="primary">Empezar</button></form><div id="available" role="status"></div>`;
  const form=$('form',root), f=form.elements;
  if(id)f.scope.value=id;
  const pool=()=>f.scope.value==='wrong'?all.filter(q=>progress.wrong[q.id]===true):questions.filter(q=>[q.capitulo,q.bloque,'all'].includes(f.scope.value));
  function update(){const n=pool().length;$('#available',root).innerHTML=empty(n?n+' preguntas disponibles':'No hay preguntas disponibles para esta selección.');f.number.max=Math.max(1,n);f.number.value=Math.min(Number(f.number.value)||10,Math.max(1,n));$('button',form).disabled=!n;}
  form.onchange=update;update();
  form.onsubmit=e=>{e.preventDefault();play(root,{name:'Test de práctica',questions:pick(pool(),Number(f.number.value)),study:f.mode.value==='study',signal}).catch(error=>{root.innerHTML=empty(error.message);});};
}
