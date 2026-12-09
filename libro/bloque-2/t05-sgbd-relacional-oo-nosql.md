# Tema 5. Sistemas gestores de bases de datos: relacionales, orientados a objetos y NoSQL

> **Programa oficial (resumen):** Sistemas de gestión de bases de datos relacionales, orientados a objetos y NoSQL: características y componentes.

## Mapa del tema

```mermaid
mindmap
  root((SGBD))
    Conceptos
      Ficheros frente a BD
      Arquitectura ANSI/SPARC
      Independencia de datos
    Relacional
      Codd 1970
      Tablas, claves
      SQL: DDL DML DCL TCL
      Componentes
    Transacciones
      ACID
      Concurrencia y bloqueos
      Aislamiento
      Recuperación y log
    Orientado a objetos
      ODMG y OQL
      Objeto-relacional
      ORM
    NoSQL
      CAP y BASE
      Clave-valor
      Documental
      Columnar
      Grafos
```

## 1. De los ficheros a las bases de datos

Antes de las bases de datos, cada aplicación tenía **sus propios ficheros**. Eso causaba problemas:

| Problema de los ficheros | Cómo lo resuelve un SGBD |
|---|---|
| **Redundancia** (los mismos datos repetidos en varios ficheros) e **inconsistencia** (copias que no coinciden) | Datos **integrados** y compartidos, con redundancia controlada |
| **Dependencia** entre los programas y el formato físico de los datos | **Independencia** de los datos |
| Difícil hacer consultas nuevas | **Lenguaje de consulta** (SQL) |
| Sin control de **accesos concurrentes** | **Control de concurrencia** |
| Sin **seguridad** ni **recuperación** ante fallos | **Permisos**, **copias** y **recuperación** |
| Restricciones de integridad dispersas en el código | **Restricciones** definidas en la BD |

* **Base de datos (BD):** conjunto de datos **relacionados**, **integrados** y **compartidos**, almacenados con **redundancia controlada**.
* **Sistema Gestor de Bases de Datos (SGBD, DBMS):** el **software** que permite **definir, crear, manipular, consultar y controlar** la base de datos.

## 2. La arquitectura ANSI/SPARC de tres niveles

```mermaid
flowchart TB
    subgraph EXT["Nivel EXTERNO (vistas de los usuarios)"]
      V1["Vista de Nóminas"]
      V2["Vista de RR. HH."]
      V3["Vista del Portal"]
    end
    EXT -- "Independencia LÓGICA" --> CON["<b>Nivel CONCEPTUAL</b><br/>Esquema global: todas las tablas,<br/>relaciones y restricciones"]
    CON -- "Independencia FÍSICA" --> INT["<b>Nivel INTERNO</b><br/>Cómo se guardan los datos en disco:<br/>ficheros, índices, bloques"]
```

| Independencia | Significa que… | Ejemplo |
|---|---|---|
| **Física** | Se puede cambiar el **nivel interno** sin afectar al conceptual | Crear un **índice** o mover la BD a otro disco **no obliga a cambiar los programas** |
| **Lógica** | Se puede cambiar el **nivel conceptual** sin afectar a las vistas externas | Añadir una columna a una tabla **no afecta** a las aplicaciones que no la usan |

> [!TIP]
> La independencia **física** es más fácil de conseguir que la **lógica**.

## 3. El modelo relacional

### 3.1 Origen y conceptos

**Edgar F. Codd** (IBM) propuso el **modelo relacional** en **1970**. Los datos se organizan en **relaciones** (tablas). En 1985 publicó sus **12 reglas** (en realidad 13, numeradas del 0 al 12) que debe cumplir un SGBD para considerarse relacional.

| Término formal | Término habitual | Ejemplo |
|---|---|---|
| **Relación** | **Tabla** | EMPLEADO |
| **Tupla** | **Fila** (registro) | (12345678Z, Ana García, 22) |
| **Atributo** | **Columna** (campo) | nombre |
| **Dominio** | Conjunto de valores posibles de un atributo | nivel ∈ {1…30} |
| **Grado** | **Número de columnas** | 3 |
| **Cardinalidad** | **Número de filas** | 1.500 |

**Propiedades de una relación:** no hay **filas duplicadas**; el **orden de las filas** y el de las **columnas** no importa; cada celda contiene un **valor atómico** (un solo valor).

### 3.2 Claves

| Clave | Definición | Ejemplo en EMPLEADO |
|---|---|---|
| **Superclave** | Conjunto de atributos que **identifica** de forma única cada fila | {NIF, nombre} |
| **Clave candidata** | Superclave **mínima** (sin atributos sobrantes) | {NIF}, {n.º de registro de personal} |
| **Clave primaria (PK)** | La candidata **elegida** para identificar las filas. **No admite nulos.** | NIF |
| **Clave alternativa** | Las candidatas no elegidas | n.º de registro de personal |
| **Clave ajena / foránea (FK)** | Atributo que **referencia a la clave primaria de otra tabla** | id_departamento → DEPARTAMENTO |

### 3.3 Reglas de integridad

* **Integridad de entidad:** ningún atributo de la **clave primaria** puede ser **nulo**.
* **Integridad referencial:** una **clave ajena** debe coincidir con un valor existente de la clave primaria referenciada, **o ser nula**.

**Acciones al borrar o modificar la fila referenciada:**

| Acción | Efecto al borrar un departamento que tiene empleados |
|---|---|
| **RESTRICT / NO ACTION** | **No se permite** el borrado |
| **CASCADE** | Se **borran también** los empleados de ese departamento |
| **SET NULL** | A los empleados se les pone **id_departamento = NULL** |
| **SET DEFAULT** | Se les asigna el valor por defecto |

### 3.4 El álgebra relacional (base teórica de SQL)

| Operador | Símbolo | Qué hace | En SQL |
|---|---|---|---|
| **Selección** | σ | **Filtra filas** | `WHERE` |
| **Proyección** | π | **Elige columnas** | `SELECT col1, col2` |
| **Unión** | ∪ | Filas de ambas tablas | `UNION` |
| **Diferencia** | − | Filas de una que no están en otra | `EXCEPT` / `MINUS` |
| **Producto cartesiano** | × | Todas las combinaciones | `CROSS JOIN` |
| **Intersección** | ∩ | Filas comunes | `INTERSECT` |
| **Reunión (*join*)** | ⋈ | Combina filas relacionadas | `JOIN … ON` |
| **División** | ÷ | «Los que están relacionados con **todos**» | `NOT EXISTS` doble |

> [!WARNING]
> **Trampa:** en álgebra relacional la **selección (σ) filtra filas** y la **proyección (π) elige columnas**. ¡Es al revés de lo que parece por el nombre de `SELECT` en SQL!

## 4. Componentes de un SGBD

```mermaid
flowchart TB
    U["Usuarios y aplicaciones"] --> I["Interfaz: SQL, API (JDBC, ODBC)"]
    I --> P["Procesador de consultas<br/>(analizador → <b>optimizador</b> → plan de ejecución)"]
    P --> M["Motor de almacenamiento<br/>(gestor de acceso, índices)"]
    P --> T["Gestor de transacciones<br/>(concurrencia + recuperación)"]
    M --> B["Gestor de búfer (caché en RAM)"]
    T --> L["Registro (log) de transacciones"]
    B --> D[("Ficheros de datos")]
    DIC["Diccionario de datos<br/>(catálogo, metadatos)"] --- P
    SEC["Seguridad: usuarios,<br/>roles, privilegios"] --- I
```

| Componente | Función |
|---|---|
| **Diccionario de datos (catálogo)** | Guarda los **metadatos**: qué tablas, columnas, tipos, índices, usuarios y permisos existen. Es «la base de datos sobre la base de datos». |
| **Procesador / optimizador de consultas** | Traduce la SQL y elige el **plan de ejecución más eficiente** (qué índices usar, en qué orden hacer los *joins*). Se consulta con `EXPLAIN`. |
| **Gestor de transacciones** | Garantiza las propiedades **ACID** |
| **Gestor de concurrencia** | Controla los accesos simultáneos (**bloqueos**, MVCC) |
| **Gestor de recuperación** | Restaura un estado coherente tras un fallo, usando el **log** |
| **Gestor de búfer** | Mantiene en memoria las páginas de datos más usadas |
| **Motor de almacenamiento** | Lee y escribe en disco (por ejemplo, InnoDB en MySQL) |

### 4.1 Los sublenguajes de SQL

| Sublenguaje | Para qué | Sentencias |
|---|---|---|
| **DDL** (*Data Definition Language*) | **Definir** estructuras | `CREATE`, `ALTER`, `DROP`, `TRUNCATE`, `RENAME` |
| **DML** (*Data Manipulation Language*) | **Manipular** datos | `SELECT`, `INSERT`, `UPDATE`, `DELETE`, `MERGE` |
| **DCL** (*Data Control Language*) | **Permisos** | `GRANT`, `REVOKE` |
| **TCL** (*Transaction Control Language*) | **Transacciones** | `COMMIT`, `ROLLBACK`, `SAVEPOINT`, `SET TRANSACTION` |

> [!NOTE]
> A veces se separa `SELECT` en un sublenguaje propio, el **DQL** (*Data Query Language*). Y ojo: **`TRUNCATE` es DDL**, aunque borre datos (vacía la tabla entera sin registrar fila a fila y, en muchos SGBD, sin poder deshacerse).

## 5. Transacciones

### 5.1 Las propiedades ACID

Una **transacción** es un conjunto de operaciones que se ejecuta como una **unidad**: o se hacen todas, o ninguna.

**Ejemplo clásico:** transferir 100 € de la cuenta A a la B = (1) restar 100 a A y (2) sumar 100 a B. Si el sistema cae entre (1) y (2), el dinero no puede desaparecer.

```sql
START TRANSACTION;
UPDATE cuentas SET saldo = saldo - 100 WHERE id = 'A';
UPDATE cuentas SET saldo = saldo + 100 WHERE id = 'B';
COMMIT;   -- confirma (o ROLLBACK para deshacer)
```

| Propiedad | Significado | Quién la garantiza |
|---|---|---|
| **A**tomicidad | **Todo o nada** | Gestor de recuperación (*undo* con el log) |
| **C**onsistencia | La BD pasa de un estado **válido** a otro estado válido (se cumplen las restricciones) | Restricciones de integridad + el programador |
| a**I**slamiento | Las transacciones concurrentes **no interfieren** entre sí; el resultado es como si se ejecutaran una detrás de otra (**serializabilidad**) | Gestor de concurrencia |
| **D**urabilidad | Una vez confirmada (`COMMIT`), la transacción **persiste aunque falle el sistema** | Gestor de recuperación (*redo* con el log) |

### 5.2 Problemas de concurrencia y niveles de aislamiento

| Anomalía | Qué pasa | Ejemplo |
|---|---|---|
| **Actualización perdida** | Dos transacciones modifican el mismo dato y una sobrescribe a la otra | Los dos ingresos simultáneos del tema 4 |
| **Lectura sucia** (*dirty read*) | Se lee un dato **modificado por otra transacción que aún no ha hecho COMMIT** (y que puede hacer ROLLBACK) | T1 sube un sueldo, T2 lo lee, T1 deshace el cambio: T2 usó un valor que nunca existió |
| **Lectura no repetible** | Al leer **dos veces la misma fila** dentro de una transacción se obtienen **valores distintos** (otra transacción la modificó y confirmó entre medias) | |
| **Lectura fantasma** (*phantom*) | Al repetir una consulta aparecen o desaparecen **filas** (otra transacción insertó o borró) | `COUNT(*)` da 10 y luego 11 |

**Niveles de aislamiento del estándar SQL:**

| Nivel | Lectura sucia | Lectura no repetible | Fantasma |
|---|---|---|---|
| **READ UNCOMMITTED** | Posible | Posible | Posible |
| **READ COMMITTED** | **Evitada** | Posible | Posible |
| **REPEATABLE READ** | Evitada | **Evitada** | Posible |
| **SERIALIZABLE** | Evitada | Evitada | **Evitada** |

> [!TIP]
> Cada nivel **evita una anomalía más**: «**Sucia** → **No repetible** → **Fantasma**». El nivel por defecto es **READ COMMITTED** en Oracle, SQL Server y PostgreSQL, y **REPEATABLE READ** en MySQL/InnoDB.

### 5.3 Mecanismos de control de concurrencia

| Mecanismo | Funcionamiento |
|---|---|
| **Bloqueos (*locks*)** | **Compartido (S)** para leer: varios a la vez. **Exclusivo (X)** para escribir: solo uno. Granularidad: fila, página, tabla. |
| **Bloqueo en dos fases (2PL)** | Fase de **crecimiento** (solo se adquieren bloqueos) y fase de **decrecimiento** (solo se liberan). **Garantiza la serializabilidad.** Puede producir **interbloqueos**, que el SGBD detecta y resuelve abortando una transacción. |
| **MVCC** (control de concurrencia multiversión) | Cada transacción ve una **instantánea** de los datos. **Los lectores no bloquean a los escritores ni al revés.** Lo usan PostgreSQL, Oracle y MySQL/InnoDB. |
| **Marcas de tiempo (*timestamps*)** | Se ordenan las transacciones por su marca temporal |
| **Optimista** | Se trabaja sin bloquear y se valida al confirmar; si hay conflicto, se aborta |

### 5.4 Recuperación ante fallos

* **Registro de transacciones (log / diario / redo log):** anota cada cambio (valor anterior y nuevo) **antes** de escribirlo en los datos: es la regla **WAL** (*Write-Ahead Logging*).
* **Deshacer (*undo*):** anula los cambios de las transacciones **no confirmadas** (atomicidad).
* **Rehacer (*redo*):** vuelve a aplicar los cambios de las transacciones **confirmadas** que no llegaron al disco (durabilidad).
* **Puntos de control (*checkpoints*):** momentos en que se vuelcan a disco todas las páginas modificadas, para no tener que recorrer todo el log al recuperar.

## 6. Otros objetos de una base de datos relacional

| Objeto | Para qué |
|---|---|
| **Tabla** | Guarda los datos |
| **Vista** | **Tabla virtual** definida por una consulta. Simplifica consultas y **restringe el acceso** (seguridad). Las **vistas materializadas** guardan físicamente el resultado. |
| **Índice** | Acelera las búsquedas (normalmente **árbol B+**; también **hash** o **bitmap**). Acelera las lecturas pero **ralentiza las escrituras** y ocupa espacio. |
| **Secuencia** | Genera números consecutivos (identificadores) |
| **Procedimiento almacenado** y **función** | Código (PL/SQL, T-SQL, PL/pgSQL) que se ejecuta dentro del servidor |
| **Disparador (*trigger*)** | Código que se ejecuta **automáticamente** ante un evento (INSERT, UPDATE, DELETE) |
| **Sinónimo** | Nombre alternativo para un objeto |
| **Usuarios y roles** | Seguridad: un **rol** agrupa privilegios que se asignan a usuarios |

**Índice agrupado (*clustered*) frente a no agrupado:** en el agrupado, **las filas de la tabla se guardan físicamente ordenadas** según el índice (solo puede haber **uno por tabla**; suele ser la clave primaria). El no agrupado es una estructura aparte con punteros a las filas.

### 6.1 SGBD relacionales más conocidos

| SGBD | Fabricante / licencia | Lenguaje procedimental |
|---|---|---|
| **Oracle Database** | Oracle (comercial) | **PL/SQL** |
| **SQL Server** | Microsoft (comercial; versión Express gratuita) | **T-SQL** (Transact-SQL) |
| **Db2** | IBM (comercial) | SQL PL |
| **MySQL** | Oracle (GPL + comercial) | Procedimientos SQL |
| **MariaDB** | Comunidad (GPL), bifurcación de MySQL | |
| **PostgreSQL** | Comunidad (licencia PostgreSQL, libre) | **PL/pgSQL**. Es **objeto-relacional**. |
| **SQLite** | Dominio público | Biblioteca **embebida**, sin servidor (móviles, navegadores) |

## 7. Bases de datos orientadas a objetos y objeto-relacionales

### 7.1 Por qué surgen

Los lenguajes orientados a objetos (Java, C#) trabajan con **objetos** (con herencia, colecciones, referencias), pero las BD relacionales con **tablas planas**. Esta diferencia se llama **desajuste de impedancia** (*impedance mismatch*).

| Solución | Descripción | Ejemplos |
|---|---|---|
| **SGBD orientado a objetos (SGBDOO)** | Almacena **objetos** directamente, con su identidad (**OID**), herencia, encapsulación y métodos. Estándar **ODMG** (con el lenguaje de consulta **OQL**). | ObjectDB, db4o, Versant, ObjectStore |
| **SGBD objeto-relacional** | Base relacional **extendida** con características de objetos: **tipos definidos por el usuario**, **herencia de tablas**, tipos colección (arrays), métodos. Estandarizado en **SQL:1999** (SQL3). | **PostgreSQL**, **Oracle**, Db2, Informix |
| **ORM** (*Object-Relational Mapping*) | Una **capa de software** que traduce automáticamente objetos ↔ tablas sobre un SGBD relacional | **Hibernate / JPA** (Java), **Entity Framework** (.NET), SQLAlchemy (Python), Doctrine (PHP) |

> [!NOTE]
> En la práctica, las BD **puramente** orientadas a objetos tienen poca cuota. Lo habitual es **relacional + ORM**, o un SGBD **objeto-relacional** como PostgreSQL.

**Características de un SGBDOO (Manifiesto de Atkinson, 1989):** objetos complejos, **identidad de objeto (OID)**, **encapsulación**, tipos y **clases**, **herencia**, **sobrecarga** y polimorfismo, extensibilidad, completitud computacional, además de las propias de un SGBD (persistencia, concurrencia, recuperación, consultas ad hoc).

## 8. Bases de datos NoSQL

### 8.1 Por qué surgen

Con la web a gran escala (Google, Amazon, Facebook) aparecieron necesidades nuevas: volúmenes enormes (***big data***), datos **sin estructura fija**, millones de usuarios simultáneos y **escalado horizontal** (añadir más servidores baratos en lugar de un servidor más grande).

**NoSQL** significa «***Not only SQL***»: bases de datos **no relacionales**, normalmente **sin esquema fijo** (*schemaless*) y diseñadas para **distribuirse**.

| | Escalado **vertical** (*scale up*) | Escalado **horizontal** (*scale out*) |
|---|---|---|
| Cómo | Más CPU, RAM y disco al **mismo servidor** | **Más servidores** (nodos) |
| Límite | El servidor más grande que exista | Casi ilimitado |
| Típico de | SGBD relacionales clásicos | **NoSQL** |

**Técnicas de distribución:**

* **Particionado (*sharding*):** repartir los datos entre nodos (por ejemplo, usuarios A-M en un nodo y N-Z en otro).
* **Replicación:** copias de los datos en varios nodos, para la disponibilidad y la lectura. Puede ser **maestro-esclavo** (primario-réplica) o **multimaestro** (*peer-to-peer*).

### 8.2 El teorema CAP

**Eric Brewer (2000):** un sistema distribuido **no puede garantizar a la vez** más de **dos** de estas tres propiedades:

```mermaid
flowchart TB
    C["<b>C</b>onsistencia<br/>Todos los nodos ven<br/>los mismos datos a la vez"] --- A["<b>A</b>vailability (disponibilidad)<br/>Toda petición recibe<br/>una respuesta"]
    A --- P["<b>P</b>artition tolerance (tolerancia a particiones)<br/>El sistema sigue funcionando aunque<br/>se corte la red entre nodos"]
    P --- C
```

Como en un sistema distribuido **las particiones de red siempre pueden ocurrir**, en la práctica se elige entre **CP** (consistencia: MongoDB, HBase, Redis Cluster) y **AP** (disponibilidad: **Cassandra**, CouchDB, DynamoDB).

**BASE frente a ACID:**

| ACID (relacionales) | BASE (muchos NoSQL) |
|---|---|
| Consistencia **fuerte** e inmediata | **B**asically **A**vailable (básicamente disponible) |
| Pesimista | **S**oft state (estado blando, puede cambiar sin entradas) |
| | **E**ventual consistency (**consistencia eventual**: los nodos acabarán coincidiendo) |

### 8.3 Tipos de bases de datos NoSQL

| Tipo | Modelo | Ejemplo de dato | Uso típico | Productos |
|---|---|---|---|---|
| **Clave-valor** | Un diccionario gigante: **clave → valor** (opaco) | `sesion:8f3a → {…}` | **Cachés**, sesiones, carritos | **Redis**, Memcached, Amazon DynamoDB, Riak |
| **Documental** | **Documentos** JSON/BSON con estructura flexible y anidada | `{ "nif": "123", "nombre": "Ana", "cursos": ["SQL","Java"] }` | Catálogos, gestión de contenidos, aplicaciones web | **MongoDB**, CouchDB, Couchbase, Elasticsearch |
| **Familias de columnas** (columnar ancha) | Filas con **columnas dinámicas** agrupadas en familias | Fila «sensor42» con miles de columnas de tiempo | **Series temporales**, registros masivos, IoT | **Apache Cassandra**, **HBase**, Google Bigtable, ScyllaDB |
| **Grafos** | **Nodos** y **relaciones** con propiedades | (Ana)-[:TRABAJA_EN]->(Ministerio) | **Redes sociales**, recomendaciones, **detección de fraude**, rutas | **Neo4j** (lenguaje **Cypher**), Amazon Neptune, JanusGraph |

**Ejemplo de documento MongoDB y su consulta:**

```javascript
// Insertar un documento en la colección "expedientes"
db.expedientes.insertOne({
  numero: "EXP-2026-0042",
  estado: "En tramitación",
  solicitante: { nif: "12345678Z", nombre: "Ana García" },
  documentos: ["solicitud.pdf", "dni.pdf"]
});

// Buscar los expedientes en tramitación de ese NIF
db.expedientes.find({ estado: "En tramitación", "solicitante.nif": "12345678Z" });
```

**Ejemplo de consulta Cypher (Neo4j):**

```cypher
// ¿Qué compañeros de Ana trabajan en su mismo departamento?
MATCH (a:Empleado {nombre: "Ana"})-[:TRABAJA_EN]->(d:Departamento)<-[:TRABAJA_EN]-(c:Empleado)
RETURN c.nombre;
```

> [!NOTE]
> **Otros tipos actuales:** las **bases de datos vectoriales** (Pinecone, Milvus, pgvector) guardan *embeddings* para la **búsqueda semántica** y la IA generativa (RAG); las **de series temporales** (InfluxDB, TimescaleDB); y las **NewSQL** (CockroachDB, Google Spanner), que ofrecen **escalado horizontal con transacciones ACID**.

### 8.4 ¿Relacional o NoSQL?

| Criterio | Relacional | NoSQL |
|---|---|---|
| Estructura de los datos | Fija y bien definida | Flexible, cambiante |
| Consistencia | **Fuerte (ACID)** | Muchas veces eventual (BASE) |
| Relaciones complejas y *joins* | **Excelente** | Limitado (salvo grafos) |
| Escalado | Vertical (principalmente) | **Horizontal** |
| Lenguaje | **SQL estándar** | Propio de cada producto |
| Ejemplos de uso en la Administración | **Expedientes, nóminas, contabilidad, registros oficiales** | Cachés de portales, búsquedas de texto (Elasticsearch), registros (logs), IoT |

> [!IMPORTANT]
> **Para datos de gestión administrativa** (expedientes, nóminas, registros) **se usan SGBD relacionales**, porque la **consistencia ACID** y la integridad referencial son imprescindibles. Las NoSQL complementan en casos concretos (cachés, logs, búsqueda).

## 9. Resumen para repasar

* **SGBD:** integración, redundancia controlada, independencia, concurrencia, seguridad y recuperación.
* **ANSI/SPARC:** niveles **externo, conceptual e interno**. Independencia **física** (cambiar el interno) y **lógica** (cambiar el conceptual).
* **Codd 1970.** Relación = tabla; tupla = fila; atributo = columna; **grado = columnas**; **cardinalidad = filas**.
* **PK** sin nulos (integridad de entidad); **FK** existente o nula (integridad referencial). CASCADE, SET NULL, RESTRICT.
* **σ = filtra filas; π = elige columnas.**
* **DDL** (CREATE, ALTER, DROP, **TRUNCATE**), **DML** (SELECT, INSERT, UPDATE, DELETE), **DCL** (GRANT, REVOKE), **TCL** (COMMIT, ROLLBACK, SAVEPOINT).
* **ACID.** Aislamiento: READ UNCOMMITTED → READ COMMITTED (evita sucia) → REPEATABLE READ (evita no repetible) → SERIALIZABLE (evita fantasma).
* **2PL** garantiza la serializabilidad; **MVCC**: los lectores no bloquean. **WAL**: primero el log. **Undo** (atomicidad) y **redo** (durabilidad).
* **OO:** OID, ODMG, OQL. **Objeto-relacional:** SQL:1999, PostgreSQL. **ORM:** Hibernate/JPA, Entity Framework.
* **NoSQL:** escalado horizontal, *sharding*, replicación. **CAP** (elegir 2 de 3). **BASE** (consistencia eventual).
* **Clave-valor** (Redis) · **Documental** (MongoDB) · **Columnar** (Cassandra, HBase) · **Grafos** (Neo4j, Cypher).

## 🧪 Test de autoevaluación

**1.** En la arquitectura ANSI/SPARC, la capacidad de modificar el esquema interno sin tener que modificar el esquema conceptual se denomina:
- a) Independencia lógica
- b) Independencia física
- c) Integridad referencial
- d) Transparencia de ubicación

<details><summary>Solución</summary>

**Correcta: b)** La independencia física permite cambiar el nivel interno (índices, ficheros, discos) sin afectar al conceptual. La lógica permite cambiar el conceptual sin afectar a las vistas externas.

</details>

**2.** En el modelo relacional, el número de atributos (columnas) de una relación se denomina:
- a) Cardinalidad
- b) Grado
- c) Dominio
- d) Tupla

<details><summary>Solución</summary>

**Correcta: b)** El grado es el número de columnas. La cardinalidad es el número de filas.

</details>

**3.** La regla de integridad de entidad establece que:
- a) Una clave ajena debe referenciar una clave primaria existente
- b) Ningún atributo de la clave primaria puede tomar valor nulo
- c) No puede haber filas duplicadas
- d) Todos los atributos deben ser atómicos

<details><summary>Solución</summary>

**Correcta: b)** La integridad de entidad prohíbe los nulos en la clave primaria. La opción a) es la integridad referencial.

</details>

**4.** ¿Qué operación del álgebra relacional permite seleccionar determinadas columnas de una relación?
- a) Selección (σ)
- b) Proyección (π)
- c) Reunión (⋈)
- d) División (÷)

<details><summary>Solución</summary>

**Correcta: b)** La proyección elige columnas. La selección filtra filas (equivale al WHERE de SQL).

</details>

**5.** ¿A qué sublenguaje de SQL pertenecen las sentencias GRANT y REVOKE?
- a) DDL
- b) DML
- c) DCL
- d) TCL

<details><summary>Solución</summary>

**Correcta: c)** GRANT y REVOKE pertenecen al lenguaje de control de datos (DCL), que gestiona los permisos.

</details>

**6.** ¿A qué sublenguaje pertenece la sentencia TRUNCATE TABLE?
- a) DDL
- b) DML
- c) DCL
- d) TCL

<details><summary>Solución</summary>

**Correcta: a)** Aunque elimina las filas, TRUNCATE es una sentencia DDL: vacía la tabla sin registrar el borrado fila a fila.

</details>

**7.** ¿Qué propiedad ACID garantiza que, una vez confirmada una transacción, sus cambios persisten aunque se produzca un fallo del sistema?
- a) Atomicidad
- b) Consistencia
- c) Aislamiento
- d) Durabilidad

<details><summary>Solución</summary>

**Correcta: d)** La durabilidad garantiza que lo confirmado con COMMIT no se pierde. Se apoya en el log de transacciones (redo).

</details>

**8.** Una transacción lee un dato que ha sido modificado por otra transacción que todavía no ha confirmado sus cambios. ¿Qué anomalía es?
- a) Lectura fantasma
- b) Lectura no repetible
- c) Lectura sucia
- d) Actualización perdida

<details><summary>Solución</summary>

**Correcta: c)** Es una lectura sucia (dirty read). Se evita a partir del nivel READ COMMITTED.

</details>

**9.** ¿Qué nivel de aislamiento evita las lecturas sucias y las no repetibles, pero no las lecturas fantasma?
- a) READ UNCOMMITTED
- b) READ COMMITTED
- c) REPEATABLE READ
- d) SERIALIZABLE

<details><summary>Solución</summary>

**Correcta: c)** REPEATABLE READ evita las lecturas sucias y las no repetibles. Solo SERIALIZABLE evita también los fantasmas.

</details>

**10.** ¿Qué protocolo de control de concurrencia, con una fase de crecimiento y otra de decrecimiento, garantiza la serializabilidad?
- a) MVCC
- b) Bloqueo en dos fases (2PL)
- c) WAL
- d) Marcas de tiempo

<details><summary>Solución</summary>

**Correcta: b)** El 2PL adquiere bloqueos en la fase de crecimiento y los libera en la de decrecimiento. WAL es una técnica de recuperación.

</details>

**11.** ¿Qué componente del SGBD almacena los metadatos sobre tablas, columnas, índices, usuarios y permisos?
- a) El log de transacciones
- b) El diccionario de datos
- c) El gestor de búfer
- d) El optimizador

<details><summary>Solución</summary>

**Correcta: b)** El diccionario de datos (o catálogo) contiene los metadatos de la base de datos.

</details>

**12.** Según el teorema CAP, un sistema distribuido no puede garantizar simultáneamente:
- a) Concurrencia, atomicidad y persistencia
- b) Consistencia, disponibilidad y tolerancia a particiones
- c) Capacidad, accesibilidad y portabilidad
- d) Consistencia, atomicidad y paralelismo

<details><summary>Solución</summary>

**Correcta: b)** El teorema CAP (Brewer) dice que solo se pueden garantizar dos de las tres: Consistencia, Disponibilidad (Availability) y tolerancia a Particiones.

</details>

**13.** ¿Qué significa la «E» del modelo BASE de muchas bases de datos NoSQL?
- a) Exclusividad
- b) Encapsulación
- c) Consistencia eventual (Eventual consistency)
- d) Escalabilidad

<details><summary>Solución</summary>

**Correcta: c)** BASE = Basically Available, Soft state, Eventual consistency.

</details>

**14.** MongoDB es una base de datos NoSQL de tipo:
- a) Clave-valor
- b) Documental
- c) Familias de columnas
- d) Grafos

<details><summary>Solución</summary>

**Correcta: b)** MongoDB almacena documentos BSON (JSON binario). Redis es clave-valor, Cassandra de familias de columnas y Neo4j de grafos.

</details>

**15.** ¿Qué tipo de base de datos NoSQL es más adecuado para analizar relaciones en una red social o detectar fraudes por conexiones entre cuentas?
- a) Clave-valor
- b) Documental
- c) De grafos
- d) Columnar

<details><summary>Solución</summary>

**Correcta: c)** Las bases de datos de grafos (Neo4j) están optimizadas para recorrer relaciones entre entidades.

</details>

**16.** El estándar que incorporó características de orientación a objetos al lenguaje SQL fue:
- a) SQL-86
- b) SQL-92
- c) SQL:1999 (SQL3)
- d) SQL:2016

<details><summary>Solución</summary>

**Correcta: c)** SQL:1999 (SQL3) añadió tipos definidos por el usuario, herencia y otras características objeto-relacionales.

</details>

**17.** ¿Cuál de las siguientes herramientas es un ORM para Java?
- a) Hibernate
- b) Entity Framework
- c) Redis
- d) Cypher

<details><summary>Solución</summary>

**Correcta: a)** Hibernate (que implementa JPA) es el ORM más conocido de Java. Entity Framework es el de .NET.

</details>

**18.** ¿Qué mecanismo permite que en PostgreSQL u Oracle los lectores no bloqueen a los escritores?
- a) Bloqueo exclusivo de tabla
- b) MVCC (control de concurrencia multiversión)
- c) Bloqueo en dos fases estricto
- d) Nivel READ UNCOMMITTED

<details><summary>Solución</summary>

**Correcta: b)** Con MVCC cada transacción ve una instantánea coherente de los datos, de modo que las lecturas no esperan a las escrituras.

</details>
