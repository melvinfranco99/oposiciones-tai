export const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
export const slugify = value => String(value).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/<[^>]+>/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
export const url = path => new URL(path, document.baseURI);
export const route = (...parts) => '#/'+parts.map(encodeURIComponent).join('/');
export const $ = (selector, root = document) => root.querySelector(selector);
export const table = (headers, rows) => '<div class="table-wrap" tabindex="0" role="region" aria-label="Tabla"><table><thead><tr>'+headers.map(x=>'<th scope="col">'+esc(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(x=>'<td>'+esc(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
export const empty = message => '<p class="panel muted">'+esc(message)+'</p>';
export const title = (heading, description = '') => '<div class="page-title"><h1>'+esc(heading)+'</h1>'+(description?'<p>'+esc(description)+'</p>':'')+'</div>';
export const pick = (items, n = items.length) => {
  const shuffled = [...items];
  for(let i=shuffled.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[shuffled[i],shuffled[j]]=[shuffled[j],shuffled[i]];}
  return shuffled.slice(0,n);
};
const requests = new Map();
export async function fetchFile(path, type='json'){
  const key=type+path;
  if(!requests.has(key)){
    requests.set(key,fetch(url(path)).then(r=>{if(!r.ok)throw Error('No se pudo cargar '+path);return r[type]();}).catch(error=>{requests.delete(key);throw error;}));
  }
  return requests.get(key);
}
export const data = name => fetchFile('./data/'+name+'.json');
const blank = () => ({read:{}, scores:{}, wrong:{}, days:[], exams:[], cards:{}, font:1});
export const today = (date=new Date()) => [date.getFullYear(),date.getMonth()+1,date.getDate()].join('-');
const plain = x => x && typeof x==='object' && !Array.isArray(x);
export function validate(x){
  const count = n=>Number.isSafeInteger(n)&&n>=0;
  if(!plain(x)||!['read','scores','wrong','cards'].every(k=>plain(x[k]))||
    !Object.values(x.read).every(v=>v===true)||!Object.values(x.wrong).every(v=>v===true)||
    !Object.values(x.scores).every(v=>plain(v)&&count(v.right)&&count(v.total)&&v.right<=v.total)||
    !Object.values(x.cards).every(v=>plain(v)&&count(v.level)&&v.level<=5&&count(v.due))||
    !Array.isArray(x.days)||!x.days.every(v=>typeof v==='string'&&/^\d{4}-\d{1,2}-\d{1,2}$/.test(v))||
    !Array.isArray(x.exams)||!x.exams.every(v=>plain(v)&&typeof v.date==='string'&&Number.isFinite(Date.parse(v.date))&&[v.first,v.second].every(n=>Number.isFinite(n)&&n>=0&&n<=50))||
    !Number.isFinite(x.font)||x.font<.85||x.font>1.5) throw Error('El archivo no contiene un progreso válido.');
  return Object.assign(blank(),x);
}
export let progress=blank();
try{const saved=localStorage.getItem('tai-progress');if(saved) progress=validate(JSON.parse(saved));}catch{}
export function save(active=true){
  if(active&&!progress.days.includes(today()))progress.days.push(today());
  try{localStorage.setItem('tai-progress',JSON.stringify(progress));}catch{}
}
export function importProgress(value){progress=validate(value);save(false);}
export function streak(){
  const date=new Date();let n=0;
  if(!progress.days.includes(today(date)))date.setDate(date.getDate()-1);
  while(progress.days.includes(today(date))){n++;date.setDate(date.getDate()-1);}
  return n;
}
export function track(q, answer){
  const key=q.capitulo;
  if(!Object.hasOwn(progress.scores,key))Object.defineProperty(progress.scores,key,{value:{right:0,total:0},enumerable:true,configurable:true});
  const right=answer===q.correcta;
  progress.scores[key].total++;
  if(right){progress.scores[key].right++;delete progress.wrong[q.id];}
  else if(answer!=null)Object.defineProperty(progress.wrong,q.id,{value:true,enumerable:true,configurable:true});
  save();
}
export const cdn = 'https://cdn.jsdelivr.net/npm/';
const libraries=new Map();
export function script(path){
  if(!libraries.has(path)){
    const el=document.createElement('script');
    el.src=cdn+path;
    libraries.set(path,new Promise((resolve,reject)=>{
      el.onload=resolve;el.onerror=()=>{el.remove();libraries.delete(path);reject(Error('Biblioteca no disponible'));};
      document.head.append(el);
    }));
  }
  return libraries.get(path);
}
export function css(path){
  if(document.querySelector('link[href="'+cdn+path+'"]'))return;
  const el=document.createElement('link');el.rel='stylesheet';el.href=cdn+path;document.head.append(el);
}
