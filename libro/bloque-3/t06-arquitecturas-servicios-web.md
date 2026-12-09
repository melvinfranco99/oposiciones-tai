# Tema 6. Arquitecturas cliente/servidor, multicapa y servicios web

> **Programa oficial (resumen):** Arquitectura de sistemas cliente/servidor y multicapas: componentes y operación. Arquitecturas de servicios web y protocolos asociados.

## Mapa del tema

```mermaid
mindmap
  root((Arquitecturas))
    Cliente/servidor
      Cliente ligero y pesado
      Dos capas
    Multicapa
      Presentación
      Negocio
      Datos
      MVC
    Otros estilos
      Monolito
      SOA y ESB
      Microservicios
      Serverless
      Eventos
      P2P
    Servicios web
      SOAP WSDL UDDI
      WS-Security
      REST
      JSON y OpenAPI
      GraphQL y gRPC
    Middleware
      RPC y RMI
      Mensajería
      API Gateway
```

## 1. La arquitectura cliente/servidor

En el modelo **cliente/servidor**, las tareas se reparten entre:

* **Cliente:** **solicita** servicios e **inicia** la comunicación. Suele encargarse de la interfaz con el usuario.
* **Servidor:** **espera** peticiones, las **procesa** y **responde**. Ofrece un servicio a muchos clientes (web, correo, base de datos, ficheros, impresión, DNS…).

```mermaid
sequenceDiagram
    participant C as Cliente (navegador)
    participant S as Servidor web
    C->>S: Petición (GET /cita)
    Note over S: Procesa la petición
    S-->>C: Respuesta (200 OK + HTML)
```

| Característica | Explicación |
|---|---|
| **Centralización** | Los datos y la lógica se gestionan en el servidor: más fácil de **mantener, asegurar y hacer copias** |
| **Escalabilidad** | **Vertical** (*scale up*: un servidor más potente) u **horizontal** (*scale out*: más servidores con un **balanceador de carga**) |
| **Transparencia de ubicación** | El cliente no necesita saber dónde está físicamente el servidor |
| **Punto único de fallo** | Si el servidor cae, nadie puede trabajar → **redundancia y alta disponibilidad** |
| **Cuello de botella** | Muchas peticiones simultáneas pueden saturar el servidor |

### 1.1 Cliente ligero y cliente pesado

| | **Cliente ligero (*thin client*)** | **Cliente pesado (*fat / thick client*)** |
|---|---|---|
| Qué hace | Casi solo la **presentación**; la lógica está en el servidor | Presentación **y gran parte de la lógica de negocio** |
| Ejemplo | **Navegador web**, terminal de escritorio remoto (VDI) | Aplicación de escritorio instalada que se conecta a una base de datos |
| Despliegue y actualización | **Fácil** (se actualiza el servidor) | Difícil (hay que actualizar cada puesto) |
| Requisitos del puesto | Bajos | Altos |
| Dependencia de la red | Total | Puede trabajar parcialmente sin conexión |

**Cliente enriquecido (*rich client*):** término medio. Las **SPA** (*Single Page Applications*) hechas con Angular, React o Vue ejecutan mucha lógica de presentación en el navegador y piden los datos al servidor mediante API REST.

### 1.2 Modelos de reparto (Gartner)

El grupo Gartner clasificó cómo repartir **presentación**, **lógica** y **datos** entre cliente y servidor:

| Modelo | Qué hay en el cliente |
|---|---|
| **Presentación distribuida** | Parte de la presentación |
| **Presentación remota** | Toda la presentación (cliente ligero clásico) |
| **Lógica distribuida** | Presentación + parte de la lógica |
| **Gestión remota de datos** | Presentación + toda la lógica (cliente pesado) |
| **Base de datos distribuida** | Presentación + lógica + parte de los datos |

## 2. Arquitecturas multicapa (n-tier)

### 2.1 Capas lógicas y niveles físicos

> [!IMPORTANT]
> **Capa (*layer*)** es una separación **lógica** del código (responsabilidades). **Nivel (*tier*)** es una separación **física** (en qué máquina o proceso se ejecuta). Una aplicación puede tener 3 capas lógicas desplegadas en 1 solo servidor físico.

```mermaid
flowchart TB
    subgraph T1["Nivel 1: Cliente"]
      P["<b>Capa de presentación</b><br/>Interfaz de usuario<br/>(HTML, CSS, JavaScript, app móvil)"]
    end
    subgraph T2["Nivel 2: Servidor de aplicaciones"]
      N["<b>Capa de negocio (lógica)</b><br/>Reglas de negocio, validaciones, procesos<br/>(Jakarta EE, Spring, .NET, Node.js)"]
    end
    subgraph T3["Nivel 3: Servidor de datos"]
      D["<b>Capa de datos (persistencia)</b><br/>Acceso y almacenamiento<br/>(SGBD: Oracle, PostgreSQL…)"]
    end
    P <--> N <--> D
```

| Arquitectura | Descripción | Ventajas | Inconvenientes |
|---|---|---|---|
| **1 nivel (monocapa)** | Todo en una máquina | Simple | No compartido, no escala |
| **2 niveles** | **Cliente** (presentación + lógica) ↔ **servidor de BD** | Sencilla; buena para pocos usuarios | Cliente pesado, difícil de mantener; lógica dispersa; muchas conexiones a la BD |
| **3 niveles** | **Presentación ↔ lógica de negocio ↔ datos** | **Separación de responsabilidades**, escalabilidad independiente de cada nivel, **seguridad** (el cliente nunca accede directamente a la BD), reutilización | Más compleja; más latencia de red |
| **n niveles** | Se añaden más niveles: servidor web separado del de aplicaciones, cachés, servicios externos… | Máxima flexibilidad y escalabilidad | Máxima complejidad |

**Despliegue típico de una aplicación web de la Administración:**

```mermaid
flowchart LR
    U["Ciudadano<br/>(navegador)"] -- "HTTPS" --> FW1["Cortafuegos<br/>+ WAF"]
    FW1 --> LB["Balanceador<br/>de carga"]
    subgraph DMZ["DMZ"]
      LB --> W1["Servidor web /<br/>proxy inverso 1"]
      LB --> W2["Servidor web /<br/>proxy inverso 2"]
    end
    W1 --> FW2["Cortafuegos<br/>interno"]
    W2 --> FW2
    subgraph INT["Red interna"]
      FW2 --> A1["Servidor de<br/>aplicaciones 1"]
      FW2 --> A2["Servidor de<br/>aplicaciones 2"]
      A1 --> DB[("Clúster de BD")]
      A2 --> DB
    end
```

### 2.2 El patrón MVC

**MVC (Modelo-Vista-Controlador)** es un patrón **arquitectónico** para separar la interfaz de la lógica, muy usado **dentro** de la capa de presentación de las aplicaciones web.

```mermaid
flowchart LR
    U(["Usuario"]) -- "1. acción<br/>(clic, formulario)" --> C["<b>Controlador</b><br/>recibe la petición<br/>y decide qué hacer"]
    C -- "2. invoca" --> M["<b>Modelo</b><br/>datos y lógica<br/>de negocio"]
    M -- "3. datos" --> C
    C -- "4. elige y pasa datos" --> V["<b>Vista</b><br/>presenta los datos<br/>(HTML, plantilla)"]
    V -- "5. respuesta" --> U
```

| Componente | Responsabilidad |
|---|---|
| **Modelo** | Los **datos** y las **reglas de negocio**. No sabe nada de la interfaz. |
| **Vista** | La **presentación** de los datos al usuario |
| **Controlador** | **Recibe** las acciones del usuario, **coordina** el modelo y **selecciona** la vista |

**Frameworks MVC:** Spring MVC, Jakarta MVC/JSF (Java), **ASP.NET Core MVC** (.NET), Laravel y Symfony (PHP), Django (Python, lo llama MTV), Ruby on Rails. **Variantes:** **MVP** (Modelo-Vista-Presentador) y **MVVM** (Modelo-Vista-VistaModelo, con **enlace de datos bidireccional**: Angular, WPF, Vue).

## 3. Otros estilos de arquitectura

### 3.1 Del monolito a los microservicios

```mermaid
flowchart LR
    subgraph MONO["Monolito"]
      M1["Un único despliegue:<br/>UI + registro + citas + pagos<br/>+ notificaciones<br/>→ una BD"]
    end
    subgraph SOA["SOA"]
      S1["Servicio<br/>registro"] --- ESB["ESB<br/>(bus de servicios)"]
      S2["Servicio<br/>pagos"] --- ESB
      S3["Servicio<br/>notificaciones"] --- ESB
    end
    subgraph MS["Microservicios"]
      GW["API Gateway"] --> MS1["Citas<br/>+ su BD"]
      GW --> MS2["Pagos<br/>+ su BD"]
      GW --> MS3["Avisos<br/>+ su BD"]
    end
```

| | **Monolítica** | **SOA** (*Service-Oriented Architecture*) | **Microservicios** |
|---|---|---|---|
| Unidad de despliegue | **Una sola** aplicación | Servicios de **grano grueso** (empresariales) | Servicios **pequeños e independientes**, uno por capacidad de negocio |
| Comunicación | Llamadas internas en memoria | **ESB** (*Enterprise Service Bus*), típicamente **SOAP**/XML | **API REST** ligeras (HTTP/JSON), gRPC, **mensajería** (eventos) |
| Datos | **Una BD** compartida | A menudo compartidos | **Una BD por servicio** (*database per service*) |
| Escalado | Toda la aplicación a la vez | Por servicio | **Cada servicio por separado** |
| Tecnología | Una | Varias | **Políglota**: cada equipo elige |
| Ventajas | Simple de desarrollar, probar y desplegar al principio | Reutilización e integración de sistemas heterogéneos | **Despliegue independiente**, escalado fino, aislamiento de fallos, equipos autónomos |
| Inconvenientes | Difícil de escalar y de evolucionar cuando crece | ESB centralizado y complejo | **Complejidad distribuida**: red, consistencia de datos, observabilidad, orquestación |

**Componentes típicos de los microservicios:** **API Gateway** (punto de entrada único: enrutado, autenticación, limitación de peticiones), **descubrimiento de servicios**, **configuración centralizada**, **cortacircuitos** (*circuit breaker*, que evita fallos en cascada), **trazabilidad distribuida**, **contenedores** (Docker) y **orquestadores** (Kubernetes). Lo verás en el Bloque IV.

### 3.2 Otros estilos

| Estilo | Descripción | Ejemplo |
|---|---|---|
| **Dirigida por eventos (EDA)** | Los componentes se comunican **publicando y consumiendo eventos** de forma asíncrona; bajo acoplamiento | «Expediente resuelto» → lo consumen notificaciones, estadísticas y archivo. Herramientas: **Apache Kafka**, RabbitMQ |
| **Serverless (FaaS)** | Funciones que se ejecutan bajo demanda sin gestionar servidores; se paga por ejecución | AWS Lambda, Azure Functions |
| **P2P (*peer to peer*)** | Todos los nodos son a la vez **clientes y servidores** | BitTorrent, blockchain |
| **Hexagonal (puertos y adaptadores)**, **limpia**, **cebolla** | El **dominio** en el centro, independiente de la infraestructura (BD, web) | |

## 4. Middleware

El **middleware** es el **software intermedio** que conecta aplicaciones y componentes distribuidos, ocultando la complejidad de la red y la heterogeneidad (sistemas operativos, lenguajes).

| Tipo | Descripción | Ejemplos |
|---|---|---|
| **RPC** (*Remote Procedure Call*) | Llamar a un procedimiento de otra máquina **como si fuera local** | Sun RPC, **gRPC** |
| **Objetos distribuidos** | Invocar métodos de objetos remotos | **CORBA** (OMG, multilenguaje, con **IDL** y **ORB**), **Java RMI**, DCOM (Microsoft) |
| **MOM** (*Message-Oriented Middleware*) | Intercambio **asíncrono** de mensajes mediante **colas** (punto a punto) o **temas** (publicar/suscribir) | **JMS**, **RabbitMQ** (protocolo **AMQP**), **Apache Kafka**, IBM MQ, **MQTT** (IoT) |
| **Monitores de transacciones (TP)** | Gestionan transacciones distribuidas | CICS, Tuxedo |
| **Acceso a datos** | API comunes de acceso a BD | **ODBC**, **JDBC**, ADO.NET |
| **ESB** | Bus de integración de servicios: enrutado, transformación, orquestación | MuleSoft, WSO2 |
| **Servicios web** | Interoperabilidad por **HTTP** con estándares abiertos (XML, JSON) | SOAP, REST |

| Comunicación **síncrona** | Comunicación **asíncrona** |
|---|---|
| El cliente **espera** la respuesta (bloqueado) | El emisor envía y **continúa**; la respuesta (si la hay) llega después |
| HTTP/REST, RPC, SOAP | Colas de mensajes, eventos |
| Acoplamiento temporal: ambos deben estar disponibles | **Desacoplamiento**: el receptor puede estar caído y procesar luego |

## 5. Servicios web

Un **servicio web** es un componente software que ofrece funcionalidad a través de la **red** (normalmente **HTTP**) mediante **estándares abiertos**, de modo que sistemas **heterogéneos** (Java, .NET, Python…) puedan **interoperar**. Es la base de la **interoperabilidad** entre Administraciones (la **Plataforma de Intermediación de Datos** de la Red SARA y el **SIR** usan servicios web).

### 5.1 Servicios web SOAP

```mermaid
flowchart TB
    P["<b>Proveedor</b> del servicio"] -- "1. publica la<br/>descripción (WSDL)" --> R["<b>Registro</b><br/>(UDDI)"]
    C["<b>Consumidor</b><br/>(cliente)"] -- "2. busca el servicio" --> R
    R -- "3. devuelve el WSDL" --> C
    C -- "4. invoca: mensaje SOAP<br/>sobre HTTP" --> P
    P -- "5. respuesta SOAP" --> C
```

| Estándar | Función |
|---|---|
| **SOAP** (*Simple Object Access Protocol*) | **Protocolo de mensajería basado en XML**. Un mensaje es un **sobre** (*Envelope*) con una **cabecera** opcional (*Header*: seguridad, transacciones) y un **cuerpo** (*Body*: los datos o un ***Fault*** si hay error). Normalmente va sobre **HTTP POST**, pero también sobre SMTP o JMS. Lo mantiene el **W3C** (versiones 1.1 y 1.2). |
| **WSDL** (*Web Services Description Language*) | Documento **XML** que **describe** el servicio: **qué operaciones** ofrece, **qué mensajes** (parámetros y tipos, con **XSD**) y **dónde** y **cómo** invocarlo. Es el «**contrato**» del servicio. |
| **UDDI** (*Universal Description, Discovery and Integration*) | **Registro** (directorio) para **publicar y descubrir** servicios web. Hoy está **en desuso**. |
| **WS-\*** | Extensiones: **WS-Security** (firma y cifrado de los mensajes con XML Signature y XML Encryption, *tokens* SAML o X.509), **WS-ReliableMessaging**, **WS-AtomicTransaction**, **WS-Addressing**, **WS-Policy** |

```xml
<soap:Envelope xmlns:soap="http://www.w3.org/2003/05/soap-envelope">
  <soap:Header>
    <!-- WS-Security: firma, token… -->
  </soap:Header>
  <soap:Body>
    <ver:ConsultarDatosIdentidad xmlns:ver="http://ejemplo.gob.es/verificacion">
      <ver:NIF>12345678Z</ver:NIF>
    </ver:ConsultarDatosIdentidad>
  </soap:Body>
</soap:Envelope>
```

### 5.2 Servicios REST

**REST** (*REpresentational State Transfer*) **no es un protocolo, sino un estilo de arquitectura**, definido por **Roy Fielding** en su **tesis doctoral (2000)**. Se apoya directamente en **HTTP**.

**Restricciones (principios) de REST:**

1. **Cliente-servidor:** separación de responsabilidades.
2. **Sin estado (*stateless*):** **cada petición contiene toda la información** necesaria; el servidor **no guarda la sesión** del cliente. Facilita la escalabilidad.
3. **Cacheable:** las respuestas indican si se pueden guardar en caché.
4. **Interfaz uniforme:** **recursos** identificados por **URI**, manipulados mediante **representaciones** (JSON, XML), mensajes **autodescriptivos** e **HATEOAS** (las respuestas incluyen **enlaces** a las acciones posibles).
5. **Sistema en capas:** puede haber intermediarios (proxies, balanceadores) sin que el cliente lo sepa.
6. **Código bajo demanda** (opcional): el servidor puede enviar código ejecutable (JavaScript).

**Recursos y verbos HTTP:**

| Operación (CRUD) | Método HTTP | URI | Respuesta típica | ¿Seguro? | ¿Idempotente? |
|---|---|---|---|---|---|
| Listar | **GET** | `/api/citas` | 200 OK + lista | ✅ | ✅ |
| Leer uno | **GET** | `/api/citas/42` | 200 OK / 404 Not Found | ✅ | ✅ |
| Crear | **POST** | `/api/citas` | **201 Created** + cabecera `Location` | ❌ | **❌** |
| Reemplazar entero | **PUT** | `/api/citas/42` | 200 OK / 204 No Content | ❌ | **✅** |
| Modificar parcialmente | **PATCH** | `/api/citas/42` | 200 OK | ❌ | ❌ (en general) |
| Borrar | **DELETE** | `/api/citas/42` | 204 No Content | ❌ | **✅** |

* **Seguro:** no modifica el estado del servidor (solo lee): GET, HEAD, OPTIONS.
* **Idempotente:** ejecutarlo **una o N veces** produce **el mismo efecto**: GET, PUT, DELETE, HEAD, OPTIONS. **POST no lo es**: dos POST crean dos citas.

> [!TIP]
> **Buenas prácticas de diseño de URI:** usar **sustantivos en plural** (`/citas`), no verbos (`/obtenerCitas` ✗); jerarquía para relaciones (`/oficinas/7/citas`); parámetros de consulta para filtrar, paginar y ordenar (`/citas?fecha=2026-12-10&page=2`); **versionar** la API (`/api/v1/...`).

**Códigos de estado HTTP más importantes** (los verás también en el Bloque IV):

| Familia | Significado | Códigos clave |
|---|---|---|
| **1xx** | Informativo | 100 Continue, 101 Switching Protocols |
| **2xx** | **Éxito** | **200 OK**, **201 Created**, **204 No Content** |
| **3xx** | **Redirección** | **301 Moved Permanently**, 302 Found, **304 Not Modified** |
| **4xx** | **Error del cliente** | **400 Bad Request**, **401 Unauthorized** (no autenticado), **403 Forbidden** (autenticado pero sin permiso), **404 Not Found**, 405 Method Not Allowed, 409 Conflict, 429 Too Many Requests |
| **5xx** | **Error del servidor** | **500 Internal Server Error**, 502 Bad Gateway, **503 Service Unavailable**, 504 Gateway Timeout |

**Ejemplo de intercambio REST:**

```http
POST /api/v1/citas HTTP/1.1
Host: citas.ejemplo.gob.es
Content-Type: application/json
Authorization: Bearer eyJhbGciOi...

{ "nif": "12345678Z", "oficina": 7, "fecha": "2026-12-10T09:30" }
```

```http
HTTP/1.1 201 Created
Location: /api/v1/citas/981
Content-Type: application/json

{ "id": 981, "estado": "CONFIRMADA",
  "_links": { "self": "/api/v1/citas/981", "anular": "/api/v1/citas/981" } }
```

### 5.3 SOAP frente a REST

| Aspecto | **SOAP** | **REST** |
|---|---|---|
| Naturaleza | **Protocolo** (W3C) | **Estilo arquitectónico** (Fielding) |
| Formato | **Solo XML** | **JSON** (lo más habitual), XML, HTML, texto… |
| Transporte | HTTP, SMTP, JMS… | **HTTP** |
| Contrato | **WSDL** (formal, estricto) | **OpenAPI** (antes Swagger), opcional |
| Orientado a | **Operaciones** (`ConsultarDatos`) | **Recursos** (`/datos/12345678Z`) |
| Estado | Puede mantener estado | **Sin estado** |
| Seguridad | **WS-Security** (a nivel de **mensaje**, de extremo a extremo) | **HTTPS/TLS** (a nivel de **transporte**), **OAuth 2.0**, **JWT** |
| Rendimiento | Más pesado (XML verboso) | **Más ligero**; aprovecha la caché HTTP |
| Uso típico | Entornos empresariales y **administrativos** con requisitos formales de seguridad y transacciones (bancos, **intermediación de datos**) | **Web**, **móvil**, **microservicios**, API públicas |

### 5.4 Formatos y descripción de API

| Elemento | Descripción |
|---|---|
| **JSON** (*JavaScript Object Notation*) | Formato **ligero** de intercambio de datos: objetos `{ }`, arrays `[ ]`, cadenas, números, `true`/`false`, `null`. Norma **RFC 8259** y ECMA-404. Tipo MIME `application/json`. |
| **JSON Schema** | Validar la estructura de un JSON (equivalente al XSD de XML) |
| **OpenAPI** (antes **Swagger**) | **Especificación** para **describir API REST** en YAML o JSON: rutas, parámetros, respuestas, seguridad. Genera documentación interactiva (**Swagger UI**), clientes y pruebas. |
| **AsyncAPI** | Equivalente para API **asíncronas** (eventos y mensajería) |

### 5.5 Otras tecnologías de API

| Tecnología | Características |
|---|---|
| **GraphQL** (Facebook/Meta, 2015) | Lenguaje de **consulta para API**: el cliente pide **exactamente los campos** que necesita, en **un único punto de acceso** (`/graphql`). Evita pedir datos de más (*over-fetching*) o de menos (*under-fetching*). |
| **gRPC** (Google) | RPC moderno de alto rendimiento sobre **HTTP/2**, con mensajes binarios **Protocol Buffers** (*protobuf*). Admite *streaming*. Ideal para la comunicación **entre microservicios**. |
| **WebSocket** | Canal **bidireccional y persistente** entre navegador y servidor (chat, notificaciones en tiempo real) |
| **Webhooks** | El servidor **llama** a una URL del cliente cuando ocurre un evento |

### 5.6 Seguridad de los servicios web

| Mecanismo | Para qué |
|---|---|
| **HTTPS (TLS)** | Cifrado y autenticación del servidor en el **transporte**. **Obligatorio.** |
| **TLS mutuo (mTLS)** | El **cliente** también se autentica con un **certificado** (habitual entre organismos y en la intermediación de datos) |
| **WS-Security** | Firma y cifrado del **mensaje SOAP** |
| **API keys** | Identificar la aplicación cliente (débil por sí sola) |
| **OAuth 2.0** | **Autorización delegada**: una aplicación obtiene un ***token de acceso*** para actuar en nombre del usuario sin conocer su contraseña |
| **OpenID Connect (OIDC)** | **Autenticación** construida **sobre OAuth 2.0** (añade un *ID token*) |
| **JWT** (*JSON Web Token*, RFC 7519) | *Token* **firmado** con tres partes en Base64URL: **cabecera.carga útil.firma**. Permite al servidor verificar la identidad **sin guardar sesión** (*stateless*). |
| **SAML 2.0** | Estándar XML de **federación de identidad** e **inicio de sesión único (SSO)** (lo usa Cl@ve) |
| **Limitación de peticiones** (*rate limiting*), **CORS**, validación de entradas | Protección frente a abusos y ataques |

> [!WARNING]
> Un **JWT está firmado, pero no cifrado**: cualquiera puede decodificar su contenido en Base64. **No se deben meter datos sensibles** en él. La firma solo garantiza que no se ha **alterado**.

## 6. Resumen para repasar

* **Cliente** pide; **servidor** responde. **Cliente ligero** (navegador) / **pesado** (lógica en el cliente).
* **Capa = lógica; nivel = físico.** **3 niveles: presentación – negocio – datos.** El cliente nunca toca la BD directamente.
* **MVC:** Modelo (datos y reglas), Vista (presentación), Controlador (coordina). Variantes MVP y MVVM.
* **Monolito → SOA (ESB, SOAP) → microservicios** (pequeños, despliegue independiente, una BD por servicio, API Gateway).
* **Middleware:** RPC, CORBA/RMI, **MOM** (colas JMS, AMQP/RabbitMQ, Kafka, MQTT), ODBC/JDBC, ESB.
* **SOAP** (protocolo XML: Envelope, Header, Body, Fault) + **WSDL** (contrato) + **UDDI** (registro, en desuso) + **WS-Security**.
* **REST** (Fielding, 2000): estilo, **sin estado**, recursos con URI, verbos HTTP, **HATEOAS**. **GET/PUT/DELETE idempotentes; POST no.** 201 Created, 204 No Content, 401 frente a 403.
* **OpenAPI/Swagger** describe API REST. **GraphQL** (el cliente elige los campos), **gRPC** (HTTP/2 + protobuf).
* **OAuth 2.0** = autorización; **OIDC** = autenticación sobre OAuth; **JWT** firmado (no cifrado); **SAML** = federación/SSO.

## 🧪 Test de autoevaluación

**1.** En una arquitectura de tres niveles, ¿qué nivel contiene las reglas de negocio?
- a) El nivel de presentación
- b) El nivel de lógica de negocio (servidor de aplicaciones)
- c) El nivel de datos
- d) El navegador del usuario

<details><summary>Solución</summary>

**Correcta: b)** El nivel intermedio contiene la lógica de negocio. La presentación se ocupa de la interfaz y el nivel de datos, de la persistencia.

</details>

**2.** ¿Cuál es la diferencia entre capa (layer) y nivel (tier)?
- a) Son sinónimos
- b) La capa es una separación lógica del software y el nivel una separación física de despliegue
- c) La capa es física y el nivel lógico
- d) Los niveles solo existen en .NET

<details><summary>Solución</summary>

**Correcta: b)** Las capas organizan el código por responsabilidades; los niveles indican en qué máquina o proceso se ejecuta cada parte.

</details>

**3.** Un navegador web que solo muestra la interfaz, con toda la lógica en el servidor, es un ejemplo de:
- a) Cliente pesado
- b) Cliente ligero
- c) Servidor de aplicaciones
- d) Arquitectura P2P

<details><summary>Solución</summary>

**Correcta: b)** El cliente ligero se encarga casi exclusivamente de la presentación.

</details>

**4.** En el patrón MVC, ¿qué componente recibe las acciones del usuario y decide qué modelo invocar y qué vista mostrar?
- a) El modelo
- b) La vista
- c) El controlador
- d) El repositorio

<details><summary>Solución</summary>

**Correcta: c)** El controlador gestiona la interacción y coordina el modelo y la vista.

</details>

**5.** ¿Qué característica es propia de la arquitectura de microservicios?
- a) Un único despliegue para toda la aplicación
- b) Servicios pequeños, desplegables de forma independiente, cada uno con sus propios datos
- c) La comunicación obligatoria mediante un ESB con SOAP
- d) Una única base de datos compartida por todos los servicios

<details><summary>Solución</summary>

**Correcta: b)** Los microservicios son pequeños, autónomos y se despliegan y escalan por separado, normalmente con una base de datos por servicio.

</details>

**6.** ¿Qué documento XML describe las operaciones, mensajes y ubicación de un servicio web SOAP?
- a) UDDI
- b) WSDL
- c) XSLT
- d) OpenAPI

<details><summary>Solución</summary>

**Correcta: b)** El WSDL es el contrato del servicio. UDDI es un registro para descubrir servicios y OpenAPI describe API REST.

</details>

**7.** ¿Qué elemento de un mensaje SOAP contiene la información de error?
- a) Header
- b) Fault, dentro del Body
- c) Envelope
- d) WSDL

<details><summary>Solución</summary>

**Correcta: b)** Los errores se devuelven en un elemento Fault dentro del Body del mensaje SOAP.

</details>

**8.** ¿Quién definió el estilo arquitectónico REST?
- a) Tim Berners-Lee
- b) Roy Fielding, en su tesis doctoral del año 2000
- c) El W3C, en la especificación SOAP 1.2
- d) Martin Fowler

<details><summary>Solución</summary>

**Correcta: b)** Roy Fielding definió REST en su tesis doctoral (2000).

</details>

**9.** ¿Cuál de los siguientes métodos HTTP NO es idempotente?
- a) GET
- b) PUT
- c) DELETE
- d) POST

<details><summary>Solución</summary>

**Correcta: d)** Repetir un POST normalmente crea varios recursos. GET, PUT y DELETE producen el mismo efecto se ejecuten una o varias veces.

</details>

**10.** Tras crear correctamente un recurso con POST en una API REST, ¿qué código de estado es el más adecuado?
- a) 200 OK
- b) 201 Created
- c) 204 No Content
- d) 302 Found

<details><summary>Solución</summary>

**Correcta: b)** 201 Created indica que se ha creado un recurso, normalmente con la cabecera Location apuntando a él.

</details>

**11.** Un usuario correctamente autenticado intenta acceder a un recurso para el que no tiene permiso. ¿Qué código HTTP debe devolverse?
- a) 400
- b) 401
- c) 403
- d) 404

<details><summary>Solución</summary>

**Correcta: c)** 403 Forbidden indica que el servidor sabe quién es el usuario, pero no le permite el acceso. 401 Unauthorized indica que falta la autenticación o no es válida.

</details>

**12.** ¿Qué principio de REST implica que cada petición debe contener toda la información necesaria para procesarla?
- a) Cacheable
- b) Sin estado (stateless)
- c) Sistema en capas
- d) Código bajo demanda

<details><summary>Solución</summary>

**Correcta: b)** En REST el servidor no guarda el estado de la sesión del cliente entre peticiones.

</details>

**13.** ¿Qué especificación se utiliza para describir API REST en formato YAML o JSON?
- a) WSDL
- b) OpenAPI (antes Swagger)
- c) UDDI
- d) SAML

<details><summary>Solución</summary>

**Correcta: b)** OpenAPI describe rutas, parámetros, respuestas y seguridad de una API REST.

</details>

**14.** ¿Qué tecnología permite al cliente solicitar exactamente los campos que necesita a través de un único punto de acceso?
- a) SOAP
- b) GraphQL
- c) gRPC
- d) UDDI

<details><summary>Solución</summary>

**Correcta: b)** GraphQL es un lenguaje de consulta para API en el que el cliente define la forma de la respuesta.

</details>

**15.** gRPC utiliza como transporte y formato de serialización:
- a) HTTP/1.0 y XML
- b) HTTP/2 y Protocol Buffers
- c) SMTP y JSON
- d) UDP y CSV

<details><summary>Solución</summary>

**Correcta: b)** gRPC funciona sobre HTTP/2 y serializa los mensajes en binario con Protocol Buffers.

</details>

**16.** ¿Qué tipo de middleware permite la comunicación asíncrona entre aplicaciones mediante colas?
- a) RPC
- b) MOM (Message-Oriented Middleware)
- c) ODBC
- d) CORBA

<details><summary>Solución</summary>

**Correcta: b)** El middleware orientado a mensajes (JMS, RabbitMQ, Kafka…) permite comunicación asíncrona y desacoplada.

</details>

**17.** ¿Qué estándar proporciona seguridad a nivel de mensaje en los servicios web SOAP?
- a) OAuth 2.0
- b) WS-Security
- c) CORS
- d) HATEOAS

<details><summary>Solución</summary>

**Correcta: b)** WS-Security añade firma (XML Signature), cifrado (XML Encryption) y tokens de seguridad a los mensajes SOAP.

</details>

**18.** ¿Qué afirmación sobre JWT es correcta?
- a) Su contenido está cifrado y no puede leerse sin la clave
- b) Está firmado para detectar alteraciones, pero su contenido puede decodificarse, por lo que no debe incluir datos sensibles
- c) Solo puede usarse con SOAP
- d) Requiere que el servidor guarde la sesión del usuario

<details><summary>Solución</summary>

**Correcta: b)** Un JWT normal (JWS) está codificado en Base64URL y firmado, no cifrado. Permite autenticación sin estado.

</details>

**19.** ¿Qué protocolo se construye sobre OAuth 2.0 para añadir autenticación de usuarios?
- a) SAML
- b) OpenID Connect
- c) Kerberos
- d) LDAP

<details><summary>Solución</summary>

**Correcta: b)** OpenID Connect añade una capa de identidad (el ID token) sobre OAuth 2.0, que por sí solo es un protocolo de autorización.

</details>

**20.** ¿Cuál es la función de un API Gateway en una arquitectura de microservicios?
- a) Almacenar los datos de todos los servicios
- b) Ser el punto de entrada único que enruta las peticiones y aplica funciones transversales como la autenticación o la limitación de peticiones
- c) Compilar los microservicios
- d) Sustituir al balanceador de red

<details><summary>Solución</summary>

**Correcta: b)** El API Gateway centraliza el acceso de los clientes y se encarga del enrutado, la seguridad, la limitación de peticiones, etc.

</details>
