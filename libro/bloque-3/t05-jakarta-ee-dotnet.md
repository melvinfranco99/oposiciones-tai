# Tema 5. Arquitectura Jakarta EE y plataforma .NET

> **Programa oficial (resumen):** Arquitectura Java EE / Jakarta EE: características de funcionamiento. Arquitectura .NET: componentes, características y funcionamiento.

## Mapa del tema

```mermaid
mindmap
  root((Plataformas empresariales))
    Java
      JVM JRE JDK
      Ediciones SE EE ME
      De Java EE a Jakarta EE
      Contenedores
      Especificaciones
      Servidores
      Spring
    .NET
      CLR y CIL
      BCL
      .NET Framework
      .NET Core y .NET 5+
      ASP.NET Core
      Entity Framework
      Lenguajes
```

## 1. La plataforma Java

### 1.1 JVM, JRE y JDK

```mermaid
flowchart TB
    subgraph JDK["<b>JDK</b> (Java Development Kit): para DESARROLLAR"]
      T["Herramientas: javac (compilador), jar, javadoc, jdb (depurador), jshell…"]
      subgraph JRE["<b>JRE</b> (Java Runtime Environment): para EJECUTAR"]
        B["Bibliotecas de clases (API de Java)"]
        subgraph JVM["<b>JVM</b> (Java Virtual Machine)"]
          V["Cargador de clases · Verificador de bytecode<br/>Intérprete + compilador JIT · Recolector de basura"]
        end
      end
    end
```

| Componente | Qué es |
|---|---|
| **JVM** | La **máquina virtual** que ejecuta el **bytecode** (.class). Hay una JVM para cada sistema operativo; el bytecode es el mismo. Incluye el **compilador JIT** y el **recolector de basura** (*garbage collector*). |
| **JRE** | JVM + **bibliotecas** estándar. Lo necesario para **ejecutar** programas Java. (Desde Java 11 ya no se distribuye por separado: se usa el JDK o se crean entornos a medida con `jlink`.) |
| **JDK** | JRE + **herramientas de desarrollo** (`javac`, `jar`, `javadoc`…). Implementación de referencia libre: **OpenJDK**. |

**Ciclo:** `Hola.java` → **`javac`** → `Hola.class` (*bytecode*) → **`java Hola`** (la JVM lo carga, lo verifica y lo ejecuta). Las aplicaciones se empaquetan en ficheros **JAR** (bibliotecas y aplicaciones), **WAR** (aplicaciones web) y **EAR** (aplicaciones empresariales con varios módulos).

**Versiones LTS (soporte a largo plazo):** Java **8** (2014, lambdas y *streams*), **11** (2018), **17** (2021), **21** (2023, hilos virtuales) y **25** (2025). Desde 2018 sale una versión **cada 6 meses** y una LTS cada **2 años**.

### 1.2 Ediciones de Java

| Edición | Para qué |
|---|---|
| **Java SE** (*Standard Edition*) | El núcleo: lenguaje, JVM, colecciones, E/S, red, hilos, JDBC… Aplicaciones de escritorio y base de las demás |
| **Java EE / Jakarta EE** (*Enterprise Edition*) | **Aplicaciones empresariales** en servidor: web, transacciones, persistencia, servicios web, mensajería |
| **Java ME** (*Micro Edition*) | Dispositivos con recursos limitados (antiguos móviles, embebidos) |
| (Java Card) | Tarjetas inteligentes (como el chip del DNIe) |

## 2. De J2EE a Jakarta EE

```mermaid
timeline
    title Evolución de la plataforma empresarial Java
    1999 : J2EE 1.2 (Sun Microsystems)
    2006 : Java EE 5 (anotaciones, EJB 3, JPA)
    2009 : Java EE 6 (CDI, perfil web)
    2017 : Java EE 8 · Oracle la cede a la Eclipse Foundation
    2019 : Jakarta EE 8 (igual que Java EE 8, nuevo nombre)
    2020 : Jakarta EE 9 (cambio de paquetes javax.* a jakarta.*)
    2022 : Jakarta EE 10 (perfil Core para microservicios)
    2025 : Jakarta EE 11 (Java 21, Jakarta Data)
```

> [!IMPORTANT]
> **Jakarta EE** es el nombre actual de **Java EE** desde que Oracle cedió la plataforma a la **Eclipse Foundation** (2017). El gran cambio técnico de **Jakarta EE 9** fue el renombrado de los paquetes **`javax.*` → `jakarta.*`** (por ejemplo, `javax.servlet` pasó a `jakarta.servlet`), lo que obligó a migrar las aplicaciones.

### 2.1 Arquitectura multicapa de Jakarta EE

```mermaid
flowchart LR
    subgraph CLI["Capa cliente"]
      N["Navegador"]
      A["Aplicación cliente<br/>/ móvil"]
    end
    subgraph SRV["Servidor de aplicaciones Jakarta EE"]
      subgraph WEB["Contenedor WEB"]
        S["Servlets · JSP<br/>JSF (Faces) · REST (JAX-RS)"]
      end
      subgraph EJB["Contenedor EJB / CDI"]
        E["Lógica de negocio:<br/>EJB, beans CDI"]
      end
    end
    subgraph EIS["Capa EIS (datos)"]
      BD[("Base de datos")]
      L["Sistemas heredados,<br/>colas de mensajes"]
    end
    N -- "HTTP" --> S
    A -- "HTTP / REST" --> S
    S --> E
    E -- "JPA / JDBC" --> BD
    E -- "JMS / JCA" --> L
```

| Capa | Dónde se ejecuta | Componentes |
|---|---|---|
| **Cliente** | Máquina del usuario | Navegador, aplicación de escritorio o móvil |
| **Web (presentación)** | **Contenedor web** del servidor | **Servlets**, **JSP**, **JSF (Jakarta Faces)**, recursos **REST** |
| **Negocio** | **Contenedor EJB** / CDI | **EJB** (*Enterprise JavaBeans*), *beans* CDI |
| **EIS** (*Enterprise Information System*) | Servidores de datos | Bases de datos, ERP, mainframe, colas |

### 2.2 Los contenedores

Un **contenedor** es el entorno del servidor que **gestiona el ciclo de vida** de los componentes y les ofrece **servicios** de forma transparente, para que el programador se centre en la lógica de negocio:

* Ciclo de vida (crear, reutilizar en *pools*, destruir).
* **Transacciones** (JTA): el contenedor hace *commit* o *rollback*.
* **Seguridad** (autenticación y autorización declarativa por roles).
* **Concurrencia**, conexiones a la base de datos (*pools*), **inyección de dependencias**, nombres (**JNDI**).

| Contenedor | Gestiona |
|---|---|
| **Contenedor web** (o de servlets) | Servlets, JSP, JSF, filtros. Ejemplo: **Apache Tomcat** (solo contenedor web) |
| **Contenedor EJB** | Enterprise JavaBeans |
| **Contenedor de aplicación cliente** | Clientes Java pesados |

### 2.3 Especificaciones principales

| Especificación (nombre actual) | Nombre antiguo | Para qué sirve |
|---|---|---|
| **Jakarta Servlet** | Java Servlet | Clases Java que **reciben peticiones HTTP** y generan respuestas. Base de todo lo web. |
| **Jakarta Server Pages (JSP)** | JSP | Páginas HTML con código Java incrustado (se compilan a servlets) |
| **Jakarta Faces (JSF)** | JavaServer Faces | *Framework* de interfaz web **basado en componentes** (MVC) |
| **Jakarta REST (JAX-RS)** | JAX-RS | **Servicios web REST** con anotaciones (`@Path`, `@GET`, `@POST`) |
| **Jakarta XML Web Services (JAX-WS)** | JAX-WS | **Servicios web SOAP** (dejó la plataforma en EE 9 y sigue como proyecto aparte) |
| **Jakarta Persistence (JPA)** | JPA | **Mapeo objeto-relacional (ORM)**: clases Java ↔ tablas. Implementaciones: **Hibernate**, EclipseLink |
| **Jakarta Enterprise Beans (EJB)** | EJB | Componentes de **lógica de negocio**: *stateless*, *stateful*, *singleton*, *message-driven* |
| **Jakarta CDI** (*Contexts and Dependency Injection*) | CDI | **Inyección de dependencias** (`@Inject`) y ámbitos (`@RequestScoped`, `@SessionScoped`, `@ApplicationScoped`) |
| **Jakarta Transactions (JTA)** | JTA | **Transacciones** distribuidas |
| **Jakarta Messaging (JMS)** | JMS | **Mensajería asíncrona** (colas y temas) |
| **Jakarta Bean Validation** | Bean Validation | Validación con anotaciones (`@NotNull`, `@Size`, `@Email`) |
| **Jakarta JSON Processing / Binding** | JSON-P / JSON-B | Procesar y convertir JSON |
| **Jakarta Security** / Authentication | | Autenticación y autorización |
| **JNDI** | JNDI | Servicio de **nombres y directorios** (localizar recursos: `java:comp/env/jdbc/miBD`) |
| **JDBC** (de Java SE) | JDBC | API de bajo nivel para **conectarse a bases de datos** y ejecutar SQL |
| **JCA** (*Connector Architecture*) | JCA | Conectar con sistemas de información heredados |

**Tipos de EJB:**

| Tipo | Características |
|---|---|
| **De sesión sin estado (`@Stateless`)** | No guarda información entre llamadas; el contenedor reutiliza instancias de un *pool*. **El más común.** |
| **De sesión con estado (`@Stateful`)** | Mantiene estado **conversacional** con un cliente concreto (un carrito de la compra) |
| **Singleton (`@Singleton`)** | Una **única instancia** para toda la aplicación |
| **Dirigido por mensajes (MDB, `@MessageDriven`)** | Procesa mensajes **asíncronos** de una cola JMS |

> [!NOTE]
> Los antiguos **Entity Beans** (EJB 2.x) se sustituyeron por las **entidades JPA** a partir de Java EE 5.

**Ejemplo: un servicio REST con JPA (Jakarta EE 10).**

```java
@Entity
@Table(name = "expediente")
public class Expediente {
    @Id @GeneratedValue
    private Long id;
    @NotBlank
    private String numero;
    private String estado;
    // getters y setters
}

@Stateless
public class ExpedienteService {
    @PersistenceContext
    private EntityManager em;                     // inyectado por el contenedor

    public Expediente buscar(Long id) { return em.find(Expediente.class, id); }
    public void crear(Expediente e) { em.persist(e); }   // transacción gestionada por el contenedor
}

@Path("/expedientes")
@Produces(MediaType.APPLICATION_JSON)
public class ExpedienteResource {
    @Inject
    private ExpedienteService servicio;

    @GET @Path("/{id}")
    public Expediente obtener(@PathParam("id") Long id) { return servicio.buscar(id); }
}
// GET /api/expedientes/42 → {"id":42,"numero":"EXP-2026-42","estado":"EN_TRAMITE"}
```

**Ciclo de vida de un servlet:** el contenedor lo carga y llama a **`init()`** (una vez) → por cada petición llama a **`service()`**, que despacha a **`doGet()`**, **`doPost()`**… → al descargarlo llama a **`destroy()`** (una vez). Un único objeto servlet atiende **muchas peticiones concurrentes** (un hilo por petición), por lo que **no debe guardar estado** en sus atributos.

### 2.4 Perfiles y servidores de aplicaciones

| Perfil | Contenido |
|---|---|
| **Plataforma completa** (*Full Platform*) | Todas las especificaciones |
| **Perfil web** (*Web Profile*) | Lo necesario para aplicaciones web (Servlet, JSF, CDI, JPA, REST, EJB Lite…) |
| **Perfil Core** (*Core Profile*, desde EE 10) | Mínimo para **microservicios** (REST, CDI Lite, JSON) |

| Servidor | Tipo | Notas |
|---|---|---|
| **Apache Tomcat** | **Contenedor web** (Servlet/JSP), **no** servidor EE completo | El más usado; base de muchos despliegues Spring Boot |
| Eclipse Jetty | Contenedor web ligero | |
| **WildFly** / **JBoss EAP** | Servidor de aplicaciones completo | WildFly es el proyecto libre; JBoss EAP la versión con soporte de **Red Hat** |
| **GlassFish** (Eclipse) | Servidor completo | Implementación de referencia histórica |
| Payara | Servidor completo | Derivado de GlassFish |
| **Open Liberty** / WebSphere Liberty | Servidor completo modular | IBM |
| **Oracle WebLogic** | Servidor completo comercial | Muy usado en grandes organismos |
| Apache TomEE | Tomcat + perfil web EE | |

### 2.5 Spring y los microservicios en Java

**Spring Framework** es la **alternativa** (y complemento) más extendida a Jakarta EE. Se basa en la **inversión de control** y la **inyección de dependencias**. **Spring Boot** simplifica la configuración y genera aplicaciones **autónomas** con el servidor **incrustado** (un único JAR ejecutable), ideal para **microservicios**. Otros *frameworks*: **Quarkus** y **Micronaut** (arranque rápido, poca memoria, nativos para contenedores) y **MicroProfile** (especificaciones de microservicios de Eclipse sobre Jakarta EE).

> [!TIP]
> En la Administración española, Java sigue siendo la plataforma dominante en las grandes aplicaciones de gestión. Muchos servicios comunes de la SGAD (como **@firma**, el cliente de firma **AutoFirma** o el **SIR**) se han desarrollado en Java.

## 3. La plataforma .NET

### 3.1 Arquitectura

```mermaid
flowchart TB
    L["Código fuente: <b>C#</b>, <b>F#</b>, <b>Visual Basic .NET</b>"] --> C["Compilador (Roslyn)"]
    C --> IL["<b>Ensamblado</b> (.dll / .exe)<br/>con código <b>CIL</b> (MSIL)<br/>+ <b>metadatos</b> + manifiesto"]
    IL --> CLR
    subgraph CLR["<b>CLR</b> (Common Language Runtime)"]
      J["Compilador <b>JIT</b> → código nativo<br/>Recolector de basura · Seguridad de tipos<br/>Gestión de excepciones · Hilos"]
    end
    CLR --> SO["Sistema operativo: Windows, Linux, macOS"]
    BCL["<b>BCL</b> / bibliotecas de clases<br/>(System.*, colecciones, E/S, red, XML, JSON…)"] -.-> CLR
```

| Componente | Qué es | Equivalente en Java |
|---|---|---|
| **CLR** (*Common Language Runtime*) | El **motor de ejecución**: carga los ensamblados, compila con **JIT**, **recolecta basura**, gestiona la seguridad y las excepciones | **JVM** |
| **CIL** (*Common Intermediate Language*), antes **MSIL** | **Código intermedio** independiente de la CPU al que se compilan todos los lenguajes .NET | **Bytecode** |
| **Ensamblado** (*assembly*) | Unidad de despliegue (**.dll** o **.exe**) con CIL, **metadatos** y **manifiesto** (versión, dependencias) | Fichero JAR |
| **BCL / FCL** (*Base / Framework Class Library*) | Bibliotecas de clases estándar (espacios de nombres **`System.*`**) | API de Java SE |
| **CTS** (*Common Type System*) | Sistema de **tipos común** a todos los lenguajes .NET | |
| **CLS** (*Common Language Specification*) | **Reglas mínimas** que deben cumplir los lenguajes para **interoperar** entre sí | |
| **Código gestionado** (*managed code*) | Código que ejecuta el CLR (con recolección de basura y seguridad de tipos) | |
| **NuGet** | **Gestor de paquetes** de .NET | Maven / Gradle |

> [!IMPORTANT]
> **La gran idea de .NET es la independencia del lenguaje:** gracias al **CTS**, el **CLS** y el **CIL**, una clase escrita en **C#** puede heredar de una escrita en **VB.NET** y ser usada desde **F#**. En Java, la idea central es la **independencia de la plataforma** («escríbelo una vez, ejecútalo en cualquier parte»).

**Compilación AOT (*Ahead-Of-Time*):** además del JIT, .NET puede compilar directamente a código nativo (**Native AOT**), lo que mejora el arranque (útil en contenedores y funciones *serverless*). Java tiene algo parecido con **GraalVM Native Image**.

### 3.2 Evolución de .NET

```mermaid
timeline
    title Evolución de .NET
    2002 : .NET Framework 1.0 (solo Windows)
    2016 : .NET Core 1.0 (multiplataforma, código abierto)
    2019 : .NET Framework 4.8 (última versión del Framework clásico)
    2020 : .NET 5 (unificación, se elimina "Core" del nombre)
    2023 : .NET 8 (LTS)
    2025 : .NET 10 (LTS)
```

| | **.NET Framework** | **.NET (antes .NET Core) 5+** |
|---|---|---|
| Plataformas | **Solo Windows** | **Multiplataforma**: Windows, **Linux**, macOS |
| Licencia | Propietaria (código de referencia visible) | **Código abierto** (MIT), **.NET Foundation** |
| Estado | Mantenimiento (versión final **4.8.x**) | **Desarrollo activo**: una versión **cada noviembre**; las **pares** son **LTS** (3 años de soporte) y las impares **STS** |
| Web | ASP.NET Web Forms, ASP.NET MVC | **ASP.NET Core** |
| Contenedores | Limitado (contenedores Windows) | **Ideal para Docker** y microservicios |

> [!NOTE]
> **Mono** fue la implementación libre y multiplataforma de .NET antes de .NET Core; hoy está integrada en el ecosistema .NET (dispositivos móviles, WebAssembly).

### 3.3 Componentes y tecnologías de .NET

| Tecnología | Para qué sirve |
|---|---|
| **ASP.NET Core** | Desarrollo **web**: **MVC**, **Razor Pages**, **Web API** (servicios REST), **minimal APIs**, **Blazor** (interfaces web en C# en lugar de JavaScript, con **WebAssembly**), **SignalR** (tiempo real) |
| **Entity Framework Core (EF Core)** | **ORM** de .NET (equivalente a JPA/Hibernate). Enfoques *code-first* (las clases generan la base de datos) y *database-first*. **Migraciones**. |
| **ADO.NET** | Acceso a datos de bajo nivel (equivalente a JDBC): `SqlConnection`, `SqlCommand`, `DataReader`, `DataSet` |
| **LINQ** (*Language Integrated Query*) | **Consultas integradas en el lenguaje** sobre colecciones, bases de datos o XML |
| **WPF**, **Windows Forms**, **WinUI** | Aplicaciones de **escritorio** Windows |
| **.NET MAUI** (sucesor de Xamarin) | Aplicaciones **multiplataforma** (móvil y escritorio) con un solo código |
| **WCF** (*Windows Communication Foundation*) | Servicios **SOAP** en .NET Framework. En .NET moderno se usa **gRPC** o Web API (existe CoreWCF) |
| **Kestrel** | **Servidor web** incluido en ASP.NET Core (multiplataforma). Detrás suele ponerse **IIS**, Nginx o Apache como proxy inverso |
| **IIS** (*Internet Information Services*) | **Servidor web** de Windows Server que aloja aplicaciones ASP.NET |
| **CLI `dotnet`** | `dotnet new`, `dotnet build`, `dotnet run`, `dotnet test`, `dotnet publish` |
| **Visual Studio / VS Code / Rider** | Entornos de desarrollo |

**Ejemplo: API REST mínima con ASP.NET Core y LINQ.**

```csharp
var builder = WebApplication.CreateBuilder(args);
builder.Services.AddDbContext<ExpedientesDb>(o => o.UseSqlServer("..."));  // inyección de dependencias
var app = builder.Build();

app.MapGet("/expedientes/{id}", async (int id, ExpedientesDb db) =>
    await db.Expedientes.FindAsync(id) is Expediente e ? Results.Ok(e) : Results.NotFound());

app.MapGet("/expedientes/pendientes", (ExpedientesDb db) =>
    db.Expedientes
      .Where(e => e.Estado == "EN_TRAMITE")      // LINQ: se traduce a SQL
      .OrderBy(e => e.FechaEntrada)
      .ToList());

app.Run();
```

### 3.4 Lenguajes .NET

| Lenguaje | Características |
|---|---|
| **C#** | El principal. Orientado a objetos y multiparadigma, tipado estático. Creado por **Anders Hejlsberg** (2000). Es norma **ECMA-334** e **ISO/IEC 23270**. |
| **Visual Basic .NET** | Sucesor de Visual Basic, sintaxis más verbal. En mantenimiento. |
| **F#** | **Funcional** (con soporte de objetos) |
| C++/CLI | C++ con extensiones para .NET (solo Windows) |
| PowerShell | *Shell* de administración construido sobre .NET |

> [!NOTE]
> La **CLI** (*Common Language Infrastructure*), que incluye el CTS, el CLS, el CIL y los metadatos, es un estándar abierto: **ECMA-335** e **ISO/IEC 23271**.

## 4. Comparativa Jakarta EE frente a .NET

| Aspecto | **Java / Jakarta EE** | **.NET** |
|---|---|---|
| Promotor | **Eclipse Foundation** (antes Sun y Oracle); OpenJDK | **Microsoft** y .NET Foundation |
| Modelo | **Especificaciones** con varias implementaciones de distintos fabricantes | **Producto** de un fabricante principal |
| Máquina virtual | **JVM** | **CLR** |
| Código intermedio | **Bytecode** (.class) | **CIL/MSIL** (ensamblados .dll) |
| Empaquetado | JAR, WAR, EAR | Ensamblados (.dll, .exe), paquetes NuGet |
| Lenguajes | Java (también Kotlin, Scala, Groovy en la JVM) | **C#**, F#, VB.NET |
| Idea clave | **Independencia de la plataforma** | **Independencia del lenguaje** (y hoy también multiplataforma) |
| Web | Servlet, JSP, **JSF**, JAX-RS, Spring MVC | **ASP.NET Core** (MVC, Razor, Web API, Blazor) |
| Persistencia (ORM) | **JPA** (Hibernate, EclipseLink) | **Entity Framework Core** |
| Acceso a datos de bajo nivel | **JDBC** | **ADO.NET** |
| Servicios SOAP | JAX-WS | WCF / CoreWCF |
| Servicios REST | JAX-RS, Spring | ASP.NET Core Web API |
| Inyección de dependencias | **CDI**, Spring | Contenedor DI integrado en ASP.NET Core |
| Gestión de paquetes / construcción | **Maven**, **Gradle** | **NuGet**, MSBuild, CLI `dotnet` |
| Servidor | Tomcat, WildFly, WebLogic, Open Liberty… | **Kestrel**, **IIS** |
| Consultas integradas | API de *Streams* | **LINQ** |

## 5. Resumen para repasar

* **JVM** (ejecuta *bytecode*; JIT y recolector de basura) ⊂ **JRE** (+ bibliotecas) ⊂ **JDK** (+ `javac` y herramientas). **JAR, WAR, EAR.**
* **Java SE / Jakarta EE / Java ME.** LTS: 8, 11, 17, 21, 25.
* **Java EE → Jakarta EE** (**Eclipse Foundation**, 2017). **EE 9: `javax.*` → `jakarta.*`**. EE 10 trae el perfil Core; EE 11 (2025).
* **Capas:** cliente, **web** (Servlet, JSP, **JSF**, REST), **negocio** (**EJB**, CDI), **EIS**. Los **contenedores** gestionan el ciclo de vida, las transacciones, la seguridad y la DI.
* **JPA** = ORM (Hibernate). **JAX-RS** = REST; **JAX-WS** = SOAP. **JMS** = mensajería. **JNDI** = nombres. **JTA** = transacciones. **CDI** = inyección.
* **EJB:** *stateless* (el más común), *stateful*, *singleton*, **MDB** (mensajes).
* **Tomcat = contenedor web**, no un servidor EE completo. Servidores completos: WildFly/JBoss, GlassFish, WebLogic, Open Liberty.
* **.NET: CLR** (motor, JIT, recolector), **CIL/MSIL** (intermedio), **ensamblados** (.dll/.exe + metadatos + manifiesto), **BCL**, **CTS** (tipos comunes), **CLS** (reglas de interoperabilidad).
* **.NET Framework** (solo Windows, final 4.8) → **.NET Core** → **.NET 5+** (multiplataforma, libre; LTS pares: 8, 10).
* **ASP.NET Core** (MVC, Razor, Web API, **Blazor**), **EF Core** (ORM), **ADO.NET**, **LINQ**, **Kestrel**, **IIS**, **NuGet**.

## 🧪 Test de autoevaluación

**1.** ¿Qué componente de la plataforma Java ejecuta el bytecode?
- a) El JDK
- b) La JVM
- c) javac
- d) Maven

<details><summary>Solución</summary>

**Correcta: b)** La máquina virtual de Java (JVM) carga, verifica y ejecuta el bytecode, compilándolo con JIT. javac es el compilador que lo genera.

</details>

**2.** ¿Qué contiene el JDK que no contiene el JRE?
- a) La JVM
- b) Las bibliotecas de clases estándar
- c) Herramientas de desarrollo como el compilador javac
- d) El recolector de basura

<details><summary>Solución</summary>

**Correcta: c)** El JDK es el JRE más las herramientas de desarrollo (javac, jar, javadoc…).

</details>

**3.** ¿Qué organización gestiona actualmente Jakarta EE?
- a) Oracle
- b) Apache Software Foundation
- c) Eclipse Foundation
- d) Microsoft

<details><summary>Solución</summary>

**Correcta: c)** Oracle cedió Java EE a la Eclipse Foundation en 2017, y desde entonces se llama Jakarta EE.

</details>

**4.** ¿Cuál fue el principal cambio técnico de Jakarta EE 9?
- a) La incorporación de los EJB
- b) El cambio del espacio de nombres de los paquetes de javax.* a jakarta.*
- c) La eliminación de los servlets
- d) El paso a .NET

<details><summary>Solución</summary>

**Correcta: b)** Jakarta EE 9 renombró los paquetes javax.* a jakarta.*, lo que obligó a migrar las aplicaciones existentes.

</details>

**5.** ¿Qué especificación de Jakarta EE proporciona el mapeo objeto-relacional?
- a) JMS
- b) JAX-RS
- c) JPA (Jakarta Persistence)
- d) JNDI

<details><summary>Solución</summary>

**Correcta: c)** JPA es la especificación de ORM; Hibernate y EclipseLink son implementaciones.

</details>

**6.** Para desarrollar servicios web REST en Jakarta EE se utiliza:
- a) JAX-WS
- b) JAX-RS (Jakarta REST)
- c) JMS
- d) JTA

<details><summary>Solución</summary>

**Correcta: b)** JAX-RS sirve para REST, con anotaciones como @Path, @GET o @POST. JAX-WS se usa para SOAP.

</details>

**7.** ¿Qué tipo de EJB procesa mensajes asíncronos recibidos de una cola JMS?
- a) Stateless session bean
- b) Stateful session bean
- c) Singleton
- d) Message-Driven Bean (MDB)

<details><summary>Solución</summary>

**Correcta: d)** Los MDB consumen mensajes de forma asíncrona.

</details>

**8.** Apache Tomcat es:
- a) Un servidor de aplicaciones Jakarta EE completo
- b) Un contenedor web (Servlet/JSP) que no implementa la plataforma completa
- c) Un servidor de bases de datos
- d) Un servidor web de .NET

<details><summary>Solución</summary>

**Correcta: b)** Tomcat implementa Servlet y JSP, pero no EJB ni el resto de la plataforma completa. Los servidores completos son, por ejemplo, WildFly, GlassFish o WebLogic.

</details>

**9.** ¿En qué orden llama el contenedor a los métodos del ciclo de vida de un servlet?
- a) service(), init(), destroy()
- b) init() una vez, service() en cada petición y destroy() al descargarlo
- c) init() en cada petición
- d) destroy(), init(), service()

<details><summary>Solución</summary>

**Correcta: b)** init() se ejecuta una vez al cargar el servlet, service() en cada petición (y despacha a doGet, doPost…) y destroy() al descargarlo.

</details>

**10.** ¿Qué servicio permite a las aplicaciones Java localizar recursos como orígenes de datos por su nombre?
- a) JNDI
- b) JTA
- c) JSF
- d) JSON-B

<details><summary>Solución</summary>

**Correcta: a)** JNDI (Java Naming and Directory Interface) es el servicio de nombres y directorios.

</details>

**11.** En .NET, el motor de ejecución que compila con JIT y gestiona la memoria es:
- a) La BCL
- b) El CLR (Common Language Runtime)
- c) El CIL
- d) NuGet

<details><summary>Solución</summary>

**Correcta: b)** El CLR es el equivalente de la JVM. El CIL es el código intermedio y la BCL, la biblioteca de clases.

</details>

**12.** ¿A qué código intermedio se compilan los lenguajes .NET?
- a) Bytecode de Java
- b) CIL (Common Intermediate Language), antes MSIL
- c) Código máquina x86 directamente
- d) JavaScript

<details><summary>Solución</summary>

**Correcta: b)** Todos los lenguajes .NET se compilan a CIL, que el CLR convierte en código nativo.

</details>

**13.** ¿Qué componente de .NET define las reglas mínimas que deben cumplir los lenguajes para poder interoperar entre sí?
- a) CTS
- b) CLS (Common Language Specification)
- c) CLR
- d) LINQ

<details><summary>Solución</summary>

**Correcta: b)** El CLS fija las reglas comunes de interoperabilidad. El CTS define el sistema de tipos común.

</details>

**14.** ¿Qué afirmación sobre .NET Framework y .NET (antes .NET Core) es correcta?
- a) .NET Framework es multiplataforma y de código abierto
- b) .NET 5 y posteriores son multiplataforma y de código abierto, y .NET Framework solo funciona en Windows
- c) .NET Core solo funciona en Windows
- d) Son exactamente lo mismo

<details><summary>Solución</summary>

**Correcta: b)** .NET Framework (última versión 4.8) es solo para Windows. .NET Core, y .NET 5 en adelante, funcionan en Windows, Linux y macOS y son de código abierto.

</details>

**15.** ¿Cuál es el ORM de la plataforma .NET?
- a) Hibernate
- b) Entity Framework Core
- c) JDBC
- d) Blazor

<details><summary>Solución</summary>

**Correcta: b)** Entity Framework (Core) es el ORM de .NET, equivalente a JPA/Hibernate.

</details>

**16.** ¿Qué tecnología de ASP.NET Core permite crear interfaces web interactivas con C# en lugar de JavaScript, incluso ejecutándose con WebAssembly?
- a) Razor Pages
- b) Blazor
- c) WPF
- d) WCF

<details><summary>Solución</summary>

**Correcta: b)** Blazor permite componentes web en C#, ejecutados en el servidor o en el navegador mediante WebAssembly.

</details>

**17.** ¿Cuál es el gestor de paquetes de .NET?
- a) Maven
- b) npm
- c) NuGet
- d) pip

<details><summary>Solución</summary>

**Correcta: c)** NuGet es el gestor de paquetes de .NET. Maven es de Java, npm de JavaScript y pip de Python.

</details>

**18.** En .NET, la unidad de despliegue que contiene código CIL, metadatos y un manifiesto se denomina:
- a) Paquete WAR
- b) Ensamblado (assembly)
- c) Applet
- d) Servlet

<details><summary>Solución</summary>

**Correcta: b)** El ensamblado (.dll o .exe) es la unidad de despliegue y versionado de .NET.

</details>
