import { $, table } from '../core.js';
import { field, select, form, practice, random } from './common.js';
const algorithms=['Burbuja','Selección','Inserción','Quicksort','Mergesort','Búsqueda lineal','Búsqueda binaria'];
function trace(values,mode,target){
  const a=[...values], frames=[];let checks=0, moves=0, swaps=0, found=-1;
  const frame=(...active)=>frames.push({values:[...a],active,checks,moves,swaps});
  const compare=(i,j)=>{checks++;frame(i,j);return a[i]-a[j];};
  const swap=(i,j)=>{if(i===j)return;[a[i],a[j]]=[a[j],a[i]];swaps++;moves+=2;frame(i,j);};
  function quick(lo,hi){
    if(lo>=hi)return;
    let split=lo;
    for(let i=lo;i<hi;i++)if(compare(i,hi)<=0)swap(i,split++);
    swap(split,hi);quick(lo,split-1);quick(split+1,hi);
  }
  function merge(lo,hi){
    if(lo>=hi)return;
    const mid=Math.floor((lo+hi)/2);merge(lo,mid);merge(mid+1,hi);
    let i=lo,j=mid+1;const output=[];
    while(i<=mid&&j<=hi)output.push(compare(i,j)<=0?a[i++]:a[j++]);
    output.push(...a.slice(i,mid+1),...a.slice(j,hi+1));
    output.forEach((v,index)=>{a[lo+index]=v;moves++;frame(lo+index);});
  }
  if(mode===6)a.sort((x,y)=>x-y);
  frame();
  switch(mode){
    case 0:for(let end=a.length-1;end>0;end--){let changed=false;for(let i=0;i<end;i++)if(compare(i,i+1)>0){swap(i,i+1);changed=true;}if(!changed)break;}break;
    case 1:for(let i=0;i<a.length;i++){let min=i;for(let j=i+1;j<a.length;j++)if(compare(j,min)<0)min=j;swap(i,min);}break;
    case 2:for(let i=1;i<a.length;i++)for(let j=i;j>0&&compare(j-1,j)>0;j--)swap(j-1,j);break;
    case 3:quick(0,a.length-1);break;
    case 4:merge(0,a.length-1);break;
    case 5:for(let i=0;i<a.length;i++){checks++;frame(i);if(a[i]===target){found=i;break;}}break;
    case 6:{let lo=0,hi=a.length-1;while(lo<=hi){const mid=Math.floor((lo+hi)/2);checks++;frame(mid);if(a[mid]===target){found=mid;break;}if(a[mid]<target)lo=mid+1;else hi=mid-1;}break;}
  }
  frame(...(found<0?[]:[found]));return {frames,found};
}
export function show(root,{signal}){
  let timer, revision=0;
  signal.addEventListener('abort',()=>clearTimeout(timer),{once:true});
  const {f,section}=form(root,field('Enteros entre −999 y 999','name="values" value="42, 18, 67, 25, 82, 36, 54"')+select('Algoritmo','mode',algorithms.map((a,i)=>[i,a]))+field('Valor buscado','type="number" name="target" value="25"')+select('Velocidad','delay',[[150,'Rápida'],[400,'Normal'],[800,'Lenta']]),({values,mode,target,delay})=>{
    const a=values.split(',').map(s=>s.trim());
    if(a.length>24||a.some(n=>!/^[-+]?\d{1,3}$/.test(n)))throw Error('Introduce entre 1 y 24 enteros válidos, separados por comas.');
    clearTimeout(timer);const version=++revision, m=Number(mode), {frames,found}=trace(a.map(Number),m,Number(target));
    let i=0;
    function draw(){
      if(signal.aborted||version!==revision)return;
      const frame=frames[i++], max=Math.max(1,...frame.values.map(Math.abs));
      $('.bars',section).innerHTML=frame.values.map((n,j)=>`<div class="${frame.active.includes(j)?'current':''}" style="height:${16+80*Math.abs(n)/max}%">${n}</div>`).join('');
      $('.counts',section).textContent='Comparaciones: '+frame.checks+' · Intercambios: '+frame.swaps+' · Escrituras: '+frame.moves;
      if(i<frames.length)timer=setTimeout(draw,Number(delay));
      else if(m>=5)$('.counts',section).textContent+=found<0?' · Valor ausente':' · Encontrado en la posición '+(found+1);
    }
    draw();return m===6?'La búsqueda binaria comienza con la lista ordenada.':'';
  },'Animar');
  section.insertAdjacentHTML('beforeend','<div class="bars" aria-label="Valores de la lista"></div><p class="counts" role="status"></p><button id="generate" type="button">Generar lista</button>');
  $('#generate',section).onclick=()=>{f.elements.values.value=Array.from({length:8},()=>random(5,95)).join(', ');f.requestSubmit();};
  root.insertAdjacentHTML('beforeend','<section class="panel"><h2>Complejidades temporales</h2>'+table(['Algoritmo','Mejor','Media','Peor'],[['Burbuja con parada','n','n²','n²'],['Selección','n²','n²','n²'],['Inserción','n','n²','n²'],['Quicksort','n log n','n log n','n²'],['Mergesort','n log n','n log n','n log n'],['Lineal','1','n','n'],['Binaria','1','log n','log n']])+'</section>');
  practice(root,()=>{const a=Array.from({length:6},()=>random(1,30));return {question:'¿Qué valor quedará primero al ordenar de menor a mayor '+a.join(', ')+'?',answer:Math.min(...a)};});
}
