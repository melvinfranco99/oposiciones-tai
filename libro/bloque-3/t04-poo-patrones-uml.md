# Tema 4. Programación orientada a objetos, patrones de diseño y UML

> **Programa oficial (resumen):** Lenguajes de programación orientada a objetos. Objetos, clases, herencia, polimorfismo. Patrones de diseño. El lenguaje de modelado unificado (UML).

## Mapa del tema

```mermaid
mindmap
  root((POO))
    Conceptos
      Clase y objeto
      Atributos y métodos
      Constructores
    Pilares
      Abstracción
      Encapsulación
      Herencia
      Polimorfismo
    Relaciones
      Asociación
      Agregación
      Composición
      Dependencia
    Principios
      SOLID
      DRY KISS YAGNI
      Acoplamiento y cohesión
    Patrones GoF
      Creacionales
      Estructurales
      De comportamiento
    UML
      Estructurales
      De comportamiento
```

## 1. Clases y objetos

| Concepto | Definición | Ejemplo |
|---|---|---|
| **Clase** | **Plantilla** o molde que define los atributos y métodos comunes a un tipo de objetos | `Expediente` |
| **Objeto (instancia)** | **Ejemplar concreto** de una clase, con su propio estado | El expediente `EXP-2026-0001` |
| **Atributo** | Dato que describe el **estado** del objeto | `numero`, `fechaEntrada`, `estado` |
| **Método** | Operación que define el **comportamiento** | `tramitar()`, `archivar()` |
| **Mensaje** | Llamada a un método de un objeto | `exp.tramitar()` |
| **Constructor** | Método especial que **inicializa** el objeto al crearlo (mismo nombre que la clase, sin tipo de retorno) | `new Expediente("EXP-1")` |
| **Destructor** | Libera los recursos al destruir el objeto (C++). En Java y C# la memoria la libera el **recolector de basura** (*garbage collector*) | |

Un objeto tiene **estado** (valores de sus atributos), **comportamiento** (sus métodos) e **identidad** (es distinto de cualquier otro, aunque tenga los mismos valores).

```java
public class Expediente {
    // Atributos (privados: encapsulación)
    private String numero;
    private String estado;
    private static int totalCreados = 0;      // atributo de CLASE (compartido)

    // Constructor
    public Expediente(String numero) {
        this.numero = numero;
        this.estado = "INICIADO";
        totalCreados++;
    }

    // Métodos
    public void tramitar() { this.estado = "EN_TRAMITE"; }
    public String getEstado() { return estado; }       // getter
    public static int getTotalCreados() { return totalCreados; }
}

Expediente e1 = new Expediente("EXP-1");
Expediente e2 = new Expediente("EXP-2");
e1.tramitar();
// e1.getEstado() → "EN_TRAMITE"; e2.getEstado() → "INICIADO"
// Expediente.getTotalCreados() → 2
```

**Miembros de instancia frente a miembros de clase (`static`):** un atributo de instancia tiene **un valor por objeto**; uno `static` tiene **un único valor compartido** por todos los objetos de la clase. Un método `static` se llama sobre la clase y **no puede usar `this`**.

## 2. Los cuatro pilares de la POO

| Pilar | Idea | Cómo se consigue |
|---|---|---|
| **Abstracción** | Quedarse con lo **esencial** e ignorar los detalles irrelevantes | Clases, clases abstractas, interfaces |
| **Encapsulación** (ocultación de información) | **Ocultar** el estado interno; acceder solo a través de métodos | Modificadores de acceso (`private`), *getters* y *setters* |
| **Herencia** | Una clase **hereda** atributos y métodos de otra y la **especializa** | `extends`, `:` |
| **Polimorfismo** | Un mismo mensaje produce **comportamientos distintos** según el objeto | Sobrescritura, sobrecarga, interfaces |

> [!TIP]
> Algunos autores también citan la **modularidad** y la **jerarquía** como principios. Si una pregunta habla de «principios de la POO», lo seguro son los cuatro de la tabla.

### 2.1 Encapsulación y modificadores de acceso (Java)

| Modificador | Misma clase | Mismo paquete | Subclase (otro paquete) | Cualquiera |
|---|---|---|---|---|
| **`private`** | ✅ | ❌ | ❌ | ❌ |
| *(por defecto, sin modificador)* | ✅ | ✅ | ❌ | ❌ |
| **`protected`** | ✅ | ✅ | ✅ | ❌ |
| **`public`** | ✅ | ✅ | ✅ | ✅ |

En UML se representan con símbolos: **`-` private**, **`#` protected**, **`~` package**, **`+` public**.

### 2.2 Herencia

```java
public abstract class EmpleadoPublico {
    protected String nif;
    protected double sueldoBase;

    public EmpleadoPublico(String nif, double sueldoBase) {
        this.nif = nif;
        this.sueldoBase = sueldoBase;
    }
    public abstract double calcularNomina();     // método abstracto: sin cuerpo
}

public class Funcionario extends EmpleadoPublico {
    private int trienios;
    public Funcionario(String nif, double base, int trienios) {
        super(nif, base);                        // llama al constructor del padre
        this.trienios = trienios;
    }
    @Override
    public double calcularNomina() { return sueldoBase + trienios * 50; }
}

public class Laboral extends EmpleadoPublico {
    public Laboral(String nif, double base) { super(nif, base); }
    @Override
    public double calcularNomina() { return sueldoBase; }
}
```

| Concepto | Significado |
|---|---|
| **Superclase / clase padre / clase base** | La clase de la que se hereda |
| **Subclase / clase hija / clase derivada** | La que hereda. Relación **«ES UN»**: un Funcionario **es un** EmpleadoPublico |
| **`super`** | Referencia a la clase padre (llamar a su constructor o a sus métodos) |
| **Herencia simple** | Una sola superclase. **Java y C# solo permiten herencia simple de clases.** |
| **Herencia múltiple** | Varias superclases. **C++ y Python** la permiten. Problema del **diamante**: si dos padres tienen el mismo método, ¿cuál se hereda? |
| **Clase abstracta** | **No se puede instanciar** (`new EmpleadoPublico()` da error). Puede tener métodos abstractos (sin implementación) y métodos concretos. |
| **Interfaz** | **Contrato**: define **qué** métodos debe tener una clase, sin decir cómo. Una clase Java puede **implementar varias** interfaces (así se suple la herencia múltiple). |
| **Clase `final`** (Java) / `sealed` (C#) | **No se puede heredar** de ella. Ejemplo: `String` |
| **Método `final`** | No se puede sobrescribir |

| | **Clase abstracta** | **Interfaz** |
|---|---|---|
| ¿Se puede instanciar? | No | No |
| ¿Cuántas puede usar una clase? | **Una** (`extends`) | **Varias** (`implements`) |
| Atributos | Sí, de cualquier tipo | Solo **constantes** (`public static final`) |
| Métodos con código | Sí | Desde **Java 8**, métodos `default` y `static` |
| Constructores | Sí | No |
| Relación | «**es un**» (comparten identidad y código) | «**puede hacer**» (capacidad: `Comparable`, `Serializable`) |

### 2.3 Polimorfismo

```java
List<EmpleadoPublico> plantilla = List.of(
    new Funcionario("111A", 2000, 3),
    new Laboral("222B", 1800)
);
double total = 0;
for (EmpleadoPublico e : plantilla) {
    total += e.calcularNomina();   // se ejecuta el método de la clase REAL del objeto
}
// 2150 + 1800 = 3950
```

| Tipo | Qué es | Cuándo se resuelve | Ejemplo |
|---|---|---|---|
| **Sobrescritura (*overriding*)** | La subclase **redefine** un método heredado con la **misma firma** | En **ejecución** (**ligadura dinámica**, *late binding*) | `calcularNomina()` en Funcionario y Laboral |
| **Sobrecarga (*overloading*)** | Varios métodos con el **mismo nombre** y **distintos parámetros** (en número o tipo) en la misma clase | En **compilación** (ligadura estática) | `sumar(int, int)` y `sumar(double, double)` |
| **Paramétrico (genéricos)** | Código que funciona con **cualquier tipo** | Compilación | `List<T>`, `Map<K,V>` |

> [!WARNING]
> **La sobrecarga no depende del tipo de retorno.** Dos métodos `int calcular(int x)` y `double calcular(int x)` no son una sobrecarga válida: dan **error de compilación**, porque tienen los mismos parámetros.

**Upcasting y downcasting:** asignar un objeto hijo a una variable del tipo padre es automático (`EmpleadoPublico e = new Funcionario(...)`). Lo contrario requiere conversión explícita y comprobación (`if (e instanceof Funcionario f) {...}`).

## 3. Relaciones entre clases

| Relación | Significado | Ejemplo | UML |
|---|---|---|---|
| **Asociación** | Una clase **conoce/usa** a otra de forma estable | Un Empleado **trabaja en** un Departamento | Línea continua (con multiplicidades) |
| **Agregación** | «**Tiene un**» **débil**: el todo contiene partes que **pueden existir por separado** | Un Departamento **tiene** Empleados (si se suprime el departamento, los empleados siguen existiendo) | Línea con **rombo vacío** ◇ en el lado del todo |
| **Composición** | «**Tiene un**» **fuerte**: las partes **no existen sin el todo**; mismo ciclo de vida | Una Factura **se compone de** Líneas (si se borra la factura, se borran sus líneas) | Línea con **rombo relleno** ◆ en el lado del todo |
| **Herencia (generalización)** | «**Es un**» | Funcionario **es un** EmpleadoPublico | Línea con **triángulo vacío** apuntando al padre |
| **Realización (implementación)** | Una clase **implementa** una interfaz | Expediente implementa Firmable | Línea **discontinua** con triángulo vacío |
| **Dependencia** | Uso **puntual** (por ejemplo, como parámetro de un método) | Informe **usa** Impresora | Flecha **discontinua** |

```mermaid
classDiagram
    class EmpleadoPublico {
        <<abstract>>
        #String nif
        #double sueldoBase
        +calcularNomina()* double
    }
    class Funcionario {
        -int trienios
        +calcularNomina() double
    }
    class Laboral {
        +calcularNomina() double
    }
    class Departamento {
        -String nombre
        +añadir(EmpleadoPublico e) void
    }
    class Factura {
        -String numero
        +total() double
    }
    class LineaFactura {
        -int cantidad
        -double precio
    }
    class Firmable {
        <<interface>>
        +firmar(Certificado c) void
    }
    class Certificado
    EmpleadoPublico <|-- Funcionario
    EmpleadoPublico <|-- Laboral
    Departamento "1" o-- "0..*" EmpleadoPublico : agregación
    Factura "1" *-- "1..*" LineaFactura : composición
    Firmable <|.. Factura : realización
    Factura ..> Certificado : dependencia
```

**Multiplicidades en UML:** `1` (exactamente uno), `0..1` (cero o uno), `*` o `0..*` (cero o muchos), `1..*` (uno o muchos), `2..5` (rango).

## 4. Principios de diseño

### 4.1 Acoplamiento y cohesión

| | Qué mide | Objetivo |
|---|---|---|
| **Acoplamiento** | Grado de **dependencia entre módulos** | **BAJO**: cambiar un módulo no debe obligar a cambiar otros |
| **Cohesión** | Grado en que los elementos de **un módulo** están relacionados con **una sola tarea** | **ALTA**: cada clase hace una cosa y la hace bien |

> [!TIP]
> **«Bajo acoplamiento, alta cohesión»** es la frase que resume el buen diseño. Si te preguntan cuál es la combinación deseable, es esa.

### 4.2 SOLID (Robert C. Martin)

| Letra | Principio | Significado | Señal de que se incumple |
|---|---|---|---|
| **S** | **Responsabilidad única** (*Single Responsibility*) | Una clase debe tener **un solo motivo para cambiar** | Una clase `Expediente` que además envía correos y genera PDF |
| **O** | **Abierto/cerrado** (*Open/Closed*) | **Abierto a la extensión, cerrado a la modificación**: añadir funcionalidad sin tocar el código existente | Un `switch` por tipo que hay que ampliar cada vez que llega un tipo nuevo |
| **L** | **Sustitución de Liskov** | Los objetos de una subclase deben poder **sustituir** a los de la superclase **sin alterar el comportamiento correcto** | `Cuadrado extends Rectangulo` que rompe `setAncho()` |
| **I** | **Segregación de interfaces** | Mejor **muchas interfaces específicas** que una general; ningún cliente debe depender de métodos que no usa | Una interfaz `Trabajador` con `programar()`, `limpiar()` y `conducir()` |
| **D** | **Inversión de dependencias** | Depender de **abstracciones** (interfaces), no de implementaciones concretas | `new MySqlRepositorio()` dentro de la lógica de negocio |

**Inyección de dependencias (DI):** técnica para aplicar la «D»: los objetos **reciben** sus dependencias desde fuera (por el constructor, normalmente) en lugar de crearlas ellos. La usan los contenedores de **Spring**, **Jakarta CDI** y **.NET**. Es una forma de **inversión de control (IoC)**.

### 4.3 Otros principios

| Principio | Significado |
|---|---|
| **DRY** (*Don't Repeat Yourself*) | No repitas código ni conocimiento |
| **KISS** (*Keep It Simple, Stupid*) | La solución más simple que funcione |
| **YAGNI** (*You Aren't Gonna Need It*) | No programes lo que todavía no se necesita |
| **Ley de Demeter** | «Habla solo con tus amigos inmediatos»: evita `a.getB().getC().hacer()` |
| **Composición mejor que herencia** | Preferir combinar objetos a crear jerarquías profundas |

## 5. Patrones de diseño

Un **patrón de diseño** es una **solución probada y reutilizable** a un **problema de diseño recurrente**. El catálogo clásico es el libro *Design Patterns* (1994) de la **«Banda de los Cuatro» (GoF, *Gang of Four*)**: Gamma, Helm, Johnson y Vlissides. Describe **23 patrones** en tres categorías.

```mermaid
flowchart TB
    GOF["23 patrones GoF"] --> C["<b>Creacionales</b> (5)<br/>¿Cómo se CREAN los objetos?"]
    GOF --> E["<b>Estructurales</b> (7)<br/>¿Cómo se COMPONEN clases y objetos?"]
    GOF --> B["<b>De comportamiento</b> (11)<br/>¿Cómo INTERACTÚAN y se reparten responsabilidades?"]
    C --> C1["Singleton · Factory Method · Abstract Factory<br/>Builder · Prototype"]
    E --> E1["Adapter · Bridge · Composite · Decorator<br/>Facade · Flyweight · Proxy"]
    B --> B1["Chain of Responsibility · Command · Interpreter<br/>Iterator · Mediator · Memento · Observer<br/>State · Strategy · Template Method · Visitor"]
```

### 5.1 Patrones creacionales

| Patrón | Problema que resuelve | Ejemplo |
|---|---|---|
| **Singleton** | Garantizar que una clase tenga **una única instancia** y un punto de acceso global | La configuración de la aplicación, el registro (*logger*), un *pool* de conexiones |
| **Factory Method** | Delegar en las **subclases** la decisión de **qué clase concreta** crear | `crearDocumento()` devuelve un PDF o un ODT según el caso |
| **Abstract Factory** | Crear **familias** de objetos relacionados sin especificar sus clases concretas | Una fábrica de componentes de interfaz «tema claro» y otra «tema oscuro» |
| **Builder** | Construir **paso a paso** objetos **complejos** con muchos parámetros opcionales | `new Solicitud.Builder().nif("…").tipo("…").urgente(true).build()` |
| **Prototype** | Crear objetos **clonando** un prototipo | Copiar una plantilla de expediente |

```java
// Singleton (versión sencilla y segura con hilos)
public final class Configuracion {
    private static final Configuracion INSTANCIA = new Configuracion();
    private Configuracion() { }                       // constructor PRIVADO
    public static Configuracion getInstancia() { return INSTANCIA; }
}
```

### 5.2 Patrones estructurales

| Patrón | Problema que resuelve | Ejemplo |
|---|---|---|
| **Adapter** | Hacer **compatibles** interfaces incompatibles (un «enchufe adaptador») | Adaptar el servicio de un sistema antiguo a la interfaz que espera el nuevo |
| **Bridge** | Separar la **abstracción** de su **implementación** para que varíen por separado | Formas × motores de dibujo |
| **Composite** | Tratar igual a objetos **individuales y compuestos** (estructuras en **árbol**) | Carpetas que contienen ficheros y otras carpetas |
| **Decorator** | Añadir **responsabilidades dinámicamente** a un objeto, envolviéndolo | `new BufferedReader(new FileReader(f))` en Java |
| **Facade** (fachada) | Ofrecer una **interfaz simplificada** a un subsistema complejo | Un servicio `TramitarSolicitud()` que coordina registro, firma y notificación |
| **Flyweight** | **Compartir** objetos para ahorrar memoria cuando hay muchísimos iguales | Los caracteres de un editor de texto |
| **Proxy** | Un **sustituto** que controla el acceso a otro objeto (carga diferida, seguridad, remoto, caché) | Un proxy que comprueba permisos antes de acceder a un servicio |

### 5.3 Patrones de comportamiento

| Patrón | Problema que resuelve | Ejemplo |
|---|---|---|
| **Observer** (publicar/suscribir) | Cuando un objeto cambia, **notificar automáticamente** a todos sus dependientes | Los *listeners* de eventos de una interfaz; avisar a los interesados cuando cambia el estado de un expediente |
| **Strategy** | Definir una **familia de algoritmos intercambiables** en tiempo de ejecución | Distintas formas de calcular una tasa o de ordenar |
| **Command** | Encapsular una **petición como un objeto** (permite deshacer, colas, registro) | Botones de una barra de herramientas; *undo/redo* |
| **Iterator** | **Recorrer** una colección sin exponer su estructura interna | `Iterator` de Java, el `for-each` |
| **State** | Cambiar el **comportamiento** de un objeto según su **estado interno** | Un expediente que se comporta distinto si está iniciado, en trámite o resuelto |
| **Template Method** | Definir el **esqueleto de un algoritmo** en la superclase y dejar que las subclases redefinan algunos pasos | Un proceso de tramitación con pasos comunes y pasos específicos |
| **Chain of Responsibility** | Pasar una petición por una **cadena de manejadores** hasta que uno la atienda | Filtros de una petición web; niveles de aprobación de un gasto |
| **Mediator** | Centralizar la comunicación entre objetos para reducir el acoplamiento | Una torre de control |
| **Memento** | Guardar y **restaurar el estado** de un objeto sin violar la encapsulación | Guardar borradores |
| **Visitor** | Añadir operaciones a una estructura sin modificar sus clases | Exportar un árbol de documentos a varios formatos |
| **Interpreter** | Evaluar sentencias de un **lenguaje** | Evaluar expresiones o reglas |

### 5.4 Otros patrones importantes

* **MVC (Modelo-Vista-Controlador):** patrón **arquitectónico** que separa los **datos y la lógica** (Modelo), la **presentación** (Vista) y la **gestión de la interacción** (Controlador). Variantes: **MVP**, **MVVM** (Angular, .NET WPF). Lo verás en el tema 6.
* **DAO (*Data Access Object*) / Repository:** aísla el acceso a datos de la lógica de negocio.
* **DTO (*Data Transfer Object*):** objeto simple para transportar datos entre capas.
* **Inyección de dependencias / IoC.**
* **Antipatrones:** soluciones habituales pero **malas**: el **objeto dios** (*God object*, una clase que lo hace todo), el **código espagueti**, el *copy-paste*, el **martillo de oro** (usar siempre la misma tecnología para todo).

> [!TIP]
> **Reglas mnemotécnicas para el examen:**
> * ¿Una sola instancia? → **Singleton**. ¿Construir paso a paso? → **Builder**. ¿Clonar? → **Prototype**.
> * ¿Hacer compatible? → **Adapter**. ¿Simplificar un subsistema? → **Facade**. ¿Añadir funciones envolviendo? → **Decorator**. ¿Árbol parte-todo? → **Composite**. ¿Controlar el acceso? → **Proxy**.
> * ¿Notificar cambios? → **Observer**. ¿Algoritmos intercambiables? → **Strategy**. ¿Deshacer? → **Command** (o **Memento**). ¿Comportamiento según el estado? → **State**.

## 6. UML: el lenguaje unificado de modelado

**UML** (*Unified Modeling Language*) es un lenguaje **gráfico** para **especificar, visualizar, construir y documentar** sistemas software. **No es una metodología** (no dice qué pasos seguir), sino una **notación**.

* Lo crearon **«los tres amigos»**: **Grady Booch, James Rumbaugh e Ivar Jacobson** (Rational Software), a mediados de los 90.
* Lo mantiene el **OMG** (*Object Management Group*) y es norma **ISO/IEC 19501** (versión 1.4) y **ISO/IEC 19505** (versión 2.4.1). La versión actual es **UML 2.5.1** (2017).
* **UML 2.x define 14 tipos de diagramas**: **7 estructurales** y **7 de comportamiento** (de los cuales 4 son de **interacción**).

```mermaid
flowchart TB
    UML["Diagramas UML 2.5 (14)"] --> EST["<b>Estructurales</b> (estática)"]
    UML --> COM["<b>De comportamiento</b> (dinámica)"]
    EST --> E1["Clases · Objetos · Componentes · Despliegue<br/>Paquetes · Estructura compuesta · Perfiles"]
    COM --> C1["Casos de uso · Actividad · Máquina de estados"]
    COM --> INT["<b>De interacción</b>"]
    INT --> I1["Secuencia · Comunicación (antes colaboración)<br/>Tiempos · Visión global de la interacción"]
```

| Diagrama | Para qué sirve | Elementos clave |
|---|---|---|
| **Clases** | **Estructura estática**: clases, atributos, métodos y relaciones. **El más usado.** | Cajas con 3 compartimentos (nombre, atributos, operaciones) |
| **Objetos** | Una «foto» de las instancias en un momento dado | Nombres subrayados `e1 : Expediente` |
| **Componentes** | Organización del software en **componentes** y sus interfaces | Componentes, interfaces provistas (círculo) y requeridas (semicírculo) |
| **Despliegue** | **Hardware** (nodos) y qué artefactos se ejecutan en cada uno | Nodos (cubos 3D), artefactos |
| **Paquetes** | Organización del modelo en **paquetes** y sus dependencias | Carpetas |
| **Casos de uso** | **Funcionalidad** del sistema vista **desde fuera** por sus usuarios (**requisitos funcionales**) | **Actores** (muñecos), casos de uso (óvalos), límite del sistema, relaciones `<<include>>` y `<<extend>>` |
| **Actividad** | **Flujo de trabajo** o de un proceso (parecido a un diagrama de flujo), con paralelismo | Acciones, decisiones (rombos), barras de *fork/join*, **calles** (*swimlanes*) |
| **Máquina de estados** | **Estados** por los que pasa un objeto y las **transiciones** entre ellos | Estados, transiciones (evento [guarda] / acción), estado inicial ● y final ◉ |
| **Secuencia** | **Mensajes** entre objetos ordenados **en el tiempo** | **Líneas de vida** verticales, mensajes horizontales, barras de activación, fragmentos (`alt`, `loop`, `opt`) |
| **Comunicación** | Los mismos mensajes, destacando los **enlaces** entre objetos (mensajes numerados) | |
| **Tiempos** | Cambios de estado en función del **tiempo** (sistemas de tiempo real) | |

### 6.1 Casos de uso

```mermaid
flowchart LR
    C(("👤 Ciudadano")) --- U1(["Solicitar cita previa"])
    C --- U2(["Consultar el estado"])
    U1 -. "&lt;&lt;include&gt;&gt;" .-> U3(["Autenticarse con Cl@ve"])
    U2 -. "&lt;&lt;include&gt;&gt;" .-> U3
    U4(["Recibir aviso por SMS"]) -. "&lt;&lt;extend&gt;&gt;" .-> U1
    F(("👤 Funcionario")) --- U5(["Gestionar agenda"])
```

| Relación | Significado | Dirección de la flecha |
|---|---|---|
| **`<<include>>`** (inclusión) | El caso base **siempre** ejecuta el incluido (comportamiento **obligatorio** y común a varios casos) | Del caso **base** al **incluido** |
| **`<<extend>>`** (extensión) | El caso que extiende añade comportamiento **opcional** o condicional al base, en un **punto de extensión** | Del caso que **extiende** al **base** |
| **Generalización** | Entre actores o entre casos de uso (herencia) | Triángulo hacia el general |

> [!WARNING]
> **Trampa clásica:** en `<<include>>` la flecha va **del base al incluido**; en `<<extend>>` va **del que extiende hacia el base**. Y un **actor** es un **rol** (no una persona concreta), que puede ser también **otro sistema** (por ejemplo, la plataforma Cl@ve).

### 6.2 Secuencia

```mermaid
sequenceDiagram
    actor Ciudadano
    participant Web as :PortalWeb
    participant S as :ServicioCitas
    participant BD as :BaseDatos
    Ciudadano->>Web: elegirHueco(fecha)
    Web->>S: reservar(nif, fecha)
    S->>BD: comprobarDisponibilidad(fecha)
    BD-->>S: libre
    alt hueco libre
        S->>BD: insertarCita(nif, fecha)
        S-->>Web: justificante
        Web-->>Ciudadano: muestra justificante
    else ocupado
        S-->>Web: error "hueco ocupado"
    end
```

* Flecha continua con punta rellena = mensaje **síncrono** (espera la respuesta).
* Flecha con punta abierta = mensaje **asíncrono**.
* Flecha **discontinua** = **respuesta** (retorno).
* Fragmentos combinados: **`alt`** (alternativa, si/si no), **`opt`** (opcional), **`loop`** (bucle), **`par`** (paralelo).

### 6.3 Máquina de estados

```mermaid
stateDiagram-v2
    [*] --> Iniciado : presentar solicitud
    Iniciado --> Subsanacion : faltan documentos
    Subsanacion --> Iniciado : aporta documentos
    Subsanacion --> Archivado : plazo vencido (10 días)
    Iniciado --> EnTramite : admitir
    EnTramite --> Resuelto : dictar resolución
    Resuelto --> [*]
    Archivado --> [*]
```

## 7. Lenguajes orientados a objetos

| Lenguaje | Características OO |
|---|---|
| **Simula 67** | El **primer lenguaje con clases y objetos** (Noruega, 1967) |
| **Smalltalk** | OO **«puro»**: todo es un objeto. Popularizó la POO (Xerox PARC, años 70) |
| **C++** | Añade clases a C. Herencia **múltiple**, sin recolector de basura (gestión manual de la memoria) |
| **Java** | Herencia simple de clases + múltiples interfaces, recolector de basura, todo dentro de clases (los primitivos no son objetos) |
| **C#** | Muy parecido a Java. Propiedades, `struct`, LINQ, herencia simple |
| **Python** | Herencia múltiple, tipado dinámico, «todo es un objeto». Sin modificadores de acceso reales (convención `_privado`) |
| **JavaScript** | Basado en **prototipos** (no en clases; `class` desde ES6 es «azúcar sintáctico») |
| **Kotlin**, **Swift**, **Ruby**, **PHP 5+** | OO modernos |

## 8. Resumen para repasar

* **Clase** = plantilla; **objeto** = instancia (estado, comportamiento, identidad). `static` = de clase (compartido).
* **Pilares:** abstracción, **encapsulación** (`private` + getters), **herencia** («es un»), **polimorfismo**.
* **UML visibilidad:** `-` private, `#` protected, `~` package, `+` public.
* **Java/C#: herencia simple** de clases, **varias interfaces**. **C++ y Python: múltiple**.
* **Clase abstracta:** no se instancia. **Interfaz:** contrato; varias por clase.
* **Sobrescritura** (misma firma, subclase, ejecución) / **sobrecarga** (distintos parámetros, compilación; **no vale cambiar solo el retorno**).
* **Agregación ◇** (partes independientes) / **composición ◆** (las partes mueren con el todo) / herencia △ / realización (discontinua △) / dependencia (flecha discontinua).
* **Bajo acoplamiento, alta cohesión. SOLID** (SRP, OCP, Liskov, ISP, DIP). Inyección de dependencias.
* **GoF (1994): 23 patrones = 5 creacionales + 7 estructurales + 11 de comportamiento.**
* **UML** (Booch, Rumbaugh, Jacobson; OMG; UML 2.5.1): **14 diagramas**, 7 estructurales + 7 de comportamiento. **include** obligatorio (base → incluido); **extend** opcional (extensión → base).

## 🧪 Test de autoevaluación

**1.** ¿Qué pilar de la POO consiste en ocultar el estado interno de un objeto y permitir el acceso solo mediante sus métodos?
- a) Herencia
- b) Polimorfismo
- c) Encapsulación
- d) Abstracción

<details><summary>Solución</summary>

**Correcta: c)** La encapsulación (u ocultación de información) protege los atributos, normalmente declarándolos private y exponiendo métodos de acceso.

</details>

**2.** En Java, un atributo declarado `protected` es accesible desde:
- a) Solo la propia clase
- b) La propia clase, las clases del mismo paquete y las subclases
- c) Solo las subclases
- d) Cualquier clase

<details><summary>Solución</summary>

**Correcta: b)** protected da acceso a la propia clase, al mismo paquete y a las subclases aunque estén en otro paquete.

</details>

**3.** ¿Qué afirmación sobre la herencia en Java es correcta?
- a) Una clase puede heredar de varias clases
- b) Una clase puede heredar de una sola clase, pero implementar varias interfaces
- c) Una interfaz no puede tener métodos con implementación en ninguna versión
- d) Las clases abstractas se pueden instanciar

<details><summary>Solución</summary>

**Correcta: b)** Java admite herencia simple de clases e implementación de múltiples interfaces. Desde Java 8, las interfaces pueden tener métodos default.

</details>

**4.** Dos métodos de una misma clase con el mismo nombre y distinta lista de parámetros son un ejemplo de:
- a) Sobrescritura
- b) Sobrecarga
- c) Herencia múltiple
- d) Encapsulación

<details><summary>Solución</summary>

**Correcta: b)** La sobrecarga (overloading) se resuelve en compilación según los parámetros. La sobrescritura (overriding) redefine en una subclase un método heredado con la misma firma.

</details>

**5.** ¿Qué tipo de relación UML representa que las líneas de una factura no pueden existir sin la factura?
- a) Asociación
- b) Agregación
- c) Composición
- d) Dependencia

<details><summary>Solución</summary>

**Correcta: c)** La composición (rombo relleno) indica que las partes comparten el ciclo de vida del todo.

</details>

**6.** En un diagrama de clases UML, el símbolo `#` delante de un atributo indica visibilidad:
- a) Pública
- b) Privada
- c) Protegida
- d) De paquete

<details><summary>Solución</summary>

**Correcta: c)** `+` público, `-` privado, `#` protegido y `~` de paquete.

</details>

**7.** ¿Qué combinación se considera característica de un buen diseño?
- a) Alto acoplamiento y alta cohesión
- b) Bajo acoplamiento y alta cohesión
- c) Alto acoplamiento y baja cohesión
- d) Bajo acoplamiento y baja cohesión

<details><summary>Solución</summary>

**Correcta: b)** Los módulos deben depender poco unos de otros (bajo acoplamiento) y cada uno debe centrarse en una sola responsabilidad (alta cohesión).

</details>

**8.** El principio SOLID que dice que una entidad software debe estar abierta a la extensión pero cerrada a la modificación es:
- a) Responsabilidad única
- b) Abierto/cerrado
- c) Sustitución de Liskov
- d) Inversión de dependencias

<details><summary>Solución</summary>

**Correcta: b)** Es la «O» de SOLID: se debe poder añadir comportamiento sin modificar el código existente.

</details>

**9.** ¿Cuántos patrones de diseño describe el libro de la «Banda de los Cuatro» (GoF)?
- a) 12
- b) 23
- c) 32
- d) 14

<details><summary>Solución</summary>

**Correcta: b)** 23 patrones: 5 creacionales, 7 estructurales y 11 de comportamiento.

</details>

**10.** ¿Qué patrón garantiza que una clase tenga una única instancia y proporciona un punto de acceso global a ella?
- a) Factory Method
- b) Prototype
- c) Singleton
- d) Facade

<details><summary>Solución</summary>

**Correcta: c)** Singleton, que normalmente se implementa con un constructor privado y un método estático que devuelve la instancia.

</details>

**11.** Un sistema antiguo ofrece un servicio con una interfaz incompatible con la que espera la nueva aplicación. ¿Qué patrón resuelve el problema?
- a) Adapter
- b) Observer
- c) Builder
- d) Singleton

<details><summary>Solución</summary>

**Correcta: a)** Adapter convierte la interfaz de una clase en otra que el cliente espera.

</details>

**12.** ¿Qué patrón de comportamiento permite que, cuando un objeto cambia de estado, se notifique automáticamente a todos sus dependientes?
- a) Strategy
- b) Observer
- c) Command
- d) Composite

<details><summary>Solución</summary>

**Correcta: b)** Observer (publicar/suscribir) define una dependencia uno a muchos con notificación automática.

</details>

**13.** El patrón Decorator pertenece a la categoría de patrones:
- a) Creacionales
- b) Estructurales
- c) De comportamiento
- d) Arquitectónicos

<details><summary>Solución</summary>

**Correcta: b)** Decorator es estructural: añade responsabilidades a un objeto de forma dinámica envolviéndolo.

</details>

**14.** ¿Cuántos tipos de diagramas define UML 2.5?
- a) 9
- b) 12
- c) 14
- d) 21

<details><summary>Solución</summary>

**Correcta: c)** 14 diagramas: 7 estructurales y 7 de comportamiento (4 de ellos de interacción). UML 1.x tenía 9.

</details>

**15.** ¿Cuál de los siguientes diagramas UML es de comportamiento?
- a) Diagrama de clases
- b) Diagrama de despliegue
- c) Diagrama de componentes
- d) Diagrama de secuencia

<details><summary>Solución</summary>

**Correcta: d)** El de secuencia es un diagrama de interacción (comportamiento). Los otros tres son estructurales.

</details>

**16.** En un diagrama de casos de uso, el caso «Solicitar cita» siempre requiere ejecutar «Autenticarse». ¿Qué relación los une?
- a) <<extend>>, de «Autenticarse» a «Solicitar cita»
- b) <<include>>, de «Solicitar cita» a «Autenticarse»
- c) Generalización
- d) Asociación con un actor

<details><summary>Solución</summary>

**Correcta: b)** Es un comportamiento obligatorio, así que se usa include, con la flecha del caso base al incluido.

</details>

**17.** ¿Quiénes son los creadores de UML, conocidos como «los tres amigos»?
- a) Gamma, Helm y Johnson
- b) Booch, Rumbaugh y Jacobson
- c) Codd, Chen y Date
- d) Beck, Fowler y Martin

<details><summary>Solución</summary>

**Correcta: b)** Grady Booch, James Rumbaugh e Ivar Jacobson unificaron sus métodos en UML. Gamma, Helm, Johnson y Vlissides son la Banda de los Cuatro.

</details>

**18.** ¿Qué diagrama UML es el más adecuado para representar los estados por los que pasa un expediente y los eventos que provocan los cambios?
- a) Diagrama de clases
- b) Diagrama de máquina de estados
- c) Diagrama de despliegue
- d) Diagrama de paquetes

<details><summary>Solución</summary>

**Correcta: b)** El diagrama de máquina de estados representa estados y transiciones (evento [guarda] / acción).

</details>
