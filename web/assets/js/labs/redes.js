import { esc, table } from '../core.js';
import { field, select, form, practice, random } from './common.js';
const fmt=n=>[24,16,8,0].map(s=>(n>>>s)&255).join('.');
function ipv4(value){
  const m=value.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})(?:\/(\d{1,2}))?$/);
  if(!m||m.slice(1,5).some(x=>Number(x)>255)||Number(m[5])>32)throw Error('Usa una dirección IPv4 y un prefijo válido, por ejemplo 192.168.1.25/24.');
  const ip=m.slice(1,5).reduce((n,x)=>n*256+Number(x),0), prefix=Number(m[5]??32), size=2**(32-prefix);
  const net=Math.floor(ip/size)*size, end=net+size-1, a=Number(m[1]), b=Number(m[2]);
  const privateIP=a===10||a===172&&b>=16&&b<=31||a===192&&b===168;
  const scope=privateIP?'Privada (RFC 1918)':a===127?'Loopback':a===169&&b===254?'Enlace local':a===0||a>=224?'Especial / reservada':a===100&&b>=64&&b<=127?'Compartida (CGNAT)':'Pública o de uso especial';
  return {ip,prefix,size,net,end,scope,class:a<128?'A':a<192?'B':a<224?'C':a<240?'D':'E'};
}
function ipv6(text){
  let value=text.trim().toLowerCase();
  if(value.includes('.')){
    const i=value.lastIndexOf(':'), ip=ipv4(value.slice(i+1)).ip;
    value=value.slice(0,i+1)+(ip>>>16).toString(16)+':'+(ip&65535).toString(16);
  }
  const split=value.split('::'), groups=split.map(part=>part?part.split(':'):[]);
  const n=groups.flat().length;
  if(split.length>2||groups.flat().some(p=>!/^[0-9a-f]{1,4}$/.test(p))||(split.length===1?n!==8:n>=8))throw Error('Dirección IPv6 inválida.');
  const full=(split.length===1?groups[0]:[...groups[0],...Array(8-n).fill('0'),...groups[1]]).map(g=>g.padStart(4,'0'));
  const short=full.map(g=>parseInt(g,16).toString(16));
  let start=0,length=1;
  for(let i=0;i<8;i++){if(short[i]!=='0')continue;let j=i;while(short[j]==='0')j++;if(j-i>length){start=i;length=j-i;}i=j-1;}
  return [full.join(':'),length>1?short.slice(0,start).join(':')+'::'+short.slice(start+length).join(':'):short.join(':')];
}
export function show(root){
  form(root,field('Dirección IPv4/CIDR','name="cidr" value="192.168.10.73/27"'),({cidr})=>{
    const x=ipv4(cidr), usable=x.size<=2?x.size:x.size-2;
    return table(['Dato','Valor'],[['Red',fmt(x.net)+'/'+x.prefix],['Broadcast',x.prefix>=31?'Sin broadcast convencional':fmt(x.end)],['Máscara',fmt(2**32-x.size)],['Wildcard',fmt(x.size-1)],['Hosts',usable],['Rango',fmt(x.net+(x.prefix<31?1:0))+' – '+fmt(x.end-(x.prefix<31?1:0))],['Clase histórica',x.class],['Ámbito',x.scope]]);
  });
  form(root,field('Red IPv4 base','name="cidr" value="192.168.0.0/24"')+field('Hosts por subred, separados por comas','name="hosts" value="60, 28, 12"'),({cidr,hosts})=>{
    const base=ipv4(cidr);
    const demands=hosts.split(',').map((x,i)=>({n:Number(x),i:i+1})).sort((a,b)=>b.n-a.n);
    if(demands.some(x=>!Number.isInteger(x.n)||x.n<1||x.n>2**32-2))throw Error('Introduce cantidades enteras positivas.');
    let start=base.net;
    const rows=demands.map(({n,i})=>{
      const bits=Math.ceil(Math.log2(n+2)), size=2**bits, end=start+size-1;
      if(end>base.end)throw Error('Las subredes no caben dentro de '+fmt(base.net)+'/'+base.prefix+'.');
      const row=[i,n,fmt(start)+'/'+(32-bits),fmt(start+1)+' – '+fmt(end-1),fmt(end)];start=end+1;return row;
    });
    return table(['Subred','Hosts pedidos','Red','Rango útil','Broadcast'],rows);
  });
  form(root,field('Dirección IPv6','name="ip" value="2001:0db8:0:0:0:0:0:1"')+select('Formato','mode',[['both','Expandido y abreviado'],['short','Abreviado']]),({ip,mode})=>{
    const [full,short]=ipv6(ip);return '<p>'+esc(short)+(mode==='both'?'<br>'+esc(full):'')+'</p>';
  });
  practice(root,()=>{const cidr='192.168.'+random(1,200)+'.'+random(1,254)+'/'+random(24,30);return {question:'¿Cuál es la dirección de red de '+cidr+'?',answer:fmt(ipv4(cidr).net)};});
}
