// Genera el libro completo en PDF: pdf/TAI-de-cero-a-experto.pdf
// Uso: node scripts/pdf.mjs   (requiere Google Chrome o Chromium instalado)
// Convierte los capítulos Markdown a un único HTML (_pdf/libro.html), dibuja los
// diagramas Mermaid en el navegador, mueve las soluciones de los tests al final de
// cada capítulo y lo imprime a PDF con Chrome en modo headless.
import { readFile, writeFile, mkdir, access } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { join, dirname, resolve } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';

const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const LIBRO = join(RAIZ, 'libro');
const TMP = join(RAIZ, '_pdf');
const VENDOR = join(TMP, 'vendor');
const SALIDA = join(RAIZ, 'pdf', 'TAI-de-cero-a-experto.pdf');
const CDN = 'https://cdn.jsdelivr.net/npm/';
const LIBS = { 'marked.esm.js': 'marked@15.0.12/lib/marked.esm.js', 'mermaid.min.js': 'mermaid@11.4.1/dist/mermaid.min.js' };

const existe = p => access(p).then(() => true, () => false);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

await mkdir(VENDOR, { recursive: true });
await mkdir(dirname(SALIDA), { recursive: true });
for (const [archivo, ruta] of Object.entries(LIBS)) {
  const destino = join(VENDOR, archivo);
  if (await existe(destino)) continue;
  const res = await fetch(CDN + ruta);
  if (!res.ok) throw new Error(`No se pudo descargar ${ruta}: ${res.status}`);
  await writeFile(destino, Buffer.from(await res.arrayBuffer()));
}
const { Marked } = await import(pathToFileURL(join(VENDOR, 'marked.esm.js')).href);
const marked = new Marked({
  renderer: {
    code({ text, lang }) {
      if (lang === 'mermaid') return `<pre class="mermaid">${esc(text)}</pre>`;
      return `<pre class="code"><code>${esc(text)}</code></pre>`;
    }
  }
});

const indice = JSON.parse(await readFile(join(LIBRO, 'indice.json'), 'utf8'));
const imgUrl = pathToFileURL(join(LIBRO, 'img')).href + '/';
let toc = '', cuerpo = '';
for (const bloque of indice.bloques) {
  toc += `<li class="toc-bloque">${esc(bloque.titulo)}<ol>`;
  cuerpo += `<section class="portadilla" style="--c:${bloque.color}"><p>${bloque.numero ? 'Bloque ' + bloque.numero : ''}</p><h1>${esc(bloque.titulo)}</h1></section>`;
  for (const cap of bloque.capitulos) {
    const md = (await readFile(join(LIBRO, cap.archivo), 'utf8')).replaceAll('](../img/', '](' + imgUrl);
    toc += `<li><a href="#${cap.id}">${esc(cap.titulo)}</a></li>`;
    cuerpo += `<article class="capitulo" id="${cap.id}" style="--c:${bloque.color}">${marked.parse(md)}</article>`;
  }
  toc += '</ol></li>';
}

const html = `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>${esc(indice.titulo)}</title>
<style>
@page{size:A4;margin:18mm 16mm 18mm 16mm}
:root{--c:#2563eb}
body{font-family:"Noto Serif","DejaVu Serif",Georgia,serif;font-size:10.5pt;line-height:1.5;color:#1e293b}
h1,h2,h3,h4{font-family:"Noto Sans","DejaVu Sans",Arial,sans-serif;color:#0f172a;break-after:avoid;line-height:1.25}
h1{font-size:22pt;border-bottom:3px solid var(--c);padding-bottom:6pt}
h2{font-size:15pt;color:var(--c);margin-top:20pt}
h3{font-size:12.5pt}
a{color:inherit;text-decoration:none}
.portada{height:250mm;display:flex;flex-direction:column;justify-content:center;text-align:center;break-after:page}
.portada h1{font-size:38pt;border:0;margin:0}
.portada .sub{font-size:14pt;color:#475569;max-width:140mm;margin:16pt auto}
.portada .conv{font-size:10pt;color:#64748b}
.portada .barra{height:8pt;width:120mm;margin:20pt auto;background:linear-gradient(90deg,#64748b,#dc2626,#2563eb,#16a34a,#9333ea,#ea580c)}
.toc{break-after:page}
.toc ol{list-style:none;padding-left:0}
.toc-bloque{font-family:"Noto Sans","DejaVu Sans",sans-serif;font-weight:700;margin-top:10pt}
.toc-bloque li{font-weight:400;font-family:"Noto Serif","DejaVu Serif",serif;padding:1.5pt 0 1.5pt 12pt}
.portadilla{height:240mm;display:flex;flex-direction:column;justify-content:center;break-before:page;break-after:page;border-left:10pt solid var(--c);padding-left:20pt}
.portadilla p{font-size:16pt;color:var(--c);font-family:sans-serif;margin:0}
.portadilla h1{border:0;font-size:30pt}
.capitulo{break-before:page}
table{border-collapse:collapse;width:100%;margin:10pt 0;font-size:9pt;break-inside:auto}
tr{break-inside:avoid}
th{background:#f1f5f9;border-bottom:2px solid var(--c)}
th,td{border:1px solid #cbd5e1;padding:3pt 5pt;text-align:left;vertical-align:top}
pre.code{background:#f8fafc;border:1px solid #e2e8f0;border-left:3px solid var(--c);padding:6pt 8pt;font-size:8.5pt;white-space:pre-wrap;word-break:break-word;break-inside:avoid}
code{font-family:"DejaVu Sans Mono",monospace;font-size:.9em;background:#f1f5f9;padding:0 2pt;border-radius:2pt}
pre code{background:none;padding:0}
pre.mermaid{text-align:center;break-inside:avoid;margin:12pt 0;background:none;border:0}
pre.mermaid svg{max-width:100%;height:auto;max-height:200mm}
img{max-width:100%;display:block;margin:10pt auto;break-inside:avoid}
blockquote{margin:10pt 0;padding:6pt 10pt;background:#eff6ff;border-left:4px solid var(--c);break-inside:avoid}
blockquote p{margin:3pt 0}
.solucionario{break-before:page}
.solucionario h2{margin-top:0}
.sol{border-bottom:1px dashed #cbd5e1;padding:3pt 0;break-inside:avoid;font-size:9.5pt}
.sol p{margin:2pt 0}
.sol .n{font-weight:700;color:var(--c)}
</style></head><body>
<section class="portada"><div class="barra"></div><h1>${esc(indice.titulo)}</h1><p class="sub">${esc(indice.subtitulo)}</p><p class="conv">${esc(indice.convocatoria)}</p><div class="barra"></div>
<p class="conv">Versión web con tests, simulacros, videolecciones y laboratorios:<br>https://melvinfranco99.github.io/oposiciones-tai/</p></section>
<nav class="toc"><h1>Índice</h1><ol>${toc}</ol></nav>
${cuerpo}
<script src="vendor/mermaid.min.js"></script>
<script>
// Soluciones de los tests: se sacan del texto y se agrupan al final de cada capítulo
for (const cap of document.querySelectorAll('.capitulo')) {
  const detalles = [...cap.querySelectorAll('details')];
  if (!detalles.length) continue;
  const sol = document.createElement('section');
  sol.className = 'solucionario';
  sol.innerHTML = '<h2>Soluciones</h2>';
  for (const d of detalles) {
    let n = '', el = d.previousElementSibling;
    for (let i = 0; el && i < 8; i++, el = el.previousElementSibling) {
      const m = /^\\s*(\\d+)\\./.exec(el.querySelector?.('strong')?.textContent || '');
      if (m && el.firstElementChild?.tagName === 'STRONG') { n = m[1]; break; }
    }
    d.querySelector('summary')?.remove();
    const item = document.createElement('div');
    item.className = 'sol';
    item.innerHTML = d.innerHTML;
    if (n) {
      const num = document.createElement('span');
      num.className = 'n';
      num.textContent = n + '. ';
      (item.querySelector('p') || item).prepend(num);
    }
    sol.append(item);
    d.remove();
  }
  cap.append(sol);
}
mermaid.initialize({ startOnLoad: false, theme: 'default', securityLevel: 'strict', suppressErrorRendering: true, flowchart: { htmlLabels: false } });
mermaid.run({ querySelector: 'pre.mermaid' }).finally(() => { document.title = 'LISTO'; });
</script></body></html>`;

const htmlPath = join(TMP, 'libro.html');
await writeFile(htmlPath, html);

const chrome = ['google-chrome-stable', 'google-chrome', 'chromium', 'chromium-browser'].find(b => {
  try { execFileSync('which', [b], { stdio: 'ignore' }); return true; } catch { return false; }
});
if (!chrome) throw new Error('No se encontró Chrome/Chromium para imprimir el PDF');
execFileSync(chrome, [
  '--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--allow-file-access-from-files',
  '--virtual-time-budget=180000', '--run-all-compositor-stages-before-draw',
  `--print-to-pdf=${SALIDA}`, pathToFileURL(htmlPath).href
], { stdio: 'inherit', timeout: 600000 });
console.log('PDF generado en', SALIDA);
