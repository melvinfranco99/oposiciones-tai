# Tema 1. Modelado de datos, diseño de bases de datos y normalización

> **Programa oficial (resumen):** Modelado de datos: metodologías y reglas. Modelo conceptual: entidades, atributos y relaciones. Diseño lógico y físico de bases de datos. El modelo lógico relacional. Normalización.

## Mapa del tema

```mermaid
flowchart LR
    R["Requisitos<br/>(lo que cuenta<br/>el usuario)"] --> C["<b>Diseño conceptual</b><br/>Modelo Entidad/Relación<br/>(independiente del SGBD)"]
    C --> L["<b>Diseño lógico</b><br/>Modelo relacional<br/>(tablas, claves)<br/>+ normalización"]
    L --> F["<b>Diseño físico</b><br/>SQL para un SGBD concreto<br/>(tipos, índices, particiones)"]
```

> [!IMPORTANT]
> Este tema entra de lleno en el **supuesto práctico del Bloque III**: es muy habitual que te den un enunciado y te pregunten por las entidades, las cardinalidades, cuántas tablas resultan o en qué forma normal está una tabla.

## 1. Las tres fases del diseño de una base de datos

| Fase | Pregunta | Resultado | Depende de… |
|---|---|---|---|
| **Conceptual** | ¿**Qué** información hay que guardar? | Diagrama **Entidad/Relación** | Solo del problema |
| **Lógica** | ¿**Cómo** se organiza en el modelo de datos elegido? | **Esquema relacional** (tablas, claves) normalizado | Del **tipo de SGBD** (relacional, documental…) |
| **Física** | ¿**Cómo** se implementa en un producto concreto? | Sentencias **SQL** (`CREATE TABLE`, índices) | Del **SGBD concreto** (Oracle, PostgreSQL…) |

**Metodologías:** en la Administración española se usó durante años **Métrica v3** (metodología de planificación, desarrollo y mantenimiento de sistemas de información del Consejo Superior de Administración Electrónica). En su proceso de **Análisis del Sistema de Información (ASI)** se elabora el **modelo lógico de datos normalizado**, y en el de **Diseño (DSI)** el **modelo físico**. Lo verás en el tema 9.

## 2. El modelo Entidad/Relación (E/R)

Lo propuso **Peter Chen** en **1976**. Es un modelo **conceptual** y gráfico.

### 2.1 Entidades

Una **entidad** es un **objeto del mundo real**, distinguible de los demás, sobre el que queremos guardar información: EMPLEADO, EXPEDIENTE, CIUDADANO, DEPARTAMENTO.

| Tipo | Definición | Ejemplo | Notación de Chen |
|---|---|---|---|
| **Fuerte (regular)** | Existe por sí misma; tiene identificador propio | EMPLEADO | Rectángulo simple |
| **Débil** | **Depende** de otra (la fuerte) para existir o identificarse | FAMILIAR de un empleado; LÍNEA de una factura | Rectángulo **doble** |

**Tipos de dependencia de una entidad débil:**

* **En existencia:** si desaparece la entidad fuerte, desaparece la débil (los FAMILIARES de un empleado que se va).
* **En identificación:** además, la débil **no puede identificarse por sí sola**; necesita la clave de la fuerte. Ejemplo: la LÍNEA n.º 3 solo tiene sentido como «línea 3 de la factura F-2026-15».

### 2.2 Atributos

Un **atributo** es una **propiedad** de una entidad (o de una relación).

| Tipo | Definición | Ejemplo | Notación de Chen |
|---|---|---|---|
| **Identificador (clave)** | Identifica de forma única cada ocurrencia | NIF del empleado | Óvalo con el nombre **subrayado** |
| **Simple** | No se puede dividir | edad | Óvalo |
| **Compuesto** | Se divide en otros | dirección = calle + número + CP + municipio | Óvalo con óvalos colgando |
| **Monovaluado** | Un solo valor | fecha de nacimiento | Óvalo |
| **Multivaluado** | **Varios valores** para la misma ocurrencia | **teléfonos** de un ciudadano | Óvalo **doble** |
| **Derivado (calculado)** | Se calcula a partir de otros | **edad** (a partir de la fecha de nacimiento) | Óvalo **discontinuo** |
| **Opcional** | Puede no tener valor (nulo) | segundo apellido | |

### 2.3 Relaciones (interrelaciones)

Una **relación** es una **asociación** entre entidades: un EMPLEADO **trabaja en** un DEPARTAMENTO.

**Grado de una relación (número de entidades que participan):**

| Grado | Ejemplo |
|---|---|
| **Unaria (reflexiva o recursiva)** | Un EMPLEADO **es jefe de** otros EMPLEADOS |
| **Binaria** | EMPLEADO **trabaja en** DEPARTAMENTO (la más común) |
| **Ternaria** | PROFESOR **imparte** ASIGNATURA en un AULA |
| N-aria | Más de tres entidades (raras) |

**Cardinalidad (tipo de correspondencia):** cuántas ocurrencias de una entidad se relacionan con **una** de la otra.

| Tipo | Lectura | Ejemplo |
|---|---|---|
| **1:1** (uno a uno) | Cada A con **una** B, y cada B con **una** A | MINISTERIO **tiene** un MINISTRO |
| **1:N** (uno a muchos) | Cada A con **muchas** B; cada B con **una** A | DEPARTAMENTO **tiene** muchos EMPLEADOS; cada empleado está en un departamento |
| **N:M** (muchos a muchos) | Cada A con **muchas** B, y cada B con **muchas** A | EMPLEADO **asiste a** CURSOS: un empleado hace muchos cursos y cada curso tiene muchos alumnos |

**Participación (cardinalidad mínima y máxima):** se escribe **(mín, máx)** al lado de cada entidad.

* Mínima **0** = participación **opcional**; mínima **1** = participación **obligatoria**.
* Máxima **1** o **N**.

**Ejemplo leído paso a paso.** «Un departamento tiene **(0,N)** empleados» y «un empleado pertenece a **(1,1)** departamento»:

* Un departamento puede no tener empleados (0) o tener muchos (N).
* Un empleado pertenece obligatoriamente (1) a un único (1) departamento.
* La cardinalidad de la relación es **1:N**.

```mermaid
erDiagram
    DEPARTAMENTO ||--o{ EMPLEADO : "tiene"
    EMPLEADO }o--o{ CURSO : "asiste a"
    EMPLEADO |o--o{ EMPLEADO : "es jefe de"
    EMPLEADO ||--o{ FAMILIAR : "tiene (débil)"
    DEPARTAMENTO {
        string cod_dep PK
        string nombre
        string planta
    }
    EMPLEADO {
        string nif PK
        string nombre
        date fecha_nac
        string cod_dep FK
    }
    CURSO {
        string cod_curso PK
        string titulo
        int horas
    }
    FAMILIAR {
        string nif_empleado PK
        int num_orden PK
        string nombre
        string parentesco
    }
```

**Cómo leer la notación «pata de gallo» (*crow's foot*) que usan muchas herramientas:**

| Símbolo en el extremo | Significado |
|---|---|
| `\|\|` (dos rayas) | Exactamente uno **(1,1)** |
| `o\|` (círculo y raya) | Cero o uno **(0,1)** |
| `\|{` (raya y pata de gallo) | Uno o muchos **(1,N)** |
| `o{` (círculo y pata de gallo) | Cero o muchos **(0,N)** |

**Atributos de una relación:** a veces un dato no pertenece a ninguna entidad, sino a la **relación**. Ejemplo: la **nota** que saca un empleado en un curso no es del empleado (tiene muchas notas) ni del curso (tiene muchas notas): es de la relación **ASISTE A**. Esto ocurre típicamente en las relaciones **N:M**.

### 2.4 El modelo E/R extendido

**Generalización / especialización (jerarquías, relación «ES UN»):** una **superentidad** con atributos comunes y **subentidades** con atributos propios.

```mermaid
flowchart TB
    E["EMPLEADO_PUBLICO<br/>(nif, nombre, fecha_alta)"] --> F["FUNCIONARIO<br/>(cuerpo, grado)"]
    E --> L["LABORAL<br/>(convenio, categoría)"]
    E --> V["EVENTUAL<br/>(cargo_asesorado)"]
```

| Restricción | Significado | En el ejemplo |
|---|---|---|
| **Total** | Toda ocurrencia de la superentidad pertenece a **alguna** subentidad | Todo empleado público es funcionario, laboral o eventual |
| **Parcial** | Puede haber ocurrencias que no estén en ninguna subentidad | |
| **Exclusiva (disjunta)** | Cada ocurrencia pertenece a **una sola** subentidad | Nadie es a la vez funcionario y laboral |
| **Solapada (inclusiva)** | Puede pertenecer a **varias** | Una PERSONA puede ser a la vez EMPLEADO y CIUDADANO solicitante |

**Agregación:** tratar una **relación** (con sus entidades) como si fuera una **entidad** para relacionarla con otra. Ejemplo: la relación «EMPLEADO participa en PROYECTO» se agrega para relacionarla con MÁQUINA («usa»).

## 3. Diagramas de flujo de datos (DFD)

Mientras el modelo E/R describe los **datos**, los **DFD** describen los **procesos**: cómo **fluye** la información por el sistema y cómo se **transforma**.

| Elemento | Significado | Símbolo (Yourdon/DeMarco) |
|---|---|---|
| **Entidad externa** | Origen o destino de los datos fuera del sistema (ciudadano, otro organismo) | Rectángulo |
| **Proceso** | Transforma los datos de entrada en datos de salida | Círculo (burbuja) |
| **Almacén de datos** | Datos en reposo (un fichero, una tabla) | Dos líneas paralelas |
| **Flujo de datos** | Datos en movimiento | Flecha con nombre |

```mermaid
flowchart LR
    C["CIUDADANO<br/>(entidad externa)"] -- "solicitud" --> P1(("1. Registrar<br/>solicitud"))
    P1 -- "datos de la solicitud" --> A1[("= EXPEDIENTES =")]
    P1 -- "justificante" --> C
    A1 -- "expediente" --> P2(("2. Resolver<br/>expediente"))
    P2 -- "resolución" --> C
    P2 -- "datos de pago" --> T["TESORO PÚBLICO<br/>(entidad externa)"]
```

**Reglas de construcción:**

* **Descomposición en niveles:** el **diagrama de contexto (nivel 0)** muestra todo el sistema como **un único proceso** con sus entidades externas. Después se explota en el **nivel 1** (procesos principales: 1, 2, 3…), el nivel 2 (1.1, 1.2…), etc.
* **Balanceo:** los flujos de entrada y salida de un proceso deben **coincidir** con los de su explosión en el nivel inferior.
* **Prohibido:** un flujo directo **entre dos entidades externas**, **entre dos almacenes** o **entre una entidad externa y un almacén**. Siempre debe pasar **por un proceso**.
* Un proceso debe tener al menos **una entrada y una salida** (si no, es un «agujero negro» o un «milagro»).
* Los **procesos primitivos** (los que ya no se descomponen) se describen con **especificaciones** (pseudocódigo, tablas de decisión…).

## 4. Del modelo E/R al modelo relacional (diseño lógico)

### 4.1 Reglas de transformación

| Elemento E/R | Transformación al modelo relacional |
|---|---|
| **Entidad fuerte** | **Una tabla**. El identificador se convierte en la **clave primaria**. |
| **Atributo compuesto** | Se descompone en sus atributos simples (calle, número, CP…) |
| **Atributo multivaluado** | **Una tabla nueva** con la clave de la entidad + el atributo, que juntos forman la clave primaria. TELEFONO(**nif**, **telefono**) |
| **Atributo derivado** | Normalmente **no se guarda** (se calcula al consultar) |
| **Relación 1:N** | La clave primaria del lado **1** pasa como **clave ajena** a la tabla del lado **N**. EMPLEADO(nif, nombre, *cod_dep*) |
| **Relación N:M** | **Una tabla nueva** cuya clave primaria es la **combinación** de las claves primarias de ambas entidades, más los atributos de la relación. ASISTE(**nif**, **cod_curso**, nota) |
| **Relación 1:1** | La clave de una pasa como **clave ajena** (y única) a la otra; preferiblemente a la que tiene participación **obligatoria**. O bien se **fusionan** en una tabla. |
| **Relación reflexiva 1:N** | Clave ajena a la **misma tabla**. EMPLEADO(nif, nombre, *nif_jefe*) |
| **Relación ternaria** | Una tabla con las claves de las tres entidades |
| **Entidad débil** | Una tabla cuya clave primaria incluye la **clave de la entidad fuerte** + su propio discriminador. FAMILIAR(**nif_empleado**, **num_orden**, nombre) |
| **Jerarquía** | Tres opciones: (1) **una tabla** para todo, con un campo «tipo» y columnas que pueden ser nulas; (2) **una tabla por subentidad**, repitiendo los atributos comunes; (3) **una tabla para la superentidad y otra para cada subentidad**, que comparten la clave primaria |

### 4.2 Ejemplo completo

Del diagrama E/R del apartado 2.3 salen estas tablas (subrayado = clave primaria; cursiva = clave ajena):

| Tabla | Columnas |
|---|---|
| DEPARTAMENTO | (**cod_dep**, nombre, planta) |
| EMPLEADO | (**nif**, nombre, fecha_nac, *cod_dep*, *nif_jefe*) |
| CURSO | (**cod_curso**, titulo, horas) |
| ASISTE | (***nif***, ***cod_curso***, nota) ← tabla nueva de la relación N:M |
| FAMILIAR | (***nif_empleado***, **num_orden**, nombre, parentesco) ← entidad débil |

> [!TIP]
> **Truco para el supuesto: ¿cuántas tablas salen?** Cuenta: **1 por entidad** + **1 por cada relación N:M** + **1 por cada atributo multivaluado** (+ las de las jerarquías según la opción). Las relaciones **1:N y 1:1 no generan tabla** (solo una clave ajena).

## 5. Normalización

### 5.1 Para qué sirve

La **normalización** es un proceso para **eliminar la redundancia** y las **anomalías** de las tablas, dividiéndolas de forma controlada **sin perder información**. Se basa en las **dependencias funcionales**.

**Anomalías de una tabla mal diseñada.** Imagina esta tabla de formación:

| nrp | nombre | unidad | tel_unidad | cod_curso | titulo_curso | horas | nota |
|---|---|---|---|---|---|---|---|
| A01 | Ana | Sistemas | 910001 | C1 | SQL avanzado | 20 | 9 |
| A01 | Ana | Sistemas | 910001 | C2 | Linux | 30 | 7 |
| B02 | Luis | Desarrollo | 910002 | C1 | SQL avanzado | 20 | 6 |

| Anomalía | Ejemplo |
|---|---|
| **De inserción** | No puedo dar de alta un curso nuevo hasta que alguien se matricule en él |
| **De modificación** | Si el curso C1 pasa a tener 25 horas, hay que cambiar **varias filas** (y si me dejo una, hay **inconsistencia**) |
| **De borrado** | Si Luis se da de baja del curso C1 y era su única fila, **pierdo** también que existe la unidad «Desarrollo» y su teléfono |

### 5.2 Dependencias funcionales

**X → Y** («X determina funcionalmente a Y»): para cada valor de X hay **un único valor** de Y.

* nrp → nombre (cada NRP tiene un solo nombre).
* cod_curso → titulo_curso, horas.
* (nrp, cod_curso) → nota.
* unidad → tel_unidad.

| Tipo de dependencia | Definición | Ejemplo |
|---|---|---|
| **Completa (plena)** | Y depende de **toda** la clave X, no de una parte | (nrp, cod_curso) → nota |
| **Parcial** | Y depende solo de **una parte** de una clave compuesta | (nrp, cod_curso) → nombre, porque basta con nrp |
| **Transitiva** | X → Y y Y → Z, luego X → Z **a través de** Y (siendo Y no clave) | nrp → unidad → tel_unidad |

### 5.3 Las formas normales

```mermaid
flowchart TB
    N0["Sin normalizar<br/>(grupos repetitivos)"] -->|"Valores atómicos,<br/>sin grupos repetitivos"| N1["<b>1FN</b>"]
    N1 -->|"Sin dependencias parciales<br/>de la clave"| N2["<b>2FN</b>"]
    N2 -->|"Sin dependencias transitivas"| N3["<b>3FN</b>"]
    N3 -->|"Todo determinante<br/>es clave candidata"| NBC["<b>FNBC</b>"]
    NBC -->|"Sin dependencias<br/>multivaluadas"| N4["<b>4FN</b>"]
    N4 -->|"Sin dependencias<br/>de combinación (join)"| N5["<b>5FN</b>"]
```

| Forma normal | Condición | Frase para recordarla |
|---|---|---|
| **1FN** | Todos los atributos son **atómicos** (un solo valor por celda) y **no hay grupos repetitivos** | «Un valor por celda» |
| **2FN** | Está en 1FN y todo atributo **no clave** depende **completamente** de la clave primaria (**sin dependencias parciales**) | «Depende de **toda** la clave» |
| **3FN** | Está en 2FN y **no hay dependencias transitivas** (ningún atributo no clave depende de otro atributo no clave) | «… y **nada más que** de la clave» |
| **FNBC** (Boyce-Codd) | Para toda dependencia X → Y no trivial, **X es superclave** | «Todo determinante es clave candidata» |
| **4FN** | Está en FNBC y no tiene **dependencias multivaluadas** no triviales | |
| **5FN** | Está en 4FN y no tiene **dependencias de combinación (*join*)** | |

> [!TIP]
> **La frase clásica (Bill Kent):** «Cada atributo no clave debe depender **de la clave** (1FN), **de toda la clave** (2FN) **y de nada más que de la clave** (3FN)… **con la ayuda de Codd**».

> [!WARNING]
> **Si la clave primaria es simple (una sola columna), la tabla en 1FN ya está automáticamente en 2FN**, porque no puede haber dependencias parciales. Es una pregunta trampa habitual.

### 5.4 Ejemplo completo de normalización paso a paso

**Partimos de la tabla sin normalizar** (un registro por empleado, con un **grupo repetitivo** de cursos):

| nrp | nombre | unidad | tel_unidad | cursos (cod, título, horas, nota) |
|---|---|---|---|---|
| A01 | Ana | Sistemas | 910001 | (C1, SQL avanzado, 20, 9), (C2, Linux, 30, 7) |
| B02 | Luis | Desarrollo | 910002 | (C1, SQL avanzado, 20, 6) |

**Paso 1 → 1FN:** eliminamos el grupo repetitivo; una fila por cada empleado y curso. Clave primaria: **(nrp, cod_curso)**.

FORMACION(**nrp**, **cod_curso**, nombre, unidad, tel_unidad, titulo_curso, horas, nota)

**Paso 2 → 2FN:** eliminamos las dependencias **parciales**:

* nrp → nombre, unidad, tel_unidad (solo dependen de una parte de la clave)
* cod_curso → titulo_curso, horas (ídem)

| Tabla | Clave |
|---|---|
| EMPLEADO(**nrp**, nombre, unidad, tel_unidad) | nrp |
| CURSO(**cod_curso**, titulo_curso, horas) | cod_curso |
| MATRICULA(***nrp***, ***cod_curso***, nota) | (nrp, cod_curso) |

**Paso 3 → 3FN:** eliminamos la dependencia **transitiva** nrp → unidad → tel_unidad:

| Tabla final | Clave |
|---|---|
| EMPLEADO(**nrp**, nombre, *unidad*) | nrp |
| UNIDAD(**unidad**, tel_unidad) | unidad |
| CURSO(**cod_curso**, titulo_curso, horas) | cod_curso |
| MATRICULA(***nrp***, ***cod_curso***, nota) | (nrp, cod_curso) |

✅ Ya no hay anomalías: el curso puede existir sin alumnos, el cambio de horas se hace en un solo sitio y borrar una matrícula no borra la unidad.

### 5.5 Ejemplo de FNBC

Tabla TUTORIA(**alumno**, **asignatura**, profesor) con estas reglas: cada alumno tiene un profesor por asignatura, y **cada profesor imparte una sola asignatura** (profesor → asignatura).

* Clave primaria: (alumno, asignatura). Está en **3FN** (profesor es atributo no clave, pero asignatura es parte de la clave, así que no viola la 3FN).
* **No está en FNBC**: el determinante «profesor» **no es superclave**.
* Solución: PROFESOR(**profesor**, asignatura) y TUTORIA(**alumno**, **profesor**).

### 5.6 Desnormalización

A veces, por **rendimiento**, se **desnormaliza** a propósito: se introduce redundancia controlada para evitar *joins* costosos. Es típico de los **almacenes de datos** (esquema en estrella, tema 6 del Bloque II) y de los informes. Debe hacerse **conscientemente**, documentándolo y controlando la consistencia (con disparadores o procesos).

## 6. Diseño físico

En el diseño físico se decide **cómo** se implementa el modelo lógico en un SGBD concreto:

| Decisión | Ejemplos |
|---|---|
| **Tipos de datos** | `VARCHAR(100)` frente a `CHAR(9)` para el NIF, `DECIMAL(10,2)` para importes (nunca `FLOAT`), `DATE` / `TIMESTAMP` |
| **Restricciones** | `PRIMARY KEY`, `FOREIGN KEY … ON DELETE`, `UNIQUE`, `NOT NULL`, `CHECK (nota BETWEEN 0 AND 10)`, `DEFAULT` |
| **Índices** | Sobre las claves ajenas y las columnas que más se filtran (`WHERE`) u ordenan; índices compuestos; índices únicos |
| **Particionado** | Dividir tablas enormes (por año, por rango, por lista o por hash) |
| **Almacenamiento** | *Tablespaces*, ficheros, compresión |
| **Seguridad** | Usuarios, roles, privilegios, **cifrado** de columnas sensibles |
| **Vistas** | Para simplificar y restringir el acceso |
| **Desnormalización** controlada | Solo si hay problemas de rendimiento demostrados |

```sql
CREATE TABLE unidad (
    unidad      VARCHAR(50)  PRIMARY KEY,
    tel_unidad  CHAR(9)      NOT NULL
);

CREATE TABLE empleado (
    nrp     CHAR(3)      PRIMARY KEY,
    nombre  VARCHAR(100) NOT NULL,
    unidad  VARCHAR(50)  REFERENCES unidad(unidad) ON DELETE RESTRICT
);

CREATE TABLE curso (
    cod_curso     CHAR(2)      PRIMARY KEY,
    titulo_curso  VARCHAR(100) NOT NULL,
    horas         INTEGER      CHECK (horas > 0)
);

CREATE TABLE matricula (
    nrp        CHAR(3) REFERENCES empleado(nrp) ON DELETE CASCADE,
    cod_curso  CHAR(2) REFERENCES curso(cod_curso),
    nota       DECIMAL(4,2) CHECK (nota BETWEEN 0 AND 10),
    PRIMARY KEY (nrp, cod_curso)
);

CREATE INDEX idx_matricula_curso ON matricula(cod_curso);
```

## 7. Resumen para repasar

* **Conceptual (E/R) → lógico (relacional, normalizado) → físico (SQL de un SGBD).**
* **E/R (Chen, 1976):** entidades **fuertes y débiles** (rectángulo doble), atributos (identificador subrayado, **multivaluado = óvalo doble**, **derivado = discontinuo**), relaciones (grado: unaria, binaria, ternaria).
* **Cardinalidad 1:1, 1:N, N:M**; participación **(mín, máx)**: 0 = opcional, 1 = obligatoria.
* **Jerarquías:** total/parcial, exclusiva/solapada.
* **DFD:** entidades externas, procesos, almacenes y flujos. **Nunca** flujo directo entre externa-externa, almacén-almacén o externa-almacén. Contexto = nivel 0. **Balanceo.**
* **Paso a tablas:** 1:N → FK en el lado N; **N:M → tabla nueva**; multivaluado → tabla nueva; débil → PK compuesta.
* **1FN** atómico; **2FN** sin dependencias **parciales**; **3FN** sin **transitivas**; **FNBC** todo determinante es clave candidata; **4FN** multivaluadas; **5FN** *join*.
* Clave simple + 1FN ⇒ ya está en **2FN**.

## 🧪 Test de autoevaluación

**1.** ¿Quién propuso el modelo Entidad/Relación?
- a) Edgar F. Codd
- b) Peter Chen
- c) Raymond Boyce
- d) Tom DeMarco

<details><summary>Solución</summary>

**Correcta: b)** Peter Chen lo propuso en 1976. Codd propuso el modelo relacional (1970) y DeMarco popularizó los DFD.

</details>

**2.** En la notación de Chen, un atributo multivaluado se representa con:
- a) Un óvalo subrayado
- b) Un óvalo doble
- c) Un óvalo discontinuo
- d) Un rectángulo doble

<details><summary>Solución</summary>

**Correcta: b)** El óvalo doble representa un atributo multivaluado. El subrayado indica el identificador, el discontinuo un atributo derivado y el rectángulo doble una entidad débil.

</details>

**3.** En un ministerio, cada empleado puede asistir a varios cursos y cada curso puede tener varios empleados. ¿Qué tipo de relación es?
- a) 1:1
- b) 1:N
- c) N:M
- d) Reflexiva

<details><summary>Solución</summary>

**Correcta: c)** Es una relación muchos a muchos (N:M), que al pasar al modelo relacional genera una tabla nueva.

</details>

**4.** Al transformar una relación 1:N al modelo relacional:
- a) Se crea siempre una tabla nueva
- b) La clave primaria del lado 1 se propaga como clave ajena a la tabla del lado N
- c) La clave primaria del lado N se propaga a la tabla del lado 1
- d) Se fusionan las dos tablas

<details><summary>Solución</summary>

**Correcta: b)** En una relación 1:N la clave del lado «uno» pasa como clave ajena a la tabla del lado «muchos». Solo las N:M generan tabla nueva.

</details>

**5.** Un diagrama E/R tiene 4 entidades, 2 relaciones 1:N, 2 relaciones N:M y 1 atributo multivaluado. ¿Cuántas tablas se obtienen al pasarlo al modelo relacional?
- a) 4
- b) 6
- c) 7
- d) 9

<details><summary>Solución</summary>

**Correcta: c)** 4 (entidades) + 2 (relaciones N:M) + 1 (atributo multivaluado) = **7**. Las relaciones 1:N solo añaden claves ajenas.

</details>

**6.** Una entidad que no puede identificarse por sí misma y necesita la clave de otra entidad es una entidad:
- a) Fuerte
- b) Débil por identificación
- c) Débil por existencia solamente
- d) Agregada

<details><summary>Solución</summary>

**Correcta: b)** La dependencia en identificación implica que la clave de la entidad débil incluye la clave de la entidad fuerte.

</details>

**7.** En una jerarquía en la que todo empleado público debe ser funcionario, laboral o eventual, y nadie puede ser dos cosas a la vez, la especialización es:
- a) Parcial y solapada
- b) Total y exclusiva
- c) Parcial y exclusiva
- d) Total y solapada

<details><summary>Solución</summary>

**Correcta: b)** Es total (todos pertenecen a alguna subentidad) y exclusiva (cada uno solo a una).

</details>

**8.** En un diagrama de flujo de datos, ¿cuál de los siguientes flujos está PERMITIDO?
- a) De una entidad externa a otra entidad externa
- b) De un almacén de datos a otro almacén
- c) De una entidad externa a un proceso
- d) De una entidad externa a un almacén de datos

<details><summary>Solución</summary>

**Correcta: c)** Todo flujo debe pasar por un proceso. Los flujos entre entidades externas, entre almacenes o entre una entidad externa y un almacén no están permitidos.

</details>

**9.** El diagrama de contexto de un DFD representa:
- a) Todo el sistema como un único proceso con sus entidades externas
- b) El detalle de los procesos primitivos
- c) El modelo de datos del sistema
- d) La estructura física de la base de datos

<details><summary>Solución</summary>

**Correcta: a)** El diagrama de contexto (nivel 0) muestra el sistema como un solo proceso y sus relaciones con las entidades externas.

</details>

**10.** Una tabla está en 2FN si está en 1FN y:
- a) No tiene dependencias transitivas
- b) Todos los atributos no clave dependen completamente de la clave primaria
- c) Todo determinante es clave candidata
- d) No tiene dependencias multivaluadas

<details><summary>Solución</summary>

**Correcta: b)** La 2FN elimina las dependencias parciales. La 3FN elimina las transitivas y la FNBC exige que todo determinante sea clave candidata.

</details>

**11.** Una tabla en 1FN cuya clave primaria está formada por un solo atributo:
- a) Está necesariamente en 2FN
- b) Está necesariamente en 3FN
- c) No puede estar en 2FN
- d) Está necesariamente en FNBC

<details><summary>Solución</summary>

**Correcta: a)** Sin clave compuesta no puede haber dependencias parciales, así que está en 2FN. Puede tener dependencias transitivas, por lo que no está necesariamente en 3FN.

</details>

**12.** En la tabla EMPLEADO(nif, nombre, cod_dep, nombre_dep), con nif como clave primaria, se cumple cod_dep → nombre_dep. ¿En qué forma normal está como máximo?
- a) 1FN
- b) 2FN
- c) 3FN
- d) FNBC

<details><summary>Solución</summary>

**Correcta: b)** Está en 2FN (clave simple), pero no en 3FN porque hay una dependencia transitiva: nif → cod_dep → nombre_dep.

</details>

**13.** ¿Qué tipo de anomalía se produce cuando no se puede registrar un nuevo curso hasta que algún empleado se matricule en él?
- a) Anomalía de inserción
- b) Anomalía de modificación
- c) Anomalía de borrado
- d) Anomalía de lectura

<details><summary>Solución</summary>

**Correcta: a)** No poder insertar un dato sin otro dato no relacionado es una anomalía de inserción.

</details>

**14.** En la Forma Normal de Boyce-Codd (FNBC):
- a) No puede haber atributos multivaluados
- b) Todo determinante debe ser clave candidata
- c) No puede haber claves compuestas
- d) Todos los atributos deben ser numéricos

<details><summary>Solución</summary>

**Correcta: b)** La FNBC exige que, para toda dependencia funcional no trivial X → Y, X sea superclave (todo determinante es clave candidata).

</details>

**15.** La 4FN elimina:
- a) Las dependencias parciales
- b) Las dependencias transitivas
- c) Las dependencias multivaluadas
- d) Las dependencias de combinación (join)

<details><summary>Solución</summary>

**Correcta: c)** La 4FN elimina las dependencias multivaluadas. La 5FN elimina las de combinación.

</details>

**16.** En el modelo E/R, la nota que obtiene un empleado en un curso (relación N:M ASISTE) es:
- a) Un atributo de EMPLEADO
- b) Un atributo de CURSO
- c) Un atributo de la relación ASISTE
- d) Una entidad débil

<details><summary>Solución</summary>

**Correcta: c)** La nota no pertenece ni al empleado ni al curso por separado, sino a la combinación de ambos: es un atributo de la relación.

</details>
