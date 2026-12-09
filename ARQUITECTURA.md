# Arquitectura del proyecto

```
.
├── libro/                 ← EL LIBRO (fuente única del contenido, Markdown)
│   ├── indice.json        ← índice: bloques → capítulos (orden, títulos, ficheros)
│   ├── 00-introduccion/
│   ├── bloque-1 … bloque-4/
│   ├── supuestos/         ← supuestos prácticos (enunciado + 20 preguntas)
│   ├── anexos/            ← chuletas, glosario (alimentan las flashcards), plan de estudio
│   └── img/               ← ilustraciones SVG del libro
├── datos/                 ← datos extra de la web (videolecciones)
│   └── videos.json
├── web/                   ← la web (HTML + CSS + JS sin framework, sin paso de compilación)
│   ├── index.html
│   ├── assets/{css,js,images}/
│   └── labs/              ← laboratorios interactivos
├── scripts/build.mjs      ← genera _site/ (web + libro + JSON de datos)
└── .github/workflows/pages.yml ← publica _site/ en GitHub Pages
```

## Flujo de construcción

```bash
node scripts/build.mjs            # genera _site/
node scripts/build.mjs --check    # solo valida el formato del libro
python3 -m http.server -d _site 8000   # prueba local en http://localhost:8000
```

`build.mjs` copia `web/` → `_site/`, `libro/` → `_site/libro/`, `datos/` → `_site/data/`
y genera en `_site/data/`:

| Fichero | Contenido |
|---|---|
| `indice.json` | El índice con campos añadidos por capítulo: `disponible`, `palabras`, `minutosLectura`, `preguntas` |
| `preguntas.json` | `[{id, capitulo, bloque, numero, enunciado, opciones[4], correcta(0-3), explicacion}]` (Markdown en los textos) |
| `supuestos.json` | `[{id, titulo, bloques, enunciado(Markdown), preguntas[]}]` |
| `flashcards.json` | `[{frente, reverso, origen}]` extraídas de los anexos (`- **Término**: definición`) |
| `busqueda.json` | `[{capitulo, tituloCapitulo, seccion, ancla, nivel, texto}]` |
| `estadisticas.json` | Totales: capítulos, palabras, preguntas, diagramas, tablas… |

## Convenciones del Markdown del libro

* Diagramas con bloques ```` ```mermaid ```` (GitHub los dibuja y la web también).
* Ilustraciones SVG en `libro/img/` enlazadas con rutas relativas (`../img/x.svg`).
* Cajas destacadas con citas de GitHub: `> [!NOTE]`, `> [!TIP]`, `> [!IMPORTANT]`, `> [!WARNING]`, `> [!CAUTION]`.
* Anclas de títulos: `slugify()` de `scripts/build.mjs` (minúsculas, sin tildes, no alfanumérico → `-`).
* Preguntas tipo test (se extraen automáticamente):

```markdown
**12.** Enunciado de la pregunta
- a) opción
- b) opción
- c) opción
- d) opción

<details><summary>Solución</summary>

**Correcta: c)** Explicación razonada.

</details>
```

* Supuestos prácticos: secciones `## Enunciado` y `## Preguntas`, preguntas con el mismo formato.

## Formato de `datos/videos.json` (videolecciones)

Las videolecciones son presentaciones animadas narradas por voz sintética
(Web Speech API, `es-ES`) con subtítulos. Cada escena tiene una narración y un visual:

```json
{
  "id": "v-binario",
  "titulo": "Sistemas de numeración",
  "capitulo": "b2-t01",
  "nivel": "Básico",
  "descripcion": "…",
  "escenas": [
    { "titulo": "…", "narracion": "Texto que lee la voz.", "visual": { "tipo": "titulo", "texto": "…", "subtitulo": "…" } }
  ]
}
```

Tipos de `visual`:

| tipo | campos |
|---|---|
| `titulo` | `texto`, `subtitulo` |
| `lista` | `items[]` (aparecen de uno en uno durante la narración) |
| `tabla` | `cabecera[]`, `filas[][]` |
| `codigo` | `lenguaje`, `codigo` |
| `mermaid` | `codigo` |
| `pasos` | `pasos[]: {etiqueta, valor}` (cálculo animado paso a paso) |
| `comparacion` | `izquierda:{titulo, items[]}`, `derecha:{titulo, items[]}` |
| `destacado` | `icono`, `texto` |
| `pregunta` | `enunciado`, `opciones[]`, `correcta`, `explicacion` (la lección se pausa hasta que respondes) |
