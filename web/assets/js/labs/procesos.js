import { esc, table } from '../core.js';
import { field, select, form, practice, random } from './common.js';
const policies=['FCFS','SJF','SRTF','Round Robin','Prioridades'];
function schedule(input,policy,quantum){
  const processes=input.map((p,i)=>({...p,i,left:p.burst,finish:0})).sort((a,b)=>a.arrival-b.arrival||a.i-b.i);
  const ready=[], gantt=[];let t=0,next=0,done=0,current=null;
  const collect=()=>{while(processes[next]?.arrival<=t)ready.push(processes[next++]);};
  function add(name,start,end){
    const last=gantt.at(-1);
    if(last?.name===name&&policy!=='Round Robin')last.end=end;
    else gantt.push({name,start,end});
  }
  while(done<processes.length){
    collect();
    if(current)ready.push(current);
    if(!ready.length){const future=processes[next].arrival;add('CPU libre',t,future);t=future;continue;}
    if(policy==='SJF'||policy==='SRTF')ready.sort((a,b)=>a.left-b.left||a.arrival-b.arrival||a.i-b.i);
    if(policy==='Prioridades')ready.sort((a,b)=>a.priority-b.priority||a.arrival-b.arrival||a.i-b.i);
    current=ready.shift();
    const length=policy==='Round Robin'?Math.min(current.left,quantum):policy==='SRTF'?Math.min(current.left,(processes[next]?.arrival??Infinity)-t):current.left;
    add(current.name,t,t+length);t+=length;current.left-=length;
    if(!current.left){current.finish=t;current=null;done++;}
  }
  return {gantt,processes:processes.sort((a,b)=>a.i-b.i).map(p=>({...p,turn:p.finish-p.arrival,wait:p.finish-p.arrival-p.burst}))};
}
export function show(root){
  form(root,field('Procesos: nombre,llegada,ráfaga,prioridad; …','name="jobs" value="P1,0,5,2; P2,1,3,1; P3,3,4,3"')+select('Política','policy',policies)+field('Quantum','type="number" min="1" max="100" name="quantum" value="2"'),({jobs,policy,quantum})=>{
    const input=jobs.split(';').map(line=>line.split(',').map(v=>v.trim())).map(([name,arrival,burst,priority='0'])=>({name,arrival:Number(arrival),burst:Number(burst),priority:Number(priority)}));
    if(input.length>24||new Set(input.map(p=>p.name)).size!==input.length||input.some(p=>!p.name||!Number.isInteger(p.arrival)||p.arrival<0||p.arrival>500||!Number.isInteger(p.burst)||p.burst<1||p.burst>100||!Number.isInteger(p.priority)))throw Error('Usa nombres únicos, tiempos enteros y ráfagas entre 1 y 100.');
    const {gantt,processes}=schedule(input,policy,Number(quantum));
    return '<p>En prioridades, un número menor indica mayor prioridad.</p><div class="timeline" aria-label="Diagrama de Gantt">'+gantt.map(s=>`<span style="flex:${s.end-s.start}"><strong>${esc(s.name)}</strong><br>${s.start}–${s.end}</span>`).join('')+'</div>'+table(['Proceso','Llegada','Ráfaga','Fin','Espera','Retorno'],processes.map(p=>[p.name,p.arrival,p.burst,p.finish,p.wait,p.turn]))+'<p>Espera media: '+(processes.reduce((n,p)=>n+p.wait,0)/input.length).toFixed(2)+' · Retorno medio: '+(processes.reduce((n,p)=>n+p.turn,0)/input.length).toFixed(2)+'</p>';
  },'Simular');
  practice(root,()=>{const a=random(2,12),b=random(1,a-1),c=random(1,10);return {question:'En FCFS, P1 llega en 0 y dura '+a+'. P2 llega en '+b+' y dura '+c+'. ¿Cuánto espera P2?',answer:a-b};});
}
