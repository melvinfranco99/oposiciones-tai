#!/usr/bin/env node
// Construye la web estática en _site/ a partir de:
//   web/    -> interfaz (HTML, CSS, JS, laboratorios)
//   libro/  -> capítulos en Markdown (fuente única del contenido)
//   datos/  -> datos adicionales (videolecciones, etc.)
// y genera en _site/data/ los JSON que consume la web:
//   indice.json, preguntas.json, supuestos.json, flashcards.json, busqueda.json, estadisticas.json
//
// Uso:  node scripts/build.mjs          (construye)
//       node scripts/build.mjs --check  (solo valida el contenido, no escribe)

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, '_site');
const CHECK_ONLY = process.argv.includes('--check');

const errores = [];
const avisos = [];

// ---------- utilidades ----------
export function slugify(texto) {
  return texto
    .toString()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function copiarDir(origen, destino) {
  if (!fs.existsSync(origen)) return;
  fs.mkdirSync(destino, { recursive: true });
  for (const e of fs.readdirSync(origen, { withFileTypes: true })) {
    const o = path.join(origen, e.name);
    const d = path.join(destino, e.name);
    if (e.isDirectory()) copiarDir(o, d);
    else fs.copyFileSync(o, d);
  }
}

function textoPlano(md) {
  return md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[*_`>#|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// ---------- parser de preguntas ----------
// Formato (ver ARQUITECTURA.md):
// **12.** Enunciado
// - a) opción
// - b) opción
// - c) opción
// - d) opción
//
// <details><summary>Solución</summary>
//
// **Correcta: c)** Explicación...
//
// </details>
const RE_PREGUNTA =
  /^\*\*(\d+)\.\*\*\s+([\s\S]*?)\n((?:[-*]\s+[a-d]\)\s+.*\n?)+)\s*<details>\s*<summary>[^<]*<\/summary>\s*\n([\s\S]*?)<\/details>/gm;

function parsearPreguntas(md, origen, extra = {}) {
  const preguntas = [];
  let m;
  RE_PREGUNTA.lastIndex = 0;
  while ((m = RE_PREGUNTA.exec(md))) {
    const [, num, enunciado, bloqueOpciones, solucion] = m;
    const opciones = bloqueOpciones
      .trim()
      .split('\n')
      .map((l) => l.replace(/^[-*]\s+[a-d]\)\s+/, '').trim());
    const mc = solucion.match(/\*\*Correcta:\s*([a-d])\)\*\*\s*([\s\S]*)/);
    if (!mc) {
      errores.push(`${origen} pregunta ${num}: falta "**Correcta: x)**" en la solución`);
      continue;
    }
    if (opciones.length !== 4) {
      errores.push(`${origen} pregunta ${num}: tiene ${opciones.length} opciones (deben ser 4)`);
      continue;
    }
    preguntas.push({
      id: `${extra.capitulo}-${num}`,
      numero: Number(num),
      enunciado: enunciado.trim(),
      opciones,
      correcta: 'abcd'.indexOf(mc[1]),
      explicacion: mc[2].trim(),
      ...extra,
    });
  }
  // Detección de preguntas mal formadas
  const marcadas = (md.match(/^\*\*\d+\.\*\*\s/gm) || []).length;
  if (marcadas !== preguntas.length) {
    errores.push(`${origen}: ${marcadas} preguntas marcadas pero ${preguntas.length} parseadas`);
  }
  return preguntas;
}

// ---------- secciones para el buscador ----------
function secciones(md, capitulo, tituloCap) {
  const res = [];
  const sinCodigo = md.replace(/```[\s\S]*?```/g, (b) => b.replace(/^#/gm, ' #'));
  const partes = sinCodigo.split(/^(#{1,3})\s+(.+)$/m);
  // partes: [antes, hashes, titulo, cuerpo, hashes, titulo, cuerpo...]
  for (let i = 1; i < partes.length; i += 3) {
    const titulo = partes[i + 1].trim();
    const cuerpo = textoPlano(partes[i + 2] || '');
    res.push({
      capitulo,
      tituloCapitulo: tituloCap,
      seccion: textoPlano(titulo),
      ancla: slugify(textoPlano(titulo)),
      nivel: partes[i].length,
      texto: cuerpo.slice(0, 400),
    });
  }
  return res;
}

// ---------- flashcards desde el glosario y chuleta de leyes ----------
function parsearFlashcards(md, origen, fuente = origen) {
  const res = [];
  const re = /^[-*]\s+\*\*(.+?)\*\*\s*[:—–-]\s+(.+)$/gm;
  let m;
  while ((m = re.exec(md))) {
    res.push({ frente: m[1].trim(), reverso: m[2].trim(), origen, fuente });
  }
  return res;
}

// ---------- programa principal ----------
const indice = JSON.parse(fs.readFileSync(path.join(ROOT, 'libro/indice.json'), 'utf8'));
const preguntas = [];
const supuestos = [];
const flashcards = [];
const busqueda = [];
const stats = { capitulos: 0, palabras: 0, preguntas: 0, supuestos: 0, preguntasSupuestos: 0, diagramas: 0, tablas: 0 };

for (const bloque of indice.bloques) {
  for (const cap of bloque.capitulos) {
    const ruta = path.join(ROOT, 'libro', cap.archivo);
    if (!fs.existsSync(ruta)) {
      avisos.push(`Falta el capítulo ${cap.archivo}`);
      cap.disponible = false;
      continue;
    }
    cap.disponible = true;
    const md = fs.readFileSync(ruta, 'utf8');
    const palabras = textoPlano(md).split(' ').length;
    cap.palabras = palabras;
    cap.minutosLectura = Math.max(1, Math.round(palabras / 200));
    stats.capitulos++;
    stats.palabras += palabras;
    stats.diagramas += (md.match(/```mermaid/g) || []).length + (md.match(/<svg[\s>]/g) || []).length;
    stats.tablas += (md.match(/^\|\s*:?-{3,}/gm) || []).length;

    if (bloque.id === 'bs') {
      const mEnun = md.match(/^##\s+Enunciado\s*\n([\s\S]*?)^##\s+Preguntas/m);
      const ps = parsearPreguntas(md, cap.archivo, { capitulo: cap.id, bloque: bloque.id });
      supuestos.push({
        id: cap.id,
        titulo: cap.titulo,
        bloques: cap.titulo.match(/Bloques ([IV +]+)/)?.[1]?.trim() ?? '',
        enunciado: mEnun ? mEnun[1].trim() : '',
        preguntas: ps,
      });
      cap.preguntas = ps.length;
      stats.supuestos++;
      stats.preguntasSupuestos += ps.length;
      if (!mEnun) errores.push(`${cap.archivo}: falta "## Enunciado" seguido de "## Preguntas"`);
    } else {
      const ps = parsearPreguntas(md, cap.archivo, { capitulo: cap.id, bloque: bloque.id });
      cap.preguntas = ps.length;
      preguntas.push(...ps);
      stats.preguntas += ps.length;
    }
    if (bloque.id === 'ba') flashcards.push(...parsearFlashcards(md, cap.id, cap.titulo));
    busqueda.push(...secciones(md, cap.id, cap.titulo));
  }
}

stats.flashcards = flashcards.length;
stats.generado = new Date().toISOString();

for (const a of avisos) console.warn('AVISO:', a);
for (const e of errores) console.error('ERROR:', e);
console.log('Estadísticas:', JSON.stringify(stats));

if (errores.length) process.exitCode = 1;

if (!CHECK_ONLY && errores.length === 0) {
  fs.rmSync(OUT, { recursive: true, force: true });
  copiarDir(path.join(ROOT, 'web'), OUT);
  copiarDir(path.join(ROOT, 'libro'), path.join(OUT, 'libro'));
  copiarDir(path.join(ROOT, 'datos'), path.join(OUT, 'data'));
  if (fs.existsSync(path.join(ROOT, 'pdf'))) copiarDir(path.join(ROOT, 'pdf'), path.join(OUT, 'pdf'));
  const w = (n, d) => fs.writeFileSync(path.join(OUT, 'data', n), JSON.stringify(d));
  fs.mkdirSync(path.join(OUT, 'data'), { recursive: true });
  w('indice.json', indice);
  w('preguntas.json', preguntas);
  w('supuestos.json', supuestos);
  w('flashcards.json', flashcards);
  w('busqueda.json', busqueda);
  w('estadisticas.json', stats);
  fs.writeFileSync(path.join(OUT, '.nojekyll'), '');
  console.log(`Web generada en ${path.relative(ROOT, OUT)}/`);
}
