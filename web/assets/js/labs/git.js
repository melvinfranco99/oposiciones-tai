import { $, esc } from '../core.js';
import { opts, random } from './common.js';
const help='git status · git add . · git commit -m "mensaje" · git branch [nombre] · git switch [-c] nombre · git checkout [-b] nombre · git merge rama · git log · git diff · git restore archivo';
export function show(root){
  const commits=[{id:0,parents:[],branch:'main',message:'Inicio',tree:{'README.md':'Proyecto TAI'}}], branches=new Map([['main',0]]);
  let branch='main', work={...commits[0].tree}, staged={}, addMode=false;
  const get=id=>commits[id], head=()=>get(branches.get(branch));
  const value=(tree,key)=>Object.hasOwn(tree,key)?tree[key]:undefined;
  const write=(tree,key,text)=>Object.defineProperty(tree,key,{value:text,writable:true,configurable:true,enumerable:true});
  const equal=(a,b)=>Object.keys(a).length===Object.keys(b).length&&Object.keys(a).every(k=>a[k]===value(b,k));
  const clean=()=>equal(work,head().tree)&&!addMode;
  const names=(a,b)=>[...new Set([...Object.keys(a),...Object.keys(b)])].filter(k=>value(a,k)!==value(b,k));
  function commit(message,parents,tree,nextWork=tree){
    commits.push({id:commits.length,message,parents,branch,tree:{...tree}});
    branches.set(branch,commits.length-1);work={...nextWork};staged={};addMode=false;return 'Commit '+commits.at(-1).id+': '+message;
  }
  function ancestors(id){
    const found=new Set(), queue=[id];
    for(let i=0;i<queue.length;i++){const n=queue[i];if(found.has(n))continue;found.add(n);queue.push(...get(n).parents);}
    return found;
  }
  function run(line){
    const parts=(line.match(/"[^"]*"|'[^']*'|\S+/g)||[]).map(t=>t.replace(/^(["'])(.*)\1$/,'$2'));
    if(parts[0]==='git')parts.shift();
    const [cmd,arg,extra]=parts;
    switch(cmd){
      case 'status':return 'Rama '+branch+'\nPreparados: '+(addMode?names(head().tree,staged).join(', '):'—')+'\nSin preparar: '+(names(addMode?staged:head().tree,work).join(', ')||'—');
      case 'diff':{const index=addMode?staged:head().tree;return names(index,work).map(k=>k+': '+(value(index,k)??'∅')+' → '+(value(work,k)??'∅')).join('\n')||'Sin cambios.';}
      case 'add':{
        if(!arg)throw Error('Indica archivo o punto.');
        if(arg==='.')staged={...work};
        else{if(!Object.hasOwn(work,arg))throw Error('Archivo desconocido.');if(!addMode)staged={...head().tree};write(staged,arg,work[arg]);}
        addMode=!equal(staged,head().tree);return 'Índice actualizado.';
      }
      case 'commit':if(arg!=='-m'||!extra||!addMode)throw Error('Prepara cambios y usa git commit -m "mensaje".');return commit(extra,[head().id],staged,work);
      case 'branch':case 'switch':case 'checkout':{
        const create=cmd==='branch'&&arg||['-c','-b'].includes(arg), name=['-c','-b'].includes(arg)?extra:arg;
        if(!arg&&cmd==='branch')return [...branches.keys()].map(b=>(b===branch?'* ':'  ')+b).join('\n');
        if(!name||!/^[a-zA-Z0-9._/-]+$/.test(name))throw Error('Nombre de rama inválido.');
        if(cmd!=='branch'&&!clean())throw Error('Confirma o restaura los cambios antes de cambiar de rama.');
        if(create){if(branches.has(name))throw Error('La rama ya existe.');branches.set(name,head().id);}
        if(!branches.has(name))throw Error('La rama no existe.');
        if(cmd==='branch')return 'Rama creada: '+name;
        branch=name;work={...head().tree};return 'Rama activa: '+branch;
      }
      case 'merge':{
        if(!clean())throw Error('Confirma o restaura los cambios antes de fusionar.');
        const theirs=branches.get(arg), ours=head().id;
        if(theirs==null)throw Error('Rama desconocida.');
        const oursAnc=ancestors(ours), theirAnc=ancestors(theirs);
        if(oursAnc.has(theirs))return 'Ya está actualizado.';
        if(theirAnc.has(ours)){branches.set(branch,theirs);work={...head().tree};return 'Fusión por avance rápido.';}
        const base=get([...oursAnc].find(id=>theirAnc.has(id))).tree, incoming=get(theirs).tree, combined={...work};
        for(const k of names(base,incoming)){
          if(value(work,k)!==value(base,k)&&value(work,k)!==value(incoming,k))throw Error('Conflicto en '+k+'. La fusión se detuvo sin cambiar el árbol.');
          if(!Object.hasOwn(incoming,k))delete combined[k];else write(combined,k,incoming[k]);
        }
        return commit('Fusionar '+arg,[ours,theirs],combined);
      }
      case 'restore':{
        if(!arg)throw Error('Indica un archivo.');
        const source=addMode?staged:head().tree;
        if(Object.hasOwn(source,arg))write(work,arg,source[arg]);else delete work[arg];
        return 'Árbol de trabajo actualizado.';
      }
      case 'log':return [...ancestors(head().id)].sort((a,b)=>b-a).map(id=>id+' '+get(id).message).join('\n');
      default:return help;
    }
  }
  const tasks=[
    ['Crea una rama llamada practica.',()=>branches.has('practica')],
    ['Cambia a la rama practica.',()=>branch==='practica'],
    ['Crea un commit en practica que añada notas.txt.',()=>branches.has('practica')&&Object.hasOwn(get(branches.get('practica')).tree,'notas.txt')],
    ['Integra practica en main.',()=>branches.has('practica')&&branches.get('practica')!==0&&ancestors(branches.get('main')).has(branches.get('practica'))]
  ];
  root.innerHTML=`<section class="panel"><h2>Historial de commits</h2><div id="graph" class="stack"></div></section><section class="panel"><h2>Árbol de trabajo</h2><form id="edit" class="row"><label>Archivo <input name="file" value="notas.txt" pattern="[a-zA-Z0-9._-]+" required></label><label>Contenido <input name="text" value="Practicar Git"></label><button>Editar archivo</button></form><pre id="files"></pre></section><section class="panel"><h2>Consola Git</h2><p><code>${esc(help)}</code></p><pre class="terminal" role="log" tabindex="0"></pre><form id="command" class="row"><label>Comando <input required spellcheck="false" autocomplete="off"></label><button class="primary">Ejecutar</button></form></section><section class="panel"><h2>Modo práctica</h2><label>Reto <select>${opts(tasks.map(([text],i)=>[i,text]))}</select></label><div class="row"><button id="check">Comprobar</button><button id="random">Otro reto</button></div><p role="status"></p></section>`;
  function draw(){
    const displayed=commits.slice(-24), visible=new Set(displayed.map(c=>c.id)), lanes=[...new Set(displayed.map(c=>c.branch))];
    const x=c=>35+(c.id-displayed[0].id)*55,y=c=>30+lanes.indexOf(c.branch)*36;
    const lines=displayed.flatMap(c=>c.parents.filter(id=>visible.has(id)).map(id=>{
      const p=get(id), mid=(x(p)+x(c))/2;
      return `<path d="M${x(p)} ${y(p)} C${mid} ${y(p)}, ${mid} ${y(c)}, ${x(c)} ${y(c)}"/>`;
    }));
    const nodes=displayed.map(c=>`<circle cx="${x(c)}" cy="${y(c)}" r="13"/><text x="${x(c)}" y="${y(c)}" dy=".35em">${c.id}</text>`);
    const diagram=`<div class="table-wrap" tabindex="0" role="region" aria-label="Grafo de commits"><svg class="git-graph" width="${displayed.length*55+18}" height="${lanes.length*36+22}" aria-hidden="true">${lines.join('')}${nodes.join('')}</svg></div>`;
    $('#graph',root).innerHTML=diagram+[...commits].reverse().map(c=>`<div class="row"><span class="git-node">${c.id}</span><strong>${esc(c.message)}</strong><small>${c.parents.length?'← '+c.parents.join(' + '):'Raíz'}</small>${[...branches].filter(([,id])=>id===c.id).map(([b])=>'<span>'+esc(b)+(branch===b?' · activa':'')+'</span>').join('')}</div>`).join('');
    $('#files',root).textContent=Object.entries(work).map(([k,v])=>k+': '+v).join('\n');
  }
  $('#edit',root).onsubmit=e=>{e.preventDefault();const {file,text}=Object.fromEntries(new FormData(e.target));write(work,file,text);draw();};
  $('#command',root).onsubmit=e=>{
    e.preventDefault();const input=$('input',e.target), log=$('.terminal',root), line=input.value;let result;
    try{result=run(line);}catch(error){result=error.message;}
    log.textContent+=(log.textContent?'\n':'')+'$ '+line+'\n'+result;log.scrollTop=log.scrollHeight;input.value='';draw();
  };
  $('#check',root).onclick=()=>{$('[role=status]',root).textContent=tasks[$('select',root).value][1]()?'Reto superado.':'El historial aún no cumple el requisito.';};
  $('#random',root).onclick=()=>{const sel=$('select',root);sel.value=(Number(sel.value)+random(1,tasks.length-1))%tasks.length;$('[role=status]',root).textContent='';};
  draw();
}
