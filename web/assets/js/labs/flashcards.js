import { $, data, esc, progress, save, pick, empty } from '../core.js';
import { markdown } from '../markdown.js';
const intervals=[0,1,3,7,14,30];
const key=c=>JSON.stringify([c.origen,c.frente]);
export async function show(root,{signal}){
  const source=await data('flashcards');
  if(signal.aborted)return;
  if(!source.length){root.innerHTML=empty('Las tarjetas aparecerán cuando se publiquen los anexos del libro.');return;}
  root.innerHTML='<section class="panel"><p>Las tarjetas acertadas se programan para dentro de 1, 3, 7, 14 o 30 días. Si fallas, vuelven al primer nivel.</p><div class="row"><button id="due">Pendientes</button><button id="practice">Practicar todas</button></div><p id="count" role="status"></p><article id="card"></article></section>';
  const card=$('#card',root), count=$('#count',root);
  let queue=[], due=true, version=0;
  function reset(){
    queue=pick(source.filter(c=>!due||(progress.cards[key(c)]?.due||0)<=Date.now()));draw();
  }
  function draw(){
    const token=++version, c=queue[0];
    $('#due',root).setAttribute('aria-pressed',String(due));$('#practice',root).setAttribute('aria-pressed',String(!due));
    count.textContent=queue.length+' tarjetas en la sesión';
    if(!c){card.innerHTML=empty('Sesión completada.');return;}
    card.innerHTML='<h2>'+esc(c.frente)+'</h2><p class="muted">'+esc(c.fuente||c.origen)+'</p><button class="primary" id="reveal">Mostrar respuesta</button><div id="back" hidden><div id="answer"></div><div class="row"><button id="miss">No la recordaba</button><button id="hit">La recordaba</button></div></div>';
    $('#reveal',card).onclick=async()=>{
      const answer=$('#answer',card);
      try{await markdown(answer,c.reverso);}catch{answer.textContent=c.reverso;}
      if(token!==version||signal.aborted)return;
      $('#back',card).hidden=false;$('#reveal',card).hidden=true;$('#miss',card).focus();
    };
    function rate(passed){
      if(due){
        const level=passed?Math.min(5,(progress.cards[key(c)]?.level||0)+1):0;
        const next=new Date();next.setDate(next.getDate()+intervals[level]);progress.cards[key(c)]={level,due:next.getTime()};
      }
      save();queue.shift();draw();$('#reveal',card)?.focus();
    }
    $('#miss',card).onclick=()=>rate(false);$('#hit',card).onclick=()=>rate(true);
  }
  $('#due',root).onclick=()=>{due=true;reset();};$('#practice',root).onclick=()=>{due=false;reset();};reset();
}
