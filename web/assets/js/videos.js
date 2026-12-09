import { $, data, esc, route, table, title, empty } from './core.js';
import { decorate } from './markdown.js';
function list(items){return '<ul>'+items.map((s,i)=>`<li class="reveal" style="--step:${i}">${esc(s)}</li>`).join('')+'</ul>';}
function visual(v){
  switch(v.tipo){
    case 'titulo':return '<h2>'+esc(v.texto)+'</h2><p>'+esc(v.subtitulo)+'</p>';
    case 'lista':return list(v.items);
    case 'tabla':return table(v.cabecera,v.filas);
    case 'codigo':return '<pre><code class="language-'+esc(v.lenguaje)+'">'+esc(v.codigo)+'</code></pre>';
    case 'mermaid':return '<pre><code class="language-mermaid">'+esc(v.codigo)+'</code></pre>';
    case 'pasos':return '<div class="grid">'+v.pasos.map((s,i)=>`<div class="panel reveal" style="--step:${i}"><strong>${esc(s.etiqueta)}</strong><p>${esc(s.valor)}</p></div>`).join('')+'</div>';
    case 'comparacion':return '<div class="grid">'+[v.izquierda,v.derecha].map(s=>'<div class="panel"><h3>'+esc(s.titulo)+'</h3>'+list(s.items)+'</div>').join('')+'</div>';
    case 'destacado':return '<p class="panel reveal">'+esc(v.icono)+' '+esc(v.texto)+'</p>';
    case 'pregunta':return '<h3>'+esc(v.enunciado)+'</h3><div class="row">'+v.opciones.map((o,i)=>`<button data-answer="${i}">${esc(o)}</button>`).join('')+'</div><p role="status"></p>';
    default:return '';
  }
}
export async function show(root,{bloques,id,signal}){
  const lessons=await data('videos'), lesson=lessons.find(v=>v.id===id);
  if(!lesson){
    root.innerHTML=title('Videolecciones','Estudia con escenas animadas, narración y preguntas interactivas.')+'<label>Bloque <select><option value="">Todos</option>'+bloques.filter(b=>b.capitulos.some(c=>lessons.some(v=>v.capitulo===c.id))).map(b=>`<option value="${esc(b.id)}">${esc(b.titulo)}</option>`).join('')+'</select></label><div class="grid" style="margin-top:1rem"></div>';
    const filter=$('select',root), grid=$('.grid',root);
    const refresh=()=>{const items=lessons.filter(v=>!filter.value||bloques.find(b=>b.id===filter.value)?.capitulos.some(c=>c.id===v.capitulo));grid.innerHTML=items.map(v=>`<a class="card" href="${route('videos',v.id)}"><small>${esc(v.nivel)} · ${v.escenas.length} escenas</small><h3>${esc(v.titulo)}</h3><p>${esc(v.descripcion)}</p></a>`).join('')||empty('No hay videolecciones en este bloque.');};
    filter.onchange=refresh;refresh();return;
  }
  if(!lesson.escenas.length){root.innerHTML=title(lesson.titulo)+empty('La lección aún no tiene escenas.');return;}
  root.innerHTML=title(lesson.titulo,lesson.descripcion)+`<section class="video panel stack"><div class="scene"></div><label>Escena <input type="range" min="1" max="${lesson.escenas.length}" value="1"><output></output></label><div class="row"><button id="back" aria-label="Escena anterior">←</button><button class="primary" id="play">Reproducir</button><button id="next" aria-label="Escena siguiente">→</button><label>Velocidad <select><option>0.75</option><option selected>1</option><option>1.25</option><option>1.5</option><option>2</option></select></label><label><input type="checkbox" checked> Subtítulos</label><button id="full">Pantalla completa</button></div><p id="captions"></p><p id="video-status" role="status"></p></section>`;
  const player=$('.video',root), scene=$('.scene',root), play=$('#play',root), range=$('input[type=range]',root), speed=$('select',root);
  const speech=window.speechSynthesis;
  let index=0, running=false, token=0, timer, utterance, start=0, remaining=0, pausedSpeech=false;
  const done=new Set(), current=()=>lesson.escenas[index];
  const duration=()=>Math.max(2500,current().narracion.trim().split(/\s+/).length*390)/Number(speed.value);
  const locked=()=>current().visual.tipo==='pregunta'&&!done.has(index);
  function cleanup(){token++;clearTimeout(timer);timer=null;if(utterance){utterance=null;speech.cancel();}pausedSpeech=false;remaining=0;}
  function ui(){
    play.textContent=running?'Pausar':'Reproducir';play.disabled=locked();
    $('#back',root).disabled=index===0;$('#next',root).disabled=locked()||index===lesson.escenas.length-1;
    range.value=index+1;$('output',root).textContent=(index+1)+' / '+lesson.escenas.length;
  }
  function advance(){
    if(index===lesson.escenas.length-1){cleanup();running=false;ui();$('#video-status',root).textContent='Lección completada.';return;}
    jump(index+1,true);
  }
  function fallback(delay=duration()){
    remaining=delay;start=performance.now();timer=setTimeout(advance,delay);
  }
  function narrate(){
    if(locked()){running=false;ui();return;}
    running=true;ui();
    if(pausedSpeech){speech.resume();pausedSpeech=false;return;}
    if(remaining){fallback(remaining);return;}
    const run=++token;
    if(!speech||!window.SpeechSynthesisUtterance){fallback();return;}
    utterance=new SpeechSynthesisUtterance(current().narracion);utterance.lang='es-ES';utterance.rate=Number(speed.value);
    const voices=speech.getVoices();utterance.voice=voices.find(v=>v.lang.toLowerCase()==='es-es')||voices.find(v=>v.lang.startsWith('es'))||null;
    utterance.onend=()=>{if(run===token&&running)advance();};
    utterance.onerror=()=>{if(run===token&&running){utterance=null;fallback();}};
    speech.speak(utterance);
  }
  function jump(pos,auto=false){
    cleanup();index=pos;running=false;
    const s=current();scene.innerHTML='<div class="reveal"><small>'+esc(s.titulo)+'</small>'+visual(s.visual)+'</div>';
    scene.style.setProperty('--gap',Math.max(.15,Math.min(1,duration()/Math.max(1,s.visual.items?.length||s.visual.pasos?.length||1)/1400))+'s');
    decorate(scene);$('#captions',root).textContent=s.narracion;
    $('#video-status',root).textContent=locked()?'Responde para continuar.':'';
    scene.querySelectorAll('[data-answer]').forEach(button=>button.onclick=()=>{
      done.add(index);scene.querySelectorAll('button').forEach(b=>b.disabled=true);
      $('[role=status]',scene).textContent=(Number(button.dataset.answer)===s.visual.correcta?'Correcto. ':'Respuesta correcta: '+s.visual.opciones[s.visual.correcta]+'. ')+s.visual.explicacion;ui();
    });
    ui();if(auto)narrate();
  }
  play.onclick=()=>{if(!running){narrate();return;}running=false;if(utterance){speech.pause();pausedSpeech=true;}else if(timer!=null){clearTimeout(timer);timer=null;remaining=Math.max(1,remaining-(performance.now()-start));}ui();};
  $('#back',root).onclick=()=>jump(index-1,running);$('#next',root).onclick=()=>jump(index+1,running);
  range.oninput=()=>{const pos=Number(range.value)-1;const barrier=lesson.escenas.findIndex((s,i)=>i>=index&&i<pos&&s.visual.tipo==='pregunta'&&!done.has(i));jump(barrier<0?pos:barrier,running);};
  speed.onchange=()=>{const auto=running;cleanup();if(auto)narrate();};
  $('input[type=checkbox]',root).onchange=e=>{$('#captions',root).hidden=!e.target.checked;};
  $('#full',root).onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await player.requestFullscreen();}catch{$('#video-status',root).textContent='Pantalla completa no disponible.';}};
  signal.addEventListener('abort',cleanup,{once:true});jump(0);
}
