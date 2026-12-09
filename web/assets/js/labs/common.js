import { $, esc } from '../core.js';
export const random=(min,max)=>min+Math.floor(Math.random()*(max-min+1));
export const opts=items=>items.map(item=>{const [key,label]=Array.isArray(item)?item:[item,item];return '<option value="'+esc(key)+'">'+esc(label)+'</option>';}).join('');
export const field=(label,properties)=>'<label>'+esc(label)+' <input '+properties+' required></label>';
export const select=(label,name,items)=>'<label>'+esc(label)+' <select name="'+name+'">'+opts(items)+'</select></label>';
export function form(root,fields,calculate,button='Calcular'){
  const section=document.createElement('section');section.className='panel';
  section.innerHTML='<form class="row lab-form">'+fields+'<button class="primary">'+button+'</button></form><div class="lab-output" role="status"></div>';
  root.append(section);
  const f=$('form',section), out=$('.lab-output',section);
  f.onsubmit=async e=>{e.preventDefault();try{out.innerHTML=await calculate(Object.fromEntries(new FormData(f)),f);}catch(error){out.textContent=error.message;}};
  return {f,out,section};
}
export function practice(root,generate){
  const section=document.createElement('section');section.className='panel';
  section.innerHTML='<h2>Modo práctica</h2><p id="challenge"></p><form class="row"><label>Tu respuesta <input required></label><button class="primary">Comprobar</button><button id="another" type="button">Otro ejercicio</button></form><p role="status"></p>';
  root.append(section);
  const f=$('form',section), input=$('input',f), status=$('[role=status]',section);
  let task;
  const normalize=x=>String(x).trim().toLowerCase().replace(',','.');
  function next(){task=generate();$('#challenge',section).textContent=task.question;status.textContent='';f.reset();}
  $('#another',section).onclick=next;
  f.onsubmit=e=>{
    e.preventDefault();
    const correct=task.check?task.check(input.value):normalize(input.value)===normalize(task.answer);
    status.className=correct?'good':'bad';status.textContent=correct?'Correcto.':'Respuesta esperada: '+task.answer+'.';
  };
  next();
}
