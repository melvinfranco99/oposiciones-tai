# Tema 8. Internet: arquitectura, servicios, HTTP y TLS

> **Programa oficial (resumen):** Internet: arquitectura de red. Origen, evolución y estado actual. Principales servicios. Protocolos HTTP, HTTPS y SSL/TLS.

## Mapa del tema

```mermaid
mindmap
  root((Internet))
    Historia
      ARPANET
      WWW
      Gobernanza
    Arquitectura
      ISP y niveles
      IXP
      CDN
    Servicios
      Web correo DNS
      Transferencia de ficheros
    HTTP
      Peticiones y respuestas
      Métodos y códigos
      Cabeceras
      Cookies y sesiones
      HTTP/2 y HTTP/3
    HTTPS y TLS
      Handshake
      Certificados
      Versiones
      HSTS
    Infraestructura web
      Servidores web
      Proxy y proxy inverso
      Balanceadores
```

## 1. Origen y evolución de Internet

```mermaid
timeline
    title Hitos de Internet
    1969 : ARPANET (4 nodos en EE. UU.)
    1974 : Cerf y Kahn describen TCP/IP
    1983 : ARPANET adopta TCP/IP · nace el DNS
    1988 : Primera conexión de España (RedIRIS)
    1989-1991 : Tim Berners-Lee crea la World Wide Web en el CERN (HTML, HTTP, URL)
    1993 : Navegador Mosaic · la web se populariza
    1998 : Se crea la ICANN
    2011 : Agotamiento del espacio IPv4 de la IANA
    2022 : HTTP/3 (sobre QUIC) se estandariza
```

* **Internet** es una **red de redes**: miles de redes independientes interconectadas mediante **TCP/IP**.
* La **World Wide Web** (WWW) **no es Internet**, sino **uno de sus servicios** (el sistema de documentos de hipertexto enlazados, basado en **HTTP**, **HTML** y **URL**). La creó **Tim Berners-Lee** en el **CERN** (Ginebra).

> [!TIP]
> **Internet ≠ Web.** Internet es la infraestructura (la red); la Web es un servicio que funciona sobre ella, igual que el correo o la transferencia de ficheros.

### 1.1 Gobernanza de Internet

| Organismo | Función |
|---|---|
| **ICANN** (*Internet Corporation for Assigned Names and Numbers*) | Coordina los **identificadores únicos**: nombres de dominio, direcciones IP, números de protocolo. Ejerce las funciones **IANA** |
| **IANA** | Gestiona la **zona raíz del DNS**, los bloques de direcciones IP y los registros de parámetros de protocolos (puertos) |
| **RIR** (Registros Regionales de Internet) | Asignan las direcciones IP en su región: **RIPE NCC** (**Europa**, Oriente Medio y Asia central), ARIN (Norteamérica), LACNIC (Latinoamérica), APNIC (Asia-Pacífico), AFRINIC (África) |
| **IETF** (*Internet Engineering Task Force*) | Desarrolla los **estándares técnicos** de los protocolos (**RFC**) |
| **W3C** | Estándares de la **Web** |
| **ISOC** (*Internet Society*) | Promueve el desarrollo abierto de Internet; acoge la IETF |
| **Red.es** (entidad pública adscrita al ministerio competente) | Gestiona el registro de los dominios **.es** (**dominios .es**: `es`, `com.es`, `gob.es`, `org.es`…) |
| **RedIRIS** | **Red académica y de investigación** española |

### 1.2 Arquitectura de Internet

```mermaid
flowchart TB
    subgraph T1["Proveedores de nivel 1 (Tier 1)<br/>redes troncales mundiales, se interconectan<br/>sin pagar (peering)"]
      A1["ISP global A"] <--> A2["ISP global B"]
    end
    T1 --> T2["Proveedores de nivel 2 (Tier 2)<br/>nacionales/regionales: compran tránsito<br/>y hacen peering"]
    T2 --> T3["Proveedores de nivel 3 (Tier 3)<br/>de acceso: llegan al usuario final"]
    T3 --> U["Hogares · empresas · organismos"]
    IXP(("<b>IXP</b><br/>punto neutro<br/>(ESpanix,<br/>DE-CIX Madrid)")) --- T2
```

| Elemento | Descripción |
|---|---|
| **ISP** (proveedor de servicios de Internet) | Da acceso a Internet. Se organizan en **niveles** (*tiers*) |
| **Sistema autónomo (AS)** | Red con una política de encaminamiento única; se conectan entre sí con **BGP** |
| **Tránsito** | Un ISP **paga** a otro para llegar a todo Internet |
| ***Peering*** | Dos redes intercambian tráfico **entre sí**, normalmente **sin pagar** |
| **IXP** (punto neutro de intercambio) | Instalación donde muchas redes se interconectan para hacer *peering*: más rápido y barato. En España: **ESpanix**, **DE-CIX Madrid**, CATNIX |
| **CDN** (*Content Delivery Network*) | Red de servidores repartidos por el mundo que guardan **copias en caché** del contenido **cerca del usuario**: menos latencia, menos carga en el origen, protección frente a DDoS. Ejemplos: Akamai, Cloudflare, CloudFront |
| **Cables submarinos** | Transportan la inmensa mayoría del tráfico intercontinental |

### 1.3 URL y URI

```text
  https://sede.ejemplo.gob.es:443/tramites/citas?oficina=7&fecha=2026-12-10#horario
  └─┬─┘   └───────┬─────────┘└┬┘└──────┬──────┘└───────────┬─────────────┘└──┬──┘
 esquema       host          puerto   ruta            consulta (query)     fragmento
```

* **URI** (*Uniform Resource Identifier*): identifica un recurso. **URL** (localizador): URI que indica **dónde** está y **cómo** acceder. **URN** (nombre): identifica por nombre (`urn:isbn:…`).
* El **fragmento** (`#…`) **no se envía al servidor**: lo procesa el navegador.
* Los caracteres especiales se codifican con **porcentaje** (*URL encoding*): el espacio es `%20`.

## 2. Principales servicios de Internet

| Servicio | Protocolos |
|---|---|
| **Web** | HTTP, HTTPS |
| **Correo electrónico** | SMTP, IMAP, POP3 (tema 3) |
| **Resolución de nombres** | DNS (tema 7) |
| **Transferencia de ficheros** | FTP, SFTP, FTPS |
| **Acceso remoto** | SSH (Telnet, obsoleto) |
| **Mensajería y voz** | XMPP, SIP, WebRTC |
| **Grupos de noticias** (histórico) | NNTP |
| **Streaming** de audio y vídeo | HLS, DASH (sobre HTTP), RTP |
| **Sincronización horaria** | NTP |

## 3. HTTP

**HTTP** (*HyperText Transfer Protocol*) es el protocolo de la Web: un protocolo de **petición-respuesta** entre **cliente** (navegador) y **servidor**, de la **capa de aplicación**, que funciona normalmente sobre **TCP** (puerto **80**).

> [!IMPORTANT]
> **HTTP es un protocolo sin estado (*stateless*):** cada petición es **independiente** y el servidor **no recuerda** las anteriores. Para mantener una sesión (saber que eres tú quien ha iniciado sesión) se usan **cookies**, *tokens* o parámetros.

### 3.1 Mensajes HTTP

```http
GET /tramites/citas?oficina=7 HTTP/1.1            ← línea de petición: MÉTODO RUTA VERSIÓN
Host: sede.ejemplo.gob.es                         ← cabeceras
User-Agent: Mozilla/5.0 (X11; Linux x86_64)
Accept: text/html
Accept-Language: es-ES
Cookie: SESION=a8f3c2…
                                                   ← línea en blanco
                                                   ← cuerpo (vacío en un GET)
```

```http
HTTP/1.1 200 OK                                    ← línea de estado: VERSIÓN CÓDIGO TEXTO
Content-Type: text/html; charset=utf-8
Content-Length: 5120
Cache-Control: no-store
Set-Cookie: SESION=a8f3c2…; Secure; HttpOnly; SameSite=Lax
Strict-Transport-Security: max-age=31536000

<!DOCTYPE html><html lang="es">…                   ← cuerpo
```

### 3.2 Métodos

| Método | Función | Cuerpo en la petición | Seguro | Idempotente |
|---|---|---|---|---|
| **GET** | **Obtener** un recurso | No | ✅ | ✅ |
| **HEAD** | Como GET, pero **solo las cabeceras** (sin el cuerpo) | No | ✅ | ✅ |
| **POST** | **Enviar datos** para su procesamiento (crear un recurso, enviar un formulario) | Sí | ❌ | ❌ |
| **PUT** | **Crear o reemplazar** completo el recurso en esa URI | Sí | ❌ | ✅ |
| **PATCH** | Modificar **parcialmente** | Sí | ❌ | ❌ (en general) |
| **DELETE** | **Borrar** | Opcional | ❌ | ✅ |
| **OPTIONS** | Qué métodos admite el recurso (lo usa el **CORS** en las peticiones de comprobación previa, *preflight*) | No | ✅ | ✅ |
| **TRACE** | Devuelve la petición tal como llega (diagnóstico; **se desactiva por seguridad**) | No | ✅ | ✅ |
| **CONNECT** | Establecer un **túnel** a través de un proxy (para HTTPS) | | ❌ | ❌ |

### 3.3 Códigos de estado

| Código | Significado |
|---|---|
| **100** Continue | El cliente puede seguir enviando el cuerpo |
| **101** Switching Protocols | Cambio de protocolo (por ejemplo, a **WebSocket**) |
| **200 OK** | Correcto |
| **201 Created** | Recurso **creado** |
| **204 No Content** | Correcto, **sin cuerpo** de respuesta |
| **206 Partial Content** | Respuesta **parcial** (descargas por rangos, reanudables) |
| **301 Moved Permanently** | Redirección **permanente** (los buscadores actualizan el enlace) |
| **302 Found** | Redirección **temporal** |
| **304 Not Modified** | El recurso **no ha cambiado**: usa tu **caché** |
| **307 / 308** | Redirección temporal / permanente **manteniendo el método** |
| **400 Bad Request** | Petición **mal formada** |
| **401 Unauthorized** | **No autenticado** (hay que identificarse) |
| **403 Forbidden** | Autenticado, pero **sin permiso** |
| **404 Not Found** | **No existe** |
| **405 Method Not Allowed** | Método no permitido para ese recurso |
| **408 Request Timeout** | El cliente tardó demasiado |
| **429 Too Many Requests** | **Demasiadas peticiones** (limitación) |
| **500 Internal Server Error** | **Error interno** del servidor |
| **502 Bad Gateway** | Un **proxy o pasarela** recibió una respuesta no válida del servidor de detrás |
| **503 Service Unavailable** | Servidor **no disponible** temporalmente (sobrecarga, mantenimiento) |
| **504 Gateway Timeout** | El proxy o pasarela **no recibió respuesta a tiempo** del servidor de detrás |

### 3.4 Cabeceras importantes

| Cabecera | Tipo | Función |
|---|---|---|
| **Host** | Petición | **Nombre del sitio** (obligatoria en HTTP/1.1): permite alojar **varios sitios en la misma IP** (*virtual hosts*) |
| **User-Agent** | Petición | Navegador y sistema del cliente |
| **Accept**, Accept-Language, Accept-Encoding | Petición | Formatos, idiomas y compresión que acepta el cliente (**negociación de contenido**) |
| **Authorization** | Petición | Credenciales (`Basic`, `Bearer <token>`) |
| **Cookie** / **Set-Cookie** | Petición / respuesta | Enviar / establecer cookies |
| **Content-Type** | Ambas | **Tipo MIME** del cuerpo (`application/json`, `text/html; charset=utf-8`) |
| **Content-Length** | Ambas | Tamaño del cuerpo |
| **Location** | Respuesta | URL de destino de una **redirección** o del recurso **creado** |
| **Cache-Control**, **ETag**, **Last-Modified**, **Expires** | Respuesta | Control de la **caché** |
| **If-None-Match**, If-Modified-Since | Petición | **Peticiones condicionales** (→ 304) |
| **Referer** | Petición | Página de la que viene el usuario |
| **Strict-Transport-Security** (HSTS) | Respuesta | Obliga a usar **HTTPS** |
| **Content-Security-Policy** (CSP) | Respuesta | Orígenes permitidos de scripts y recursos (mitiga **XSS**) |
| **X-Frame-Options** / `frame-ancestors` | Respuesta | Impide que la página se cargue en marcos (***clickjacking***) |
| **X-Content-Type-Options: nosniff** | Respuesta | Impide que el navegador «adivine» el tipo MIME |
| **Access-Control-Allow-Origin** | Respuesta | **CORS** |

### 3.5 Cookies y sesiones

```mermaid
sequenceDiagram
    participant N as Navegador
    participant S as Servidor
    N->>S: POST /login (usuario y contraseña)
    S-->>N: 200 OK + Set-Cookie: SESION=a8f3c2; Secure; HttpOnly
    Note over S: Guarda: sesión a8f3c2 → usuario Ana
    N->>S: GET /mis-expedientes + Cookie: SESION=a8f3c2
    S-->>N: Expedientes de Ana
```

**Atributos:** `Expires`/`Max-Age` (caducidad; sin ellos es una cookie **de sesión**, que se borra al cerrar el navegador), `Domain`, `Path`, **`Secure`** (solo por HTTPS), **`HttpOnly`** (no accesible desde JavaScript), **`SameSite`** (Strict, Lax, None: protección **CSRF**). **Cookies propias** (del sitio que visitas) frente a **de terceros** (de otros dominios incluidos en la página, para seguimiento publicitario; los navegadores las restringen cada vez más).

### 3.6 Versiones de HTTP

| Versión | Año | Novedades |
|---|---|---|
| HTTP/0.9 | 1991 | Solo GET de documentos HTML |
| HTTP/1.0 | 1996 | Cabeceras, códigos de estado, tipos MIME. **Una conexión TCP por petición** |
| **HTTP/1.1** | 1997 (RFC 9112) | **Conexiones persistentes** (*keep-alive*: varias peticiones por la misma conexión TCP), cabecera **Host** obligatoria (*virtual hosts*), transferencia por trozos (*chunked*), caché mejorada. Problema: **bloqueo de cabeza de línea** (*head-of-line blocking*): las respuestas van en orden |
| **HTTP/2** | **2015** (RFC 9113) | Protocolo **binario**, **multiplexación** de muchas peticiones en **una sola conexión TCP**, **compresión de cabeceras (HPACK)**, prioridades, *server push* (hoy en desuso). En la práctica, **siempre con TLS** |
| **HTTP/3** | **2022** (RFC 9114) | Funciona sobre **QUIC** (sobre **UDP**), no sobre TCP: elimina el bloqueo de cabeza de línea del transporte, establece la conexión **más rápido** (TLS 1.3 integrado, 0-RTT) y soporta mejor el **cambio de red** (WiFi ↔ móvil). Compresión de cabeceras **QPACK** |

### 3.7 Caché web

* **Caché del navegador** y **cachés intermedias** (proxies, CDN).
* **`Cache-Control`**: `max-age=3600` (válido una hora), `no-cache` (hay que **revalidar** con el servidor antes de usarlo), **`no-store`** (**no guardar** nunca: para datos sensibles), `private` (solo el navegador, no proxies compartidos), `public`.
* **Validación**: con **ETag** (identificador de versión) o Last-Modified, el navegador pregunta «¿ha cambiado?» y el servidor responde **304 Not Modified** sin reenviar el contenido.

## 4. HTTPS, SSL y TLS

### 4.1 Conceptos

**HTTPS** = **HTTP sobre TLS** (puerto **443**). **TLS** (*Transport Layer Security*) proporciona a las comunicaciones:

* **Confidencialidad** (cifrado simétrico de los datos).
* **Integridad** (los datos no se modifican por el camino: MAC/AEAD).
* **Autenticación del servidor** mediante su **certificado X.509** (y opcionalmente del cliente: **TLS mutuo**, **mTLS**).

| Versión | Año | Estado |
|---|---|---|
| SSL 2.0 / **SSL 3.0** | 1995 / 1996 (Netscape) | **Inseguros** y **prohibidos** (ataque POODLE contra SSL 3.0) |
| TLS 1.0 / TLS 1.1 | 1999 / 2006 | **Obsoletos** (retirados en 2021, RFC 8996) |
| **TLS 1.2** | 2008 | **Aceptable** con conjuntos de cifrado robustos (AEAD, ECDHE) |
| **TLS 1.3** | **2018** (RFC 8446) | **Recomendado**: saludo **más rápido** (**1 ida y vuelta**, 1-RTT; 0-RTT en reanudaciones), **elimina algoritmos inseguros** (RC4, SHA-1, MD5, CBC, intercambio RSA estático), **secreto perfecto hacia adelante obligatorio** |

> [!NOTE]
> Aunque se siga diciendo «certificado SSL», hoy **se usa TLS**. El nombre **SSL** es histórico. El CCN publica la guía **CCN-STIC-807** (criptología de empleo en el ENS) con los algoritmos y versiones admitidos.

### 4.2 El saludo TLS (*handshake*)

```mermaid
sequenceDiagram
    participant C as Cliente (navegador)
    participant S as Servidor
    C->>S: ClientHello: versiones y conjuntos de cifrado admitidos, aleatorio, (TLS 1.3: parte del intercambio de claves ECDHE)
    S-->>C: ServerHello: versión y cifrado elegidos + su parte del intercambio de claves
    S-->>C: Certificado del servidor + prueba de que tiene la clave privada (firma) + Finished
    Note over C: Valida el certificado: CA de confianza,<br/>nombre del dominio, vigencia, revocación
    Note over C,S: Ambos derivan la misma CLAVE DE SESIÓN (simétrica)
    C->>S: Finished
    Note over C,S: Datos de aplicación (HTTP) cifrados con AES-GCM o ChaCha20
```

**Lo que ocurre, en esencia (cifrado híbrido):**

1. Se **negocian** la versión y el **conjunto de cifrado** (*cipher suite*: intercambio de claves, cifrado simétrico, *hash*). Ejemplo TLS 1.3: `TLS_AES_256_GCM_SHA384`.
2. El servidor **demuestra su identidad** con su **certificado** y su **clave privada**.
3. Se **acuerda una clave de sesión simétrica** mediante **Diffie-Hellman efímero (ECDHE)**.
4. Los datos viajan **cifrados con criptografía simétrica**.

**Secreto perfecto hacia adelante (PFS, *Perfect Forward Secrecy*):** como las claves de sesión se generan con Diffie-Hellman **efímero** y se descartan, **aunque mañana robaran la clave privada del servidor, no podrían descifrar** las comunicaciones grabadas hoy. TLS 1.3 lo hace **obligatorio**.

### 4.3 Certificados de servidor

| Tipo de validación | Qué comprueba la CA | Uso |
|---|---|---|
| **DV** (dominio) | Solo que el solicitante **controla el dominio** | Webs en general (Let's Encrypt, gratuito y automático con **ACME**) |
| **OV** (organización) | Además, que la **organización existe** | Empresas y organismos |
| **EV** (validación extendida) | Verificación **exhaustiva** de la entidad | Banca (los navegadores ya no la destacan visualmente) |
| **Cualificado de autenticación de sitios web (QWAC)** | Certificado **cualificado** según **eIDAS** | Previsto para sedes y sitios oficiales en la UE |

* **Un nombre**, **varios nombres (SAN)** o **comodín** (`*.ejemplo.gob.es`, que cubre un nivel de subdominio).
* La **cadena de confianza**: certificado del servidor ← **CA intermedia** ← **CA raíz** (incluida en el **almacén de confianza** del navegador o del sistema). El servidor debe enviar también los **intermedios**.
* **Errores típicos:** certificado **caducado**, **nombre que no coincide** con el dominio, **CA no reconocida** (autofirmado), **revocado** o cadena incompleta.
* **Transparencia de certificados (CT):** registros públicos de todos los certificados emitidos, para detectar emisiones fraudulentas.
* La duración máxima de los certificados públicos de servidor se está **reduciendo progresivamente** (de 398 días hacia **47 días** hacia 2029, según el calendario aprobado por el CA/Browser Forum): la **renovación automática** (ACME) es imprescindible.

### 4.4 Otras medidas relacionadas

| Medida | Descripción |
|---|---|
| **HSTS** (*HTTP Strict Transport Security*) | El servidor indica al navegador que **solo** use **HTTPS** con ese dominio durante un tiempo. Evita los ataques de **degradación a HTTP** (*SSL stripping*). Lista de **precarga** (*preload*) en los navegadores |
| **Redirección 301 de HTTP a HTTPS** | Para quien llega por `http://` |
| **OCSP stapling** | El servidor adjunta la respuesta OCSP sobre el estado de su certificado, ahorrando al cliente la consulta |
| **SNI** (*Server Name Indication*) | El cliente indica en el saludo **a qué dominio** quiere conectar: permite **varios certificados en una misma IP**. **ECH** (*Encrypted Client Hello*) lo cifra |
| **Configuración robusta** | Solo TLS 1.2 y 1.3; conjuntos de cifrado AEAD con ECDHE; claves RSA ≥ 2048 o ECDSA P-256; herramientas de comprobación (SSL Labs, testssl.sh) |

## 5. Infraestructura web

### 5.1 Servidores web y de aplicaciones

| Servidor | Notas |
|---|---|
| **Apache HTTP Server** | Libre, muy veterano, **módulos** (`mod_ssl`, `mod_rewrite`), configuración por directorio (`.htaccess`), **hosts virtuales** |
| **Nginx** | Libre, **arquitectura asíncrona orientada a eventos**: muy eficiente con muchas conexiones; muy usado como **proxy inverso** y balanceador |
| **Microsoft IIS** | Servidor web de **Windows Server** (aplicaciones ASP.NET) |
| LiteSpeed, Caddy (HTTPS automático) | |
| **Tomcat**, WildFly, Kestrel, Node.js… | Servidores **de aplicaciones** / entornos de ejecución (Bloque III) |

**Hosts virtuales:** alojar **varios sitios web en un mismo servidor**, distinguidos por **nombre** (cabecera **Host** y, con HTTPS, **SNI**), por IP o por puerto.

### 5.2 Proxy, proxy inverso y balanceador

```mermaid
flowchart LR
    subgraph FW["Proxy DIRECTO (forward)"]
      U1["Usuarios internos"] --> PX["Proxy"] --> INT1(("Internet"))
    end
    subgraph RV["Proxy INVERSO (reverse)"]
      INT2(("Internet")) --> RP["Proxy inverso /<br/>balanceador"] --> S1["Servidor 1"]
      RP --> S2["Servidor 2"]
    end
```

| | **Proxy directo (*forward proxy*)** | **Proxy inverso (*reverse proxy*)** |
|---|---|---|
| A quién representa | A los **clientes** (usuarios internos) | A los **servidores** |
| Dónde está | En la salida de la red de los usuarios | Delante de los servidores |
| Funciones | **Filtrado** de contenidos, **control** y registro del acceso a Internet, **caché**, anonimato | **Terminación TLS**, **balanceo de carga**, **caché**, compresión, ocultar los servidores internos, **WAF**, punto único de entrada |
| Ejemplos | **Squid** | **Nginx**, HAProxy, Apache (`mod_proxy`), F5, Traefik |

**Balanceo de carga:**

* **Algoritmos:** *round robin* (por turnos), **menos conexiones**, ponderado, **hash de la IP** de origen.
* **Persistencia de sesión** (*sticky sessions*): enviar al mismo usuario siempre al mismo servidor si la sesión se guarda en el servidor (mejor: sesiones **sin estado** o compartidas).
* **Comprobaciones de salud** (*health checks*): retirar del reparto los servidores que fallan.
* **Capa 4** (por IP y puerto) o **capa 7** (por el contenido HTTP: URL, cabeceras).

**WAF** (*Web Application Firewall*, cortafuegos de aplicaciones web): inspecciona el tráfico **HTTP** para bloquear **inyección SQL, XSS** y otros ataques (ModSecurity con las reglas **OWASP CRS**, soluciones comerciales o de las CDN).

## 6. Resumen para repasar

* **Internet = red de redes (TCP/IP); la Web es un servicio** (Berners-Lee, CERN, 1989-1991: HTML, HTTP, URL). ARPANET 1969; TCP/IP 1983.
* **ICANN/IANA** (identificadores), **RIPE NCC** (IP en Europa), **IETF** (RFC), **W3C** (web), **Red.es** (.es), RedIRIS.
* ISP por niveles, **tránsito** (pago) / ***peering***, **IXP** (ESpanix, DE-CIX Madrid), **CDN** (caché cerca del usuario).
* **URL: esquema://host:puerto/ruta?consulta#fragmento** (el fragmento no se envía al servidor).
* **HTTP: petición-respuesta, sin estado, TCP 80.** Métodos GET, HEAD, POST, PUT, PATCH, DELETE, OPTIONS. **Idempotentes: GET, HEAD, PUT, DELETE, OPTIONS.**
* **Códigos:** 200, **201**, **204**, **301** (permanente), 302 (temporal), **304** (caché), 400, **401** (no autenticado), **403** (sin permiso), **404**, 429, **500**, **502** (pasarela con respuesta inválida), **503** (no disponible), **504** (pasarela sin respuesta).
* **Host** (hosts virtuales), Content-Type, **Set-Cookie** (**Secure, HttpOnly, SameSite**), Cache-Control (**no-store** para datos sensibles), **ETag → 304**, **HSTS**, **CSP**.
* **HTTP/1.1** (persistentes, Host), **HTTP/2** (binario, **multiplexación**, HPACK), **HTTP/3** (**QUIC sobre UDP**).
* **HTTPS = HTTP + TLS, puerto 443**: confidencialidad, integridad, autenticación del servidor. **SSL y TLS 1.0/1.1 obsoletos; TLS 1.2 aceptable; TLS 1.3 recomendado** (1-RTT, **PFS obligatorio**).
* **Handshake:** negociación → **certificado** del servidor → **ECDHE** (clave de sesión) → datos con **cifrado simétrico** (AES-GCM).
* Certificados **DV, OV, EV**, QWAC (eIDAS); comodín, SAN; cadena raíz-intermedia; **SNI**; **OCSP stapling**; ACME (Let's Encrypt).
* **Apache, Nginx, IIS.** **Proxy directo** (protege/controla a los **usuarios**: Squid) / **proxy inverso** (protege a los **servidores**: terminación TLS, balanceo, WAF). Balanceo *round robin*, menos conexiones; *health checks*; **WAF** (OWASP CRS).

## 🧪 Test de autoevaluación

**1.** ¿Qué afirmación sobre Internet y la World Wide Web es correcta?
- a) Son sinónimos
- b) La Web es uno de los servicios que funcionan sobre Internet
- c) Internet es un servicio de la Web
- d) La Web se creó antes que Internet

<details><summary>Solución</summary>

**Correcta: b)** Internet es la red de redes. La Web, creada por Tim Berners-Lee en el CERN, es un servicio basado en HTTP, HTML y URL.

</details>

**2.** ¿Qué organización desarrolla los estándares técnicos de los protocolos de Internet mediante los documentos RFC?
- a) W3C
- b) IETF
- c) ICANN
- d) ISO

<details><summary>Solución</summary>

**Correcta: b)** La IETF publica los RFC. El W3C se ocupa de los estándares web y la ICANN coordina los identificadores únicos.

</details>

**3.** ¿Qué Registro Regional de Internet asigna las direcciones IP en Europa?
- a) ARIN
- b) RIPE NCC
- c) APNIC
- d) LACNIC

<details><summary>Solución</summary>

**Correcta: b)** RIPE NCC cubre Europa, Oriente Medio y Asia central.

</details>

**4.** ¿Cómo se llama la instalación en la que distintos operadores se interconectan para intercambiar tráfico directamente?
- a) CDN
- b) IXP (punto neutro)
- c) DNS
- d) CPD

<details><summary>Solución</summary>

**Correcta: b)** Los IXP, como ESpanix o DE-CIX Madrid, facilitan el peering entre redes.

</details>

**5.** En la URL `https://sede.ejemplo.gob.es/citas?oficina=7#horario`, ¿qué parte NO se envía al servidor?
- a) /citas
- b) oficina=7
- c) #horario
- d) sede.ejemplo.gob.es

<details><summary>Solución</summary>

**Correcta: c)** El fragmento (lo que va después de #) lo procesa solo el navegador.

</details>

**6.** ¿Qué significa que HTTP es un protocolo sin estado?
- a) Que no usa TCP
- b) Que cada petición es independiente y el servidor no recuerda las anteriores
- c) Que no tiene códigos de estado
- d) Que no permite cookies

<details><summary>Solución</summary>

**Correcta: b)** Para mantener la sesión se usan mecanismos externos como las cookies o los tokens.

</details>

**7.** ¿Qué método HTTP solicita únicamente las cabeceras de un recurso, sin el cuerpo?
- a) GET
- b) HEAD
- c) OPTIONS
- d) TRACE

<details><summary>Solución</summary>

**Correcta: b)** HEAD es como GET, pero el servidor no devuelve el cuerpo.

</details>

**8.** ¿Qué código de estado HTTP indica una redirección permanente?
- a) 200
- b) 301
- c) 302
- d) 304

<details><summary>Solución</summary>

**Correcta: b)** 301 Moved Permanently. 302 es una redirección temporal y 304 indica que el recurso no ha cambiado.

</details>

**9.** Un navegador pide un recurso con la cabecera If-None-Match y el servidor responde que no ha cambiado. ¿Qué código devuelve?
- a) 200
- b) 204
- c) 304
- d) 404

<details><summary>Solución</summary>

**Correcta: c)** 304 Not Modified indica al navegador que use la copia de su caché.

</details>

**10.** Un proxy inverso no recibe respuesta a tiempo del servidor de aplicaciones que tiene detrás. ¿Qué código devuelve al cliente?
- a) 500
- b) 502
- c) 503
- d) 504

<details><summary>Solución</summary>

**Correcta: d)** 504 Gateway Timeout. 502 Bad Gateway indica que la respuesta recibida no era válida.

</details>

**11.** ¿Qué cabecera HTTP permite alojar varios sitios web en una misma dirección IP?
- a) User-Agent
- b) Host
- c) Referer
- d) Accept

<details><summary>Solución</summary>

**Correcta: b)** La cabecera Host, obligatoria en HTTP/1.1, indica el sitio solicitado (hosts virtuales).

</details>

**12.** ¿Qué directiva de Cache-Control impide que una respuesta con datos sensibles se almacene en ninguna caché?
- a) public
- b) max-age=0
- c) no-store
- d) no-cache

<details><summary>Solución</summary>

**Correcta: c)** no-store prohíbe guardar la respuesta. no-cache permite guardarla, pero obliga a revalidarla antes de usarla.

</details>

**13.** ¿Qué novedad principal introdujo HTTP/2?
- a) El uso de UDP
- b) La multiplexación de varias peticiones en una única conexión, con formato binario y compresión de cabeceras
- c) La eliminación de las cabeceras
- d) La cabecera Host

<details><summary>Solución</summary>

**Correcta: b)** HTTP/2 es binario, multiplexa peticiones y comprime las cabeceras con HPACK. La cabecera Host llegó con HTTP/1.1.

</details>

**14.** ¿Sobre qué protocolo funciona HTTP/3?
- a) TCP
- b) QUIC, que funciona sobre UDP
- c) SCTP
- d) ICMP

<details><summary>Solución</summary>

**Correcta: b)** HTTP/3 usa QUIC sobre UDP, que integra TLS 1.3 y evita el bloqueo de cabeza de línea de TCP.

</details>

**15.** ¿Qué puerto usa por defecto HTTPS?
- a) 80
- b) 8080
- c) 443
- d) 8443

<details><summary>Solución</summary>

**Correcta: c)** HTTPS usa el 443 y HTTP, el 80.

</details>

**16.** ¿Qué versiones de SSL/TLS se consideran hoy obsoletas e inseguras?
- a) Solo TLS 1.3
- b) SSL 2.0, SSL 3.0, TLS 1.0 y TLS 1.1
- c) TLS 1.2 y TLS 1.3
- d) Ninguna

<details><summary>Solución</summary>

**Correcta: b)** Hoy solo deben admitirse TLS 1.2 (bien configurado) y TLS 1.3.

</details>

**17.** En una conexión TLS, ¿cómo se cifran los datos de la aplicación una vez completado el saludo?
- a) Con la clave pública del servidor
- b) Con una clave de sesión simétrica acordada durante el saludo
- c) Con la clave privada del cliente
- d) No se cifran, solo se firman

<details><summary>Solución</summary>

**Correcta: b)** TLS usa criptografía asimétrica para autenticar y acordar la clave, y simétrica (AES-GCM, ChaCha20) para los datos.

</details>

**18.** ¿Qué propiedad garantiza que, aunque se robe en el futuro la clave privada del servidor, no se puedan descifrar las comunicaciones grabadas anteriormente?
- a) HSTS
- b) Secreto perfecto hacia adelante (PFS)
- c) OCSP stapling
- d) SNI

<details><summary>Solución</summary>

**Correcta: b)** Con PFS (Diffie-Hellman efímero) las claves de sesión no dependen de la clave privada del servidor. Es obligatorio en TLS 1.3.

</details>

**19.** ¿Qué mecanismo indica al navegador que solo debe conectarse a un dominio mediante HTTPS durante un tiempo determinado?
- a) CSP
- b) CORS
- c) HSTS
- d) SNI

<details><summary>Solución</summary>

**Correcta: c)** HSTS (Strict-Transport-Security) evita la degradación a HTTP.

</details>

**20.** ¿Qué extensión de TLS permite a un servidor con una sola IP presentar el certificado correcto para cada uno de los dominios que aloja?
- a) SNI
- b) HSTS
- c) ACME
- d) OCSP

<details><summary>Solución</summary>

**Correcta: a)** Con SNI (Server Name Indication) el cliente indica en el saludo el nombre del dominio al que quiere conectar.

</details>

**21.** ¿Cuál es la diferencia entre un proxy directo y un proxy inverso?
- a) No hay diferencia
- b) El proxy directo actúa en nombre de los clientes internos al salir a Internet; el inverso, en nombre de los servidores, delante de ellos
- c) El proxy inverso solo funciona con FTP
- d) El proxy directo balancea la carga entre servidores

<details><summary>Solución</summary>

**Correcta: b)** El proxy directo (por ejemplo, Squid) controla y filtra la navegación de los usuarios. El inverso (Nginx, HAProxy) protege y balancea los servidores.

</details>

**22.** ¿Qué elemento inspecciona el tráfico HTTP para bloquear ataques como la inyección SQL o el XSS?
- a) Un balanceador de capa 4
- b) Un WAF (cortafuegos de aplicaciones web)
- c) Un servidor DNS
- d) Un IXP

<details><summary>Solución</summary>

**Correcta: b)** El WAF analiza las peticiones HTTP; un ejemplo es ModSecurity con las reglas OWASP CRS.

</details>
