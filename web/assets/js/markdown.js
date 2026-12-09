import { cdn, css, esc, script, slugify, url } from './core.js';
let parser;
function marked(){
  parser ??= import(cdn+'marked@15.0.12/lib/marked.esm.js').then(({Marked})=>new Marked({
    extensions:[{
      name:'katexSource',level:'inline',
      start:src=>src.indexOf('$'),
      tokenizer(src){
        const match=/^\$\$[\s\S]+?\$\$|^\$(?!\$)(?:\\.|[^$\n])+?\$/.exec(src);
        if(match)return {type:'katexSource',raw:match[0]};
      },
      renderer:token=>'<span class="math-source">'+esc(token.raw)+'</span>'
    }]
  })).catch(error=>{parser=undefined;throw error;});
  return parser;
}
let mermaidQueue=Promise.resolve();
export function diagrams(root){
  const boxes=[...root.querySelectorAll('.mermaid-box')];
  if(!boxes.length)return;
  mermaidQueue=mermaidQueue.catch(()=>{}).then(async()=>{
    const {default:mermaid}=await import(cdn+'mermaid@11.4.1/dist/mermaid.esm.min.mjs');
    mermaid.initialize({startOnLoad:false,theme:document.documentElement.dataset.theme==='dark'?'dark':'default',securityLevel:'strict',suppressErrorRendering:true});
    for(const box of boxes){
      if(!box.isConnected)continue;
      try{const result=await mermaid.render('diagram-'+crypto.randomUUID(),box.dataset.source);box.innerHTML=result.svg;result.bindFunctions?.(box);}
      catch{box.textContent=box.dataset.source;}
    }
  }).catch(()=>{for(const box of boxes)box.textContent=box.dataset.source;});
  return mermaidQueue;
}
export async function markdown(root, text, file){
  const renderer=await marked();
  root.innerHTML=renderer.parse(String(text??''));
  decorate(root,file);
  const sections=String(text??'').replace(/```[\s\S]*?```/g,block=>block.replace(/^#/gm,' #')).split(/^(#{1,3})\s+(.+)$/m);
  const labels=[];
  for(let i=1;i<sections.length;i+=3)labels.push([sections[i].length,sections[i+1].trim()]);
  const headings=[...root.querySelectorAll('h1,h2,h3')];
  if(headings.length===labels.length&&headings.every((h,i)=>h.tagName==='H'+labels[i][0])){
    headings.forEach((h,i)=>{
      const source=labels[i][1].replace(/<[^>]+>/g,' ').replace(/!\[[^\]]*\]\([^)]*\)/g,' ').replace(/\[([^\]]*)\]\([^)]*\)/g,'$1').replace(/[*_`>#|]/g,' ').replace(/\s+/g,' ').trim();
      h.id=slugify(source);
    });
  }
}
export async function inline(text){
  const renderer=await marked();
  return renderer.parse(String(text??''));
}
export async function phrase(text){
  const renderer=await marked();
  return renderer.parseInline(String(text??''));
}
export async function decorate(root,file){
  for(const heading of root.querySelectorAll('h1,h2,h3,h4,h5,h6')){
    const text=heading.cloneNode(true);
    text.querySelectorAll('img').forEach(image=>image.remove());
    heading.id=slugify(text.textContent.replace(/[*_`>#|]/g,' '));
  }
  for(const quote of root.querySelectorAll('blockquote')){
    const p=quote.firstElementChild;
    const match=p?.firstChild?.textContent.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*/);
    if(!match)continue;
    const labels={NOTE:'ⓘ Nota',TIP:'✦ Consejo',IMPORTANT:'◆ Importante',WARNING:'⚠ Advertencia',CAUTION:'⛔ Precaución'};
    p.firstChild.textContent=p.firstChild.textContent.slice(match[0].length);
    const label=document.createElement('strong');label.textContent=labels[match[1]];
    quote.prepend(label);quote.classList.add('alert');quote.dataset.kind=match[1].toLowerCase();
  }
  for(const img of root.querySelectorAll('img')){
    if(file)img.src=new URL(img.getAttribute('src'),url(file));
    img.loading='lazy';
  }
  for(const link of root.querySelectorAll('a[href^="#"]')){
    const anchor=link.getAttribute('href').slice(1);
    if(anchor.startsWith('/'))continue;
    link.addEventListener('click',event=>{const target=document.getElementById(anchor);if(target){event.preventDefault();target.scrollIntoView();}});
  }
  for(const table of root.querySelectorAll('table')){
    if(table.parentElement.classList.contains('table-wrap'))continue;
    const wrapper=document.createElement('div');wrapper.className='table-wrap';wrapper.tabIndex=0;
    wrapper.setAttribute('role','region');wrapper.setAttribute('aria-label','Tabla de estudio');
    table.before(wrapper);wrapper.append(table);
  }
  const codes=[];
  for(const code of root.querySelectorAll('pre > code')){
    if(code.classList.contains('language-mermaid')){
      const box=document.createElement('div');box.className='mermaid-box';box.dataset.source=code.textContent;box.textContent=code.textContent;code.parentElement.replaceWith(box);continue;
    }
    const box=document.createElement('div');box.className='code-box';
    const pre=code.parentElement;pre.before(box);box.append(pre);codes.push(code);
    const button=document.createElement('button');button.textContent='Copiar';
    button.onclick=async()=>{try{await navigator.clipboard.writeText(code.textContent);button.textContent='Copiado';}catch{button.textContent='Selecciona el código';}};
    box.append(button);
  }
  diagrams(root);
  if(codes.length)script('@highlightjs/cdn-assets@11.11.1/highlight.min.js').then(()=>codes.forEach(code=>{
    const language=[...code.classList].find(name=>name.startsWith('language-'));
    if(language&&!window.hljs.getLanguage(language.slice(9)))code.classList.remove(language);
    window.hljs.highlightElement(code);
  })).catch(()=>{});
  if(root.textContent.includes('$')){
    const prefix='katex@0.16.21/dist/';
    css(prefix+'katex.min.css');
    script(prefix+'katex.min.js').then(()=>script(prefix+'contrib/auto-render.min.js')).then(()=>{
      window.renderMathInElement(root,{delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false}],throwOnError:false});
    }).catch(()=>{});
  }
}
