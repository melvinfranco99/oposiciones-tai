# Tema 9. Metodologías de desarrollo, pruebas, integración continua y control de versiones

> **Programa oficial (resumen):** Herramientas para el control de versiones. Plataformas colaborativas. Metodologías de desarrollo de sistemas (Métrica, ágiles). Calidad y pruebas del software. Integración y despliegue continuos (DevOps).

## Mapa del tema

```mermaid
mindmap
  root((Tema 9))
    Ciclo de vida
      Cascada
      Modelo en V
      Prototipos
      Espiral
      Incremental e iterativo
    Métrica v3
      Procesos PSI EVS ASI DSI CSI IAS MSI
      Interfaces
    Ágiles
      Manifiesto
      Scrum
      Kanban
      XP
      Lean
    Calidad y pruebas
      Niveles
      Caja blanca y negra
      TDD y BDD
      Métricas
    DevOps
      CI CD
      Pipelines
      Infraestructura como código
    Control de versiones
      Git
      Ramas y flujos
      GitHub GitLab
      Plataformas colaborativas
```

## 1. Ciclo de vida del software

El **ciclo de vida** es el conjunto de **fases** por las que pasa un sistema desde que se concibe hasta que se retira. La norma de referencia es la **ISO/IEC/IEEE 12207** (procesos del ciclo de vida del software).

**Fases genéricas:** análisis de requisitos → diseño → codificación (implementación) → pruebas → implantación (despliegue) → **mantenimiento**.

### 1.1 Modelos de ciclo de vida

| Modelo | Descripción | Ventajas | Inconvenientes | Cuándo usarlo |
|---|---|---|---|---|
| **Cascada** (*waterfall*, Royce, 1970) | Fases **secuenciales**: no se empieza una hasta acabar la anterior | Sencillo, muy documentado, fácil de planificar | **Rígido**; el cliente no ve nada hasta el final; los errores de requisitos se descubren tarde (y son caros) | Requisitos **muy estables y claros** |
| **Modelo en V** | Cascada en la que **cada fase de desarrollo tiene su fase de pruebas** asociada | Planifica las pruebas desde el principio | Igual de rígido | Sistemas críticos |
| **Prototipos** | Se construye un **prototipo** rápido para **descubrir los requisitos** con el usuario | Aclara requisitos difusos | El prototipo puede acabar en producción sin calidad | Requisitos **poco claros** |
| **Espiral** (**Boehm**, 1986) | Ciclos que repiten: **planificación, análisis de riesgos, ingeniería, evaluación** | **Gestión explícita del riesgo** | Complejo; requiere expertos en riesgos | Proyectos **grandes y arriesgados** |
| **Incremental** | Se entrega el sistema **por partes** (incrementos) funcionales | Entregas tempranas de valor | Requiere una buena arquitectura inicial | |
| **Iterativo** | Se repiten ciclos que **refinan** el producto | Mejora continua | | |
| **RUP** (*Rational Unified Process*) | Iterativo e incremental, guiado por **casos de uso**, centrado en la **arquitectura**. **4 fases:** **Inicio, Elaboración, Construcción y Transición** | Muy completo, usa UML | Pesado | |
| **Ágiles** | Iterativos e incrementales, con **entregas frecuentes** y colaboración con el cliente | Adaptación al cambio | Requiere implicación del cliente | Requisitos **cambiantes** |

```mermaid
flowchart LR
    subgraph V["Modelo en V"]
      direction TB
      R1["Requisitos"] -.-> A1["Pruebas de aceptación"]
      R2["Diseño del sistema"] -.-> A2["Pruebas de sistema"]
      R3["Diseño de la arquitectura"] -.-> A3["Pruebas de integración"]
      R4["Diseño de módulos"] -.-> A4["Pruebas unitarias"]
      R1 --> R2 --> R3 --> R4 --> C["Codificación"] --> A4 --> A3 --> A2 --> A1
    end
```

> [!TIP]
> **El coste de corregir un error crece cuanto más tarde se detecta:** un fallo en los requisitos que se descubre en producción puede costar **decenas o cientos de veces** más que si se hubiera detectado en el análisis. Por eso se insiste en las revisiones tempranas y en el ***shift-left*** (llevar las pruebas y la seguridad al principio).

### 1.2 Tipos de mantenimiento (ISO/IEC 14764)

| Tipo | Motivo | Ejemplo |
|---|---|---|
| **Correctivo** | **Corregir errores** | Un cálculo de plazos falla en años bisiestos |
| **Adaptativo** | **Adaptarse a cambios del entorno** (sistema operativo, ley, hardware) | Adaptar la aplicación a una nueva ley o a una nueva versión de Java |
| **Perfectivo** | **Mejorar** o añadir funciones a petición del usuario | Añadir un informe nuevo |
| **Preventivo** | Mejorar la **mantenibilidad** futura (refactorización, documentación) | Reestructurar código complejo |

> [!NOTE]
> El **mantenimiento** es la fase que **más esfuerzo y coste** consume en la vida de un sistema (se estima en más del **60 %** del total).

## 2. Métrica versión 3

**Métrica v3** es la **metodología de planificación, desarrollo y mantenimiento de sistemas de información** promovida por el antiguo **Consejo Superior de Informática** (hoy Consejo Superior de Administración Electrónica) del **Ministerio de Administraciones Públicas** (versión 3 publicada en **2001**). Se basa en la norma **ISO/IEC 12207**, cubre tanto el desarrollo **estructurado** como el **orientado a objetos** y tiene una estructura de **procesos → actividades → tareas**.

> [!NOTE]
> Métrica v3 ya no se actualiza y hoy conviven con ella metodologías ágiles, pero **sigue preguntándose en el examen** y aparece en muchos pliegos de contratación de la Administración.

```mermaid
flowchart LR
    PSI["<b>PSI</b><br/>Planificación de<br/>Sistemas de Información"] --> EVS["<b>EVS</b><br/>Estudio de Viabilidad<br/>del Sistema"]
    subgraph DES["DESARROLLO"]
      EVS --> ASI["<b>ASI</b><br/>Análisis del<br/>Sistema de Información"] --> DSI["<b>DSI</b><br/>Diseño del<br/>Sistema de Información"] --> CSI["<b>CSI</b><br/>Construcción del<br/>Sistema de Información"] --> IAS["<b>IAS</b><br/>Implantación y<br/>Aceptación del Sistema"]
    end
    IAS --> MSI["<b>MSI</b><br/>Mantenimiento de<br/>Sistemas de Información"]
```

**Procesos principales:**

| Proceso | Qué se hace | Productos clave |
|---|---|---|
| **PSI** – Planificación de Sistemas de Información | Marco estratégico: qué sistemas necesita la organización, alineados con sus objetivos | **Plan de sistemas de información**, arquitectura de información |
| **EVS** – Estudio de Viabilidad del Sistema | Analizar las necesidades y proponer una **solución viable** (técnica, económica, legal, operativa) | **Alternativas de solución** y la elegida |
| **ASI** – Análisis del Sistema de Información | **Especificación detallada de requisitos**. **Modelo lógico** | **Catálogo de requisitos**, **casos de uso**, **modelo de datos lógico normalizado**, **DFD**, **especificación de interfaz de usuario**, **plan de pruebas** |
| **DSI** – Diseño del Sistema de Información | **Arquitectura** y diseño detallado (cómo se construye) | **Arquitectura** del sistema, **modelo físico de datos**, diseño de componentes, especificaciones de construcción, **plan de migración** y carga inicial |
| **CSI** – Construcción del Sistema de Información | **Codificar** y **probar** | Código, **pruebas unitarias, de integración y de sistema**, manuales de usuario, formación |
| **IAS** – Implantación y Aceptación del Sistema | **Entregar y aceptar** el sistema, ponerlo en producción | **Pruebas de implantación y de aceptación**, formación, **paso a producción** |
| **MSI** – Mantenimiento de Sistemas de Información | Obtener nuevas versiones a partir de **peticiones de mantenimiento** | Peticiones de cambio, análisis de impacto |

**Interfaces** (procesos de apoyo que se aplican a lo largo de todo el ciclo):

| Interfaz | Función |
|---|---|
| **GP** – **Gestión de Proyectos** | Planificación, seguimiento y control del proyecto |
| **SEG** – **Seguridad** | Seguridad del sistema y del propio proceso de desarrollo |
| **CAL** – **Aseguramiento de la Calidad** | Revisiones, auditorías, verificar que se cumplen los estándares |
| **GC** – **Gestión de la Configuración** | Control de versiones y cambios de todos los productos |

**Técnicas de Métrica v3:** de **desarrollo** (casos de uso, **diagramas de flujo de datos**, **modelo entidad/relación**, normalización, diagramas de clases y de interacción, historia de vida de las entidades, **análisis coste/beneficio**…) y de **gestión** (**PERT**, **Gantt**, estimación por **puntos de función**…). **Prácticas:** sesiones **JAD** (*Joint Application Design*: talleres de trabajo con los usuarios), **JRP** (*Joint Requirements Planning*), revisiones formales, prototipado, catalogación…

### 2.1 Planificación y estimación

| Técnica | Para qué |
|---|---|
| **Diagrama de Gantt** | Barras horizontales con la **duración** de cada tarea en el calendario |
| **PERT / CPM** | Red de tareas con sus **dependencias**; calcula el **camino crítico** (la secuencia más larga, que fija la duración mínima del proyecto: **si se retrasa una tarea crítica, se retrasa el proyecto**). PERT usa tres estimaciones: $t_e = \frac{t_o + 4t_m + t_p}{6}$ |
| **Puntos de función** (Albrecht) | Medir el **tamaño funcional** del software (entradas, salidas, consultas, ficheros lógicos internos e interfaces externas), independiente del lenguaje |
| **COCOMO** (Boehm) | Estimar el **esfuerzo** a partir del tamaño (líneas de código) |
| **Estructura de desglose del trabajo (EDT/WBS)** | Descomponer el proyecto en entregables y paquetes de trabajo |

**Ejemplo de PERT:** si una tarea tiene una estimación optimista de 2 días, una más probable de 4 y una pesimista de 12: $t_e = (2 + 4 \cdot 4 + 12)/6 = 30/6 = $ **5 días**.

```mermaid
gantt
    title Proyecto "Cita previa" (ejemplo de Gantt)
    dateFormat  YYYY-MM-DD
    section Análisis
    Requisitos (ASI)        :a1, 2026-01-12, 15d
    section Diseño
    Arquitectura (DSI)      :a2, after a1, 10d
    section Construcción
    Back-end                :a3, after a2, 25d
    Front-end               :a4, after a2, 20d
    section Pruebas e implantación
    Pruebas de sistema      :a5, after a3, 10d
    Aceptación (IAS)        :a6, after a5, 5d
```

## 3. Metodologías ágiles

### 3.1 El Manifiesto Ágil (2001)

Lo firmaron **17 desarrolladores** en **Snowbird (Utah, EE. UU.)** en **febrero de 2001**. Valora:

| Más… | …que |
|---|---|
| **Individuos e interacciones** | procesos y herramientas |
| **Software funcionando** | documentación exhaustiva |
| **Colaboración con el cliente** | negociación contractual |
| **Respuesta ante el cambio** | seguir un plan |

> [!IMPORTANT]
> El manifiesto aclara que, **aunque se valoran los elementos de la derecha, se valoran más los de la izquierda**. **No dice que la documentación o los planes no sirvan.** Es una trampa frecuente en los test.

El manifiesto se completa con **12 principios**, por ejemplo: satisfacer al cliente con **entregas tempranas y continuas** de software valioso; **aceptar los cambios** de requisitos, incluso en etapas tardías; entregar software funcional **frecuentemente** (de dos semanas a dos meses); negocio y desarrolladores trabajan **juntos a diario**; la **conversación cara a cara** es el método más eficiente; el **software funcionando** es la medida principal del progreso; ritmo **sostenible**; **simplicidad**; **equipos autoorganizados**; **reflexión periódica** para mejorar.

### 3.2 Scrum

**Scrum** es un **marco de trabajo** (*framework*) ágil para desarrollar productos complejos, definido por **Ken Schwaber y Jeff Sutherland** en la **Guía de Scrum** (última versión, **2020**). Se basa en el **empirismo** (**transparencia, inspección y adaptación**) y en el pensamiento *lean*.

```mermaid
flowchart LR
    PB["📋 <b>Product Backlog</b><br/>(lista priorizada<br/>de todo lo que<br/>necesita el producto)"] --> SP["<b>Sprint Planning</b><br/>¿qué y cómo?<br/>(objetivo del sprint)"]
    SP --> SB["📝 <b>Sprint Backlog</b>"]
    SB --> S["🔄 <b>SPRINT</b><br/>(≤ 1 mes, normalmente 2-4 semanas)<br/>con <b>Daily Scrum</b><br/>de 15 minutos cada día"]
    S --> INC["📦 <b>Incremento</b><br/>(cumple la<br/>Definición de Terminado)"]
    INC --> SR["<b>Sprint Review</b><br/>(inspeccionar el producto<br/>con los interesados)"]
    SR --> RE["<b>Sprint Retrospective</b><br/>(mejorar el proceso<br/>del equipo)"]
    RE -.-> SP
```

**Los 3 roles (responsabilidades) del equipo Scrum** (equipo de **10 personas o menos**):

| Rol | Responsabilidad |
|---|---|
| **Product Owner** (dueño del producto) | **Maximizar el valor** del producto. **Gestiona y prioriza el Product Backlog.** Es **una persona**, no un comité. |
| **Scrum Master** | **Líder al servicio** del equipo (*servant leader*). Vela por que se entienda y aplique Scrum, **elimina impedimentos** y facilita los eventos. **No es un jefe de proyecto.** |
| **Developers** (desarrolladores) | Las personas que **construyen el incremento** en cada sprint. Equipo **multifuncional** y **autogestionado**: deciden **cómo** hacer el trabajo. |

**Los 5 eventos:**

| Evento | Duración máxima (sprint de 1 mes) | Propósito |
|---|---|---|
| **Sprint** | **1 mes como máximo** (duración fija) | Contenedor de todos los demás eventos; produce un incremento |
| **Sprint Planning** | **8 horas** | Definir **por qué** es valioso el sprint (**objetivo del sprint**), **qué** se hará y **cómo** |
| **Daily Scrum** | **15 minutos**, cada día, **mismo lugar y hora** | Los Developers revisan el progreso hacia el objetivo y adaptan el plan |
| **Sprint Review** | **4 horas** | Inspeccionar el **resultado** (el incremento) con los **interesados** y adaptar el Product Backlog |
| **Sprint Retrospective** | **3 horas** | Inspeccionar **cómo fue el sprint** (personas, procesos, herramientas) y planificar **mejoras** |

**Los 3 artefactos y sus compromisos:**

| Artefacto | Compromiso | Descripción |
|---|---|---|
| **Product Backlog** | **Objetivo del producto** (*Product Goal*) | Lista **ordenada** y emergente de todo lo necesario (normalmente **historias de usuario**) |
| **Sprint Backlog** | **Objetivo del sprint** (*Sprint Goal*) | Los elementos elegidos para el sprint + el plan para entregarlos |
| **Incremento** | **Definición de Terminado** (*Definition of Done*) | Paso concreto hacia el objetivo del producto, **utilizable** |

**Otras prácticas habituales (no forman parte de la Guía de Scrum):**

* **Historias de usuario:** «**Como** ciudadano, **quiero** recibir un recordatorio de mi cita **para** no olvidarla». Criterios **INVEST**: Independiente, Negociable, Valiosa, Estimable, Pequeña (*Small*), Comprobable (*Testable*). Con **criterios de aceptación**.
* **Estimación** en **puntos de historia** con ***Planning Poker*** (sucesión de Fibonacci: 1, 2, 3, 5, 8, 13…).
* **Velocidad:** puntos completados por sprint.
* **Gráfico de trabajo pendiente (*burndown chart*):** trabajo restante frente al tiempo.

```mermaid
xychart-beta
    title "Burndown de un sprint de 10 días"
    x-axis [D0, D1, D2, D3, D4, D5, D6, D7, D8, D9, D10]
    y-axis "Puntos pendientes" 0 --> 45
    line [40, 40, 36, 33, 33, 27, 22, 18, 12, 6, 0]
    line [40, 36, 32, 28, 24, 20, 16, 12, 8, 4, 0]
```

### 3.3 Kanban

**Kanban** (del japonés «tarjeta visual»; viene del sistema de producción de **Toyota**) es un método para **gestionar el flujo** de trabajo.

| Práctica | Descripción |
|---|---|
| **Visualizar el flujo** | **Tablero** con columnas (Pendiente → En curso → En pruebas → Hecho) y **tarjetas** |
| **Limitar el trabajo en curso (WIP)** | Número **máximo** de tarjetas por columna. Si una columna está llena, no se coge trabajo nuevo: se ayuda a terminar lo empezado («**deja de empezar, empieza a terminar**») |
| **Gestionar el flujo** | Medir el **tiempo de ciclo** (*cycle time*: desde que se empieza hasta que se termina) y el **tiempo de entrega** (*lead time*: desde que se pide hasta que se entrega) |
| **Políticas explícitas** | Reglas claras (cuándo pasa una tarjeta a la siguiente columna) |
| **Mejora continua** | Evolución gradual |

| | **Scrum** | **Kanban** |
|---|---|---|
| Cadencia | **Sprints** de duración fija | **Flujo continuo** |
| Roles | Product Owner, Scrum Master, Developers | **No prescribe roles** |
| Límite del trabajo | Lo que cabe en el sprint | **Límite WIP por columna** |
| Cambios | No durante el sprint (salvo que se ponga en riesgo el objetivo) | **En cualquier momento** |
| Métricas | **Velocidad**, *burndown* | ***Lead time*, *cycle time*, diagrama de flujo acumulado** |
| Ideal para | Desarrollo de producto | **Soporte, mantenimiento, operaciones** |

### 3.4 Otras metodologías ágiles

| Metodología | Ideas clave |
|---|---|
| **XP (eXtreme Programming)** (**Kent Beck**) | Prácticas técnicas: **programación en parejas**, **TDD**, **integración continua**, **refactorización**, entregas pequeñas, **diseño simple**, propiedad colectiva del código, ritmo sostenible, cliente in situ. Valores: comunicación, simplicidad, retroalimentación, coraje y respeto |
| **Lean** (desarrollo de software) | Viene de Toyota: **eliminar el desperdicio**, aprender, decidir lo más tarde posible, entregar rápido, respetar a las personas, optimizar el todo |
| **DSDM** | Ágil con énfasis en plazos y presupuesto fijos; priorización **MoSCoW** (*Must, Should, Could, Won't*) |
| **FDD** (*Feature Driven Development*) | Desarrollo por funcionalidades |
| **Crystal** | Familia de métodos según el tamaño y la criticidad del proyecto |
| **SAFe**, **LeSS**, Nexus | **Agilidad a gran escala** (muchos equipos) |

## 4. Calidad y pruebas del software

### 4.1 Calidad del software

* **ISO/IEC 25010** (familia **SQuaRE**, ISO/IEC 25000): modelo de calidad del producto software. Características (versión 2011): **adecuación funcional, eficiencia de desempeño, compatibilidad, usabilidad, fiabilidad, seguridad, mantenibilidad y portabilidad**. (La revisión de **2023** renombra la usabilidad como *capacidad de interacción* y añade la **protección** —*safety*—).
* **CMMI** (*Capability Maturity Model Integration*): **5 niveles de madurez** de los procesos de una organización: **1 Inicial**, **2 Gestionado**, **3 Definido**, **4 Gestionado cuantitativamente**, **5 En optimización**.
* **ISO 9001** (gestión de la calidad), **ISO/IEC 33000** (evaluación de procesos, antes SPICE/15504).
* **Verificación** («¿estamos construyendo **correctamente** el producto?», cumple la especificación) frente a **validación** («¿estamos construyendo **el producto correcto**?», satisface al usuario).

### 4.2 Conceptos de pruebas

| Término | Significado |
|---|---|
| **Error (equivocación)** | Acción **humana** que produce un resultado incorrecto |
| **Defecto (fallo en el código, *bug*)** | Imperfección en el código o en un documento, consecuencia del error |
| **Fallo (*failure*)** | **Manifestación** del defecto al ejecutar: el sistema no hace lo esperado |
| **Caso de prueba** | **Entradas**, **condiciones de ejecución** y **resultado esperado** |

> [!IMPORTANT]
> **Las pruebas demuestran la presencia de defectos, no su ausencia** (Dijkstra). Es el primero de los **7 principios de las pruebas** (ISTQB): las pruebas exhaustivas son imposibles, las pruebas tempranas ahorran tiempo y dinero, los defectos se agrupan (unos pocos módulos concentran la mayoría), la **paradoja del pesticida** (repetir las mismas pruebas deja de encontrar defectos nuevos), las pruebas dependen del contexto y la falacia de la ausencia de errores (un sistema sin errores puede no servir al usuario).

### 4.3 Niveles de prueba

| Nivel | Qué se prueba | Quién | Técnicas / herramientas |
|---|---|---|---|
| **Unitarias** | Cada **componente** (función, clase) **aislado** | Desarrolladores | **JUnit** (Java), **NUnit** / xUnit (.NET), pytest, Jest; **dobles de prueba** (*mocks*, *stubs*) con Mockito |
| **Integración** | Las **interfaces** y la interacción entre componentes | Desarrolladores / probadores | Estrategias **descendente** (*top-down*, con ***stubs***), **ascendente** (*bottom-up*, con ***drivers***), *big bang*, sándwich |
| **Sistema** | El **sistema completo** frente a los requisitos (funcionales y no funcionales) | Equipo de pruebas independiente | Entorno parecido a producción |
| **Aceptación** | Que el sistema **satisface al usuario** y puede entrar en producción | **Usuarios** / cliente | Pruebas **alfa** (en las instalaciones del desarrollador) y **beta** (en el entorno real de los usuarios), **UAT** |

> [!TIP]
> ***Stub* frente a *driver*:** en la integración **descendente** se prueban primero los módulos superiores y los **inferiores, que aún no existen, se sustituyen por *stubs*** (que **son llamados**). En la **ascendente** se prueban primero los inferiores y el **módulo que los llama se simula con un *driver*** (que **llama**).

### 4.4 Técnicas: caja blanca y caja negra

| | **Caja blanca (estructurales)** | **Caja negra (funcionales)** |
|---|---|---|
| Se basa en | La **estructura interna del código** | La **especificación**: entradas y salidas, sin ver el código |
| Técnicas | **Cobertura de sentencias**, **de decisiones (ramas)**, de condiciones, de caminos; **complejidad ciclomática** de McCabe | **Particiones de equivalencia**, **análisis de valores límite**, tablas de decisión, transición de estados, casos de uso |

**Complejidad ciclomática (McCabe):** número de **caminos independientes** de un programa = **número mínimo de casos de prueba** para cubrirlos.

$$V(G) = A - N + 2 \quad \text{(aristas − nodos + 2)} \qquad V(G) = P + 1 \quad \text{(P = decisiones simples)}$$

Ejemplo: una función con un `if` y un `while` tiene $V(G) = 2 + 1 = 3$. Un valor **mayor que 10** suele indicar código demasiado complejo.

**Ejemplo de particiones de equivalencia y valores límite.** Un campo «edad» acepta valores **de 18 a 65**:

| Clase | Rango | Valor representativo |
|---|---|---|
| Inválida (por debajo) | < 18 | 10 |
| **Válida** | 18-65 | 40 |
| Inválida (por encima) | > 65 | 80 |

**Valores límite** a probar: **17, 18, 19** y **64, 65, 66** (los errores se concentran en los bordes, por ejemplo al escribir `>` en lugar de `>=`).

### 4.5 Otros tipos de prueba

| Tipo | Objetivo |
|---|---|
| **Regresión** | Comprobar que un cambio **no ha estropeado** lo que ya funcionaba (ideal **automatizarlas**) |
| **Humo** (*smoke*) | Prueba rápida de que lo **básico funciona** tras un despliegue |
| **Rendimiento** | **Carga** (comportamiento con la carga esperada), **estrés** (más allá del límite, para ver cómo y dónde falla), **volumen**, **picos**, **resistencia** (*soak*, muchas horas). Herramientas: **JMeter**, Gatling, k6 |
| **Seguridad** | SAST, DAST, pentesting (tema 8) |
| **Usabilidad** y **accesibilidad** | Tema 8 |
| **Interfaz de extremo a extremo (E2E)** | Simular al usuario en el navegador: **Selenium**, Cypress, **Playwright** |
| **Pruebas de API** | Postman, REST Assured |

**La pirámide de pruebas (Mike Cohn):** **muchas** pruebas **unitarias** (rápidas y baratas) en la base, **menos** de **integración/servicio** en el medio y **pocas** de **interfaz/E2E** (lentas y frágiles) en la cima.

### 4.6 TDD y BDD

**TDD (*Test-Driven Development*, desarrollo guiado por pruebas)**, de Kent Beck (XP):

```mermaid
flowchart LR
    R["🔴 <b>Rojo</b><br/>Escribe una prueba<br/>que FALLA"] --> G["🟢 <b>Verde</b><br/>Escribe el código<br/>MÍNIMO para<br/>que pase"] --> RF["🔵 <b>Refactoriza</b><br/>Mejora el código<br/>sin romper<br/>las pruebas"] --> R
```

**BDD (*Behavior-Driven Development*):** las pruebas se escriben como **comportamientos** en lenguaje casi natural, comprensible por negocio, con el formato **Dado / Cuando / Entonces** (*Given / When / Then*) del lenguaje **Gherkin**. Herramienta: **Cucumber**.

```gherkin
Escenario: Reservar una cita en un hueco libre
  Dado que el día 10 a las 9:30 hay un hueco libre en la oficina 7
  Cuando el ciudadano con NIF 12345678Z reserva ese hueco
  Entonces recibe un justificante con el estado "CONFIRMADA"
```

**Calidad del código:** **análisis estático** con **SonarQube** (errores, vulnerabilidades, ***code smells***, **deuda técnica**, **cobertura**), linters (ESLint, Checkstyle) y **revisión de código** entre compañeros (*code review* en las *pull requests*).

## 5. DevOps, integración continua y despliegue continuo

**DevOps** une **desarrollo (Dev)** y **operaciones (Ops)**: una **cultura** y un conjunto de prácticas para **entregar software más rápido y con más calidad**, mediante colaboración, **automatización** y medición. Se resume en el acrónimo **CALMS**: Cultura, Automatización, *Lean*, Medición y compartir (*Sharing*).

```mermaid
flowchart LR
    P["Planificar"] --> C["Codificar"] --> B["Construir"] --> T["Probar"] --> R["Liberar"] --> D["Desplegar"] --> O["Operar"] --> M["Monitorizar"] --> P
```

| Práctica | Significado |
|---|---|
| **Integración continua (CI)** | Los desarrolladores **integran** su código en la rama principal **con frecuencia** (varias veces al día). Cada integración dispara **automáticamente** la **compilación** y las **pruebas**. Si algo falla, se corrige **inmediatamente** |
| **Entrega continua** (*Continuous Delivery*) | Cada cambio que pasa el *pipeline* queda **listo para desplegarse** en producción, pero **el paso a producción es manual** (alguien aprueba) |
| **Despliegue continuo** (*Continuous Deployment*) | Cada cambio que pasa todas las pruebas **se despliega automáticamente en producción**, **sin intervención humana** |

> [!WARNING]
> **Entrega continua ≠ despliegue continuo.** La diferencia es **si el paso a producción es manual (entrega) o automático (despliegue)**. Ambas se abrevian **CD**.

**Pipeline típico de CI/CD:**

```mermaid
flowchart LR
    G["git push"] --> B["Compilar<br/>(Maven, npm)"] --> U["Pruebas<br/>unitarias"] --> Q["Análisis estático<br/>SAST · SCA<br/>(SonarQube)"] --> PK["Empaquetar<br/>(imagen Docker)"] --> DT["Desplegar en<br/>pruebas / preproducción"] --> IT["Pruebas de<br/>integración, E2E,<br/>DAST"] --> AP{"¿Aprobación<br/>manual?"}
    AP -- "Entrega continua" --> PR["Producción"]
    AP -. "Despliegue continuo<br/>(automático)" .-> PR
```

| Herramienta | Tipo |
|---|---|
| **Jenkins** | Servidor de CI/CD de código abierto, muy extendido (*pipelines* en `Jenkinsfile`) |
| **GitLab CI/CD** | Integrado en GitLab (`.gitlab-ci.yml`) |
| **GitHub Actions** | Integrado en GitHub (*workflows* en `.github/workflows/*.yml`) |
| Azure DevOps Pipelines, CircleCI, Tekton, Argo CD (GitOps) | Otras |
| **Maven**, **Gradle** (Java), **npm** (JavaScript), **MSBuild/dotnet** (.NET) | **Construcción** y gestión de dependencias |
| **Nexus**, **Artifactory** | **Repositorios de artefactos** |
| **Docker**, **Kubernetes** | Contenedores y orquestación (Bloque IV) |
| **Terraform**, **Ansible**, Puppet, Chef | **Infraestructura como código (IaC)**: la infraestructura se define en ficheros versionados |

**Estrategias de despliegue:**

| Estrategia | Cómo funciona |
|---|---|
| ***Blue-green*** | Dos entornos idénticos (azul = actual, verde = nuevo); se **conmuta** el tráfico de golpe y se puede **volver atrás** al instante |
| ***Canary*** (canario) | La nueva versión se da primero a un **pequeño porcentaje** de usuarios; si va bien, se amplía |
| ***Rolling*** (progresivo) | Se actualizan los servidores **uno a uno** |
| ***Feature flags*** (interruptores) | El código nuevo se despliega **desactivado** y se activa por configuración |

**Métricas DORA** (rendimiento de la entrega de software): **frecuencia de despliegue**, **tiempo de entrega de cambios** (*lead time*), **tasa de fallos en los cambios** y **tiempo de recuperación** (MTTR).

## 6. Control de versiones

Un **sistema de control de versiones (VCS)** registra los **cambios** de los ficheros a lo largo del tiempo: permite **volver a versiones anteriores**, saber **quién cambió qué y cuándo**, y **trabajar en paralelo** sin pisarse. Es la base de la **gestión de la configuración** (interfaz **GC** de Métrica v3).

| | **Centralizados** | **Distribuidos** |
|---|---|---|
| Repositorio | **Uno central** en un servidor; los clientes tienen una **copia de trabajo** | **Cada desarrollador tiene una copia completa** del repositorio con **todo el historial** |
| Trabajo sin conexión | No (hace falta el servidor para *commit* o historial) | **Sí**: *commits*, ramas e historial en local |
| Punto único de fallo | Sí | No: cualquier copia sirve de respaldo |
| Ramas | Costosas | **Ligeras y baratas** |
| Ejemplos | **CVS**, **Subversion (SVN)**, Perforce, TFVC | **Git**, **Mercurial** |

### 6.1 Git

**Git** lo creó **Linus Torvalds en 2005** para desarrollar el **núcleo Linux**. Es **distribuido**, rápido y guarda **instantáneas** (*snapshots*) del proyecto, identificadas por un ***hash*** (SHA-1, con migración en curso a SHA-256).

**Las tres áreas de Git:**

```mermaid
flowchart LR
    WD["📁 <b>Directorio de trabajo</b><br/>(working directory)<br/>ficheros modificados"] -- "git add" --> ST["📋 <b>Área de preparación</b><br/>(staging area / index)<br/>cambios listos"]
    ST -- "git commit" --> LR["🗄️ <b>Repositorio local</b><br/>(.git)<br/>historial de commits"]
    LR -- "git push" --> RR["☁️ <b>Repositorio remoto</b><br/>(origin: GitHub, GitLab)"]
    RR -- "git fetch<br/>(solo descarga)" --> LR
    RR -- "git pull<br/>(= fetch + merge)" --> WD
    LR -- "git checkout / switch / restore" --> WD
```

**Comandos esenciales:**

| Comando | Qué hace |
|---|---|
| `git init` | Crea un repositorio nuevo en la carpeta actual |
| `git clone <url>` | **Copia** un repositorio remoto completo (con su historial) |
| `git status` | Estado de los ficheros (modificados, preparados, sin seguimiento) |
| `git add <fichero>` / `git add .` | **Prepara** cambios (los lleva al *staging*) |
| `git commit -m "mensaje"` | **Guarda** una instantánea de lo preparado en el repositorio local |
| `git log` (`--oneline --graph`) | **Historial** de *commits* |
| `git diff` | Diferencias entre el directorio de trabajo y el *staging* (o entre *commits*) |
| `git branch <nombre>` | Crea una **rama** |
| `git switch <rama>` / `git checkout <rama>` | **Cambia** de rama (`git switch -c` la crea y cambia) |
| `git merge <rama>` | **Fusiona** otra rama en la actual |
| `git rebase <rama>` | **Reaplica** los *commits* de la rama actual sobre otra (historial lineal) |
| `git fetch` | **Descarga** los cambios del remoto **sin integrarlos** |
| `git pull` | **Descarga e integra** (= `fetch` + `merge`, o `rebase` si se configura) |
| `git push` | **Envía** los *commits* locales al remoto |
| `git remote -v` | Lista los remotos (por defecto, **`origin`**) |
| `git stash` | **Guarda temporalmente** los cambios sin confirmar para dejar limpio el directorio |
| `git tag v1.0` | **Etiqueta** un *commit* (versiones) |
| `git revert <commit>` | Crea un **nuevo commit que deshace** otro (**seguro** en ramas compartidas) |
| `git reset <commit>` | **Mueve** la rama a otro *commit* (`--soft` conserva los cambios preparados, `--mixed` los deja en el directorio, **`--hard` los borra**). **Reescribe el historial**: peligroso si ya se compartió |
| `git cherry-pick <commit>` | Aplica un *commit* concreto de otra rama |
| `git blame <fichero>` | Quién modificó cada línea |
| `.gitignore` | Fichero con los patrones de ficheros que **no** se deben versionar (binarios, `node_modules`, **secretos**) |

> [!CAUTION]
> **Nunca subas secretos** (contraseñas, claves API, certificados) a un repositorio: aunque los borres después, **siguen en el historial**. Si ocurre, hay que **revocar** el secreto inmediatamente. Usa `.gitignore`, variables de entorno y gestores de secretos.

**Merge frente a rebase:**

| | **`merge`** | **`rebase`** |
|---|---|---|
| Resultado | Crea un **commit de fusión** con dos padres; **conserva la historia real** | **Reescribe** los *commits* para que parezca que se hicieron sobre la otra rama: **historial lineal** |
| Riesgo | Ninguno | **No hacer rebase de ramas ya compartidas** (públicas) |

**Conflictos:** si dos ramas cambian **las mismas líneas** de un fichero, Git no puede fusionar automáticamente y marca el conflicto:

```text
<<<<<<< HEAD
plazo = 10;
=======
plazo = 15;
>>>>>>> rama-subsanacion
```

Hay que **editar** el fichero dejando la versión correcta, hacer `git add` y `git commit`.

**Fusión *fast-forward*:** si la rama destino no tiene *commits* nuevos desde que se creó la otra, `merge` simplemente **avanza el puntero**, sin commit de fusión.

### 6.2 Estrategias de ramas

| Estrategia | Descripción |
|---|---|
| **Git Flow** (Vincent Driessen, 2010) | Ramas **`main`/`master`** (producción), **`develop`** (integración), **`feature/*`** (funcionalidades, desde develop), **`release/*`** (preparar versión) y **`hotfix/*`** (correcciones urgentes, desde main). Adecuada para **versiones planificadas** |
| **GitHub Flow** | Solo **`main`** (siempre desplegable) + **ramas de funcionalidad** cortas que se integran mediante ***pull requests*** con revisión. Sencilla, para **despliegue continuo** |
| **Trunk-based development** | Todos integran en la **rama principal (*trunk*)** con mucha frecuencia (ramas de horas o un día como mucho), usando *feature flags*. Es la que mejor encaja con la **CI** |

**Versionado semántico (SemVer):** **MAYOR.MENOR.PARCHE** (por ejemplo, **2.4.1**):

* **MAYOR:** cambios **incompatibles** con versiones anteriores.
* **MENOR:** nuevas funcionalidades **compatibles**.
* **PARCHE:** correcciones de errores compatibles.

### 6.3 Plataformas colaborativas

| Plataforma | Descripción |
|---|---|
| **GitHub** (Microsoft desde 2018) | Alojamiento de repositorios Git, ***pull requests***, *issues*, **GitHub Actions**, Projects, wikis, **GitHub Pages**, Dependabot, escaneo de código |
| **GitLab** | Plataforma DevOps **completa** (repositorios, ***merge requests***, CI/CD integrado, registro de contenedores, seguridad). Se puede **instalar en servidores propios** (muy usado en la Administración) |
| **Bitbucket** (Atlassian) | Repositorios Git integrados con **Jira** y **Confluence** |
| **Gitea / Forgejo** | Alternativas ligeras de código abierto, autoalojadas |
| **Jira**, Redmine, Azure Boards | **Gestión de proyectos** e **incidencias** (*issues*), tableros Scrum y Kanban |
| **Confluence**, wikis | **Documentación** colaborativa |
| **Microsoft Teams**, **Slack**, Mattermost | Comunicación del equipo |
| **SharePoint**, **Nextcloud** | Gestión documental y ficheros compartidos |

**Pull request (PR) / merge request (MR):** petición para **integrar** los cambios de una rama en otra. Permite la **revisión de código** por los compañeros, la ejecución automática del *pipeline* de CI y la discusión antes de fusionar.

```mermaid
gitGraph
    commit id: "inicio"
    branch develop
    checkout develop
    commit id: "base"
    branch feature/recordatorios
    checkout feature/recordatorios
    commit id: "aviso SMS"
    commit id: "pruebas"
    checkout develop
    merge feature/recordatorios id: "PR #12"
    branch release/1.1
    checkout release/1.1
    commit id: "versión 1.1.0"
    checkout main
    merge release/1.1 tag: "v1.1.0"
    checkout develop
    merge release/1.1
```

> [!NOTE]
> **Código abierto en la Administración:** la **Ley 40/2015 (arts. 157-158)** promueve la **reutilización** de aplicaciones entre Administraciones. El **Centro de Transferencia de Tecnología (CTT)** de la SGAD es el directorio de aplicaciones reutilizables, y **PLATA** es el repositorio de código fuente de las Administraciones. La licencia **EUPL** (*European Union Public Licence*) es la licencia libre de la UE.

## 7. Resumen para repasar

* **Cascada** (secuencial, rígida), **V** (cada fase con su prueba), **prototipos**, **espiral** (Boehm, **riesgos**), incremental, **RUP** (Inicio, Elaboración, Construcción, Transición), **ágiles**.
* **Mantenimiento:** **correctivo** (errores), **adaptativo** (entorno/leyes), **perfectivo** (mejoras), **preventivo** (mantenibilidad).
* **Métrica v3** (2001, ISO 12207): **PSI → EVS → ASI → DSI → CSI → IAS → MSI**. **ASI = modelo lógico/requisitos; DSI = diseño físico/arquitectura; CSI = construcción y pruebas; IAS = aceptación y producción.** Interfaces **GP, SEG, CAL, GC**. **JAD**, PERT (camino crítico), Gantt, puntos de función.
* **Manifiesto Ágil (2001):** individuos, software funcionando, colaboración, respuesta al cambio (**sin despreciar lo de la derecha**).
* **Scrum (Guía 2020):** **Product Owner** (valor, backlog), **Scrum Master** (líder servicial), **Developers**. **Sprint ≤ 1 mes; Daily 15 min; Planning 8 h; Review 4 h; Retro 3 h.** Artefactos: **Product Backlog** (objetivo del producto), **Sprint Backlog** (objetivo del sprint), **Incremento** (Definición de Terminado).
* **Kanban:** visualizar, **limitar WIP**, flujo (*lead/cycle time*). **XP:** parejas, TDD, CI, refactorización.
* **Pruebas:** demuestran la **presencia** de defectos. **Unitarias → integración (stubs/drivers) → sistema → aceptación (alfa/beta).** **Caja blanca** (cobertura, **McCabe V(G) = decisiones + 1**) / **caja negra** (**particiones de equivalencia, valores límite**). Regresión, humo, carga/estrés. **Pirámide de pruebas.** **TDD: rojo → verde → refactorizar.** BDD: Dado/Cuando/Entonces.
* **CI** (integrar a menudo con compilación y pruebas automáticas); **entrega continua** (producción **manual**) / **despliegue continuo** (producción **automática**). Jenkins, GitLab CI, GitHub Actions. IaC. *Blue-green*, *canary*.
* **VCS centralizado** (SVN) / **distribuido** (**Git**, Torvalds, 2005). **add → commit → push; fetch (descarga) / pull (fetch + merge).** **revert** (seguro) / **reset --hard** (destructivo). **merge** (conserva la historia) / **rebase** (lineal; no en ramas compartidas). **Git Flow** (main, develop, feature, release, hotfix), **GitHub Flow**, **trunk-based**. **SemVer MAYOR.MENOR.PARCHE.**

## 🧪 Test de autoevaluación

**1.** ¿Qué modelo de ciclo de vida, propuesto por Boehm, se centra en el análisis de riesgos en cada iteración?
- a) Cascada
- b) Modelo en V
- c) Espiral
- d) Prototipos

<details><summary>Solución</summary>

**Correcta: c)** El modelo en espiral repite ciclos de planificación, análisis de riesgos, ingeniería y evaluación.

</details>

**2.** Modificar una aplicación para adaptarla a un cambio en la legislación es un mantenimiento:
- a) Correctivo
- b) Adaptativo
- c) Perfectivo
- d) Preventivo

<details><summary>Solución</summary>

**Correcta: b)** El mantenimiento adaptativo responde a cambios en el entorno (normativa, sistema operativo, hardware).

</details>

**3.** En Métrica v3, ¿en qué proceso se elabora el catálogo de requisitos y el modelo lógico de datos normalizado?
- a) EVS
- b) ASI
- c) DSI
- d) CSI

<details><summary>Solución</summary>

**Correcta: b)** El Análisis del Sistema de Información (ASI) especifica los requisitos y elabora los modelos lógicos. El DSI se ocupa del diseño físico y la arquitectura.

</details>

**4.** ¿Cuál de las siguientes NO es una interfaz de Métrica v3?
- a) Gestión de Proyectos
- b) Seguridad
- c) Gestión de la Configuración
- d) Estudio de Viabilidad del Sistema

<details><summary>Solución</summary>

**Correcta: d)** El EVS es un proceso principal. Las interfaces son Gestión de Proyectos, Seguridad, Aseguramiento de la Calidad y Gestión de la Configuración.

</details>

**5.** En una red PERT, el camino crítico es:
- a) El camino con menos tareas
- b) La secuencia de tareas de mayor duración, que determina la duración mínima del proyecto
- c) El camino con las tareas más caras
- d) Cualquier camino con holgura

<details><summary>Solución</summary>

**Correcta: b)** Las tareas del camino crítico no tienen holgura: si se retrasa una, se retrasa el proyecto entero.

</details>

**6.** Según el Manifiesto Ágil, se valora más:
- a) La documentación exhaustiva que el software funcionando
- b) El software funcionando que la documentación exhaustiva
- c) Seguir un plan que responder ante el cambio
- d) La negociación contractual que la colaboración con el cliente

<details><summary>Solución</summary>

**Correcta: b)** Se valora más el software funcionando, aunque sin despreciar la documentación.

</details>

**7.** En Scrum, ¿quién es responsable de ordenar y gestionar el Product Backlog?
- a) El Scrum Master
- b) El Product Owner
- c) Los Developers
- d) El jefe de proyecto

<details><summary>Solución</summary>

**Correcta: b)** El Product Owner maximiza el valor del producto y gestiona el Product Backlog.

</details>

**8.** ¿Cuál es la duración máxima del Daily Scrum?
- a) 5 minutos
- b) 15 minutos
- c) 1 hora
- d) Depende de la duración del sprint

<details><summary>Solución</summary>

**Correcta: b)** El Daily Scrum dura como máximo 15 minutos, cualquiera que sea la duración del sprint.

</details>

**9.** ¿Qué compromiso está asociado al Incremento según la Guía de Scrum 2020?
- a) El objetivo del producto
- b) El objetivo del sprint
- c) La Definición de Terminado
- d) La velocidad del equipo

<details><summary>Solución</summary>

**Correcta: c)** Product Backlog → objetivo del producto; Sprint Backlog → objetivo del sprint; Incremento → Definición de Terminado.

</details>

**10.** ¿Qué práctica es característica de Kanban?
- a) Sprints de duración fija
- b) Limitar el trabajo en curso (WIP) en cada columna del tablero
- c) La figura obligatoria del Scrum Master
- d) La programación en parejas

<details><summary>Solución</summary>

**Correcta: b)** Kanban visualiza el flujo y limita el trabajo en curso. No prescribe sprints ni roles.

</details>

**11.** En las pruebas de integración descendente (top-down), los módulos inferiores que aún no existen se sustituyen por:
- a) Drivers
- b) Stubs
- c) Pruebas de regresión
- d) Pruebas beta

<details><summary>Solución</summary>

**Correcta: b)** Los stubs simulan los módulos llamados. Los drivers se usan en la integración ascendente para simular el módulo que llama.

</details>

**12.** Un campo admite valores enteros entre 1 y 100. Según el análisis de valores límite, ¿qué conjunto de valores es el más adecuado para probarlo?
- a) 50
- b) 0, 1, 2, 99, 100, 101
- c) 1 y 100
- d) −1000 y 1000

<details><summary>Solución</summary>

**Correcta: b)** Se prueban los límites y los valores inmediatamente anteriores y posteriores, porque ahí se concentran los errores.

</details>

**13.** Una función tiene tres sentencias if independientes y ningún bucle. ¿Cuál es su complejidad ciclomática?
- a) 2
- b) 3
- c) 4
- d) 8

<details><summary>Solución</summary>

**Correcta: c)** V(G) = número de decisiones simples + 1 = 3 + 1 = 4.

</details>

**14.** ¿Cuál es el orden de los pasos del ciclo de TDD?
- a) Escribir el código, escribir la prueba, desplegar
- b) Escribir una prueba que falla (rojo), escribir el código mínimo para que pase (verde) y refactorizar
- c) Refactorizar, escribir la prueba, escribir el código
- d) Escribir la documentación, el código y las pruebas

<details><summary>Solución</summary>

**Correcta: b)** El ciclo de TDD es rojo, verde y refactorizar.

</details>

**15.** ¿Qué diferencia la entrega continua del despliegue continuo?
- a) En la entrega continua no hay pruebas automáticas
- b) En la entrega continua el paso a producción requiere una aprobación manual; en el despliegue continuo es automático
- c) El despliegue continuo no usa control de versiones
- d) No hay ninguna diferencia

<details><summary>Solución</summary>

**Correcta: b)** En ambas el software está siempre listo para producción, pero solo en el despliegue continuo se despliega automáticamente.

</details>

**16.** ¿Qué comando de Git descarga los cambios del repositorio remoto sin integrarlos en la rama actual?
- a) git pull
- b) git fetch
- c) git push
- d) git merge

<details><summary>Solución</summary>

**Correcta: b)** git fetch solo descarga. git pull equivale a fetch más merge (o rebase).

</details>

**17.** Para deshacer un commit que ya se ha compartido con otros desarrolladores, sin reescribir el historial, se debe usar:
- a) git reset --hard
- b) git revert
- c) git rebase
- d) git stash

<details><summary>Solución</summary>

**Correcta: b)** git revert crea un nuevo commit que deshace los cambios, sin alterar el historial compartido. reset y rebase lo reescriben.

</details>

**18.** ¿Cuál es la principal diferencia entre un sistema de control de versiones distribuido (Git) y uno centralizado (SVN)?
- a) Git no permite ramas
- b) En Git cada desarrollador tiene una copia completa del repositorio con todo el historial
- c) SVN permite trabajar sin conexión con todo el historial
- d) Git solo funciona en Linux

<details><summary>Solución</summary>

**Correcta: b)** En un sistema distribuido cada clon es un repositorio completo, lo que permite trabajar sin conexión y elimina el punto único de fallo.

</details>

**19.** En Git Flow, ¿desde qué rama se crea una rama hotfix?
- a) develop
- b) main (master)
- c) feature
- d) release

<details><summary>Solución</summary>

**Correcta: b)** Los hotfix corrigen errores urgentes de producción, así que parten de main y se fusionan después en main y en develop.

</details>

**20.** Según el versionado semántico, si una biblioteca en la versión 2.4.1 añade una funcionalidad nueva compatible con las anteriores, la siguiente versión será:
- a) 3.0.0
- b) 2.5.0
- c) 2.4.2
- d) 2.4.1-beta

<details><summary>Solución</summary>

**Correcta: b)** Una funcionalidad compatible incrementa la versión MENOR y pone el PARCHE a 0. Un cambio incompatible incrementaría la MAYOR.

</details>
