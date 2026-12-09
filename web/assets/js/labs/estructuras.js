import { $, esc } from '../core.js';
import { field, form, select, practice, random } from './common.js';
function insert(tree,value){
  if(!tree)return {value,left:null,right:null};
  if(value<tree.value)tree.left=insert(tree.left,value);
  if(value>tree.value)tree.right=insert(tree.right,value);
  return tree;
}
function remove(tree,value){
  if(!tree)return null;
  if(value<tree.value)tree.left=remove(tree.left,value);
  else if(value>tree.value)tree.right=remove(tree.right,value);
  else{
    if(!tree.left)return tree.right;if(!tree.right)return tree.left;
    let next=tree.right;while(next.left)next=next.left;
    tree.value=next.value;tree.right=remove(tree.right,tree.value);
  }
  return tree;
}
function traverse(tree,mode){
  if(!tree)return [];
  const left=traverse(tree.left,mode),right=traverse(tree.right,mode);
  return mode==='pre'?[tree.value,...left,...right]:mode==='in'?[...left,tree.value,...right]:[...left,...right,tree.value];
}
const branch=(tree,active)=>tree?'<li><span class="'+(tree.value===active?'active-node':'')+'">'+tree.value+'</span>'+(tree.left||tree.right?'<ul>'+branch(tree.left,active)+branch(tree.right,active)+'</ul>':'')+'</li>':'<li aria-label="Sin hijo">∅</li>';
function linkedValues(head){
  const result=[];
  for(let node=head;node;node=node.next)result.push(node.value);
  return result;
}
export function show(root,{signal}){
  const values={stack:[],queue:[]};
  const list={next:null};
  let tree=null,timer;
  const {f,section}=form(root,select('Estructura','kind',[['stack','Pila'],['queue','Cola'],['list','Lista enlazada'],['tree','Árbol binario de búsqueda']])+select('Operación','action',[['insert','Insertar'],['remove','Borrar / extraer'],['pre','Preorden'],['in','Inorden'],['post','Postorden'],['reset','Vaciar']])+field('Valor','type="number" min="-999" max="999" name="value" value="8"'),({kind,action,value})=>{
    clearInterval(timer);const v=Number(value), a=values[kind];let result='';
    if(action==='reset'){
      if(kind==='tree')tree=null;
      else if(kind==='list')list.next=null;
      else a.length=0;
    }
    else if(action==='insert'){
      if(kind==='tree'){if(traverse(tree,'in').length>=30)throw Error('Máximo de 30 nodos.');tree=insert(tree,v);}
      else if(kind==='list'){
        let tail=list,length=0;
        while(tail.next){tail=tail.next;length++;}
        if(length>=40)throw Error('Máximo de 40 elementos.');
        tail.next={value:v,next:null};
      }else{if(a.length>=40)throw Error('Máximo de 40 elementos.');if(kind==='stack')a.unshift(v);else a.push(v);}
    }else if(action==='remove'){
      if(kind==='tree')tree=remove(tree,v);
      else if(kind==='list'){
        let previous=list;
        while(previous.next&&previous.next.value!==v)previous=previous.next;
        if(previous.next)previous.next=previous.next.next;
      }
      else result=a.length?'Extraído: '+a.shift():'Estructura vacía.';
    }else{
      if(kind!=='tree')throw Error('Los recorridos se aplican al árbol.');
      const order=traverse(tree,action);let i=0;
      timer=setInterval(()=>{if(i===order.length){clearInterval(timer);return;}draw(kind,order[i++]);$('#walk',section).textContent=order.slice(0,i).join(' → ');},450);
      result=order.length?'Recorriendo el árbol…':'Árbol vacío.';
    }
    draw(kind);$('#walk',section).textContent='';return result;
  },'Aplicar');
  section.insertAdjacentHTML('beforeend','<div id="structure" class="structure"></div><p id="walk" role="status"></p>');
  function draw(kind,active){
    const output=$('#structure',section);
    if(kind==='tree'){output.innerHTML='<ul>'+branch(tree,active)+'</ul>';return;}
    const items=kind==='list'?linkedValues(list.next):values[kind];
    output.innerHTML=items.length?'<div class="row">'+items.map(v=>`<span class="panel">${esc(v)}</span>`).join(kind==='list'?' → ':'')+'</div>':'<p>Estructura vacía.</p>';
  }
  f.elements.kind.onchange=()=>{clearInterval(timer);draw(f.elements.kind.value);$('#walk',section).textContent='';};
  signal.addEventListener('abort',()=>clearInterval(timer),{once:true});draw('stack');
  practice(root,()=>{const a=random(1,10),b=a+1,c=b+1,stack=Math.random()>.5;return {question:'Insertas '+a+', '+b+' y '+c+' en '+(stack?'una pila':'una cola')+' vacía. ¿Qué elemento se extrae primero?',answer:stack?c:a};});
}
