# Tema 7. Aplicaciones web: HTML, CSS, XML, navegadores y lenguajes de script

> **Programa oficial (resumen):** Aplicaciones web. Desarrollo web front-end y en servidor, multiplataforma y multidispositivo. Lenguajes: HTML, XML y sus derivaciones. Navegadores y lenguajes de programación web. Lenguajes de script.

## Mapa del tema

```mermaid
mindmap
  root((Web))
    Front-end
      HTML5
      CSS3
      JavaScript
      Frameworks SPA
      Diseño adaptable
    Back-end
      Lenguajes de servidor
      Plantillas
      Sesiones y cookies
    Multiplataforma
      PWA
      Apps nativas e híbridas
    XML
      Bien formado y válido
      DTD y XSD
      XPath XSLT XQuery
      DOM y SAX
    Navegadores
      Motores
      Renderizado
      Seguridad
    Scripts
      JavaScript y TypeScript
      Python Bash PowerShell
```

## 1. Cómo funciona una aplicación web

```mermaid
sequenceDiagram
    participant U as Usuario
    participant N as Navegador
    participant D as DNS
    participant S as Servidor web
    U->>N: Escribe https://sede.ejemplo.gob.es
    N->>D: ¿IP de sede.ejemplo.gob.es?
    D-->>N: 203.0.113.10
    N->>S: Conexión TCP + negociación TLS
    N->>S: GET / HTTP/1.1
    S-->>N: 200 OK + HTML
    N->>S: GET estilos.css, app.js, logo.png
    S-->>N: Recursos
    Note over N: Construye el DOM y el CSSOM,<br/>ejecuta JavaScript y pinta la página
    N->>S: fetch('/api/tramites') (JSON)
    S-->>N: Datos JSON
```

| | **Front-end** (lado del cliente) | **Back-end** (lado del servidor) |
|---|---|---|
| Dónde se ejecuta | En el **navegador** | En el **servidor** |
| Responsabilidad | Interfaz, interacción, validaciones de comodidad | Lógica de negocio, acceso a datos, **seguridad** y **validación definitiva** |
| Tecnologías | **HTML, CSS, JavaScript**, TypeScript, Angular, React, Vue, WebAssembly | **Java** (Spring, Jakarta EE), **C#** (ASP.NET Core), **PHP** (Laravel, Symfony), **Python** (Django, Flask, FastAPI), **JavaScript** (Node.js, Express), Ruby (Rails), Go |
| El código es visible para el usuario | **Sí** (se descarga) | No |

> [!CAUTION]
> **Toda validación hecha en el cliente se puede saltar** (basta con desactivar JavaScript o enviar la petición con otra herramienta). La validación en el front-end mejora la **experiencia de usuario**; la validación que garantiza la **seguridad** debe hacerse **siempre en el servidor**.

**Full-stack:** desarrollador que trabaja en ambos lados. Pilas típicas: **LAMP** (Linux, Apache, MySQL, PHP), **MEAN** / **MERN** (MongoDB, Express, Angular/React, Node.js).

### 1.1 Renderizado: dónde se genera el HTML

| Modelo | Cómo funciona | Ventajas | Inconvenientes |
|---|---|---|---|
| **Renderizado en servidor (SSR)** | El servidor genera el HTML completo en cada petición (JSP, PHP, ASP.NET Razor, Django) | Buen SEO, primera carga rápida, funciona sin JavaScript | Recarga completa de la página en cada acción |
| **SPA** (*Single Page Application*) | Se carga **una sola página** y JavaScript actualiza el contenido pidiendo datos JSON (Angular, React, Vue) | Experiencia **fluida** como de escritorio | Primera carga más pesada; SEO y accesibilidad requieren cuidado |
| **Sitio estático / SSG** | HTML generado **antes** (al compilar) y servido tal cual | **Muy rápido y seguro**, barato de alojar | Contenido no personalizado (salvo con JavaScript) |
| **Híbrido** (Next.js, Nuxt, Angular SSR) | SSR en la primera carga + SPA después (**hidratación**) | Lo mejor de ambos | Más complejo |

**AJAX** (*Asynchronous JavaScript And XML*): técnica para pedir datos al servidor **en segundo plano** sin recargar la página. Al principio con `XMLHttpRequest` y XML; hoy con **`fetch()`** y **JSON**.

## 2. HTML

**HTML** (*HyperText Markup Language*) es el lenguaje de **marcado** que define la **estructura y el contenido** de las páginas web. **No es un lenguaje de programación.** Lo creó **Tim Berners-Lee** (CERN, 1989-1991). Hoy es un **estándar vivo** (*HTML Living Standard*) mantenido por el **WHATWG**, en colaboración con el **W3C**.

### 2.1 Estructura de un documento HTML5

```html
<!DOCTYPE html>                       <!-- declaración del tipo de documento HTML5 -->
<html lang="es">                      <!-- idioma: importante para la accesibilidad -->
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">  <!-- diseño adaptable -->
  <title>Cita previa - Sede electrónica</title>
  <link rel="stylesheet" href="estilos.css">
</head>
<body>
  <header>
    <nav aria-label="Principal">
      <ul><li><a href="/">Inicio</a></li><li><a href="/tramites">Trámites</a></li></ul>
    </nav>
  </header>
  <main>
    <article>
      <h1>Solicitar cita previa</h1>
      <form action="/citas" method="post">
        <label for="nif">NIF</label>
        <input id="nif" name="nif" type="text" required pattern="[0-9]{8}[A-Z]">
        <label for="fecha">Fecha</label>
        <input id="fecha" name="fecha" type="date" required>
        <button type="submit">Solicitar</button>
      </form>
    </article>
  </main>
  <footer><p>© 2026 Ministerio de Ejemplo</p></footer>
  <script src="app.js" defer></script>
</body>
</html>
```

### 2.2 Novedades de HTML5

| Categoría | Novedades |
|---|---|
| **Etiquetas semánticas** | **`<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, `<footer>`**, `<figure>`, `<figcaption>`, `<time>`, `<mark>`, `<details>`/`<summary>`, `<dialog>` |
| **Multimedia nativa** | **`<video>`**, **`<audio>`** (sin necesidad de *plugins* como Flash), `<track>` para **subtítulos** (formato WebVTT) |
| **Gráficos** | **`<canvas>`** (dibujo por píxeles con JavaScript) y **SVG** integrado (gráficos vectoriales) |
| **Formularios** | Nuevos tipos de `input`: **`email`, `url`, `tel`, `number`, `range`, `date`, `time`, `color`, `search`**; atributos **`required`, `placeholder`, `pattern`, `min`, `max`, `autocomplete`, `autofocus`**; validación nativa |
| **API de JavaScript** | **Web Storage** (`localStorage` y `sessionStorage`), **IndexedDB**, **Geolocalización**, **Web Workers** (hilos en segundo plano), **WebSocket**, **Drag and Drop**, **History API**, **Service Workers**, Notificaciones |
| **Simplificación** | `<!DOCTYPE html>` y `<meta charset="UTF-8">` |
| **Eliminado** | Etiquetas de presentación como **`<font>`**, **`<center>`**, `<frame>`/`<frameset>` (se hace con CSS) |

> [!TIP]
> **Semántica = accesibilidad y SEO.** Usar `<nav>`, `<main>`, `<button>` o `<h1>`–`<h6>` en orden correcto permite que los **lectores de pantalla** naveguen por la página. Un `<div onclick>` no es accesible con el teclado; un `<button>` sí. Lo verás en el tema 8.

### 2.3 Elementos y atributos básicos

| Elemento | Uso |
|---|---|
| `<h1>`…`<h6>` | Encabezados (jerarquía; **un `<h1>` por página** como buena práctica) |
| `<p>`, `<br>`, `<hr>` | Párrafo, salto de línea, separador |
| `<a href="…">` | **Enlace** (*hipervínculo*). `target="_blank"` abre en otra pestaña (añadir `rel="noopener"`) |
| `<img src="…" alt="…">` | **Imagen**; **`alt`** = texto alternativo **obligatorio** para la accesibilidad (vacío `alt=""` si es decorativa) |
| `<ul>`, `<ol>`, `<li>`, `<dl>` | Listas no ordenadas, ordenadas, elementos y de definición |
| `<table>`, `<thead>`, `<tbody>`, `<tr>`, `<th scope>`, `<td>`, `<caption>` | Tablas (**solo para datos tabulares**, no para maquetar) |
| `<form>`, `<input>`, `<label for>`, `<select>`, `<textarea>`, `<button>`, `<fieldset>`, `<legend>` | Formularios |
| `<div>` y `<span>` | Contenedores genéricos sin significado (bloque y en línea) |
| Atributos globales | `id` (único), `class`, `style`, `lang`, `title`, `hidden`, `tabindex`, `data-*`, atributos **ARIA** (`aria-label`, `role`) |

**Elementos de bloque** (ocupan todo el ancho y empiezan en una línea nueva: `div`, `p`, `h1`, `ul`, `table`) frente a **elementos en línea** (ocupan lo justo: `span`, `a`, `strong`, `em`, `img`).

**Métodos de un formulario:** **`GET`** (los datos van en la **URL**: `?nif=…`; para búsquedas; se ven y se guardan en el historial) y **`POST`** (los datos van en el **cuerpo** de la petición; para enviar o modificar datos).

## 3. CSS

**CSS** (*Cascading Style Sheets*, hojas de estilo en cascada) define la **presentación**: colores, tipografías, márgenes, disposición. Separa el **contenido** (HTML) de la **forma** (CSS). Lo mantiene el **W3C**; desde CSS3 se organiza en **módulos** independientes.

```css
/* selector { propiedad: valor; } */
body { font-family: system-ui, sans-serif; color: #1a1a1a; }
.boton-principal { background: #0b5394; color: white; padding: 0.5rem 1rem; }
#cabecera { border-bottom: 2px solid #ccc; }
nav a:hover, nav a:focus { text-decoration: underline; }

/* Diseño adaptable (responsive) con media queries */
.tarjetas { display: grid; grid-template-columns: 1fr; gap: 1rem; }
@media (min-width: 768px) {
  .tarjetas { grid-template-columns: repeat(3, 1fr); }
}

/* Modo oscuro según la preferencia del sistema */
@media (prefers-color-scheme: dark) {
  body { background: #121212; color: #eee; }
}
```

**Formas de aplicar CSS:** **externa** (`<link rel="stylesheet">`, la recomendada), **interna** (`<style>` en el `<head>`) y **en línea** (atributo `style=""`).

### 3.1 La cascada y la especificidad

Cuando varias reglas afectan al mismo elemento, gana:

1. La que tiene **`!important`** (evítalo).
2. La de **mayor especificidad**:

| Selector | Especificidad | Ejemplo |
|---|---|---|
| Estilo **en línea** | 1-0-0-0 (la máxima) | `style="color:red"` |
| **ID** | 0-1-0-0 | `#cabecera` |
| **Clase**, atributo, pseudoclase | 0-0-1-0 | `.boton`, `[type="text"]`, `:hover` |
| **Elemento**, pseudoelemento | 0-0-0-1 | `p`, `::before` |
| Universal | 0 | `*` |

3. A igual especificidad, gana la regla **escrita más tarde**.

**Herencia:** algunas propiedades (color, fuente) **se heredan** de los padres; otras (márgenes, bordes) no.

### 3.2 El modelo de caja

```mermaid
flowchart TB
    subgraph MARGIN["margin (margen exterior, transparente)"]
      subgraph BORDER["border (borde)"]
        subgraph PADDING["padding (relleno interior)"]
          CONTENT["content (contenido: width × height)"]
        end
      end
    end
```

Con `box-sizing: content-box` (por defecto), **`width` solo mide el contenido**: el ancho total = width + padding + border. Con **`box-sizing: border-box`**, `width` **incluye** el padding y el borde (más intuitivo).

### 3.3 Maquetación y diseño adaptable

| Técnica | Uso |
|---|---|
| **Flexbox** (`display: flex`) | Distribución en **una dimensión** (una fila o una columna): barras de navegación, alinear elementos |
| **Grid** (`display: grid`) | Distribución en **dos dimensiones** (filas y columnas): la estructura de la página |
| **Media queries** (`@media`) | Aplicar estilos según el **tamaño de la pantalla**, la orientación, la preferencia de tema… |
| **Unidades relativas** | `%`, **`rem`** (relativa al tamaño de letra de la raíz), `em`, **`vw`/`vh`** (porcentaje del *viewport*) |
| **Variables CSS** | `--color-primario: #0b5394;` y `var(--color-primario)` |

**Diseño web adaptable (*responsive web design*):** una sola web que se **adapta** a cualquier dispositivo mediante rejillas fluidas, imágenes flexibles y *media queries* (término de **Ethan Marcotte**, 2010). El enfoque ***mobile first*** diseña primero para el móvil y amplía después para pantallas mayores.

**Preprocesadores:** **Sass/SCSS** y Less (variables, anidamiento, *mixins*; se compilan a CSS). ***Frameworks*:** **Bootstrap**, Tailwind CSS. En la Administración hay **sistemas de diseño** comunes para dar una imagen homogénea a las sedes y portales.

## 4. JavaScript en el navegador

**JavaScript** es el lenguaje de programación de la web: añade **comportamiento** e interactividad. Lo creó **Brendan Eich** en **Netscape (1995)** en diez días. Su estándar es **ECMAScript** (**ECMA-262**); **ES6 / ES2015** fue la gran revisión (`let`, `const`, funciones flecha, clases, módulos, promesas) y desde entonces sale una versión **cada año**.

```javascript
// Seleccionar elementos y reaccionar a eventos (manipulación del DOM)
const form = document.querySelector('form');
form.addEventListener('submit', async (evento) => {
  evento.preventDefault();                      // evita el envío tradicional
  const datos = Object.fromEntries(new FormData(form));
  try {
    const resp = await fetch('/api/citas', {    // AJAX moderno con fetch y async/await
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos)
    });
    if (!resp.ok) throw new Error(`Error ${resp.status}`);
    const cita = await resp.json();
    document.querySelector('#resultado').textContent = `Cita confirmada: ${cita.id}`;
  } catch (e) {
    console.error(e);
  }
});
```

| Concepto | Explicación |
|---|---|
| **DOM** (*Document Object Model*) | Representación del documento HTML como un **árbol de objetos** que JavaScript puede leer y modificar. Es un estándar del W3C/WHATWG. |
| **BOM** (*Browser Object Model*) | Objetos del navegador: `window`, `location`, `history`, `navigator` |
| **Eventos** | `click`, `submit`, `input`, `keydown`, `load`, `DOMContentLoaded`… |
| **Asincronía** | ***Callbacks*** → **promesas** (`then`) → **`async`/`await`**. JavaScript tiene **un solo hilo** con un **bucle de eventos** (*event loop*). |
| **`var`, `let`, `const`** | `var` tiene ámbito de **función** (antiguo); `let` y `const` tienen ámbito de **bloque**; `const` no se puede reasignar |
| **`==` frente a `===`** | `==` compara **convirtiendo tipos** (`"5" == 5` → `true`); **`===`** compara **valor y tipo** (`"5" === 5` → `false`). **Usa siempre `===`.** |
| **`defer` y `async`** en `<script>` | `defer`: descarga en paralelo y ejecuta **al terminar de analizar el HTML**, en orden. `async`: ejecuta **en cuanto se descarga**, sin orden garantizado. |

**Frameworks y bibliotecas front-end:**

| Herramienta | Tipo | Promotor | Notas |
|---|---|---|---|
| **Angular** | *Framework* completo (TypeScript, MVVM) | Google | Muy usado en aplicaciones corporativas y de la Administración |
| **React** | **Biblioteca** de interfaces (componentes, **DOM virtual**, JSX) | Meta | La más extendida |
| **Vue** | *Framework* progresivo | Comunidad | Curva de aprendizaje suave |
| jQuery | Biblioteca clásica de manipulación del DOM | | Hoy en retroceso |
| **TypeScript** | **Superconjunto** de JavaScript con **tipos estáticos** que se compila (**transpila**) a JavaScript | Microsoft | |
| **WebAssembly (Wasm)** | **Formato binario** que se ejecuta en el navegador a velocidad casi nativa; se compila desde C, C++, Rust, C# (Blazor)… | W3C | |
| **Node.js** | **Entorno de ejecución** de JavaScript **en el servidor**, basado en el motor V8; gestor de paquetes **npm** | | |

## 5. Desarrollo multiplataforma y multidispositivo

| Enfoque | Descripción | Ejemplos | Ventajas / inconvenientes |
|---|---|---|---|
| **Web adaptable** | Una web *responsive* para todos los dispositivos | Sede electrónica | Un solo código; acceso limitado al hardware |
| **PWA** (*Progressive Web App*) | Web que se comporta como una app: **instalable**, funciona **sin conexión** gracias a un **Service Worker** (caché), notificaciones *push*. Requiere **HTTPS** y un **manifiesto** (`manifest.json`) | | Sin tiendas de aplicaciones; acceso al hardware algo limitado en iOS |
| **App nativa** | Programada para cada sistema: **Kotlin/Java** (Android), **Swift** (iOS) | | **Máximo rendimiento** y acceso al hardware; dos códigos |
| **App híbrida** | Web dentro de un contenedor nativo (*WebView*) | Apache Cordova, Ionic | Un código; rendimiento inferior |
| **Multiplataforma compilada** | Un código que genera apps nativas | **Flutter** (Dart, Google), **React Native**, **.NET MAUI**, Kotlin Multiplatform | Buen equilibrio |

> [!NOTE]
> La app **Mi DGT**, **Cl@ve** o la app de la AEAT son ejemplos de aplicaciones móviles de la Administración. El **RD 1112/2018** obliga a que tanto los sitios web **como las aplicaciones móviles** del sector público sean **accesibles** (tema 8).

## 6. XML y sus derivados

**XML** (*eXtensible Markup Language*) es un **metalenguaje** de marcado del **W3C** (**1998**) para **estructurar, almacenar e intercambiar datos**. A diferencia de HTML (que **presenta**), XML **describe** datos y las **etiquetas las define el usuario**. Deriva de **SGML** (como HTML).

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!-- Prólogo: declaración XML -->
<expedientes xmlns="http://ejemplo.gob.es/exp">      <!-- elemento raíz (solo uno) -->
  <expediente numero="EXP-2026-001" estado="EN_TRAMITE">   <!-- atributos -->
    <interesado>
      <nif>12345678Z</nif>
      <nombre>Ana García</nombre>
    </interesado>
    <fechaEntrada>2026-12-01</fechaEntrada>
    <importe moneda="EUR">150.00</importe>
  </expediente>
  <expediente numero="EXP-2026-002" estado="RESUELTO">
    <interesado><nif>87654321X</nif><nombre>Luis Pérez</nombre></interesado>
    <fechaEntrada>2026-11-20</fechaEntrada>
    <importe moneda="EUR">90.00</importe>
  </expediente>
</expedientes>
```

### 6.1 Documento bien formado y documento válido

| | **Bien formado** | **Válido** |
|---|---|---|
| Qué significa | Cumple las **reglas sintácticas** de XML | Está bien formado **y** cumple las reglas de un **esquema** (DTD o XSD) |
| Lo comprueba | Cualquier analizador (*parser*) XML | Un analizador **validador** |
| Relación | Todo documento válido está bien formado; **no al revés** | |

**Reglas de un documento bien formado:**

* Un **único elemento raíz**.
* Toda etiqueta abierta se **cierra** (`<a></a>` o `<a/>`).
* Las etiquetas se **anidan correctamente** (`<a><b></b></a>`, nunca `<a><b></a></b>`).
* **Distingue mayúsculas y minúsculas** (`<Nif>` ≠ `<nif>`).
* Los valores de los atributos van **entre comillas**, y un elemento no puede repetir un atributo.
* Los caracteres especiales se escapan con **entidades**: `&lt;` (<), `&gt;` (>), `&amp;` (&), `&quot;` ("), `&apos;` ('). O se usa una sección **`<![CDATA[ … ]]>`** (texto que no se analiza).

### 6.2 DTD y XML Schema (XSD)

| | **DTD** (*Document Type Definition*) | **XSD** (*XML Schema Definition*) |
|---|---|---|
| Sintaxis | **Propia** (no es XML) | **Es XML** |
| Tipos de datos | **Muy limitados** (prácticamente solo texto: `#PCDATA`, `CDATA`) | **Ricos**: `xs:string`, `xs:integer`, `xs:decimal`, `xs:date`, `xs:boolean`… y tipos propios con **restricciones** (patrones, rangos, longitudes, enumeraciones) |
| Espacios de nombres | No los soporta | **Sí** |
| Cardinalidad | `?` (0 o 1), `*` (0 o más), `+` (1 o más) | `minOccurs` y `maxOccurs` con cualquier número |
| Uso actual | Heredado | **El estándar** (WSDL, factura electrónica **Facturae**, intercambios entre Administraciones) |

```xml
<!-- DTD -->
<!ELEMENT expediente (interesado, fechaEntrada, importe?)>
<!ATTLIST expediente numero CDATA #REQUIRED>
```

```xml
<!-- XSD equivalente (fragmento) -->
<xs:element name="expediente">
  <xs:complexType>
    <xs:sequence>
      <xs:element name="interesado" type="TipoInteresado"/>
      <xs:element name="fechaEntrada" type="xs:date"/>
      <xs:element name="importe" type="xs:decimal" minOccurs="0"/>
    </xs:sequence>
    <xs:attribute name="numero" type="xs:string" use="required"/>
  </xs:complexType>
</xs:element>
```

**Espacios de nombres (*namespaces*):** evitan conflictos entre elementos con el mismo nombre de vocabularios distintos. Se declaran con `xmlns:prefijo="URI"` y se usan como `<prefijo:elemento>`.

### 6.3 Tecnologías de la familia XML

| Tecnología | Para qué sirve | Ejemplo |
|---|---|---|
| **XPath** | **Lenguaje de rutas** para **seleccionar nodos** de un documento XML | `/expedientes/expediente[@estado='RESUELTO']/interesado/nombre` → «Luis Pérez» |
| **XSLT** | **Transformar** XML en otro XML, **HTML**, texto… mediante **plantillas** (usa XPath) | Convertir el XML de expedientes en una tabla HTML |
| **XSL-FO** | Dar formato para **impresión** (generar **PDF**) | |
| **XQuery** | **Lenguaje de consulta** sobre XML (el «SQL» del XML), con expresiones **FLWOR** (*for, let, where, order by, return*) | |
| **XLink / XPointer** | Enlaces entre documentos XML | |
| **XML Signature (XMLDSig)** y **XML Encryption** | **Firmar** y **cifrar** XML. La firma **XAdES** (tema 6 del Bloque I) se basa en XMLDSig | Firma de facturas electrónicas |

**Ejemplos de XPath:**

| Expresión | Selecciona |
|---|---|
| `/expedientes/expediente` | Todos los elementos `expediente` hijos de la raíz |
| `//nif` | Todos los `nif`, a **cualquier profundidad** |
| `//expediente[1]` | El **primer** expediente (en XPath los índices empiezan en **1**) |
| `//expediente/@numero` | El **atributo** `numero` de cada expediente |
| `//expediente[importe > 100]` | Expedientes con importe mayor que 100 |
| `count(//expediente)` | 2 |

**Ejemplo de XSLT:**

```xml
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
                xmlns:e="http://ejemplo.gob.es/exp">
  <xsl:template match="/">
    <table>
      <tr><th>Número</th><th>Interesado</th></tr>
      <xsl:for-each select="e:expedientes/e:expediente">
        <xsl:sort select="e:fechaEntrada"/>
        <tr>
          <td><xsl:value-of select="@numero"/></td>
          <td><xsl:value-of select="e:interesado/e:nombre"/></td>
        </tr>
      </xsl:for-each>
    </table>
  </xsl:template>
</xsl:stylesheet>
```

### 6.4 Procesar XML: DOM y SAX

| | **DOM** | **SAX** (*Simple API for XML*) | **StAX** |
|---|---|---|---|
| Cómo funciona | Carga **todo el documento en memoria** como un **árbol** | **Basado en eventos**: lee secuencialmente y avisa («empieza elemento», «texto», «termina elemento») | El programa **tira** (*pull*) de los eventos cuando quiere |
| Memoria | **Alta** (todo el árbol) | **Baja** | Baja |
| Acceso | **Aleatorio**; permite **modificar** | **Solo secuencial, solo lectura** | Secuencial |
| Ideal para | Documentos pequeños que hay que modificar | **Documentos enormes** | Documentos grandes con control del flujo |

### 6.5 Lenguajes derivados de XML

| Lenguaje | Uso |
|---|---|
| **XHTML** | HTML reformulado con la sintaxis estricta de XML |
| **SVG** | **Gráficos vectoriales** |
| **MathML** | Fórmulas matemáticas |
| **RSS** y **Atom** | **Sindicación** de contenidos (noticias, novedades) |
| **SOAP** y **WSDL** | Servicios web |
| **SAML** | Federación de identidad |
| **Office Open XML** (.docx, .xlsx) y **ODF** (.odt, .ods) | Documentos ofimáticos (ficheros ZIP con XML dentro) |
| **Facturae** | **Factura electrónica** en España (formato obligatorio en **FACe**) |
| **XBRL** | Información financiera (Registro Mercantil, Banco de España) |
| **KML / GML** | Información geográfica |

### 6.6 XML frente a JSON

| | **XML** | **JSON** |
|---|---|---|
| Verbosidad | **Mayor** (etiquetas de apertura y cierre) | **Menor** |
| Tipos de datos | Todo es texto (tipos con XSD) | Cadenas, números, booleanos, `null`, arrays, objetos |
| Atributos y espacios de nombres | **Sí** | No |
| Comentarios | **Sí** | **No** |
| Validación | **DTD, XSD** (maduros) | JSON Schema |
| Transformación y consulta | **XSLT, XPath, XQuery** | JSONPath, jq |
| Firma | XMLDSig, **XAdES** | JWS, **JAdES** |
| Uso típico | Documentos, servicios SOAP, intercambios formales | **API REST**, web, configuración |

## 7. Navegadores web

### 7.1 Motores

| Navegador | Motor de renderizado | Motor de JavaScript |
|---|---|---|
| **Google Chrome**, **Microsoft Edge** (desde 2020), Opera, Brave | **Blink** (derivado de WebKit) | **V8** |
| **Mozilla Firefox** | **Gecko** | SpiderMonkey |
| **Apple Safari** | **WebKit** | JavaScriptCore |
| Internet Explorer (retirado en 2022) | Trident | Chakra |

> [!NOTE]
> **Chromium** es el proyecto **de código abierto** de Google en el que se basan Chrome, Edge, Opera y Brave.

### 7.2 Cómo pinta una página el navegador (ruta crítica de renderizado)

```mermaid
flowchart LR
    H["HTML"] --> DOM["Árbol DOM"]
    C["CSS"] --> CSSOM["Árbol CSSOM"]
    DOM --> R["Árbol de renderizado<br/>(render tree)"]
    CSSOM --> R
    R --> L["Diseño<br/>(layout / reflow):<br/>posición y tamaño"]
    L --> P["Pintado<br/>(paint)"]
    P --> CO["Composición<br/>(capas → pantalla)"]
    J["JavaScript"] -. "puede modificar<br/>DOM y CSSOM" .-> DOM
```

### 7.3 Almacenamiento y seguridad en el navegador

| Mecanismo | Capacidad | Duración | Se envía al servidor |
|---|---|---|---|
| **Cookies** | ~**4 KB** por cookie | Hasta la fecha de caducidad (o la sesión) | **Sí, en cada petición** |
| **`localStorage`** | ~5-10 MB | **Permanente** (hasta que se borre) | No |
| **`sessionStorage`** | ~5 MB | **Hasta cerrar la pestaña** | No |
| **IndexedDB** | Grande | Permanente | No |

**Atributos de seguridad de las cookies:** **`Secure`** (solo por HTTPS), **`HttpOnly`** (**no accesible desde JavaScript**: protege frente al robo por XSS), **`SameSite`** (`Strict`, `Lax`, `None`: protege frente a **CSRF**).

| Mecanismo | Función |
|---|---|
| **Política del mismo origen (SOP)** | Un script solo puede acceder a recursos del **mismo origen** (**esquema + host + puerto**). `https://a.gob.es` y `http://a.gob.es` son orígenes **distintos**. |
| **CORS** (*Cross-Origin Resource Sharing*) | Permite **relajar** de forma controlada la política del mismo origen: el servidor indica con cabeceras (`Access-Control-Allow-Origin`) qué orígenes pueden acceder |
| **CSP** (*Content Security Policy*) | Cabecera que indica **de qué orígenes** se pueden cargar scripts, estilos, imágenes… **Mitiga XSS.** |
| **HSTS** | Obliga al navegador a usar **siempre HTTPS** con ese dominio |
| **Sandboxing** | Cada pestaña o sitio se ejecuta en un **proceso aislado** |

> [!NOTE]
> **Cookies y RGPD/LSSI:** el **artículo 22.2 de la LSSI** exige **información** y **consentimiento** para las cookies que **no son técnicas** (analíticas, publicitarias). Las cookies **técnicas** (sesión, carrito, seguridad) están exentas. Consulta la guía de cookies de la **AEPD**.

### 7.4 Organismos de estandarización web

| Organismo | Qué estandariza |
|---|---|
| **W3C** (*World Wide Web Consortium*), fundado por Tim Berners-Lee en 1994 | CSS, XML, SVG, **WCAG** (accesibilidad), WebAssembly, DOM |
| **WHATWG** | **HTML Living Standard**, DOM, Fetch, URL |
| **Ecma International** | **ECMAScript** (ECMA-262), JSON (ECMA-404) |
| **IETF** | **Protocolos**: HTTP, TLS, URI, JSON (RFC 8259), cookies |

## 8. Lenguajes de script

Los **lenguajes de script** (*scripting*) suelen ser **interpretados**, con **tipado dinámico** y pensados para **automatizar tareas** o «pegar» componentes.

| Lenguaje | Ámbito | Características |
|---|---|---|
| **JavaScript** | **Navegador** (cliente) y **Node.js** (servidor) | El único que ejecutan **nativamente** todos los navegadores |
| **TypeScript** | Web | JavaScript con tipos |
| **PHP** | **Servidor web** | Incrustado en HTML; WordPress, Drupal, Laravel |
| **Python** | Automatización, servidor web, **datos e IA** | Legible; indentación significativa |
| **Bash** (*shell* de Unix/Linux) | **Administración de sistemas** Linux | `#!/bin/bash`, variables `$VAR`, tuberías |
| **PowerShell** | **Administración de Windows** (y multiplataforma) | Trabaja con **objetos** (no con texto); *cmdlets* **Verbo-Sustantivo** (`Get-Process`, `Set-Item`); ficheros `.ps1` |
| **VBScript** / **ficheros por lotes (.bat, .cmd)** | Windows antiguo | VBScript está **en retirada** por Microsoft |
| **Perl**, **Ruby**, **Lua** | Varios | |

```bash
#!/bin/bash
# Copia de seguridad diaria de los registros y aviso si el disco supera el 80 %
FECHA=$(date +%F)
tar -czf "/backup/logs-$FECHA.tar.gz" /var/log/app/
USO=$(df / | awk 'NR==2 {print $5}' | tr -d '%')
if [ "$USO" -gt 80 ]; then
  echo "Disco al ${USO}%" | mail -s "Aviso de disco" admin@ejemplo.gob.es
fi
```

```powershell
# PowerShell: servicios detenidos que deberían arrancar automáticamente
Get-Service | Where-Object { $_.Status -eq 'Stopped' -and $_.StartType -eq 'Automatic' } |
    Select-Object Name, DisplayName
```

## 9. Resumen para repasar

* **Front-end** (navegador: HTML, CSS, JavaScript) / **back-end** (servidor). **Valida siempre en el servidor.**
* **SSR, SPA, estático, híbrido.** **AJAX** = peticiones en segundo plano (`fetch` + JSON).
* **HTML = estructura** (WHATWG, *Living Standard*). **HTML5:** etiquetas **semánticas**, `<video>`/`<audio>`, `<canvas>`, nuevos `input`, Web Storage. `alt` en las imágenes. `GET` (URL) / `POST` (cuerpo).
* **CSS = presentación.** **Especificidad: en línea > ID > clase > elemento.** Modelo de caja (`border-box`). **Flexbox** (1D), **Grid** (2D), **media queries**, *mobile first*.
* **JavaScript = comportamiento** (ECMAScript, ECMA-262; ES6 = 2015). **DOM** = árbol de objetos. **`===`** compara valor y tipo. `async/await`. **TypeScript** con tipos; **Node.js** en el servidor; **WebAssembly**.
* **PWA:** instalable, sin conexión (**Service Worker**), HTTPS, manifiesto.
* **XML** (W3C, 1998): **bien formado** (sintaxis) ⊃ **válido** (cumple DTD/XSD). **XSD es XML y tiene tipos**; la DTD no. **XPath** (seleccionar; índices desde 1), **XSLT** (transformar), **XQuery** (consultar, FLWOR). **DOM** (árbol en memoria) / **SAX** (eventos, poca memoria).
* **Motores:** **Blink** (Chrome, Edge), **Gecko** (Firefox), **WebKit** (Safari); **V8**.
* **Cookies ~4 KB** (se envían al servidor); `Secure`, **`HttpOnly`**, `SameSite`. **Mismo origen = esquema + host + puerto.** **CORS**, **CSP**, **HSTS**.
* **Scripts:** Bash (Linux), **PowerShell** (Windows, objetos, Verbo-Sustantivo), Python, PHP.

## 🧪 Test de autoevaluación

**1.** ¿Qué organización mantiene actualmente el estándar vivo de HTML (HTML Living Standard)?
- a) ISO
- b) WHATWG, en colaboración con el W3C
- c) IETF
- d) Ecma International

<details><summary>Solución</summary>

**Correcta: b)** El WHATWG mantiene el HTML Living Standard. Ecma mantiene ECMAScript y el IETF los protocolos.

</details>

**2.** ¿Cuál de las siguientes etiquetas es semántica e introducida en HTML5?
- a) `<div>`
- b) `<font>`
- c) `<nav>`
- d) `<center>`

<details><summary>Solución</summary>

**Correcta: c)** `<nav>` indica un bloque de navegación. `<font>` y `<center>` son etiquetas de presentación obsoletas, y `<div>` no tiene significado semántico.

</details>

**3.** ¿Para qué sirve el atributo alt de la etiqueta img?
- a) Indicar el tamaño de la imagen
- b) Proporcionar un texto alternativo que describe la imagen, esencial para la accesibilidad
- c) Enlazar la imagen a otra página
- d) Indicar la fecha de la imagen

<details><summary>Solución</summary>

**Correcta: b)** Los lectores de pantalla leen el texto alternativo, que también se muestra si la imagen no se carga.

</details>

**4.** Dadas las reglas CSS `p { color: blue; }`, `.aviso { color: green; }` y `#principal { color: red; }`, ¿de qué color se verá `<p id="principal" class="aviso">`?
- a) Azul
- b) Verde
- c) Rojo
- d) Negro

<details><summary>Solución</summary>

**Correcta: c)** El selector de ID tiene más especificidad que el de clase, y este más que el de elemento.

</details>

**5.** ¿Qué técnica de CSS es la más adecuada para distribuir elementos en dos dimensiones (filas y columnas)?
- a) Flexbox
- b) Grid
- c) float
- d) position: absolute

<details><summary>Solución</summary>

**Correcta: b)** CSS Grid está pensado para maquetación bidimensional. Flexbox trabaja en una sola dimensión.

</details>

**6.** ¿Qué devuelve la expresión JavaScript `"5" === 5`?
- a) true
- b) false
- c) undefined
- d) Un error

<details><summary>Solución</summary>

**Correcta: b)** El operador === compara valor y tipo sin conversiones. Una cadena y un número son de tipos distintos. Con == el resultado sería true.

</details>

**7.** ¿Qué es el DOM?
- a) Un lenguaje de programación del lado del servidor
- b) La representación del documento como un árbol de objetos que los scripts pueden leer y modificar
- c) Un formato de imagen
- d) Un protocolo de red

<details><summary>Solución</summary>

**Correcta: b)** El Document Object Model representa la página como un árbol de nodos accesible desde JavaScript.

</details>

**8.** ¿Qué componente permite a una aplicación web progresiva (PWA) funcionar sin conexión?
- a) Una cookie
- b) Un Service Worker
- c) Un applet
- d) Una hoja XSLT

<details><summary>Solución</summary>

**Correcta: b)** El Service Worker es un script en segundo plano que intercepta las peticiones y sirve los recursos desde la caché.

</details>

**9.** ¿Cuál de las siguientes afirmaciones sobre XML es correcta?
- a) Todo documento bien formado es válido
- b) Todo documento válido está bien formado
- c) Un documento XML puede tener varios elementos raíz
- d) XML no distingue entre mayúsculas y minúsculas

<details><summary>Solución</summary>

**Correcta: b)** Para ser válido, un documento debe estar bien formado y además cumplir un esquema (DTD o XSD). Un documento bien formado puede no ser válido.

</details>

**10.** ¿Qué ventaja tiene XML Schema (XSD) frente a la DTD?
- a) No utiliza sintaxis XML
- b) Utiliza sintaxis XML y permite tipos de datos ricos y espacios de nombres
- c) Es más antigua
- d) No permite validar documentos

<details><summary>Solución</summary>

**Correcta: b)** XSD es XML, admite tipos como xs:date o xs:decimal con restricciones y soporta espacios de nombres. La DTD tiene sintaxis propia y tipos muy limitados.

</details>

**11.** ¿Qué tecnología se utiliza para transformar un documento XML en una página HTML?
- a) XPath
- b) XSLT
- c) DTD
- d) SAX

<details><summary>Solución</summary>

**Correcta: b)** XSLT transforma XML en otros formatos mediante plantillas y usa XPath para seleccionar nodos.

</details>

**12.** ¿Qué selecciona la expresión XPath `//expediente[1]`?
- a) El último expediente
- b) El primer expediente, ya que en XPath los índices empiezan en 1
- c) El segundo expediente
- d) Todos los expedientes

<details><summary>Solución</summary>

**Correcta: b)** En XPath la numeración de posiciones empieza en 1, no en 0.

</details>

**13.** Para procesar un fichero XML de varios gigabytes con poca memoria, ¿qué API es más adecuada?
- a) DOM
- b) SAX
- c) XSLT
- d) XLink

<details><summary>Solución</summary>

**Correcta: b)** SAX procesa el documento de forma secuencial mediante eventos, sin cargarlo entero en memoria como hace DOM.

</details>

**14.** ¿Qué motor de renderizado utilizan Google Chrome y Microsoft Edge?
- a) Gecko
- b) WebKit
- c) Blink
- d) Trident

<details><summary>Solución</summary>

**Correcta: c)** Chrome y Edge (desde 2020) usan Blink, derivado de WebKit. Firefox usa Gecko y Safari, WebKit.

</details>

**15.** ¿Qué atributo de una cookie impide que sea leída desde JavaScript, protegiéndola frente a ataques XSS?
- a) Secure
- b) HttpOnly
- c) SameSite
- d) Domain

<details><summary>Solución</summary>

**Correcta: b)** HttpOnly hace que la cookie no sea accesible mediante document.cookie. Secure obliga a enviarla solo por HTTPS y SameSite mitiga CSRF.

</details>

**16.** Según la política del mismo origen, ¿qué elementos definen un origen?
- a) Solo el dominio
- b) El esquema (protocolo), el host y el puerto
- c) La dirección IP del cliente
- d) La ruta de la URL

<details><summary>Solución</summary>

**Correcta: b)** Dos URL tienen el mismo origen solo si coinciden el esquema, el host y el puerto.

</details>

**17.** ¿Qué mecanismo permite a un servidor autorizar peticiones de JavaScript procedentes de otros orígenes?
- a) CSP
- b) CORS
- c) HSTS
- d) SAX

<details><summary>Solución</summary>

**Correcta: b)** CORS permite al servidor indicar, con cabeceras como Access-Control-Allow-Origin, qué orígenes pueden acceder a sus recursos.

</details>

**18.** ¿Qué lenguaje de script de Microsoft trabaja con objetos y utiliza cmdlets con la estructura Verbo-Sustantivo?
- a) Bash
- b) VBScript
- c) PowerShell
- d) Perl

<details><summary>Solución</summary>

**Correcta: c)** PowerShell canaliza objetos .NET entre cmdlets como Get-Process o Set-Item.

</details>

**19.** En un formulario HTML enviado con el método GET, los datos:
- a) Viajan en el cuerpo de la petición
- b) Se añaden a la URL como parámetros de consulta
- c) Se cifran automáticamente
- d) No se envían al servidor

<details><summary>Solución</summary>

**Correcta: b)** Con GET los datos se añaden a la URL (?campo=valor). Con POST viajan en el cuerpo de la petición.

</details>

**20.** ¿Cuál es el estándar en el que se basa JavaScript?
- a) ECMAScript (ECMA-262)
- b) ISO 9075
- c) RFC 8259
- d) WCAG

<details><summary>Solución</summary>

**Correcta: a)** JavaScript implementa ECMAScript. ISO 9075 es SQL, RFC 8259 es JSON y WCAG son las pautas de accesibilidad.

</details>
