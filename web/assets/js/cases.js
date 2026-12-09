import { $, data, esc, route, title, empty } from './core.js';
import { markdown } from './markdown.js';
import { play } from './quiz.js';
export async function show(root,{id,signal,bloques}){
  const cases=await data('supuestos'), selected=cases.find(s=>s.id===id);
  if(!selected){
    root.innerHTML=title('Supuestos prácticos','Lee el enunciado y entrena las preguntas de cada caso.')+(cases.length?'<div class="grid">'+cases.map(s=>`<a class="card" href="${route('supuestos',s.id)}"><small>Bloques ${esc(s.bloques)} · ${s.preguntas.length} preguntas</small><h3>${esc(s.titulo)}</h3></a>`).join('')+'</div>':empty('Los supuestos prácticos estarán disponibles próximamente.'));
    return;
  }
  const chapter=bloques.flatMap(b=>b.capitulos).find(c=>c.id===id);
  const file=chapter?'./libro/'+chapter.archivo:undefined;
  root.innerHTML=title(selected.titulo)+'<div class="row" id="case-modes"><button class="primary">Practicar con corrección inmediata</button><button>Practicar en modo examen</button></div><article class="panel"></article>';
  await markdown($('article',root),selected.enunciado,file);
  root.querySelectorAll('#case-modes button').forEach((button,i)=>button.onclick=()=>play(root,{name:selected.titulo,questions:selected.preguntas,study:!i,statement:selected.enunciado,statementFile:file,signal}).catch(error=>{root.innerHTML=empty(error.message);}));
}
