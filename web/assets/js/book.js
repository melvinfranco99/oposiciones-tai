import { $, esc, route, fetchFile, progress, save, title, empty } from './core.js';
import { markdown } from './markdown.js';
export async function show(root,{bloques,id,anchor,signal}){
  const all=bloques.flatMap(b=>b.capitulos);
  if(!id){root.innerHTML=title('Libro','Consulta los capítulos por bloque.')+'<div class="grid">'+bloques.map(b=>'<section class="panel"><h2>'+esc(b.titulo)+'</h2>'+b.capitulos.map(c=>'<a class="nav-link" href="'+route('libro',c.id)+'">'+esc(c.titulo)+(c.disponible?'':' · Próximamente')+'</a>').join('')+'</section>').join('')+'</div>';return;}
  const index=all.findIndex(c=>c.id===id), chapter=all[index];
  if(!chapter){root.innerHTML=empty('El capítulo no existe.');return;}
  const adjacent=(c,label)=>c?'<a class="button" href="'+route('libro',c.id)+'">'+label+' · '+esc(c.titulo)+'</a>':'';
  const foot='<nav class="row spread no-print" aria-label="Capítulos adyacentes">'+adjacent(all[index-1],'← Anterior')+adjacent(all[index+1],'Siguiente →')+'</nav>';
  if(!chapter.disponible){root.innerHTML=title(chapter.titulo)+empty('Próximamente')+foot;return;}
  const path='./libro/'+chapter.archivo;
  const text=await fetchFile(path,'text');
  if(signal.aborted)return;
  root.innerHTML=`<progress class="reading-bar" max="100" value="0" aria-label="Progreso de lectura"></progress><div class="row no-print" style="margin-bottom:1rem"><small>${esc(chapter.minutosLectura)} min de lectura</small><button data-font="-1" aria-label="Reducir tamaño de letra">A−</button><button data-font="1" aria-label="Aumentar tamaño de letra">A+</button><button id="print">Imprimir / guardar PDF</button></div><div class="reader"><article class="panel"></article><nav class="toc panel" aria-label="En este capítulo"><strong>En este capítulo</strong><div></div></nav></div><div class="row no-print" style="margin:1rem 0"><button id="read"></button><a class="button primary" href="${route(chapter.id.startsWith('sp-')?'supuestos':'test',id)}">Hacer el test interactivo de este tema</a></div>${foot}`;
  const article=$('article',root), read=$('#read',root);
  await markdown(article,text,path);
  if(signal.aborted)return;
  const apply=()=>article.style.setProperty('--reading-size',progress.font);
  apply();
  root.querySelectorAll('[data-font]').forEach(button=>button.onclick=()=>{progress.font=Math.min(1.5,Math.max(.85,progress.font+Number(button.dataset.font)*.1));apply();save(false);});
  $('#print',root).onclick=()=>print();
  const mark=()=>{const checked=Boolean(progress.read[id]);read.textContent=checked?'✓ Capítulo leído':'Marcar capítulo como leído';read.setAttribute('aria-pressed',String(checked));};
  mark();
  read.onclick=()=>{if(progress.read[id])delete progress.read[id];else progress.read[id]=true;save();mark();};
  const headings=[...article.querySelectorAll('h2,h3')], toc=$('.toc div',root);
  toc.innerHTML=headings.map(h=>'<a href="'+route('libro',id,h.id)+'">'+esc(h.textContent)+'</a>').join('');
  [...toc.children].forEach((a,i)=>a.onclick=e=>{e.preventDefault();history.replaceState(null,'',a.getAttribute('href'));headings[i].scrollIntoView();});
  const update=()=>{
    const rect=article.getBoundingClientRect();
    $('.reading-bar',root).value=Math.min(100,Math.max(0,100*(80-rect.top)/Math.max(1,rect.height-innerHeight+80)));
    const active=headings.findLastIndex(h=>h.getBoundingClientRect().top<=100);
    [...toc.children].forEach((a,i)=>i===active?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
  };
  window.addEventListener('scroll',update,{passive:true,signal});update();
  if(anchor)requestAnimationFrame(()=>[...article.querySelectorAll('[id]')].find(h=>h.id===anchor)?.scrollIntoView());
}
