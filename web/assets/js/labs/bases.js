import { esc, table } from '../core.js';
import { field, select, form, practice, random } from './common.js';
const bases=[2,8,10,16];
function parse(value,base){
  const match=value.trim().match(/^([+-]?)([0-9a-f]+)$/i);
  if(!match||[...match[2]].some(c=>parseInt(c,16)>=base))throw Error('El valor contiene dígitos ajenos a la base.');
  return BigInt((['0b','0o','','0x'][bases.indexOf(base)])+match[2])*(match[1]==='-'?-1n:1n);
}
export function show(root){
  form(root,field('Entero','name="value" value="101101" maxlength="120"')+select('Base de origen','base',bases),({value,base})=>{
    const n=parse(value,Number(base));return table(['Base','Representación'],bases.map(b=>[b,n.toString(b).toUpperCase()]));
  });
  form(root,field('Entero o patrón binario','name="value" value="-42" maxlength="64"')+field('Bits','name="bits" type="number" min="2" max="64" value="8"')+select('Complemento a dos','mode',[['encode','Codificar'],['decode','Decodificar']]),({value,bits,mode})=>{
    const w=BigInt(bits), size=1n<<w, sign=size/2n;
    if(mode==='decode'){
      if(!/^[01]+$/.test(value)||value.length!==Number(bits))throw Error('Introduce un patrón con exactamente el ancho elegido.');
      const n=parse(value,2);return '<p>Decimal con signo: <strong>'+(n>=sign?n-size:n)+'</strong>. El bit más significativo pesa −'+sign+'.</p>';
    }
    const n=parse(value,10);
    if(n<-sign||n>=sign)throw Error('Fuera del intervalo '+(-sign)+' a '+(sign-1n)+'.');
    const result=(n<0n?size+n:n).toString(2).padStart(Number(bits),'0');return '<p>Patrón: <code>'+result+'</code>. '+(n<0n?'Se suma 2 elevado a '+bits+' al valor negativo.':'Se completa con ceros a la izquierda.')+'</p>';
  });
  form(root,field('Número para IEEE 754 simple','name="value" value="-13.25"'),({value})=>{
    const n=Number(value.replace(',','.'));
    if(Number.isNaN(n)&&value.trim().toLowerCase()!=='nan')throw Error('Introduce un número, Infinity o NaN.');
    const buffer=new DataView(new ArrayBuffer(4));buffer.setFloat32(0,n);
    const bits=buffer.getUint32(0).toString(2).padStart(32,'0'), exponent=parseInt(bits.slice(1,9),2), fraction=bits.slice(9);
    const kind=exponent===255?(/1/.test(fraction)?'NaN':'Infinito'):exponent===0?(/1/.test(fraction)?'Subnormal':'Cero'):'Normal';
    return table(['Paso','Bits','Interpretación'],[['1. Signo',bits[0],bits[0]==='1'?'Negativo':'Positivo'],['2. Exponente',bits.slice(1,9),exponent===255?'Reservado':exponent===0?'−126 sin bit implícito':exponent+' − 127 = '+(exponent-127)],['3. Fracción',fraction,kind==='Normal'?'1.'+fraction:'0.'+fraction],['4. Valor guardado',bits,kind+' · '+String(buffer.getFloat32(0))]]);
  });
  const units={B:1,KB:1e3,MB:1e6,GB:1e9,TB:1e12,KiB:1024,MiB:1024**2,GiB:1024**3,TiB:1024**4};
  form(root,field('Cantidad','type="number" min="0" step="any" name="value" value="1"')+select('Unidad de origen','from',Object.keys(units))+select('Unidad de destino','to',Object.keys(units)),({value,from,to})=>'<p><strong>'+esc(Number(value)*units[from]/units[to])+' '+esc(to)+'</strong> · '+esc(value)+' × '+units[from]+' ÷ '+units[to]+'</p>');
  practice(root,()=>{
    const n=random(15,255), base=[2,8,16][random(0,2)];
    return {question:'Convierte '+n+' (decimal) a base '+base+'.',answer:n.toString(base)};
  });
}
