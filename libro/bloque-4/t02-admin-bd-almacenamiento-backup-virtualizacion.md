# Tema 2. Administración de bases de datos, almacenamiento, copias de seguridad y virtualización

> **Programa oficial (resumen):** Administración de bases de datos. Sistemas de almacenamiento y su virtualización. Políticas, sistemas y procedimientos de backup y su control. Virtualización de servidores.

## Mapa del tema

```mermaid
mindmap
  root((Tema 2))
    Administración de BD
      Funciones del DBA
      Instalación y parámetros
      Seguridad
      Rendimiento
      Alta disponibilidad
    Almacenamiento
      RAID
      DAS NAS SAN
      iSCSI y Fibre Channel
      Objetos
      Virtualización del almacenamiento
    Copias de seguridad
      Completa incremental diferencial
      Regla 3-2-1
      RPO y RTO
      Soportes
      Pruebas de restauración
    Virtualización
      Hipervisores tipo 1 y 2
      Productos
      Funciones
      VDI
```

## 1. Administración de bases de datos

### 1.1 Funciones del administrador de bases de datos (DBA)

| Función | Tareas |
|---|---|
| **Instalación y configuración** | Instalar el SGBD, crear las bases de datos, ajustar los **parámetros** (memoria, conexiones) |
| **Diseño físico** | *Tablespaces*, ficheros de datos, índices, **particionado** |
| **Seguridad** | Usuarios, **roles**, privilegios (GRANT/REVOKE), **cifrado** (TDE), **auditoría** |
| **Copias y recuperación** | Planificar las copias, **probar la restauración**, recuperación a un momento dado |
| **Rendimiento** (*tuning*) | Analizar **planes de ejecución**, crear índices, actualizar **estadísticas**, detectar consultas lentas y **bloqueos** |
| **Disponibilidad** | Réplicas, clústeres, *failover* |
| **Mantenimiento** | Reorganizar índices, purgar datos, **aplicar parches**, actualizar versiones |
| **Monitorización** | Espacio, crecimiento, sesiones, errores |
| **Integridad** | Restricciones, comprobaciones de consistencia |

### 1.2 Arquitectura y conceptos de administración

| Concepto | Descripción |
|---|---|
| **Instancia** | Los **procesos y la memoria** del SGBD en ejecución |
| **Base de datos** | Los **ficheros** físicos con los datos |
| **Tablespace** (Oracle, PostgreSQL) | Contenedor **lógico** de almacenamiento que agrupa ficheros de datos |
| **Diccionario de datos / catálogo** | **Metadatos**: descripción de todos los objetos (tablas, columnas, usuarios). En el estándar, `INFORMATION_SCHEMA` |
| **Ficheros de registro de transacciones** (*redo log*, WAL, *transaction log*) | Registran **todos los cambios** antes de aplicarlos (**escritura anticipada, WAL**): garantizan la **durabilidad** y permiten la **recuperación** tras un fallo |
| **Caché de datos** (*buffer pool*) | Bloques de datos en memoria para evitar lecturas de disco |
| **Optimizador** | Decide el **plan de ejecución** más eficiente de cada consulta (basado en **costes** y **estadísticas**) |
| **Punto de control** (*checkpoint*) | Momento en que se escriben a disco los bloques modificados en memoria |

```sql
EXPLAIN SELECT * FROM expediente WHERE nif = '12345678Z';
-- Si muestra "Seq Scan" (recorrido completo) en una tabla grande, falta un índice:
CREATE INDEX idx_exp_nif ON expediente(nif);
-- Ahora: "Index Scan using idx_exp_nif"
```

**Índices:** aceleran las **consultas** (búsquedas, *joins*, ordenaciones), pero **ralentizan las escrituras** (INSERT, UPDATE, DELETE), porque hay que actualizarlos, y **ocupan espacio**. El tipo más común es el **árbol B+**; también hay índices **hash** (igualdades), **de mapa de bits** (columnas con pocos valores distintos, típico de almacenes de datos) y de texto completo.

### 1.3 Seguridad de las bases de datos

* **Mínimo privilegio:** cada aplicación con su **propio usuario** y solo los permisos necesarios; **nunca** conectar las aplicaciones como administrador (`sys`, `sa`, `postgres`).
* **Roles** para agrupar privilegios.
* **Cifrado:** en **tránsito** (TLS) y en **reposo** (**TDE**, *Transparent Data Encryption*, cifra los ficheros de datos y las copias); **cifrado de columnas** con datos especialmente sensibles.
* **Enmascaramiento** y **anonimización** de datos para entornos de pruebas.
* **Auditoría** de los accesos y cambios (quién consultó datos personales).
* **Bastionado:** cambiar las contraseñas por defecto, desactivar funciones innecesarias, aplicar parches.

### 1.4 Alta disponibilidad de las bases de datos

| Técnica | Descripción |
|---|---|
| **Replicación** | Copiar los datos a otro servidor. **Síncrona** (la transacción no se confirma hasta que la réplica la recibe: **sin pérdida de datos**, más latencia) o **asíncrona** (más rápida, puede perder las últimas transacciones) |
| **Primario/réplica** (maestro/esclavo) | Escrituras en el primario; las réplicas sirven **lecturas** y toman el relevo si cae el primario |
| **Clúster activo-pasivo** | Un nodo trabaja y otro espera para tomar el relevo (*failover*) |
| **Clúster activo-activo** | Varios nodos atienden peticiones a la vez (Oracle **RAC**) |
| **Productos** | **Oracle Data Guard** y **RAC**, **SQL Server Always On**, **PostgreSQL** (replicación en *streaming*, Patroni), **MySQL** (Group Replication, InnoDB Cluster), **MariaDB Galera** |

## 2. Sistemas de almacenamiento

### 2.1 RAID

**RAID** (*Redundant Array of Independent Disks*) combina **varios discos** en una unidad lógica para obtener **rendimiento**, **redundancia** o ambas cosas. Puede implementarse por **hardware** (controladora con caché y batería) o por **software** (Linux `mdadm`, espacios de almacenamiento de Windows, ZFS).

> [!CAUTION]
> **RAID NO es una copia de seguridad.** Protege frente al **fallo de un disco**, pero **no** frente a un borrado accidental, un **ransomware**, la corrupción lógica, un incendio o un fallo de la controladora: el error se replica al instante en todos los discos.

| Nivel | Técnica | Discos mín. | Capacidad útil (n discos de C) | Tolera el fallo de | Rendimiento | Uso típico |
|---|---|---|---|---|---|---|
| **RAID 0** | **Striping** (reparto en bandas) **sin redundancia** | 2 | **n × C** (100 %) | **Ningún disco** (si falla uno, se pierde todo) | **Lectura y escritura muy rápidas** | Datos temporales, edición de vídeo |
| **RAID 1** | **Espejo** (*mirroring*): copia idéntica | 2 | **C** (50 % con 2 discos) | **1 disco** (con 2) | Lectura buena; escritura normal | **Sistema operativo**, datos críticos pequeños |
| **RAID 5** | Bandas con **paridad distribuida** | **3** | **(n − 1) × C** | **1 disco** | Lectura buena; **escritura penalizada** (cálculo de paridad) | Servidores de ficheros, uso general |
| **RAID 6** | Bandas con **doble paridad** distribuida | **4** | **(n − 2) × C** | **2 discos** | Escritura más penalizada | Discos grandes (reconstrucciones largas) |
| **RAID 10 (1+0)** | **Espejos** y, sobre ellos, **bandas** | **4** | **n/2 × C** (50 %) | **1 disco por espejo** (hasta n/2 si no son del mismo espejo) | **Muy alto** | **Bases de datos**, cargas intensivas de escritura |

```mermaid
flowchart TB
    subgraph R0["RAID 0 (striping)"]
      a1["Disco 1<br/>A1 · A3 · A5"]
      a2["Disco 2<br/>A2 · A4 · A6"]
    end
    subgraph R1["RAID 1 (espejo)"]
      b1["Disco 1<br/>A1 · A2 · A3"]
      b2["Disco 2<br/>A1 · A2 · A3"]
    end
    subgraph R5["RAID 5 (paridad distribuida)"]
      c1["Disco 1<br/>A1 · B1 · <b>Pc</b>"]
      c2["Disco 2<br/>A2 · <b>Pb</b> · C1"]
      c3["Disco 3<br/><b>Pa</b> · B2 · C2"]
    end
```

**Ejemplo de cálculo.** Con **6 discos de 4 TB**:

| Nivel | Capacidad útil | Fallos tolerados |
|---|---|---|
| RAID 0 | 6 × 4 = **24 TB** | 0 |
| RAID 1 (espejo de 6, poco habitual) | **4 TB** | 5 |
| RAID 5 | (6 − 1) × 4 = **20 TB** | 1 |
| RAID 6 | (6 − 2) × 4 = **16 TB** | 2 |
| RAID 10 | 6/2 × 4 = **12 TB** | 1 garantizado (hasta 3) |

**¿Cómo funciona la paridad?** Se calcula con **XOR**: si A1 = 1010 y A2 = 0110, la paridad P = A1 ⊕ A2 = **1100**. Si se pierde A2, se reconstruye: A1 ⊕ P = 1010 ⊕ 1100 = **0110** ✓.

**Otros conceptos:**

* **Disco de reserva en caliente (*hot spare*):** disco que **sustituye automáticamente** al que falla y la reconstrucción empieza sola.
* **Intercambio en caliente (*hot swap*):** cambiar un disco **sin apagar** el sistema.
* **Reconstrucción (*rebuild*):** al sustituir el disco, se regeneran sus datos. Durante ese tiempo el RAID está **degradado** y es **vulnerable** (por eso en discos grandes se prefiere RAID 6).
* **RAID 50 / 60:** bandas sobre grupos RAID 5 / RAID 6.
* **JBOD** (*Just a Bunch Of Disks*): discos concatenados sin RAID.

### 2.2 Tipos de soportes

| Soporte | Características |
|---|---|
| **HDD** (disco duro magnético) | Barato por GB, grandes capacidades; lento en accesos aleatorios. Interfaces **SATA**, **SAS** (servidores, más fiable) |
| **SSD** (estado sólido, memoria flash) | **Muy rápido**, sin partes móviles; más caro por GB; vida limitada en escrituras. Interfaz **NVMe** (sobre PCIe) mucho más rápida que SATA |
| **Cinta magnética** (**LTO**) | **Muy barata** por TB, **gran capacidad**, **larga duración** (30 años), **acceso secuencial**. Ideal para **copias de seguridad** y **archivo**, y como copia **desconectada** (*air gap*) frente al *ransomware*. LTO-9: **18 TB nativos** (45 TB comprimidos) |
| **Almacenamiento por niveles** (*tiering*) | Datos «calientes» en SSD, «templados» en HDD y «fríos» en cinta o nube |

### 2.3 DAS, NAS y SAN

```mermaid
flowchart LR
    subgraph DAS["DAS (Direct Attached Storage)"]
      S1["Servidor"] --- D1[("Discos<br/>conectados<br/>directamente")]
    end
    subgraph NAS["NAS (Network Attached Storage)"]
      C1["Clientes<br/>y servidores"] -- "Red LAN (Ethernet)<br/>NFS · SMB/CIFS<br/>→ FICHEROS" --> N1[("Servidor NAS")]
    end
    subgraph SAN["SAN (Storage Area Network)"]
      S2["Servidor 1"] -- "Red dedicada<br/>Fibre Channel · iSCSI<br/>→ BLOQUES" --> SW["Conmutador<br/>SAN"]
      S3["Servidor 2"] --> SW
      SW --> AR[("Cabina de<br/>discos")]
    end
```

| | **DAS** | **NAS** | **SAN** |
|---|---|---|---|
| Qué es | Discos **conectados directamente** a un servidor (internos, o por SAS o USB) | Dispositivo que ofrece **ficheros** por la **red local** | **Red dedicada** de almacenamiento que ofrece **bloques** a los servidores |
| Nivel de acceso | Bloque | **Fichero** | **Bloque** (el servidor lo ve como un **disco local** y le da formato) |
| Protocolos | SATA, SAS, USB | **NFS** (Unix/Linux), **SMB/CIFS** (Windows), AFP | **Fibre Channel (FC)**, **iSCSI**, FCoE, NVMe-oF |
| Red | Ninguna | **LAN Ethernet** existente | **Red específica** (FC) o Ethernet dedicada (iSCSI) |
| Compartir | No | **Sí**, fácil, entre muchos usuarios | Entre servidores (con sistemas de ficheros de clúster) |
| Coste y complejidad | **Bajo** | **Medio** | **Alto** |
| Rendimiento | Alto, pero aislado | Medio | **Muy alto**, baja latencia |
| Uso típico | Un servidor pequeño | **Carpetas compartidas**, copias departamentales | **Bases de datos**, **virtualización**, CPD |

**Protocolos y conceptos de SAN:**

| Concepto | Descripción |
|---|---|
| **Fibre Channel (FC)** | Protocolo de alta velocidad (8, 16, 32, 64 Gbit/s) sobre **fibra óptica**, con sus propios **conmutadores** y **HBA** (*Host Bus Adapter*, la tarjeta del servidor). Identificadores **WWN** (*World Wide Name*) |
| **iSCSI** | Comandos **SCSI** encapsulados en **TCP/IP** sobre Ethernet: SAN **más barata**. El cliente es el **iniciador** y el almacenamiento, el **destino** (*target*). Nombres **IQN**. Puerto **3260** |
| **FCoE** | Fibre Channel sobre Ethernet |
| **LUN** (*Logical Unit Number*) | **Unidad lógica** (un «disco virtual») que la cabina presenta a un servidor |
| **Zonificación** (*zoning*) | En el **conmutador**: qué servidores pueden ver qué puertos de la cabina |
| **Enmascaramiento de LUN** (*LUN masking*) | En la **cabina**: qué LUN ve cada servidor |
| **Multitrayecto** (*multipath*) | Varios caminos físicos al almacenamiento: redundancia y reparto de carga |

> [!TIP]
> **Regla para el examen: NAS = ficheros (NFS, SMB) por la LAN; SAN = bloques (FC, iSCSI) por una red dedicada.** Si en un supuesto hay que dar almacenamiento compartido a un clúster de virtualización o de base de datos, la respuesta suele ser una **SAN**; si hay que dar carpetas compartidas a los usuarios, un **NAS**.

### 2.4 Almacenamiento de objetos y definido por software

| Tipo | Unidad | Acceso | Ejemplos | Uso |
|---|---|---|---|---|
| **Bloques** | Bloques de tamaño fijo | Como un disco (SAN, discos virtuales) | Cabinas SAN, AWS EBS | Bases de datos, máquinas virtuales |
| **Ficheros** | Ficheros en una **jerarquía** de carpetas | NFS, SMB | NAS, Azure Files | Compartir documentos |
| **Objetos** | **Objetos** (datos + **metadatos** + identificador único) en un **espacio plano** (*buckets*) | **API HTTP (REST)**, sobre todo la de **Amazon S3** | AWS **S3**, Azure Blob, **MinIO**, Ceph | **Grandes volúmenes** de datos no estructurados, copias, archivo, web. Escala casi sin límite |

**Almacenamiento definido por software (SDS):** el software gestiona el almacenamiento sobre **hardware estándar** (servidores con discos), en lugar de cabinas propietarias: **Ceph**, **VMware vSAN**, **Microsoft Storage Spaces Direct**, GlusterFS. Es la base de la **infraestructura hiperconvergente (HCI)**: cómputo, almacenamiento y red en los mismos nodos.

### 2.5 Virtualización del almacenamiento y funciones avanzadas

La **virtualización del almacenamiento** **abstrae** los dispositivos físicos y presenta un **conjunto común** (*pool*) de capacidad del que se asignan volúmenes lógicos, con independencia de las cabinas o discos que haya debajo.

| Función | Descripción |
|---|---|
| **Aprovisionamiento ligero** (*thin provisioning*) | Se asigna capacidad **virtual** mayor que la física; el espacio real se consume **a medida que se escribe** (frente al aprovisionamiento grueso, *thick*) |
| **Instantáneas** (*snapshots*) | **Imagen del estado** de un volumen en un instante, casi inmediata (copia **en escritura**). Útiles para volver atrás rápidamente, **pero no son una copia de seguridad** si están en la misma cabina |
| **Deduplicación** | Guardar **una sola vez** los bloques repetidos. Muy eficaz en copias de seguridad y escritorios virtuales |
| **Compresión** | Reducir el tamaño de los datos |
| **Replicación** | Copiar los volúmenes a otra cabina (local o remota, síncrona o asíncrona) para la **continuidad de negocio** |
| **Niveles** (*tiering*) automáticos | Mover los datos entre SSD, HDD y nube según su uso |
| **LVM** (Linux) | **Gestor de volúmenes lógicos**: **volúmenes físicos (PV)** → **grupos de volúmenes (VG)** → **volúmenes lógicos (LV)**; permite **ampliar** volúmenes en caliente y hacer instantáneas |

## 3. Copias de seguridad

### 3.1 Tipos de copia

| Tipo | Qué copia | Bit de archivo | Tiempo y espacio de la copia | Restauración |
|---|---|---|---|---|
| **Completa (total)** | **Todos** los datos seleccionados | Lo **desactiva** (marca como copiado) | **El más lento** y el que **más espacio** ocupa | **La más rápida y sencilla**: solo se necesita **una** copia |
| **Incremental** | Lo modificado **desde la última copia de cualquier tipo** (completa o incremental) | Lo **desactiva** | **El más rápido** y el que **menos** ocupa | **La más lenta**: la **última completa + TODAS las incrementales** posteriores, en orden |
| **Diferencial** | Lo modificado **desde la última copia COMPLETA** | **No** lo desactiva | Crece cada día hasta la siguiente completa | **Última completa + la ÚLTIMA diferencial** |

**Ejemplo con una política semanal (completa el domingo):**

```mermaid
flowchart LR
    subgraph INC["Estrategia INCREMENTAL"]
      D0["Dom<br/><b>Completa</b>"] --> L1["Lun<br/>cambios<br/>de lunes"] --> M1["Mar<br/>cambios<br/>de martes"] --> X1["Mié<br/>cambios<br/>de miércoles"]
    end
    subgraph DIF["Estrategia DIFERENCIAL"]
      E0["Dom<br/><b>Completa</b>"] --> L2["Lun<br/>cambios<br/>desde dom"] --> M2["Mar<br/>cambios<br/>desde dom"] --> X2["Mié<br/>cambios<br/>desde dom"]
    end
```

**Si el jueves se pierden los datos:**

* Con **incrementales**: restaurar la completa del **domingo** + la de **lunes** + **martes** + **miércoles** (**4 copias**).
* Con **diferenciales**: restaurar la completa del **domingo** + la diferencial del **miércoles** (**2 copias**).

> [!TIP]
> **Truco:** **incremental** = rápida de **hacer**, lenta de **restaurar**. **Diferencial** = al revés. Con incrementales, si se pierde **una** copia intermedia de la cadena, **no se pueden recuperar** los cambios posteriores.

**Otros tipos:**

* **Completa sintética:** se construye una completa **combinando** la última completa con las incrementales, sin volver a leer el origen.
* **Incremental para siempre** (*forever incremental*): una completa inicial y después solo incrementales, con completas sintéticas periódicas.
* **Espejo (*mirror*):** copia exacta y sin historial (si se borra algo en el origen, se borra en el espejo).
* **Copia continua (CDP)**: registra cada cambio; permite volver a **cualquier momento**.
* **En caliente** (con el sistema funcionando, por ejemplo con `RMAN` en Oracle o `pg_basebackup` y archivado del WAL en PostgreSQL) frente a **en frío** (con el servicio parado).
* **Copia de bases de datos:** **lógica** (exportación de los datos como SQL: `pg_dump`, `mysqldump`, Data Pump) o **física** (los ficheros); y **recuperación a un momento dado** (*point-in-time recovery*) con los registros de transacciones.

### 3.2 RPO y RTO

```mermaid
flowchart LR
    U["Última copia<br/>válida"] -- "<b>RPO</b><br/>datos que se pueden PERDER<br/>(tiempo hacia atrás)" --> I(("💥<br/>Desastre"))
    I -- "<b>RTO</b><br/>tiempo máximo para<br/>RECUPERAR el servicio" --> R["Servicio<br/>restablecido"]
```

| Métrica | Pregunta | Determina | Ejemplo |
|---|---|---|---|
| **RPO** (*Recovery Point Objective*, objetivo de punto de recuperación) | ¿**Cuántos datos** (medidos en **tiempo**) podemos permitirnos **perder**? | La **frecuencia** de las copias o de la replicación | RPO = 24 h → basta una copia diaria. RPO ≈ 0 → **replicación síncrona** |
| **RTO** (*Recovery Time Objective*, objetivo de tiempo de recuperación) | ¿En **cuánto tiempo** debe volver a funcionar el servicio? | La **tecnología** de recuperación (cinta, disco, réplica, sitio alternativo) | RTO = 4 h → copia en disco y procedimiento probado. RTO de minutos → clúster con *failover* |
| **MTD/MTPD** (tiempo máximo tolerable de interrupción) | ¿A partir de cuándo el daño es inaceptable? | El RTO debe ser **menor** | |

> [!NOTE]
> Cuanto **menores** son el RPO y el RTO, **más cara** es la solución. Se fijan en el **análisis de impacto en el negocio (BIA)** del **plan de continuidad**. En el ENS, la disponibilidad se trata en las medidas **op.cont** (continuidad del servicio) y **mp.info.6** (**copias de seguridad**).

### 3.3 La regla 3-2-1 (y 3-2-1-1-0)

```mermaid
flowchart TB
    R3["<b>3</b> copias de los datos<br/>(la original + 2 copias)"] --> R2["en <b>2</b> soportes distintos<br/>(por ejemplo, disco y cinta, o disco y nube)"] --> R1["<b>1</b> copia fuera de las instalaciones<br/>(off-site)"]
    R1 --> X1["<b>+1</b> copia inmutable o desconectada<br/>(air gap) frente al ransomware"] --> X0["<b>0</b> errores en las pruebas<br/>de restauración"]
```

### 3.4 Política y procedimiento de copias

Una **política de copias de seguridad** debe definir:

| Aspecto | Contenido |
|---|---|
| **Qué** se copia | Datos, bases de datos, configuraciones, sistemas completos, **claves de cifrado** |
| **Frecuencia** y **tipo** | Según el **RPO** (completa semanal + incrementales diarias, etc.) |
| **Retención** | Cuánto tiempo se guardan (requisitos legales, de negocio). Esquemas de rotación como **GFS** (*Grandfather-Father-Son*: diarias = hijo, semanales = padre, mensuales = abuelo) |
| **Dónde** | Soportes y ubicaciones (regla 3-2-1) |
| **Seguridad** | **Cifrado** de las copias (sobre todo las que salen de la organización), control de acceso, **inmutabilidad** (WORM), custodia |
| **Responsables** | Quién las hace, las comprueba y las restaura |
| **Verificación** | Comprobar que terminaron bien y **probar periódicamente la restauración** |
| **Documentación** | Procedimiento de restauración paso a paso |

> [!IMPORTANT]
> **Una copia que nunca se ha probado a restaurar no es una copia fiable.** Las **pruebas de restauración** periódicas son tan importantes como las propias copias. El **ENS** (mp.info.6) exige realizar copias que permitan recuperar los datos y **protegerlas** con el mismo nivel de seguridad que los datos originales.

**Software de copias:** Veeam, Commvault, Veritas NetBackup, IBM Storage Protect, **Bacula/Bareos** (libres), `rsync`, `tar`, Restic, BorgBackup; **Windows Server Backup**.

### 3.5 Copias y ransomware

* **Copias inmutables** (no se pueden modificar ni borrar durante el periodo de retención: **WORM**, *object lock* de S3).
* **Copias desconectadas** (*air gap*): cintas fuera de línea.
* **Credenciales separadas** para el sistema de copias (el atacante suele intentar **borrar las copias** antes de cifrar).
* **Detección de anomalías** (cambios masivos de ficheros).

## 4. Virtualización de servidores

### 4.1 Concepto y ventajas

La **virtualización** permite ejecutar **varias máquinas virtuales (MV)**, cada una con su propio sistema operativo, sobre **un mismo servidor físico**. El **hipervisor** (o **VMM**, *Virtual Machine Monitor*) reparte los recursos físicos (CPU, memoria, disco, red) y **aísla** las MV entre sí.

| Ventajas | Inconvenientes |
|---|---|
| **Consolidación**: menos servidores físicos → **ahorro** de hardware, espacio, energía y refrigeración | El servidor físico es un **punto único de fallo** para todas sus MV (se mitiga con clústeres) |
| **Aprovisionamiento rápido** (plantillas, clonación) | **Sobrecarga** del hipervisor (pequeña hoy) |
| **Alta disponibilidad** y **migración en caliente** | Contención de recursos si se **sobresuscribe** |
| **Instantáneas** antes de los cambios | Licencias y complejidad de gestión |
| **Aislamiento** y entornos de pruebas | Proliferación descontrolada de MV (*VM sprawl*) |
| **Independencia del hardware**; facilita la recuperación ante desastres | |

### 4.2 Tipos de hipervisor

```mermaid
flowchart TB
    subgraph T1["<b>Tipo 1 (nativo, bare-metal)</b>"]
      direction TB
      V1["MV 1"] & V2["MV 2"] & V3["MV 3"]
      H1["Hipervisor"]
      HW1["Hardware"]
      V1 --> H1
      V2 --> H1
      V3 --> H1
      H1 --> HW1
    end
    subgraph T2["<b>Tipo 2 (alojado, hosted)</b>"]
      direction TB
      W1["MV 1"] & W2["MV 2"]
      H2["Hipervisor (aplicación)"]
      OS["Sistema operativo anfitrión"]
      HW2["Hardware"]
      W1 --> H2
      W2 --> H2
      H2 --> OS --> HW2
    end
```

| | **Tipo 1: nativo (*bare-metal*)** | **Tipo 2: alojado (*hosted*)** |
|---|---|---|
| Se ejecuta | **Directamente sobre el hardware** | **Sobre un sistema operativo anfitrión**, como una aplicación más |
| Rendimiento | **Alto** | Menor (pasa por el SO anfitrión) |
| Uso | **Servidores y CPD** | **Escritorio**: pruebas, formación, desarrollo |
| Ejemplos | **VMware ESXi**, **Microsoft Hyper-V**, **KVM** (integrado en el núcleo Linux), **Xen**, **Proxmox VE** (KVM), Nutanix AHV | **Oracle VirtualBox**, **VMware Workstation**, VMware Fusion, Parallels |

**Técnicas de virtualización:**

| Técnica | Descripción |
|---|---|
| **Virtualización completa** | El SO invitado **no sabe** que está virtualizado y no se modifica |
| **Paravirtualización** | El SO invitado está **modificado** (o usa controladores especiales, como *virtio*) para colaborar con el hipervisor: más eficiente |
| **Asistida por hardware** | La CPU ayuda a virtualizar: **Intel VT-x** y **AMD-V** (y VT-d / AMD-Vi para dispositivos) |
| **Emulación** | Se simula **otra arquitectura** de CPU (QEMU emulando ARM en x86): lenta |
| **A nivel de sistema operativo (contenedores)** | Varios entornos aislados **comparten el núcleo** del SO anfitrión: Docker, LXC (tema 3) |

### 4.3 Funciones de las plataformas de virtualización

| Función | Descripción | En VMware |
|---|---|---|
| **Migración en caliente** | Mover una MV **en ejecución** de un host a otro **sin interrupción** | **vMotion** (en Hyper-V, *Live Migration*) |
| **Migración del almacenamiento** en caliente | Mover los **discos** de una MV a otro almacenamiento sin pararla | **Storage vMotion** |
| **Alta disponibilidad** | Si un host falla, sus MV se **reinician automáticamente** en otro host del clúster (hay un breve corte) | **vSphere HA** |
| **Tolerancia a fallos** | Una **copia sincronizada** de la MV se ejecuta en otro host: si falla, toma el relevo **sin interrupción** | **Fault Tolerance (FT)** |
| **Equilibrio de carga** | Redistribuir las MV entre hosts automáticamente | **DRS** |
| **Instantáneas** | Guardar el estado de una MV para volver a él | *Snapshots* |
| **Plantillas y clonación** | Crear MV a partir de una imagen base | |
| **Sobresuscripción** (*overcommit*) | Asignar a las MV más memoria o CPU virtual de la que hay físicamente, confiando en que no la usen toda a la vez | *Ballooning*, compartición de páginas |
| **Consola de gestión centralizada** | Administrar todos los hosts y MV | **vCenter Server** (en Microsoft: System Center VMM) |

**Ficheros de una MV en VMware:** `.vmx` (configuración), **`.vmdk`** (disco virtual). En Hyper-V: **`.vhdx`**. Formato de intercambio abierto: **OVF/OVA**. En KVM: **qcow2**.

**Discos virtuales:** de **tamaño fijo** (*thick*, reserva todo el espacio) o **dinámicos** (*thin*, crecen según se usan).

### 4.4 Virtualización del escritorio (VDI) y otras

| Tipo | Descripción |
|---|---|
| **VDI** (*Virtual Desktop Infrastructure*) | Los **escritorios** de los usuarios son **MV en el CPD**; el usuario accede desde un **cliente ligero** o cualquier dispositivo con un protocolo de escritorio remoto (RDP, PCoIP, Blast, ICA/HDX). **Ventajas:** gestión centralizada, **los datos no salen del CPD** (seguridad, teletrabajo), actualizaciones centralizadas. Productos: **Citrix**, **VMware Horizon/Omnissa**, **Azure Virtual Desktop** |
| **Escritorios remotos compartidos (RDS)** | Varios usuarios comparten **un mismo servidor** Windows |
| **Virtualización de aplicaciones** | La aplicación se ejecuta **aislada** o en un servidor y se presenta al usuario (Citrix Virtual Apps, App-V) |
| **Virtualización de red** | Redes lógicas sobre la física: **VLAN**, **SDN**, VMware NSX (Bloque IV, tema 10) |

> [!NOTE]
> **Licencias y mercado:** tras la compra de VMware por **Broadcom** (2023) cambiaron sus licencias, y muchas organizaciones evalúan alternativas como **Proxmox**, **Nutanix**, **Hyper-V** o **OpenStack/KVM**. Es un tema de actualidad, aunque no suele preguntarse en detalle.

## 5. Resumen para repasar

* **DBA:** instalación, diseño físico, **seguridad** (roles, TDE, auditoría), **copias**, **rendimiento** (`EXPLAIN`, índices, estadísticas), disponibilidad. **WAL/redo log** = durabilidad y recuperación. Los índices aceleran lecturas y **ralentizan escrituras**.
* **Replicación síncrona** (sin pérdida, más latencia) / **asíncrona**. Data Guard, RAC, Always On.
* **RAID 0** (bandas, sin redundancia, n×C) · **RAID 1** (espejo, 50 %) · **RAID 5** (paridad, **mín. 3**, (n−1)×C, tolera 1) · **RAID 6** (doble paridad, **mín. 4**, (n−2)×C, tolera 2) · **RAID 10** (mín. 4, 50 %, rápido: BD). **RAID no es backup.** *Hot spare*, *rebuild*.
* **DAS** (directo) · **NAS** (**ficheros**, NFS/SMB, LAN) · **SAN** (**bloques**, **FC/iSCSI**, red dedicada). LUN, *zoning*, *masking*, *multipath*. **iSCSI 3260.**
* **Objetos** (S3, metadatos, API HTTP). **SDS**, **HCI**. *Thin provisioning*, *snapshots* (no son backup), **deduplicación**, LVM (PV → VG → LV).
* **Completa** (lenta de hacer, rápida de restaurar) · **incremental** (desde la **última copia**; restaurar = completa + **todas**) · **diferencial** (desde la **última completa**; restaurar = completa + **la última**).
* **RPO** = datos que puedo perder (frecuencia). **RTO** = tiempo para recuperar. **3-2-1 (+1 inmutable/desconectada, 0 errores).** GFS. **Probar la restauración.** Cinta **LTO**. ENS **mp.info.6**.
* **Hipervisor tipo 1** (*bare-metal*: ESXi, Hyper-V, KVM, Xen) / **tipo 2** (*hosted*: VirtualBox, Workstation). Paravirtualización; **VT-x/AMD-V**.
* **vMotion** (migración en caliente), **HA** (reinicio en otro host), **FT** (sin interrupción), **DRS** (equilibrio), vCenter. `.vmdk`, `.vhdx`, OVF. **VDI**.

## 🧪 Test de autoevaluación

**1.** ¿Qué nivel de RAID ofrece el máximo rendimiento pero ninguna tolerancia a fallos?
- a) RAID 0
- b) RAID 1
- c) RAID 5
- d) RAID 6

<details><summary>Solución</summary>

**Correcta: a)** RAID 0 reparte los datos en bandas sin redundancia: si falla un disco, se pierde todo.

</details>

**2.** ¿Cuál es el número mínimo de discos para montar un RAID 5?
- a) 2
- b) 3
- c) 4
- d) 5

<details><summary>Solución</summary>

**Correcta: b)** RAID 5 necesita al menos 3 discos. RAID 6 y RAID 10 necesitan al menos 4.

</details>

**3.** Un RAID 6 tiene 8 discos de 2 TB. ¿Cuál es su capacidad útil?
- a) 16 TB
- b) 14 TB
- c) 12 TB
- d) 8 TB

<details><summary>Solución</summary>

**Correcta: c)** RAID 6 dedica el equivalente a dos discos a la paridad: (8 − 2) × 2 TB = 12 TB.

</details>

**4.** ¿Cuántos fallos de disco simultáneos tolera un RAID 6?
- a) Ninguno
- b) 1
- c) 2
- d) La mitad de los discos

<details><summary>Solución</summary>

**Correcta: c)** Gracias a la doble paridad, RAID 6 tolera el fallo de dos discos cualesquiera.

</details>

**5.** ¿Qué afirmación sobre RAID es correcta?
- a) RAID 1 sustituye a las copias de seguridad
- b) RAID protege frente al fallo de discos, pero no frente a borrados accidentales o ransomware, por lo que no sustituye a las copias de seguridad
- c) RAID 0 protege frente a la pérdida de un disco
- d) RAID 5 no necesita paridad

<details><summary>Solución</summary>

**Correcta: b)** RAID replica inmediatamente cualquier cambio, incluidos los borrados y el cifrado de un ransomware.

</details>

**6.** ¿Qué tipo de almacenamiento ofrece acceso a nivel de fichero por la red local mediante protocolos como NFS o SMB?
- a) DAS
- b) NAS
- c) SAN
- d) RAID

<details><summary>Solución</summary>

**Correcta: b)** El NAS sirve ficheros por la LAN. La SAN ofrece bloques mediante una red dedicada.

</details>

**7.** ¿Qué protocolo permite construir una SAN sobre una red Ethernet encapsulando comandos SCSI en TCP/IP?
- a) NFS
- b) iSCSI
- c) SMB
- d) FTP

<details><summary>Solución</summary>

**Correcta: b)** iSCSI transporta comandos SCSI sobre TCP/IP (puerto 3260), lo que abarata la SAN frente a Fibre Channel.

</details>

**8.** En una SAN, ¿qué es una LUN?
- a) Un tipo de cable de fibra
- b) Una unidad lógica de almacenamiento que la cabina presenta a un servidor
- c) Un protocolo de copias de seguridad
- d) Un tipo de RAID

<details><summary>Solución</summary>

**Correcta: b)** La LUN (Logical Unit Number) es el disco lógico que ve el servidor.

</details>

**9.** Se hace una copia completa el domingo e incrementales de lunes a viernes. El jueves por la tarde hay que restaurar todo. ¿Qué copias se necesitan?
- a) Solo la completa del domingo
- b) La completa del domingo y la incremental del jueves
- c) La completa del domingo y las incrementales de lunes, martes, miércoles y jueves
- d) Solo la incremental del jueves

<details><summary>Solución</summary>

**Correcta: c)** Cada incremental solo contiene los cambios desde la copia anterior, así que hace falta la completa y toda la cadena de incrementales.

</details>

**10.** Con la misma situación, pero haciendo copias diferenciales de lunes a viernes, ¿qué copias se necesitan?
- a) La completa del domingo y la diferencial del jueves
- b) Todas las diferenciales
- c) Solo la diferencial del jueves
- d) La completa y la diferencial del lunes

<details><summary>Solución</summary>

**Correcta: a)** Cada diferencial contiene todos los cambios desde la última completa, así que basta con la completa y la última diferencial.

</details>

**11.** ¿Qué tipo de copia es más rápida de realizar y ocupa menos espacio?
- a) Completa
- b) Diferencial
- c) Incremental
- d) Espejo

<details><summary>Solución</summary>

**Correcta: c)** La incremental solo copia lo cambiado desde la última copia, sea del tipo que sea. A cambio, su restauración es la más lenta.

</details>

**12.** Un organismo puede perder como máximo los datos de las últimas 4 horas. ¿Qué parámetro define este requisito?
- a) RTO
- b) RPO
- c) MTBF
- d) SLA

<details><summary>Solución</summary>

**Correcta: b)** El RPO (Recovery Point Objective) es la cantidad máxima de datos, medida en tiempo, que se puede perder. El RTO es el tiempo máximo para recuperar el servicio.

</details>

**13.** Según la regla 3-2-1 de las copias de seguridad, hay que tener:
- a) 3 copias, en 2 soportes distintos, con 1 fuera de las instalaciones
- b) 3 discos, 2 controladoras y 1 cinta
- c) 3 copias diarias, 2 semanales y 1 mensual
- d) 3 servidores, 2 CPD y 1 nube

<details><summary>Solución</summary>

**Correcta: a)** Tres copias de los datos (incluida la original), en dos tipos de soporte y una de ellas fuera de las instalaciones.

</details>

**14.** ¿Qué tipo de hipervisor se ejecuta directamente sobre el hardware, sin un sistema operativo anfitrión?
- a) Tipo 1 (nativo o bare-metal)
- b) Tipo 2 (alojado)
- c) Emulador
- d) Contenedor

<details><summary>Solución</summary>

**Correcta: a)** Los hipervisores de tipo 1, como VMware ESXi, Hyper-V o KVM, se ejecutan sobre el hardware.

</details>

**15.** ¿Cuál de los siguientes es un hipervisor de tipo 2?
- a) VMware ESXi
- b) Microsoft Hyper-V
- c) Oracle VirtualBox
- d) Xen

<details><summary>Solución</summary>

**Correcta: c)** VirtualBox se instala como una aplicación sobre un sistema operativo anfitrión.

</details>

**16.** ¿Qué función de VMware permite mover una máquina virtual en ejecución de un host a otro sin interrupción del servicio?
- a) vSphere HA
- b) vMotion
- c) DRS
- d) Snapshot

<details><summary>Solución</summary>

**Correcta: b)** vMotion es la migración en caliente. HA reinicia las MV en otro host si uno falla (con un breve corte) y DRS equilibra la carga.

</details>

**17.** ¿Qué técnica de almacenamiento asigna a un volumen una capacidad virtual mayor que la física y consume espacio real solo a medida que se escriben datos?
- a) Deduplicación
- b) Thin provisioning (aprovisionamiento ligero)
- c) RAID 10
- d) Zoning

<details><summary>Solución</summary>

**Correcta: b)** El aprovisionamiento ligero reserva el espacio bajo demanda.

</details>

**18.** ¿Qué ventaja tiene la infraestructura de escritorios virtuales (VDI) desde el punto de vista de la seguridad?
- a) Los datos se guardan en el disco local de cada usuario
- b) Los datos permanecen en el CPD y el puesto solo recibe la imagen del escritorio
- c) No necesita red
- d) Elimina la necesidad de autenticación

<details><summary>Solución</summary>

**Correcta: b)** En la VDI los escritorios se ejecutan en el CPD, así que los datos no salen de él aunque se acceda desde fuera.

</details>
