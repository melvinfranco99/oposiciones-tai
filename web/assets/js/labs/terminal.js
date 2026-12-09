import { $, esc } from '../core.js';
import { opts, random } from './common.js';
import { symbolic } from './permisos.js';
const manuals={
  ls:'ls [-la] [ruta] · lista entradas; -l muestra permisos y -a incluye ocultas.',cd:'cd [ruta] · cambia de directorio.',pwd:'pwd · muestra la ruta actual.',mkdir:'mkdir ruta · crea un directorio.',rmdir:'rmdir ruta · elimina un directorio vacío.',touch:'touch archivo · crea un archivo vacío.',cat:'cat archivo... · muestra el contenido.',echo:'echo texto [> archivo | >> archivo] · muestra, sustituye o añade texto.',cp:'cp origen destino · copia un archivo.',mv:'mv origen destino · mueve o renombra.',rm:'rm [-r] ruta · elimina archivos o directorios.',chmod:'chmod 755 o u+x archivo · cambia permisos.',chown:'chown usuario[:grupo] archivo · cambia propietario.',grep:'grep [-i] patrón archivo · muestra líneas que contienen el patrón.',head:'head [-n número] archivo · primeras líneas.',tail:'tail [-n número] archivo · últimas líneas.',wc:'wc archivo · cuenta líneas, palabras y bytes.',find:'find [ruta] [-name patrón] · busca por nombre.',whoami:'whoami · usuario actual.',id:'id · identificadores de usuario y grupo.',ps:'ps · procesos simulados.',df:'df · espacio virtual.',du:'du [ruta] · bytes de archivo o subárbol.',history:'history · comandos usados.',man:'man comando · resumen de ayuda.',clear:'clear · limpia la pantalla.',uname:'uname [-a] · datos del sistema.'
};
function shell(){
  let cwd='/home/aspirante';
  const user='aspirante', fs=new Map(), history=[];
  const base=p=>p.slice(p.lastIndexOf('/')+1), parent=p=>p.slice(0,p.lastIndexOf('/'))||'/';
  const path=p=>{const parts=(p.startsWith('/')?p:cwd+'/'+p).split('/'), result=[];for(const s of parts){if(s==='..')result.pop();else if(s&&s!=='.')result.push(s);}return '/'+result.join('/');};
  function get(p){const node=fs.get(p);if(!node)throw Error(p+': no existe');return node;}
  function dir(p){const node=get(p);if(!node.dir)throw Error(p+': no es un directorio');return node;}
  function add(p,isDir=false,text=''){dir(parent(p));if(fs.has(p))throw Error(p+': ya existe');fs.set(p,{dir:isDir,text,mode:isDir?0o755:0o644,owner:user,group:user});}
  fs.set('/',{dir:true,text:'',mode:0o755,owner:'root',group:'root'});
  for(const p of ['/home','/home/aspirante','/tmp','/etc'])add(p,true);
  add('/home/aspirante/notas.txt',false,'Repasar redes\nPracticar Linux\nRepasar SQL\n');
  add('/home/aspirante/.perfil',false,'EDITOR=vi\n');
  add('/etc/hostname',false,'tai-lab\n');
  const children=p=>[...fs.keys()].filter(k=>k!==p&&parent(k)===p).sort();
  const descend=p=>[...fs.keys()].filter(k=>k===p||k.startsWith(p==='/'?'/':p+'/')).sort();
  const contents=p=>{const node=get(p);if(node.dir)throw Error(p+': es un directorio');return node.text;};
  const bytes=text=>new TextEncoder().encode(text).length;
  function run(line){
    history.push(line);
    const tokens=(line.match(/"[^"]*"|'[^']*'|>>|>|[^\s>]+/g)||[]).map(t=>t.replace(/^(["'])(.*)\1$/,'$2'));
    const [cmd,...args]=tokens;
    if(!cmd)return '';
    const words=args.filter(a=>!a.startsWith('-')), flag=args.filter(a=>/^-[a-z]+$/i.test(a)).join(''), one=path(args[0]||'.');
    const size=p=>descend(p).reduce((n,k)=>n+bytes(fs.get(k).text),0);
    switch(cmd){
      case 'pwd':return cwd;
      case 'cd':{const dest=path(args[0]==='~'||!args[0]?'/home/aspirante':args[0]);dir(dest);cwd=dest;return '';}
      case 'ls':{
        const target=path(words[0]||'.'), node=get(target), files=node.dir?children(target).filter(p=>flag.includes('a')||!base(p).startsWith('.')):[target];
        const rows=files.map(p=>{const n=get(p);return flag.includes('l')?(n.dir?'d':'-')+symbolic(n.mode)+'  '+n.owner+' '+n.group+'  '+bytes(n.text)+'  '+base(p):base(p);});
        if(node.dir&&flag.includes('a'))rows.unshift(...['.','..'].map((name,i)=>{const entry=get(i?parent(target):target);return flag.includes('l')?'d'+symbolic(entry.mode)+'  '+entry.owner+' '+entry.group+'  0  '+name:name;}));return rows.join(flag.includes('l')?'\n':'  ');
      }
      case 'mkdir':for(const p of args)add(path(p),true);return '';
      case 'rmdir':case 'rm':{
        if(!words.length)throw Error('Indica una ruta.');
        for(const target of words){
          const p=path(target), node=get(p);
          if(p==='/'||cwd===p||cwd.startsWith(p+'/'))throw Error('El directorio actual está en uso.');
          if(cmd==='rmdir'&&(!node.dir||children(p).length))throw Error('Se requiere un directorio vacío.');
          if(cmd==='rm'&&node.dir&&!flag.includes('r'))throw Error('Usa rm -r para un directorio.');
          for(const k of descend(p))fs.delete(k);
        }return '';
      }
      case 'touch':for(const p of args){const k=path(p);if(!fs.has(k))add(k);}return '';
      case 'cat':return args.map(p=>contents(path(p))).join('');
      case 'echo':{
        const i=args.findIndex(a=>a==='>'||a==='>>');
        if(i<0)return args.join(' ');
        if(!args[i+1])throw Error('Falta el destino de redirección.');
        const p=path(args[i+1]), text=args.slice(0,i).join(' ')+'\n';
        if(!fs.has(p))add(p,false,text);
        else{const old=contents(p);get(p).text=(args[i]==='>>'?old:'')+text;}return '';
      }
      case 'cp':case 'mv':{
        if(args.length!==2)throw Error('Indica origen y destino.');
        const node=get(one), initial=path(args[1]), dest=fs.get(initial)?.dir?path(initial+'/'+base(one)):initial;
        if(dest===one||dest.startsWith(one+'/')||one==='/'||node.dir&&cmd==='mv'&&(cwd===one||cwd.startsWith(one+'/')))throw Error('Origen o destino no válido.');
        if(node.dir&&cmd==='cp' || fs.get(dest)?.dir)throw Error('Usa un destino de archivo libre o un directorio padre.');
        dir(parent(dest));
        for(const p of descend(one)){fs.set(dest+p.slice(one.length),{...get(p)});if(cmd==='mv')fs.delete(p);}
        return '';
      }
      case 'chmod':{
        if(args.length!==2)throw Error('Indica modo y ruta.');
        const [mode,p]=args,node=get(path(p));let next=node.mode;
        if(/^[0-7]{3,4}$/.test(mode))next=parseInt(mode,8);
        else for(const clause of mode.split(',')){
          const m=clause.match(/^([ugoa]*)([+=-])([rwxst]*)$/);
          if(!m)throw Error('Modo simbólico inválido.');
          const [,who,op,perms]=m;
          for(const [i,g] of [...'ugo'].entries())if(!who||who.includes('a')||who.includes(g)){
            const shift=(2-i)*3, special=1<<(11-i);
            const mask=[...'rwx'].reduce((n,c,j)=>n|(perms.includes(c)?1<<(shift+2-j):0),0)|(perms.includes(i===2?'t':'s')?special:0);
            next=op==='+'?next|mask:op==='-'?next&~mask:(next&~((7<<shift)|special))|mask;
          }
        }
        node.mode=next;return '';
      }
      case 'chown':{if(args.length!==2)throw Error('Indica propietario y ruta.');const node=get(path(args[1])), [owner,group]=args[0].split(':');if(owner)node.owner=owner;if(group)node.group=group;return '';}
      case 'grep':{const [pattern,file]=words;if(!file)throw Error('Indica patrón y archivo.');const normalize=s=>flag.includes('i')?s.toLowerCase():s;return contents(path(file)).split('\n').filter(l=>normalize(l).includes(normalize(pattern))).join('\n');}
      case 'head':case 'tail':{
        const n=args[0]==='-n'?Number(args[1]):10, file=args.at(-1), lines=contents(path(file)).replace(/\n$/,'').split('\n');
        if(!Number.isInteger(n)||n<0)throw Error('Número de líneas inválido.');
        return (cmd==='head'?lines.slice(0,n):n?lines.slice(-n):[]).join('\n');
      }
      case 'wc':{const t=contents(one);return [t.split('\n').length-1,t.trim()?t.trim().split(/\s+/).length:0,bytes(t),args[0]].join('  ');}
      case 'find':{
        const start=path(args[0]&&!args[0].startsWith('-')?args[0]:'.');get(start);
        const i=args.indexOf('-name'), glob=args[i+1]||'*';
        const quote=c=>c==='*'?'.*':c==='?'?'.':/[.\\+^$()[\]{}|]/.test(c)?'\\'+c:c;
        const re=new RegExp('^'+[...glob].map(quote).join('')+'$');return descend(start).filter(p=>i<0||re.test(base(p))).join('\n');
      }
      case 'whoami':return user;
      case 'id':return 'uid=1000(aspirante) gid=1000(aspirante) grupos=1000(aspirante)';
      case 'ps':return 'PID TTY      CMD\n  1 tty1     init\n 42 tty1     bash\n 89 tty1     ps';
      case 'df':return 'Sistema    Total     Usado    Libre\nvirtual    1048576   '+size('/')+'   '+(1048576-size('/'));
      case 'du':get(path(words[0]||'.'));return size(path(words[0]||'.'))+' bytes';
      case 'history':return history.map((s,i)=>(i+1)+'  '+s).join('\n');
      case 'man':return manuals[args[0]]||'Comandos: '+Object.keys(manuals).join(', ');
      case 'clear':return null;
      case 'uname':return flag.includes('a')?'Linux tai-lab 6.1.0 x86_64 GNU/Linux':'Linux';
      default:throw Error(cmd+': comando desconocido. Escribe man para ver la lista.');
    }
  }
  return {run,fs,cwd:()=>cwd,history,path};
}
export function show(root){
  const sh=shell(), home='/home/aspirante/';
  const tasks=[
    ['Crea el directorio practica en tu carpeta personal.',()=>sh.fs.get(home+'practica')?.dir],
    ['Crea informe.txt en tu carpeta personal y escribe la línea TAI.',()=>sh.fs.get(home+'informe.txt')?.text==='TAI\n'],
    ['Da a notas.txt permisos 640.',()=>sh.fs.get(home+'notas.txt')?.mode===0o640],
    ['Copia notas.txt a notas.bak en tu carpeta personal.',()=>{const a=sh.fs.get(home+'notas.bak'),b=sh.fs.get(home+'notas.txt');return !!a&&!!b&&!a.dir&&!b.dir&&a.text===b.text;}],
    ['Sitúate en /tmp.',()=>sh.cwd()==='/tmp']
  ];
  root.innerHTML=`<section class="panel"><p>Escribe <code>man</code> para ver los comandos. Usa ↑ y ↓ para recuperar comandos.</p><pre class="terminal" role="log" tabindex="0">Linux TAI · terminal simulada</pre><form class="row"><label>Comando <input autocomplete="off" spellcheck="false" required></label><button class="primary">Ejecutar</button></form></section><section class="panel"><h2>Retos guiados</h2><label>Ejercicio <select>${opts(tasks.map(([text],i)=>[i,text]))}</select></label><div class="row"><button id="verify">Comprobar</button><button id="random">Otro reto</button></div><p role="status"></p></section>`;
  const form=$('form',root), input=$('input',form), log=$('pre',root), select=$('select',root), status=$('[role=status]',root);
  let cursor=0;
  form.onsubmit=e=>{
    e.preventDefault();const cmd=input.value, prompt=sh.cwd()+' $ '+cmd;let result;
    try{result=sh.run(cmd);}catch(error){result=error.message;}
    log.textContent=result===null?'':log.textContent+'\n'+prompt+(result?'\n'+result:'');
    log.scrollTop=log.scrollHeight;form.reset();cursor=sh.history.length;input.focus();
  };
  input.onkeydown=e=>{
    if(!['ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();
    cursor=Math.max(0,Math.min(sh.history.length,cursor+(e.key==='ArrowUp'?-1:1)));input.value=sh.history[cursor]||'';
  };
  $('#verify',root).onclick=()=>{status.textContent=tasks[select.value][1]()?'Reto superado.':'El estado del sistema todavía no cumple el objetivo.';};
  $('#random',root).onclick=()=>{select.value=(Number(select.value)+random(1,tasks.length-1))%tasks.length;status.textContent='';};
}
