import { $, esc, pick, table } from '../core.js';
import { opts, practice, random } from './common.js';
const layers=['Física','Enlace','Red','Transporte','Sesión','Presentación','Aplicación'];
const group=['Acceso a la red','Acceso a la red','Internet','Transporte','Aplicación','Aplicación','Aplicación'];
const headers=['Bits en el medio','Trama: MAC y FCS','Paquete: IP origen y destino','Segmento: puertos TCP','Control de sesión','Representación de datos','Datos de aplicación: HTTP'];
const names=[['Repetidor',0],['Concentrador',0],['Switch Ethernet',1],['802.1Q',1],['Router',2],['IPv4',2],['ICMP',2],['TCP',3],['UDP',3],['NetBIOS Session Service',4],['XDR',5],['HTTP',6],['DNS',6],['SMTP',6]];
export function show(root,{signal}){
  root.innerHTML=`<section class="panel"><h2>Encapsulación y desencapsulación</h2><div class="row"><button id="send">Encapsular al enviar</button><button id="receive">Desencapsular al recibir</button></div><div id="layers" class="stack"></div><p role="status" id="packet"></p></section><section class="panel"><h2>Clasifica el protocolo o dispositivo</h2><p>Arrastra cada ficha a su capa OSI o usa el selector de la ficha.</p><div id="classify" class="grid"></div><div id="targets" class="grid"></div><div class="row"><button id="check">Comprobar</button><button id="new">Nuevo grupo</button></div><p role="status" id="result"></p></section>`;
  let timer, items=[];
  const target=$('#targets',root), cards=$('#classify',root), result=$('#result',root);
  $('#layers',root).innerHTML=table(['Capa OSI','Modelo TCP/IP'],layers.map((l,i)=>[i+1+'. '+l,group[i]]));
  function run(direction){
    clearInterval(timer);let i=0;
    const steps=direction?[6,5,4,3,2,1,0]:[0,1,2,3,4,5,6];
    const draw=()=>{
      const k=steps[i++];
      [...$('#layers tbody',root).rows].forEach((row,n)=>row.classList.toggle('layer-active',n===k));
      $('#packet',root).textContent=headers[k];
      if(i===steps.length)clearInterval(timer);
    };
    timer=setInterval(draw,550);draw();
  }
  $('#send',root).onclick=()=>run(true);$('#receive',root).onclick=()=>run(false);
  signal.addEventListener('abort',()=>clearInterval(timer),{once:true});
  target.innerHTML=layers.map((name,i)=>`<div class="panel drop" data-layer="${i}">${i+1}. ${name}</div>`).join('');
  target.querySelectorAll('.drop').forEach(el=>{
    el.ondragover=e=>e.preventDefault();
    el.ondrop=e=>{e.preventDefault();const select=cards.querySelectorAll('select')[Number(e.dataTransfer.getData('text/plain'))];if(select){select.value=el.dataset.layer;result.textContent=items[Number(select.dataset.item)][0]+' → '+layers[Number(el.dataset.layer)];}};
  });
  function reset(){
    items=pick(names,5);result.textContent='';
    cards.innerHTML=items.map(([name],i)=>`<label class="panel"><span draggable="true" data-id="${i}">${esc(name)}</span><br><select data-item="${i}" aria-label="Capa para ${esc(name)}"><option value="">Elige una capa</option>${opts(layers.map((x,j)=>[j,x]))}</select></label>`).join('');
    cards.querySelectorAll('[draggable]').forEach(x=>x.ondragstart=e=>e.dataTransfer.setData('text/plain',x.dataset.id));
  }
  $('#new',root).onclick=reset;
  $('#check',root).onclick=()=>{
    const misses=items.filter(([,k],i)=>cards.querySelectorAll('select')[i].value!==String(k));
    result.textContent=misses.length?misses.map(([name,k])=>name+' → '+layers[k]).join(' · '):'Todas las fichas son correctas.';
  };
  reset();
  practice(root,()=>{const [name,k]=names[random(0,names.length-1)];return {question:'¿Qué número tiene la capa OSI de '+name+'?',answer:k+1};});
}
