import { esc, table } from '../core.js';
import { field, select, form, practice, random } from './common.js';
const levels={'0':[2,n=>n,0],'1':[2,()=>1,'Hasta n−1 en un espejo completo'],'5':[3,n=>n-1,1],'6':[4,n=>n-2,2],'10':[4,n=>n/2,'1 garantizado; hasta uno por cada pareja']};
const schemes=[['full','Completa diaria'],['inc','Completa e incrementales'],['diff','Completa y diferenciales']];
function tapes(day,period,mode){
  if(mode==='full')return [day];
  const base=1+Math.floor((day-1)/period)*period;
  if(mode==='diff')return base===day?[base]:[base,day];
  return Array.from({length:day-base+1},(_,i)=>base+i);
}
export function show(root){
  form(root,select('Nivel RAID','level',Object.keys(levels))+field('Discos','type="number" name="n" min="2" max="64" value="4"')+field('Capacidad por disco en TB','type="number" name="size" min=".01" step=".01" value="2"'),({level,n,size})=>{
    const [min,usable,tolerance]=levels[level];
    if(Number(n)<min||level==='10'&&n%2)throw Error('Se requieren al menos '+min+' discos'+(level==='10'?' y un número par.':'.'));
    return table(['Capacidad bruta','Capacidad útil','Fallos tolerados'],[[n*size+' TB',usable(Number(n))*size+' TB',tolerance]]);
  });
  form(root,select('Estrategia','mode',schemes)+field('Día a restaurar','type="number" name="day" min="1" max="60" value="6"')+field('Intervalo entre completas','type="number" name="period" min="2" max="30" value="7"'),({day,period,mode})=>{
    const d=Number(day), p=Number(period), required=tapes(d,p,mode), start=1+Math.floor((d-1)/p)*p;
    const days=Array.from({length:d-start+1},(_,i)=>start+i);
    return '<p>Orden de restauración: <strong>'+required.join(' → ')+'</strong>.</p>'+table(['Día','Tipo de copia','Necesaria'],days.map(n=>[n,mode==='full'||n===start?'Completa':mode==='inc'?'Incremental':'Diferencial',required.includes(n)?'Sí':'No']));
  },'Simular restauración');
  practice(root,()=>{const day=random(3,14),period=random(3,7),mode=random(0,1)?'inc':'diff';const answer=tapes(day,period,mode).join(',');return {question:'Copia completa el día 1 y cada '+period+' días. Con copias '+(mode==='inc'?'incrementales':'diferenciales')+' entre completas, ¿qué días restauras para recuperar el día '+day+'? Separa con comas.',answer,check:s=>s.replace(/\s/g,'')===answer};});
}
