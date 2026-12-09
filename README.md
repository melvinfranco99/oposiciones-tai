# TAI de cero a experto

Libro completo y web interactiva para preparar la oposición de **Técnico Auxiliar de Informática (TAI)** de la Administración General del Estado (programa de la convocatoria BOE-A-2026-24839).

- 📖 **Libro** en Markdown: carpeta [`libro/`](libro/) (se lee directamente en GitHub, con diagramas, tablas y tests de autoevaluación con solución).
- 🌐 **Web**: https://melvinfranco99.github.io/oposiciones-tai/ con el libro, tests, simulacros con la puntuación real del examen, supuestos prácticos, videolecciones narradas, laboratorios interactivos (SQL, terminal, Git, redes, permisos, RAID, criptografía…), flashcards y seguimiento del progreso. Incluye modo claro y oscuro.

## Estructura

| Carpeta | Contenido |
|---|---|
| `libro/` | Temario (introducción, bloques I-IV, supuestos y anexos) e índice `indice.json` |
| `web/` | Aplicación web estática (HTML, CSS y JavaScript sin dependencias de compilación) |
| `datos/` | Videolecciones (`videos.json`) |
| `scripts/build.mjs` | Genera `_site/` (web + libro + JSON de preguntas, búsqueda y estadísticas) |

## Uso local

```bash
node scripts/build.mjs --check   # valida el formato de las preguntas
node scripts/build.mjs           # genera _site/
python3 -m http.server -d _site 8000
```

La web se publica automáticamente en GitHub Pages con cada `push` a `main` (`.github/workflows/pages.yml`).

> Material de estudio no oficial. Comprueba siempre la normativa vigente en el BOE.
