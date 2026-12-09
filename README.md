# TAI de cero a experto

Libro completo y web interactiva para preparar la oposición de **Técnico Auxiliar de Informática (TAI)** de la Administración General del Estado (programa de la convocatoria BOE-A-2026-24839).

- 📖 **Libro** en Markdown: carpeta [`libro/`](libro/) (se lee directamente en GitHub, con diagramas, tablas y tests de autoevaluación con solución).
- 📕 **PDF** del libro completo (≈630 páginas, con índice, diagramas y soluciones al final de cada tema): [descargar](https://melvinfranco99.github.io/oposiciones-tai/pdf/TAI-de-cero-a-experto.pdf) · también en [`pdf/`](pdf/).
- 🌐 **Web**: https://melvinfranco99.github.io/oposiciones-tai/ con el libro, tests, simulacros con la puntuación real del examen, supuestos prácticos, videolecciones narradas, laboratorios interactivos (SQL, terminal, Git, redes, permisos, RAID, criptografía…), flashcards y seguimiento del progreso. Incluye modo claro y oscuro.

## En cifras

| | |
|---|---|
| Temas del programa | 34 (bloques I a IV) + introducción |
| Supuestos prácticos | 4 (dos de bloques II+III y dos de bloques II+IV), con 25 preguntas cada uno |
| Preguntas de test con solución explicada | 634 + 100 de supuestos |
| Diagramas / tablas | 218 / 586 |
| Tarjetas de memoria (leyes, comandos, puertos, glosario) | 459 |
| Videolecciones narradas | 13 |
| Palabras | ~157.000 |

## Estructura

| Carpeta | Contenido |
|---|---|
| `libro/` | Temario (introducción, bloques I-IV, supuestos y anexos) e índice `indice.json` |
| `web/` | Aplicación web estática (HTML, CSS y JavaScript sin dependencias de compilación) |
| `datos/` | Videolecciones (`videos.json`) |
| `pdf/` | Libro completo en PDF (se regenera con `node scripts/pdf.mjs`) |
| `scripts/build.mjs` | Genera `_site/` (web + libro + JSON de preguntas, búsqueda y estadísticas) |

## Uso local

```bash
node scripts/build.mjs --check   # valida el formato de las preguntas
node scripts/build.mjs           # genera _site/
python3 -m http.server -d _site 8000
node scripts/pdf.mjs            # regenera pdf/TAI-de-cero-a-experto.pdf (necesita Chrome)
```

La web se publica automáticamente en GitHub Pages con cada `push` a `main` (`.github/workflows/pages.yml`).

> Material de estudio no oficial. Comprueba siempre la normativa vigente en el BOE.
