import { $, esc } from '../core.js';
import { field, form, practice, random } from './common.js';
export function symbolic(value){
  const special=(value>>9)&7;
  return Array.from({length:9},(_,i)=>{
    const bit=Boolean(value&(1<<(8-i))), flag=i%3===2&&Boolean(special&(4>>(Math.floor(i/3))));
    return flag?(i===8?(bit?'t':'T'):(bit?'s':'S')):bit?'rwx'[i%3]:'-';
  }).join('');
}
function parse(text){
  if(/^[0-7]{3,4}$/.test(text))return parseInt(text,8);
  if(!/^[r-][w-][xsS-][r-][w-][xsS-][r-][w-][xtT-]$/.test(text))throw Error('Introduce un octal o una cadena simbólica válida.');
  return [...text].reduce((n,c,i)=>n|('rwxs t'.replace(' ','').includes(c)?1<<(8-i):0)|(/[sStT]/.test(c)?1<<(11-Math.floor(i/3)):0),0);
}
export function show(root){
  const bits=['Lectura propietario','Escritura propietario','Ejecución propietario','Lectura grupo','Escritura grupo','Ejecución grupo','Lectura otros','Escritura otros','Ejecución otros','SUID','SGID','Sticky'];
  const positions=[8,7,6,5,4,3,2,1,0,11,10,9];
  const {f,out,section}=form(root,field('Octal o rwx','name="mode" value="2755"')+field('Umask octal','name="mask" value="022" pattern="[0-7]{3}"'),({mode,mask})=>render(parse(mode),mask), 'Aplicar');
  const boxes=document.createElement('fieldset');
  boxes.innerHTML='<legend>Permisos y bits especiales</legend><div class="grid">'+bits.map((label,i)=>`<label><input type="checkbox" value="${positions[i]}"> ${esc(label)}</label>`).join('')+'</div>';
  section.insertBefore(boxes,out);
  const inputs=[...boxes.querySelectorAll('input')];
  function render(mode,mask){
    inputs.forEach(box=>box.checked=Boolean(mode&(1<<Number(box.value))));
    const umask=parseInt(mask,8);
    return '<p><strong>'+mode.toString(8).padStart(4,'0')+'</strong> · <code>'+symbolic(mode)+'</code></p><p>Creación con esta umask: archivo <code>'+(0o666&~umask).toString(8).padStart(3,'0')+'</code> · directorio <code>'+(0o777&~umask).toString(8).padStart(3,'0')+'</code>.</p>';
  }
  boxes.onchange=()=>{const mode=inputs.reduce((n,x)=>n|(x.checked?1<<Number(x.value):0),0);f.elements.mode.value=mode.toString(8).padStart(4,'0');out.innerHTML=render(mode,f.elements.mask.value);};
  $('button',f).click();
  practice(root,()=>{const mode=random(0,511);return {question:'Escribe en octal los permisos '+symbolic(mode)+'.',answer:mode.toString(8).padStart(3,'0'),check:s=>/^[0-7]{3,4}$/.test(s.trim())&&parseInt(s,8)===mode};});
}
