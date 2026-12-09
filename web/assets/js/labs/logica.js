import { esc, table } from '../core.js';
import { select, form, practice, random } from './common.js';
const gates={AND:(a,b)=>a&b,OR:(a,b)=>a|b,XOR:(a,b)=>a^b,NAND:(a,b)=>1-(a&b),NOR:(a,b)=>1-(a|b),XNOR:(a,b)=>1-(a^b),NOT:a=>1-a};
export function show(root){
  const values=Object.keys(gates);
  form(root,select('Puerta','gate',values),({gate})=>{
    const rows=gate==='NOT'?[[0],[1]]:[[0,0],[0,1],[1,0],[1,1]];
    return table(gate==='NOT'?['A','Salida']:['A','B','Salida'],rows.map(r=>[...r,gates[gate](...r)]));
  },'Tabla de verdad');
  form(root,select('Primera puerta','g1',values)+select('Segunda puerta','g2',values)+select('A','a',[0,1])+select('B','b',[0,1])+select('C','c',[0,1]),({g1,g2,a,b,c})=>{
    const first=gates[g1](Number(a),Number(b)), out=gates[g2](first,Number(c));
    return '<div class="timeline" aria-label="Circuito lógico"><span>A = '+esc(a)+'<br>B = '+esc(b)+'</span><span>'+esc(g1)+' → '+first+'</span><span>'+esc(g2)+(g2==='NOT'?'':' con C = '+esc(c))+' → '+out+'</span></div>'+table(['A','B','C','Intermedia','Salida'],Array.from({length:8},(_,n)=>{const a=n>>2,b=(n>>1)&1,c=n&1,m=gates[g1](a,b);return [a,b,c,m,gates[g2](m,c)];}));
  },'Simular circuito');
  root.insertAdjacentHTML('beforeend','<section class="panel"><h2>Álgebra de Boole</h2><p>De Morgan: ¬(A ∧ B) = ¬A ∨ ¬B y ¬(A ∨ B) = ¬A ∧ ¬B. XOR vale uno cuando las entradas son distintas.</p></section>');
  practice(root,()=>{const gate=values[random(0,values.length-1)],a=random(0,1),b=random(0,1);return {question:gate+'('+a+(gate==='NOT'?'':', '+b)+') = ?',answer:gates[gate](a,b)};});
}
