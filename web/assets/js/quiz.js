import { $, esc, track, title, empty } from './core.js';
import { inline, phrase, markdown, decorate } from './markdown.js';
export function score(items,answers){
  let right=0, wrong=0;
  items.forEach(q=>{const a=answers.get(q.id);if(a===q.correcta)right++;else if(a!=null)wrong++;});
  const direct=right-wrong/3;
  return {right,wrong,blank:items.length-right-wrong,direct,scaled:items.length?Math.max(0,direct)/items.length*50:0};
}
const option=async (q,i,current,locked)=>`<div class="option"><input id="answer-${i}" type="radio" name="answer" value="${i}" ${current===i?'checked':''} ${locked?'disabled':''}><label for="answer-${i}"><strong>${'ABCD'[i]}.</strong> ${await phrase(q.opciones[i])}</label></div>`;
export async function play(root,{name,questions,study=false,signal,statement,statementFile,cases=[],seconds,onFinish}){
  if(!questions.length){root.innerHTML=title(name)+empty('Todavía no hay preguntas para esta selección.');return;}
  const answers=new Map(), review=new Set(), locked=new Set();
  const first=questions;
  let index=0, selected=null, ended=false, revision=0, timer;
  const end=seconds?Date.now()+seconds*1000:0;
  root.innerHTML=title(name)+'<div class="stack"><div class="panel row spread"><strong id="position"></strong><strong id="clock" role="timer"></strong><button id="submit">Entregar</button></div><div id="case-select"></div><div class="question-layout"><section id="quiz-question" class="panel" aria-label="Pregunta"></section><section id="statement" class="panel statement" tabindex="0" hidden></section></div><nav class="panel sheet" aria-label="Hoja de respuestas"></nav></div>';
  const position=$('#position',root), clock=$('#clock',root), sheet=$('.sheet',root), board=$('#quiz-question',root), caseSelect=$('#case-select',root), text=$('#statement',root);
  const items=()=>selected?[...first,...selected.preguntas.slice(0,20)]:first;
  const showSheet=()=>{
    sheet.innerHTML=items().map((q,i)=>`<button data-index="${i}" class="${answers.has(q.id)?'answered':''}" ${index===i?'aria-current="step"':''} aria-label="Pregunta ${i+1}, ${answers.has(q.id)?'respondida':'en blanco'}${review.has(q.id)?', para revisar':''}">${i+1}${answers.has(q.id)?' ✓':''}${review.has(q.id)?' ⚑':''}</button>`).join('');
  };
  if(statement){text.hidden=false;await markdown(text,statement,statementFile);}
  if(cases.length){
    caseSelect.className='panel';
    caseSelect.innerHTML='<label>Supuesto para la segunda parte <select><option value="">Elige un supuesto</option>'+cases.map((s,i)=>'<option value="'+i+'">'+esc(s.titulo)+'</option>').join('')+'</select></label><div id="case-preview"></div>';
    const selector=$('select',caseSelect), preview=$('#case-preview',caseSelect);
    for(const s of cases){
      const details=document.createElement('details'), summary=document.createElement('summary'), content=document.createElement('div');
      summary.textContent='Leer '+s.titulo;details.append(summary,content);preview.append(details);await markdown(content,s.enunciado,s.file);
    }
    selector.onchange=()=>{
      if(selected)for(const q of selected.preguntas){answers.delete(q.id);review.delete(q.id);}
      selected=selector.value===''?null:cases[Number(selector.value)];
      if(selected){const chosen=selected;const content=document.createElement('div');text.replaceChildren(content);markdown(content,chosen.enunciado,chosen.file).catch(error=>{content.textContent=error.message;});}
      index=selected?first.length:0;draw();
    };
  }
  async function draw(){
    const token=++revision, list=items(), q=list[index], current=answers.get(q.id), fixed=locked.has(q.id);
    position.textContent=(statement||index>=first.length?'Supuesto · ':'Temario · ')+'Pregunta '+(index+1)+' de '+list.length;
    text.hidden=!(statement||selected&&index>=first.length);
    sheet.parentElement.querySelector('.question-layout').style.gridTemplateColumns=text.hidden?'minmax(0,1fr)':'';
    showSheet();
    const [prompt,options,explanation]=await Promise.all([inline(q.enunciado),Promise.all(q.opciones.map((_,i)=>option(q,i,current,fixed))),fixed?inline(q.explicacion):'']);
    if(token!==revision||signal.aborted||ended)return;
    board.innerHTML=`<div class="question-prompt">${prompt}</div><div role="radiogroup" aria-label="Opciones de respuesta">${options.join('')}</div>
    ${fixed?`<div class="${current===q.correcta?'good':'bad'}" role="status"><strong>${current===q.correcta?'Correcto':'Respuesta correcta: '+ 'ABCD'[q.correcta]}</strong>${explanation}</div>`:''}
    <div class="row"><button id="prev" ${index===0?'disabled':''}>← Anterior</button><button id="next" ${index===list.length-1?'disabled':''}>Siguiente →</button><button id="blank" ${fixed?'disabled':''}>Dejar en blanco</button><button id="flag" aria-pressed="${review.has(q.id)}">${review.has(q.id)?'⚑ Marcada':'Marcar para revisar'}</button>${study&&!fixed?'<button class="primary" id="check">Corregir</button>':''}</div>`;
    board.querySelectorAll('input').forEach(input=>input.onchange=()=>{answers.set(q.id,Number(input.value));showSheet();});
    $('#prev',board).onclick=()=>go(index-1);$('#next',board).onclick=()=>go(index+1);
    $('#blank',board).onclick=()=>{answers.delete(q.id);draw().then(()=>$('#blank',board)?.focus());};
    $('#flag',board).onclick=e=>{if(review.has(q.id))review.delete(q.id);else review.add(q.id);e.currentTarget.setAttribute('aria-pressed',String(review.has(q.id)));e.currentTarget.textContent=review.has(q.id)?'⚑ Marcada':'Marcar para revisar';showSheet();};
    if($('#check',board))$('#check',board).onclick=()=>{if(!answers.has(q.id)){ $('input',board).focus();return;}locked.add(q.id);track(q,answers.get(q.id));draw().then(()=>$('#next',board)?.focus());};
    decorate(board);
  }
  function go(i){index=i;draw().then(()=>{board.tabIndex=-1;board.focus();});}
  sheet.onclick=e=>{const button=e.target.closest('button');if(button)go(Number(button.dataset.index));};
  async function finish(){
    if(ended||signal.aborted)return;
    ended=true;clearInterval(timer);
    const list=items(), initial=score(first,answers), practical=score(selected?.preguntas.slice(0,20)||[],answers);
    list.forEach(q=>{if(!locked.has(q.id))track(q,answers.get(q.id));});
    const report=onFinish?.({initial,practical,selected,answers,list})||'<p>'+initial.right+' aciertos · '+initial.wrong+' errores · '+initial.blank+' en blanco</p>';
    root.innerHTML=title('Resultados')+'<section class="panel">'+report+'</section><h2>Corrección pregunta por pregunta</h2><div class="stack" id="correction"></div>';
    const corrections=await Promise.all(list.map(async(q,i)=>{
      const answer=answers.get(q.id), right=answer===q.correcta;
      return `<details class="panel"><summary class="${right?'good':answer==null?'muted':'bad'}">Pregunta ${i+1} · ${right?'Correcta':answer==null?'En blanco':'Incorrecta'}</summary>${await inline(q.enunciado)}<p>Tu respuesta: ${answer==null?'En blanco':'ABCD'[answer]} · Correcta: ${'ABCD'[q.correcta]}</p>${await inline(q.opciones[q.correcta])}${await inline(q.explicacion)}</details>`;
    }));
    $('#correction',root).innerHTML=corrections.join('');
    decorate(root);
  }
  $('#submit',root).onclick=()=>{if(confirm('¿Entregar? Se corregirán también las preguntas en blanco.'))finish();};
  if(end){
    const tick=()=>{const left=Math.max(0,Math.ceil((end-Date.now())/1000));clock.textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0');if(!left)finish();};
    timer=setInterval(tick,250);tick();
  }
  signal.addEventListener('abort',()=>clearInterval(timer),{once:true});
  await draw();
}
