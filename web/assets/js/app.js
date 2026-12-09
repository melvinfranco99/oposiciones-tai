import { $, data, esc, route, slugify, empty } from './core.js';
const main=$('main'), side=$('#sidebar'), menu=$('#menu'), theme=$('#theme'), dialog=$('#search-dialog'), query=$('#query');
const nav=[['','Inicio'],['libro','Libro'],['test','Tests'],['simulacro','Simulacro'],['supuestos','Supuestos prácticos'],['videos','Videolecciones'],['labs','Laboratorios'],['progreso','Mi progreso']];
const pages={
  '':()=>import('./home.js'),libro:()=>import('./book.js'),test:()=>import('./test.js'),
  simulacro:()=>import('./exam.js'),supuestos:()=>import('./cases.js'),videos:()=>import('./videos.js'),
  labs:()=>import('./labs.js'),progreso:()=>import('./progress.js')
};
const preference=matchMedia('(prefers-color-scheme: dark)');
function setTheme(value){
  document.documentElement.dataset.theme=value;
  theme.textContent=value==='dark'?'☀ Claro':'◐ Oscuro';
  theme.setAttribute('aria-pressed',String(value==='dark'));
  if($('.mermaid-box'))import('./markdown.js').then(m=>m.diagrams(main));
}
function storedTheme(){try{return localStorage.getItem('tai-theme');}catch{return null;}}
setTheme(storedTheme()||(preference.matches?'dark':'light'));
preference.addEventListener('change',()=>{if(!storedTheme())setTheme(preference.matches?'dark':'light');});
theme.onclick=()=>{const value=document.documentElement.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('tai-theme',value);}catch{}setTheme(value);};
function toggleMenu(open){
  side.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));
  menu.setAttribute('aria-label',open?'Cerrar navegación':'Abrir navegación');
}
menu.onclick=()=>toggleMenu(!side.classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&side.classList.contains('open')){toggleMenu(false);menu.focus();}});
$('.skip').onclick=e=>{e.preventDefault();main.focus();};
const safeDecode=s=>{try{return decodeURIComponent(s);}catch{return '';}};
let controller;
async function render(){
  const initial=!controller;
  controller?.abort();controller=new AbortController();
  const {signal}=controller;
  const content=document.createElement('div');main.replaceChildren(content);
  content.innerHTML='<p role="status">Cargando…</p>';
  toggleMenu(false);
  try{
    const [page='',id,anchor]=location.hash.slice(2).split('/').map(safeDecode);
    const {bloques}=await data('indice');
    if(signal.aborted)return;
    const expanded=new Set([...side.querySelectorAll('details[open]')].map(d=>d.dataset.block));
    side.innerHTML='<nav aria-label="Secciones">'+nav.map(([key,label])=>'<a class="nav-link" '+(key===page?'aria-current="page"':'')+' href="'+route(key)+'">'+label+'</a>').join('')+'</nav><nav aria-label="Índice del libro"><p class="nav-heading">Temario</p>'+bloques.map(b=>'<details data-block="'+esc(b.id)+'" '+(expanded.has(b.id)||b.capitulos.some(c=>c.id===id)?'open':'')+'><summary>'+esc(b.titulo)+'</summary>'+b.capitulos.map(c=>'<a class="nav-link" '+(id===c.id&&page==='libro'?'aria-current="page"':'')+' href="'+route('libro',c.id)+'">'+esc(c.titulo)+(c.disponible?'':' <small> · Próximamente</small>')+'</a>').join('')+'</details>').join('')+'</nav>';
    window.scrollTo(0,0);
    if(!initial)main.focus({preventScroll:true});
    if(!Object.hasOwn(pages,page)){content.innerHTML=empty('La página no existe.');return;}
    const module=await pages[page]();
    if(signal.aborted)return;
    await module.show(content,{bloques,id,anchor,signal,nav});
    if(!signal.aborted)document.title=($('h1',content)?.textContent||'Estudio TAI')+' · Estudio TAI';
  }catch(error){if(!signal.aborted)content.innerHTML=empty(error.message);}
}
window.addEventListener('hashchange',render);
render();
let searchVersion=0;
async function search(){
  const version=++searchVersion;
  const terms=slugify(query.value).split('-').filter(Boolean), result=$('#results'), status=$('#search-status');
  result.replaceChildren();
  if(!terms.length){status.textContent='Escribe un término para empezar.';return;}
  status.textContent='Buscando…';
  try{
    const list=await data('busqueda');
    if(version!==searchVersion)return;
    const matches=list.map(x=>{const title=slugify(x.seccion+' '+x.tituloCapitulo), body=slugify(x.texto);return [x,terms.reduce((score,t)=>score+(title.includes(t)?3:body.includes(t)?1:-100),0)];}).filter(([,score])=>score>0).sort((a,b)=>b[1]-a[1]);
    status.textContent=matches.length+' resultados'+(matches.length>40?' · Primeros 40':'');
    result.innerHTML=matches.slice(0,40).map(([x])=>'<a href="'+route('libro',x.capitulo,x.ancla)+'"><strong>'+esc(x.seccion)+'</strong><br><small>'+esc(x.tituloCapitulo)+' · '+esc(x.texto.slice(0,125))+'</small></a>').join('');
  }catch(error){if(version===searchVersion)status.textContent=error.message;}
}
function openSearch(){if(!dialog.open)dialog.showModal();query.focus();query.select();search();}
$('#search').onclick=openSearch;
query.oninput=search;
$('#results').onclick=e=>{if(e.target.closest('a'))dialog.close();};
document.addEventListener('keydown',e=>{
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'||e.key==='/'&&!e.target.closest('input,textarea,select,[contenteditable]')){
    e.preventDefault();openSearch();
  }
});
