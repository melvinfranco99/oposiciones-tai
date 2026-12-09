import { $, esc, table } from '../core.js';
import { field, select, form, practice, random } from './common.js';
const mod=(a,n)=>((a%n)+n)%n;
const caesar=(s,n)=>s.replace(/[a-z]/gi,c=>{const base=c===c.toLowerCase()?97:65;return String.fromCharCode(base+mod(c.charCodeAt(0)-base+n,26));});
const hash=async s=>new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)));
const hex=a=>Array.from(a,x=>x.toString(16).padStart(2,'0')).join('');
const prime=n=>n>=2&&!Array.from({length:Math.max(0,Math.floor(Math.sqrt(n))-1)},(_,i)=>i+2).some(k=>n%k===0);
function pow(base,exp,n){
  let b=BigInt(base), e=BigInt(exp), m=BigInt(n), result=1n;
  while(e>0){if(e&1n)result=result*b%m;b=b*b%m;e>>=1n;}
  return Number(result);
}
export function show(root){
  form(root,field('Texto','name="text" value="OPOSICION"')+field('Desplazamiento o clave','name="key" value="3"')+select('Cifrado','cipher',['César','Vigenère'])+select('Operación','mode',[['1','Cifrar'],['-1','Descifrar']]),({text,key,cipher,mode})=>{
    if(cipher==='César'&&!/^[-+]?\d+$/.test(key)||cipher==='Vigenère'&&!/^[a-z]+$/i.test(key))throw Error('Usa un entero para César o letras A–Z para Vigenère.');
    let i=0;
    const result=cipher==='César'?caesar(text,Number(BigInt(key)%26n)*Number(mode)):text.replace(/[a-z]/gi,c=>caesar(c,(key.toUpperCase().charCodeAt(i++%key.length)-65)*Number(mode)));
    return '<p>Resultado con alfabeto A–Z: <strong>'+esc(result)+'</strong></p>';
  });
  const sha=document.createElement('section');sha.className='panel';sha.innerHTML='<h2>Efecto avalancha · SHA-256</h2><div class="row"><label>Mensaje A <input value="TAI"></label><label>Mensaje B <input value="TAJ"></label></div><div role="status" class="lab-output"></div>';root.append(sha);
  let generation=0;
  async function update(){
    const seq=++generation,out=$('[role=status]',sha);
    try{
      const [a,b]=await Promise.all([...sha.querySelectorAll('input')].map(i=>hash(i.value)));
      const diff=a.reduce((n,x,i)=>n+(x^b[i]).toString(2).replaceAll('0','').length,0);
      if(seq===generation)out.innerHTML='<p><code>'+hex(a)+'</code><br><code>'+hex(b)+'</code></p><p>'+diff+' de 256 bits distintos ('+(diff/2.56).toFixed(1)+' %).</p>';
    }catch{if(seq===generation)out.textContent='SHA-256 necesita HTTPS o localhost.';}
  }
  sha.oninput=update;update();
  form(root,['p','q','e','m'].map((name,i)=>field(['Primo p','Primo q','Exponente público e','Mensaje m'][i],`name="${name}" type="number" min="0" max="1000000" value="${[11,17,7,42][i]}"`)).join(''),values=>{
    const {p,q,e,m}=Object.fromEntries(Object.entries(values).map(([k,v])=>[k,Number(v)]));
    if(p===q||p>997||q>997||!prime(p)||!prime(q))throw Error('Introduce dos primos distintos de hasta 997.');
    const n=p*q, phi=(p-1)*(q-1);
    if(e<2||e>=phi||m>=n)throw Error('Se requiere 1 < e < φ(n) y 0 ≤ m < n.');
    let r=phi,s=e,x=0,y=1;
    while(s){const k=Math.floor(r/s);[r,s]=[s,r-k*s];[x,y]=[y,x-k*y];}
    if(r!==1)throw Error('e debe ser coprimo con φ(n).');
    const d=mod(x,phi), c=pow(m,e,n);
    return table(['Paso','Cálculo'],[['Módulo',p+' × '+q+' = '+n],['Totiente','('+p+'−1) × ('+q+'−1) = '+phi],['Claves','Pública ('+n+', '+e+'); privada ('+n+', '+d+')'],['Cifrado',m+'^'+e+' mod '+n+' = '+c],['Descifrado',c+'^'+d+' mod '+n+' = '+pow(c,d,n)]]);
  },'Calcular RSA de juguete');
  root.insertAdjacentHTML('beforeend','<section class="panel"><h2>Firma digital y certificado</h2><div class="timeline"><span>Documento</span><span>Resumen hash</span><span>Firma con clave privada</span><span>Verificación con clave pública</span></div><p>La verificación usa el documento recibido y la clave pública. Un certificado firmado por una autoridad vincula esa clave con una identidad y se comprueba mediante la cadena de confianza.</p></section>');
  practice(root,()=>{const shift=random(1,25), letter=String.fromCharCode(random(65,90));return {question:'Cifra '+letter+' con César y un desplazamiento de '+shift+'.',answer:caesar(letter,shift)};});
}
