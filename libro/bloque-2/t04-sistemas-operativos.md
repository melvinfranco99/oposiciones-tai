# Tema 4. Sistemas operativos: Windows, Unix/Linux y móviles

> **Programa oficial (resumen):** Sistemas operativos: características y elementos constitutivos. Sistemas Windows. Sistemas Unix y Linux. Sistemas operativos para dispositivos móviles.

## Mapa del tema

```mermaid
mindmap
  root((Sistemas operativos))
    Conceptos
      Funciones
      Núcleo monolítico, micro, híbrido
      Modo usuario y núcleo
      Llamadas al sistema
    Procesos
      Estados y PCB
      Hilos
      Planificación
      Concurrencia
      Interbloqueo
    Memoria
      Paginación
      Segmentación
      Memoria virtual
      Reemplazo
    Ficheros
      FAT, NTFS, ext4
      Inodos y enlaces
      Journaling
    Windows
    Unix y Linux
    Móviles
      Android
      iOS
      MDM
```

## 1. Qué es un sistema operativo

Un **sistema operativo (SO)** es el **software básico** que **gestiona los recursos del hardware** y ofrece **servicios** a los programas y a los usuarios. Hace de intermediario: los programas no hablan directamente con el disco o la tarjeta de red, sino que se lo piden al SO.

```mermaid
flowchart TB
    U["👤 Usuarios"] --> A["Aplicaciones<br/>(navegador, ofimática, SGBD…)"]
    A --> SH["Interfaz: shell (CLI) o entorno gráfico (GUI)"]
    SH --> SC["Llamadas al sistema (system calls)"]
    SC --> K["<b>Núcleo (kernel)</b><br/>Procesos · Memoria · Ficheros · E/S · Red · Seguridad"]
    K --> D["Controladores (drivers)"]
    D --> H["Hardware: CPU, RAM, discos, red…"]
```

**Funciones del sistema operativo:**

| Función | En qué consiste |
|---|---|
| **Gestión de procesos** | Crear, planificar, sincronizar y terminar procesos |
| **Gestión de memoria** | Asignar y liberar memoria; memoria virtual; protección |
| **Gestión de ficheros** | Sistema de ficheros, directorios, permisos |
| **Gestión de E/S** | Controladores, búferes, colas, interrupciones |
| **Seguridad y protección** | Usuarios, autenticación, permisos, aislamiento entre procesos |
| **Interfaz de usuario** | Línea de comandos (CLI) o interfaz gráfica (GUI) |
| **Comunicaciones** | Pila de red |

### 1.1 Modos de ejecución y llamadas al sistema

El procesador tiene al menos dos **modos**:

* **Modo núcleo (supervisor, privilegiado, *ring 0*):** puede ejecutar cualquier instrucción y acceder a todo el hardware. Aquí corre el kernel.
* **Modo usuario (*ring 3*):** instrucciones limitadas. Aquí corren las aplicaciones.

Cuando un programa necesita algo del hardware (leer un fichero, por ejemplo), hace una **llamada al sistema** (*system call*): `open()`, `read()`, `write()`, `fork()`, `exec()`… El procesador cambia a modo núcleo, el kernel hace el trabajo y devuelve el control.

### 1.2 Tipos de núcleo

| Tipo | Descripción | Ventajas | Inconvenientes | Ejemplos |
|---|---|---|---|---|
| **Monolítico** | Todo el SO (procesos, memoria, ficheros, drivers) en **un único programa** en modo núcleo | **Rendimiento** | Un fallo en un driver puede tumbar todo el sistema | **Linux**, Unix clásicos (aunque Linux es **modular**: carga módulos en caliente) |
| **Microkernel** | En el núcleo solo lo **mínimo** (planificación, IPC, memoria básica); el resto son **servidores en modo usuario** | **Fiabilidad**, modularidad, seguridad | Más lento (mucho paso de mensajes) | Minix, QNX, seL4 |
| **Híbrido** | Mezcla: estructura de microkernel con más servicios en modo núcleo por rendimiento | Equilibrio | | **Windows NT** (10, 11, Server), **macOS/iOS (XNU)** |
| **Exokernel / unikernel** | Núcleo mínimo o fusionado con la aplicación | Máximo rendimiento | Poco extendido | Investigación, nubes |

### 1.3 Clasificación de los sistemas operativos

| Criterio | Tipos |
|---|---|
| Usuarios | **Monousuario** (MS-DOS) / **multiusuario** (Unix, Linux, Windows Server) |
| Tareas | **Monotarea** (MS-DOS) / **multitarea** (todos los actuales) |
| Procesadores | **Monoprocesador** / **multiprocesador** (simétrico, **SMP**, o asimétrico) |
| Tiempo de respuesta | **Por lotes** (*batch*), de **tiempo compartido**, de **tiempo real** (garantiza plazos: aviónica, medicina, industria) |
| Distribución | **Centralizados** / **distribuidos** (varios equipos se ven como uno) / **en red** |
| Uso | Escritorio, servidor, **móvil**, **embebido** (routers, IoT), mainframe (z/OS) |

## 2. Gestión de procesos

### 2.1 Proceso, programa e hilo

* **Programa:** fichero ejecutable en el disco (algo **estático**).
* **Proceso:** **programa en ejecución** (algo **dinámico**), con su propio espacio de memoria, registros, ficheros abiertos…
* **Hilo (*thread*):** unidad de ejecución **dentro de un proceso**. Los hilos de un mismo proceso **comparten la memoria** (código, datos y ficheros), pero cada uno tiene su **propia pila y sus registros**.

| | Proceso | Hilo |
|---|---|---|
| Memoria | Propia y aislada | **Compartida** con los otros hilos del proceso |
| Creación y cambio de contexto | Costosos | **Ligeros** |
| Comunicación | Mediante IPC (tuberías, *sockets*, memoria compartida) | Directa, a través de la memoria (con sincronización) |
| Si falla | No afecta a otros procesos | Puede tumbar todo el proceso |

**Bloque de control del proceso (PCB):** estructura del kernel con toda la información de un proceso: **PID**, estado, **contador de programa**, registros, información de memoria, ficheros abiertos, prioridad, usuario propietario…

### 2.2 Estados de un proceso

```mermaid
stateDiagram-v2
    [*] --> Nuevo
    Nuevo --> Listo: admitido
    Listo --> Ejecución: el planificador lo elige
    Ejecución --> Listo: fin de quantum / expulsión
    Ejecución --> Bloqueado: espera E/S o un evento
    Bloqueado --> Listo: termina la E/S
    Ejecución --> Terminado: exit
    Terminado --> [*]
```

> [!WARNING]
> **Trampa clásica:** un proceso **bloqueado** no pasa directamente a **ejecución**. Cuando termina la E/S, pasa a **listo** y espera su turno.

**Cambio de contexto:** cuando la CPU pasa de un proceso a otro, el SO **guarda** el estado del actual en su PCB y **carga** el del siguiente. Es tiempo «perdido» (*overhead*).

**Procesos especiales en Unix:** **zombi** (terminó, pero su padre no ha recogido su estado de salida), **huérfano** (su padre murió; lo adopta `init`/`systemd`, PID 1) y **demonio** (*daemon*: proceso en segundo plano sin terminal, como `sshd` o `cron`).

### 2.3 Planificación de la CPU

**Criterios:** uso de la CPU, productividad (*throughput*), **tiempo de retorno** (desde que llega hasta que termina), **tiempo de espera** (tiempo en la cola de listos) y **tiempo de respuesta**.

* **Tiempo de retorno = instante de finalización − instante de llegada.**
* **Tiempo de espera = tiempo de retorno − tiempo de CPU (ráfaga).**

| Algoritmo | Expulsivo | Funcionamiento | Ventajas / inconvenientes |
|---|---|---|---|
| **FCFS / FIFO** | No | Se atiende **por orden de llegada** | Sencillo. **Efecto convoy**: un proceso largo retrasa a todos los cortos. |
| **SJF** (*Shortest Job First*) | No | Primero el de **ráfaga más corta** | **Óptimo en tiempo medio de espera**, pero hay que conocer la duración y puede producir **inanición** de los largos |
| **SRTF** (*Shortest Remaining Time First*) | **Sí** | Versión expulsiva del SJF: si llega uno con menos tiempo restante, expulsa al actual | |
| **Round Robin (RR)** | **Sí** | Turno rotatorio con un **quantum** de tiempo fijo | **Equitativo**, buen tiempo de respuesta (sistemas interactivos). Quantum muy grande → FCFS; muy pequeño → demasiados cambios de contexto. |
| **Prioridades** | Ambos | Primero el de **mayor prioridad** | Riesgo de **inanición**, que se soluciona con **envejecimiento** (*aging*): subir la prioridad con el tiempo de espera |
| **Colas multinivel (con realimentación)** | Sí | Varias colas con distintas prioridades y algoritmos; los procesos pueden cambiar de cola | Lo usan los SO reales |

> [!NOTE]
> Linux usa desde la versión 6.6 el planificador **EEVDF** (sustituto del **CFS**), y Windows usa un planificador **expulsivo por prioridades** (32 niveles) con colas multinivel.

**Ejemplo resuelto.** Tres procesos:

| Proceso | Llegada | Ráfaga de CPU |
|---|---|---|
| P1 | 0 | 5 |
| P2 | 1 | 3 |
| P3 | 2 | 1 |

**FCFS:**

```mermaid
gantt
    title FCFS
    dateFormat X
    axisFormat %s
    section CPU
    P1 :0, 5
    P2 :5, 8
    P3 :8, 9
```

| Proceso | Fin | Retorno (fin − llegada) | Espera (retorno − ráfaga) |
|---|---|---|---|
| P1 | 5 | 5 | 0 |
| P2 | 8 | 7 | 4 |
| P3 | 9 | 7 | 6 |
| **Media** | | **6,33** | **3,33** |

**SJF (no expulsivo):** en t = 0 solo está P1, que se ejecuta hasta t = 5. Después va P3 (ráfaga 1) y luego P2.

| Proceso | Ejecución | Fin | Retorno | Espera |
|---|---|---|---|---|
| P1 | 0–5 | 5 | 5 | 0 |
| P3 | 5–6 | 6 | 4 | 3 |
| P2 | 6–9 | 9 | 8 | 5 |
| **Media** | | | **5,67** | **2,67** |

**Round Robin con quantum = 2:**

```mermaid
gantt
    title Round Robin (q = 2)
    dateFormat X
    axisFormat %s
    section CPU
    P1 :0, 2
    P2 :2, 4
    P3 :4, 5
    P1 :5, 7
    P2 :7, 8
    P1 :8, 9
```

| Proceso | Fin | Retorno | Espera |
|---|---|---|---|
| P1 | 9 | 9 | 4 |
| P2 | 8 | 7 | 4 |
| P3 | 5 | 3 | 2 |
| **Media** | | **6,33** | **3,33** |

> [!TIP]
> Practica estos cálculos en el **laboratorio de planificación de procesos** de la web: genera ejercicios aleatorios y te corrige el diagrama de Gantt.

### 2.4 Concurrencia y sincronización

Cuando varios procesos o hilos acceden a **datos compartidos**, puede haber **condiciones de carrera** (*race conditions*): el resultado depende del orden de ejecución.

**Ejemplo:** dos hilos hacen `saldo = saldo + 100` a la vez sobre un saldo de 1.000. Ambos leen 1.000, ambos calculan 1.100 y ambos escriben 1.100. ¡Se ha perdido un ingreso!

* **Sección crítica:** el fragmento de código que accede a recursos compartidos. Requisitos de una buena solución: **exclusión mutua** (solo uno a la vez), **progreso** y **espera limitada**.
* **Mecanismos:**

| Mecanismo | Descripción |
|---|---|
| **Cerrojo / mutex** | Bloqueo de exclusión mutua: `lock()` y `unlock()` |
| **Semáforo** (Dijkstra) | Contador entero con dos operaciones atómicas: **P / wait / down** (decrementa; si es negativo, se bloquea) y **V / signal / up** (incrementa y despierta a un proceso). **Binario** (0/1, como un mutex) o **contador** (N recursos). |
| **Monitor** | Construcción de alto nivel que encapsula datos y procedimientos con exclusión mutua automática (`synchronized` en Java) |
| **Paso de mensajes** | `send()` y `receive()` entre procesos |

**Problemas clásicos:** productor-consumidor (búfer limitado), lectores-escritores y la cena de los filósofos.

### 2.5 Interbloqueo (*deadlock*)

Un **interbloqueo** ocurre cuando un conjunto de procesos está **bloqueado esperando recursos que tienen otros procesos del conjunto**.

```mermaid
flowchart LR
    P1((P1)) -- "tiene" --> R1[Impresora]
    P1 -. "espera" .-> R2[Escáner]
    P2((P2)) -- "tiene" --> R2
    P2 -. "espera" .-> R1
```

**Condiciones de Coffman** (deben darse **las cuatro a la vez**):

1. **Exclusión mutua:** los recursos no se pueden compartir.
2. **Retención y espera:** un proceso retiene recursos mientras espera otros.
3. **No expropiación:** no se puede quitar un recurso a un proceso por la fuerza.
4. **Espera circular:** hay una cadena circular de procesos esperándose.

| Estrategia | Cómo |
|---|---|
| **Prevención** | Eliminar alguna de las 4 condiciones (por ejemplo, pedir todos los recursos a la vez, o en un **orden fijo** para evitar la espera circular) |
| **Evitación** | Conceder un recurso solo si el sistema queda en **estado seguro**: **algoritmo del banquero** (Dijkstra) |
| **Detección y recuperación** | Dejar que ocurra, detectarlo (grafo de asignación de recursos) y recuperarse (matar procesos o expropiar recursos) |
| **Ignorarlo** (algoritmo del avestruz) | Lo que hacen en la práctica Windows y Linux para muchos recursos |

> [!NOTE]
> **Inanición (*starvation*)** no es lo mismo que interbloqueo: en la inanición un proceso espera indefinidamente porque **siempre se prioriza a otros**, aunque el sistema avanza. **Livelock:** los procesos cambian de estado continuamente sin avanzar.

## 3. Gestión de memoria

### 3.1 De las particiones a la paginación

| Técnica | Idea | Problema |
|---|---|---|
| **Particiones fijas** | Memoria dividida en trozos de tamaño fijo | **Fragmentación interna** (espacio desaprovechado dentro de la partición) |
| **Particiones variables** | Cada proceso recibe exactamente lo que necesita | **Fragmentación externa** (huecos pequeños dispersos). Algoritmos de ubicación: primer ajuste, mejor ajuste, peor ajuste. Solución: **compactación**. |
| **Paginación** | La memoria lógica se divide en **páginas** y la física en **marcos** del **mismo tamaño** (p. ej., 4 KiB). Una **tabla de páginas** traduce página → marco. | Sin fragmentación externa; una pequeña fragmentación interna en la última página |
| **Segmentación** | La memoria se divide en **segmentos lógicos** de tamaño variable (código, datos, pila) | Fragmentación externa |
| **Segmentación paginada** | Segmentos divididos en páginas | Combina ambas ventajas |

**Traducción de direcciones con paginación.** Una dirección lógica = **número de página + desplazamiento**.

**Ejemplo.** Páginas de **4 KiB** (2¹² bytes) → el desplazamiento usa **12 bits**. La dirección lógica 0x3A7F → página 0x3, desplazamiento 0xA7F. Si la tabla dice que la página 3 está en el marco 8, la dirección física es 0x8A7F.

**La TLB** (*Translation Lookaside Buffer*) es una **caché** de la tabla de páginas dentro de la MMU (*Memory Management Unit*), que acelera las traducciones.

### 3.2 Memoria virtual

La **memoria virtual** permite ejecutar programas **más grandes que la memoria física**: solo se cargan en RAM las páginas que se usan; el resto está en el disco (**espacio de intercambio**, *swap*, o el fichero de paginación `pagefile.sys` en Windows).

* **Paginación bajo demanda:** una página se carga solo cuando se necesita.
* **Fallo de página (*page fault*):** se accede a una página que no está en RAM. El SO la trae del disco (si la RAM está llena, **reemplaza** otra).
* **Hiperpaginación (*thrashing*):** el sistema pasa más tiempo trayendo y llevando páginas que ejecutando. Ocurre cuando hay demasiados procesos para la memoria disponible.

**Algoritmos de reemplazo de páginas:**

| Algoritmo | Qué página sustituye | Notas |
|---|---|---|
| **Óptimo (OPT)** | La que **tardará más en usarse** en el futuro | Imposible en la práctica (no se conoce el futuro); sirve de referencia |
| **FIFO** | La que **lleva más tiempo** en memoria | Sencillo. Sufre la **anomalía de Belady**: más marcos pueden producir **más** fallos. |
| **LRU** | La **menos usada recientemente** | Muy buena aproximación al óptimo |
| **Reloj / segunda oportunidad** | FIFO con un **bit de referencia**: si está a 1, se le da otra oportunidad | Aproximación eficiente a LRU (la que usan los SO) |
| **LFU / NFU** | La menos usada (en frecuencia) | |

**Ejemplo.** Cadena de referencias **7, 0, 1, 2, 0, 3, 0, 4** con **3 marcos**:

| Referencia | 7 | 0 | 1 | 2 | 0 | 3 | 0 | 4 | Fallos |
|---|---|---|---|---|---|---|---|---|---|
| **FIFO** | 7 | 7 0 | 7 0 1 | 0 1 2 | 0 1 2 ✔ | 1 2 3 | 2 3 0 | 3 0 4 | **7** |
| **LRU** | 7 | 7 0 | 7 0 1 | 0 1 2 | 0 1 2 ✔ | 0 2 3 | 0 2 3 ✔ | 0 3 4 | **6** |

(✔ = acierto; en las demás hay fallo de página.)

## 4. Sistemas de ficheros

### 4.1 Conceptos

* **Fichero:** conjunto de datos con nombre, almacenado en un soporte.
* **Directorio:** estructura que organiza los ficheros en un **árbol** (jerarquía).
* **Ruta absoluta** (desde la raíz: `/home/ana/doc.txt` o `C:\Users\Ana\doc.txt`) frente a **ruta relativa** (desde el directorio actual: `../doc.txt`).
* **Métodos de asignación de espacio:** **contigua** (rápida, pero con fragmentación externa), **enlazada** (cada bloque apunta al siguiente; así funciona la tabla **FAT**) e **indexada** (un bloque de índices; así funcionan los **inodos**).
* **Journaling (registro por diario):** antes de modificar el sistema de ficheros, se anota la operación en un **diario**. Si se va la luz, se recupera la coherencia rápidamente sin revisar todo el disco. Lo tienen NTFS, ext3/ext4, XFS…

### 4.2 Sistemas de ficheros más comunes

| Sistema | SO | Tamaño máximo de fichero | Características |
|---|---|---|---|
| **FAT32** | Universal | **4 GiB − 1 byte** | Muy compatible (memorias USB, partición EFI). Sin permisos ni *journaling*. |
| **exFAT** | Universal | 16 EiB | Para memorias flash grandes (tarjetas SDXC) |
| **NTFS** | **Windows** | 16 TiB a 8 PiB (según el tamaño de clúster) | **Journaling**, **ACL** (permisos), cifrado (**EFS**), compresión, cuotas, **MFT** (tabla maestra de ficheros), flujos alternativos de datos |
| **ReFS** | Windows Server | Muy grande | Resiliente: sumas de comprobación, autocorrección; para almacenamiento de servidores |
| **ext4** | **Linux** | 16 TiB | Journaling, *extents*, el más usado en Linux |
| **XFS** | Linux (Red Hat) | 8 EiB | Alto rendimiento con ficheros grandes |
| **Btrfs** | Linux | 16 EiB | **Copia en escritura (CoW)**, **instantáneas** (*snapshots*), sumas de comprobación |
| **ZFS** | Solaris, FreeBSD, Linux | Enorme | Gestor de volúmenes integrado, CoW, instantáneas, RAID-Z, integridad |
| **APFS** | macOS, iOS | | CoW, cifrado nativo, instantáneas |

### 4.3 Inodos y enlaces en Unix/Linux

Un **inodo** guarda los **metadatos** de un fichero: tipo, **permisos**, propietario, grupo, tamaño, **fechas** (acceso, modificación y cambio), número de enlaces y los **punteros a los bloques** de datos. **El nombre del fichero no está en el inodo**, sino en el **directorio** (que es una lista de nombre → número de inodo).

| | **Enlace duro** (`ln origen destino`) | **Enlace simbólico** (`ln -s origen destino`) |
|---|---|---|
| Qué es | **Otro nombre para el mismo inodo** | Un fichero especial que contiene la **ruta** del original (como un acceso directo) |
| Si se borra el original | **Los datos siguen accesibles** (el inodo se libera cuando el contador de enlaces llega a 0) | El enlace queda **roto** |
| Entre sistemas de ficheros | **No** | **Sí** |
| A directorios | No (salvo el sistema) | Sí |

## 5. Sistemas Windows

### 5.1 Evolución

```mermaid
timeline
    title Familia Windows
    1985 : Windows 1.0 (sobre MS-DOS)
    1993 : Windows NT 3.1 (núcleo NT)
    2001 : Windows XP (une NT y la línea doméstica)
    2009 : Windows 7
    2015 : Windows 10 (Windows como servicio)
    2021 : Windows 11
    2024 : Windows Server 2025
```

**Windows 11** exige **TPM 2.0**, **UEFI con arranque seguro**, un procesador compatible de 64 bits, 4 GB de RAM y 64 GB de almacenamiento. El **soporte de Windows 10 terminó el 14 de octubre de 2025** (con actualizaciones de seguridad extendidas de pago, ESU).

| Edición | Para |
|---|---|
| Home | Hogar |
| **Pro** | Empresas: **unión a dominio**, **BitLocker**, Hyper-V, directivas de grupo |
| **Enterprise** / Education | Grandes organizaciones: funciones de seguridad y gestión avanzadas |
| **Windows Server** (Standard, Datacenter) | Servidores: **Active Directory**, DNS, DHCP, Hyper-V, IIS… Opción **Server Core** (sin interfaz gráfica). |

### 5.2 Elementos de Windows

| Elemento | Descripción |
|---|---|
| **Registro** (`regedit`) | Base de datos jerárquica con la configuración. Claves raíz: **HKEY_LOCAL_MACHINE** (HKLM, configuración del equipo), **HKEY_CURRENT_USER** (HKCU, del usuario actual), HKEY_USERS, HKEY_CLASSES_ROOT y HKEY_CURRENT_CONFIG |
| **Servicios** (`services.msc`) | Procesos en segundo plano (como los demonios de Unix) |
| **Administrador de tareas** | Procesos, rendimiento, inicio |
| **Visor de eventos** (`eventvwr`) | Registros: Aplicación, **Seguridad**, Sistema |
| **PowerShell** | Shell y lenguaje de *scripting* orientado a **objetos** (*cmdlets* con la forma **Verbo-Sustantivo**: `Get-Process`, `Set-ExecutionPolicy`) |
| **CMD** | Intérprete clásico de comandos |
| **WSL** | Subsistema de Windows para Linux |
| **Directivas de grupo (GPO)** | Configuración centralizada (`gpedit.msc` en local; en dominio, con Active Directory) |
| **UAC** | Control de cuentas de usuario: pide confirmación para elevar privilegios |
| **BitLocker** | **Cifrado de disco completo** (usa el TPM) |
| **Microsoft Defender** | Antivirus y *firewall* integrados |

**Permisos NTFS** (de menos a más): **Lectura**, **Lectura y ejecución**, **Mostrar el contenido de la carpeta**, **Escritura**, **Modificar** (todo menos cambiar permisos y tomar posesión) y **Control total**. Reglas: los permisos se **heredan**, se **acumulan** (suma de los del usuario y sus grupos) y **la denegación explícita prevalece** sobre la concesión. Cuando se combina con los permisos de **recurso compartido**, se aplica el **más restrictivo** de los dos.

**Comandos útiles de Windows:**

| Comando | Para qué |
|---|---|
| `ipconfig /all` | Ver la configuración de red |
| `ping`, `tracert`, `nslookup`, `netstat` | Diagnóstico de red |
| `tasklist` / `taskkill` | Listar y matar procesos |
| `sfc /scannow` | Comprobar y reparar los ficheros del sistema |
| `chkdsk` | Comprobar el disco |
| `gpupdate /force` | Aplicar las directivas de grupo |
| `whoami` | Usuario actual |
| `systeminfo` | Información del sistema |
| `robocopy` | Copia robusta de ficheros |

## 6. Sistemas Unix y Linux

### 6.1 Historia

```mermaid
timeline
    title Unix y Linux
    1969 : Unix en los Bell Labs (Thompson y Ritchie)
    1973 : Unix reescrito en lenguaje C
    1983 : Proyecto GNU (Richard Stallman)
    1991 : Linus Torvalds publica el núcleo Linux
    1992 : Linux se licencia con GPL
```

* **Linux** es solo el **núcleo**. El sistema completo es **GNU/Linux** (núcleo + herramientas GNU).
* Licencia **GPL** (software libre).
* **POSIX:** estándar IEEE que define la interfaz de los sistemas tipo Unix.
* Unix comerciales: **AIX** (IBM), **HP-UX**, **Solaris** (Oracle); BSD: **FreeBSD**, OpenBSD; **macOS** es un Unix certificado.

**Distribuciones:**

| Familia | Distribuciones | Gestor de paquetes |
|---|---|---|
| **Debian** | **Debian**, **Ubuntu**, Linux Mint, Guadalinex | `apt`, `dpkg` (paquetes **.deb**) |
| **Red Hat** | **RHEL**, **Fedora**, CentOS Stream, **Rocky Linux**, **AlmaLinux** | `dnf` (antes `yum`), `rpm` (paquetes **.rpm**) |
| **SUSE** | SLES, openSUSE | `zypper` |
| **Arch** | Arch Linux, Manjaro | `pacman` |

### 6.2 Estructura de directorios (FHS)

| Directorio | Contenido |
|---|---|
| `/` | Raíz de todo el sistema |
| `/bin`, `/usr/bin` | Ejecutables de los usuarios |
| `/sbin`, `/usr/sbin` | Ejecutables de administración |
| **`/etc`** | **Ficheros de configuración** (`/etc/passwd`, `/etc/shadow`, `/etc/fstab`, `/etc/hosts`…) |
| **`/home`** | Directorios personales de los usuarios |
| `/root` | Directorio personal de **root** |
| **`/var`** | Datos variables: **registros (`/var/log`)**, colas, bases de datos |
| `/tmp` | Ficheros temporales |
| `/dev` | **Dispositivos** como ficheros (`/dev/sda`, `/dev/null`) |
| `/proc`, `/sys` | Sistemas de ficheros **virtuales** con información del kernel y los procesos |
| `/boot` | Kernel y cargador de arranque |
| `/lib` | Bibliotecas compartidas |
| `/mnt`, `/media` | Puntos de montaje |
| `/opt` | Software opcional de terceros |
| `/usr` | Programas y datos de solo lectura compartidos |

> [!TIP]
> **En Unix «todo es un fichero»**: los discos, terminales y hasta la información de los procesos se manejan como ficheros.

### 6.3 Usuarios y permisos

* **`/etc/passwd`:** usuarios (nombre:x:UID:GID:descripción:home:shell). **`/etc/shadow`:** contraseñas cifradas (*hash*), solo legible por root. **`/etc/group`:** grupos.
* **root** tiene **UID 0**. Los usuarios del sistema suelen tener UID bajos; los normales, desde 1000.
* **`sudo`:** ejecutar un comando como otro usuario (normalmente root) según `/etc/sudoers`.

**Permisos:** tres grupos de tres bits: **propietario (u)**, **grupo (g)** y **otros (o)**; cada uno con **r** (lectura = 4), **w** (escritura = 2) y **x** (ejecución = 1).

```
-rwxr-xr--  1 ana  informatica  2048 mar 10 10:00 script.sh
│└┬┘└┬┘└┬┘
│ │  │  └── otros: r-- = 4
│ │  └───── grupo: r-x = 4+1 = 5
│ └──────── propietario: rwx = 4+2+1 = 7
└────────── tipo: - fichero, d directorio, l enlace simbólico
→ chmod 754 script.sh
```

| Octal | Permisos | Octal | Permisos |
|---|---|---|---|
| 0 | `---` | 4 | `r--` |
| 1 | `--x` | 5 | `r-x` |
| 2 | `-w-` | 6 | `rw-` |
| 3 | `-wx` | 7 | `rwx` |

**En un directorio:** **r** = listar su contenido, **w** = crear y borrar ficheros dentro, **x** = **entrar** en él (`cd`) y acceder a sus ficheros.

**umask:** máscara que **quita** permisos a los ficheros nuevos. Por defecto los ficheros se crean con 666 y los directorios con 777, a los que se resta la umask. Con **umask 022**: ficheros **644** (`rw-r--r--`) y directorios **755** (`rwxr-xr-x`).

**Permisos especiales:**

| Permiso | Octal | Efecto | Ejemplo |
|---|---|---|---|
| **SUID** | 4000 | El ejecutable se ejecuta **con los permisos de su propietario** | `/usr/bin/passwd` (`-rwsr-xr-x`) |
| **SGID** | 2000 | En un ejecutable: con los permisos del grupo. En un directorio: los ficheros nuevos **heredan el grupo** | Carpetas compartidas de un equipo |
| **Sticky bit** | 1000 | En un directorio: **solo el propietario puede borrar sus ficheros** | `/tmp` (`drwxrwxrwt`) |

### 6.4 Comandos básicos de Linux

| Categoría | Comandos |
|---|---|
| Navegación | `pwd`, `cd`, `ls -la` |
| Ficheros | `cp`, `mv`, `rm -r`, `mkdir -p`, `rmdir`, `touch`, `ln -s` |
| Ver contenido | `cat`, `less`, `more`, `head -n 10`, `tail -f` (seguir un log) |
| Buscar | `find / -name "*.log"`, `locate`, `grep -r "error" /var/log` |
| Texto | `wc -l`, `sort`, `uniq`, `cut`, `awk`, `sed`, `tr` |
| Permisos | `chmod`, `chown usuario:grupo`, `chgrp`, `umask` |
| Usuarios | `whoami`, `id`, `useradd`, `usermod`, `userdel`, `passwd`, `su`, `sudo`, `groups` |
| Procesos | `ps aux`, `top`, `htop`, `kill -9 PID`, `pkill`, `nice`, `renice`, `jobs`, `bg`, `fg`, `nohup` |
| Disco | `df -h` (espacio de los sistemas de ficheros), `du -sh` (lo que ocupa un directorio), `mount`, `umount`, `lsblk`, `fdisk`, `mkfs` |
| Red | `ip addr`, `ip route`, `ping`, `ss -tulpn` (antes `netstat`), `traceroute`, `dig`, `curl`, `ssh`, `scp` |
| Servicios (**systemd**) | `systemctl start/stop/restart/status/enable nginx`, `journalctl -u nginx` |
| Paquetes | `apt install`, `apt update && apt upgrade`; `dnf install` |
| Compresión | `tar -czvf copia.tar.gz dir/`, `tar -xzvf copia.tar.gz`, `gzip`, `zip` |
| Programación de tareas | `crontab -e` |
| Ayuda | `man comando`, `comando --help` |

**Redirecciones y tuberías:**

| Símbolo | Efecto | Ejemplo |
|---|---|---|
| `>` | Redirige la salida a un fichero (**sobrescribe**) | `ls > lista.txt` |
| `>>` | Redirige la salida **añadiendo** al final | `echo "hola" >> log.txt` |
| `<` | Toma la entrada de un fichero | `sort < nombres.txt` |
| `2>` | Redirige los **errores** | `comando 2> errores.txt` |
| `2>&1` | Envía los errores al mismo sitio que la salida | `comando > todo.txt 2>&1` |
| `\|` | **Tubería**: la salida de uno es la entrada del siguiente | `ps aux \| grep nginx \| wc -l` |

> [!TIP]
> Practica todos estos comandos en la **terminal Linux simulada** de la web.

**Shells:** `sh` (Bourne), **`bash`** (la más extendida), `zsh` (macOS por defecto), `ksh`, `csh`, `fish`.

**Arranque en Linux:** firmware (BIOS/UEFI) → cargador (**GRUB**) → **kernel** → **systemd** (PID 1; antes **SysV init** con *runlevels* 0–6) → servicios (*targets*: `multi-user.target`, `graphical.target`).

## 7. Sistemas operativos para dispositivos móviles

| | **Android** | **iOS / iPadOS** |
|---|---|---|
| Desarrollador | Google (Open Handset Alliance) | Apple |
| Núcleo | **Linux** (modificado) | **XNU** (Darwin, híbrido, tipo Unix) |
| Modelo | **Código abierto** (AOSP) + servicios de Google | **Cerrado**, solo en hardware de Apple |
| Ejecución de apps | **ART** (*Android Runtime*; antes la máquina virtual Dalvik) | Código nativo |
| Lenguajes | **Kotlin** (preferente), Java | **Swift**, Objective-C |
| Paquetes | **APK** y **AAB** (*Android App Bundle*, para Google Play) | **IPA** |
| Tiendas | Google Play y otras (permite instalar desde otras fuentes, *sideloading*) | **App Store** (en la UE se permiten tiendas alternativas desde 2024 por la DMA) |
| Seguridad | Permisos en tiempo de ejecución, *sandbox* por app (cada app es un usuario Linux), SELinux | **Sandbox** estricta, firma obligatoria del código, Secure Enclave |
| Cuota de mercado mundial | **≈ 70 %** | ≈ 30 % |

**Arquitectura de Android (capas):**

```mermaid
flowchart TB
    A["Aplicaciones (sistema y de usuario)"] --> F["Framework de Java/Kotlin (API de Android)"]
    F --> R["ART (Android Runtime) + bibliotecas nativas C/C++"]
    R --> HAL["HAL (capa de abstracción del hardware)"]
    HAL --> K["Núcleo Linux (drivers, energía, seguridad)"]
```

**Otros sistemas móviles y embebidos:** HarmonyOS (Huawei), KaiOS, y los ya desaparecidos Windows Phone, BlackBerry OS y Symbian.

### 7.1 Gestión de dispositivos móviles en la Administración

| Concepto | Significado |
|---|---|
| **MDM** (*Mobile Device Management*) | Gestión centralizada de los dispositivos: inventario, configuración, políticas (PIN obligatorio, cifrado), **borrado remoto**, localización |
| **MAM** (*Mobile Application Management*) | Gestión de las **aplicaciones** corporativas y sus datos |
| **UEM** (*Unified Endpoint Management*) | Gestión unificada de **todos** los puestos: móviles, portátiles, sobremesa (Microsoft Intune, VMware Workspace ONE…) |
| **BYOD** (*Bring Your Own Device*) | El empleado usa **su propio dispositivo** para trabajar. Se separan los datos personales y los corporativos (**contenedorización**: perfil de trabajo de Android, gestión de dispositivos de usuario de Apple). |
| **COPE** (*Corporate-Owned, Personally Enabled*) | Dispositivo **de la organización** que permite también un uso personal |
| **CYOD** (*Choose Your Own Device*) | El empleado elige entre los modelos aprobados por la organización |

> [!NOTE]
> El CCN publica guías de **bastionado** (configuración segura) de Android e iOS, y la guía **CCN-STIC 827** sobre gestión y uso de dispositivos móviles en el marco del ENS.

## 8. Resumen para repasar

* **Núcleo monolítico** (Linux), **microkernel** (Minix, QNX), **híbrido** (Windows NT, XNU).
* **Proceso** = programa en ejecución; **hilo** = comparte memoria. **PCB.** Estados: nuevo, listo, ejecución, **bloqueado** (vuelve a listo), terminado.
* **FCFS** (convoy), **SJF** (óptimo en espera media, inanición), **SRTF** (expulsivo), **Round Robin** (quantum), prioridades (envejecimiento).
* **Coffman:** exclusión mutua, retención y espera, no expropiación y espera circular. **Banquero** = evitación.
* **Paginación** (páginas = marcos, TLB), **memoria virtual**, **fallo de página**, **thrashing**. **FIFO** (anomalía de Belady), **LRU**, **óptimo**.
* **FAT32**: ficheros de máximo **4 GiB**. **NTFS**: journaling, ACL, EFS. **ext4**: Linux. **Btrfs/ZFS**: CoW e instantáneas.
* **Enlace duro** = mismo inodo; **simbólico** = ruta.
* **chmod 754** = `rwxr-xr--`. **umask 022** → 644 / 755. **SUID 4000**, **SGID 2000**, **sticky 1000**.
* **`/etc`** configuración, **`/var/log`** registros, **`/home`** usuarios, **`/dev`** dispositivos.
* **Android**: núcleo Linux, ART, APK/AAB. **iOS**: XNU, App Store. **MDM/UEM**, **BYOD**.

## 🧪 Test de autoevaluación

**1.** ¿Qué tipo de núcleo tiene Linux?
- a) Microkernel
- b) Monolítico (modular)
- c) Exokernel
- d) Híbrido

<details><summary>Solución</summary>

**Correcta: b)** Linux tiene un núcleo monolítico, aunque modular (puede cargar y descargar módulos). Windows NT y XNU son híbridos.

</details>

**2.** Un proceso que estaba bloqueado esperando una operación de E/S que acaba de terminar pasa al estado:
- a) Ejecución
- b) Listo
- c) Nuevo
- d) Terminado

<details><summary>Solución</summary>

**Correcta: b)** Cuando termina la E/S, el proceso pasa a listo y espera a que el planificador le asigne la CPU.

</details>

**3.** ¿Qué algoritmo de planificación minimiza el tiempo medio de espera, aunque puede producir inanición?
- a) FCFS
- b) Round Robin
- c) SJF
- d) FIFO

<details><summary>Solución</summary>

**Correcta: c)** El SJF (primero el trabajo más corto) es óptimo en tiempo medio de espera, pero los procesos largos pueden esperar indefinidamente.

</details>

**4.** ¿Qué ocurre en Round Robin si el quantum es extremadamente grande?
- a) Se comporta como SJF
- b) Se comporta como FCFS
- c) Se produce interbloqueo
- d) Aumentan mucho los cambios de contexto

<details><summary>Solución</summary>

**Correcta: b)** Si el quantum es mayor que cualquier ráfaga, ningún proceso es expulsado y RR se comporta como FCFS. Un quantum muy pequeño provoca demasiados cambios de contexto.

</details>

**5.** Tres procesos llegan en t = 0 con ráfagas de 6, 2 y 4 (en ese orden). Con FCFS, ¿cuál es el tiempo medio de espera?
- a) 4
- b) 4,67
- c) 5
- d) 6

<details><summary>Solución</summary>

**Correcta: b)** Esperas: P1 = 0, P2 = 6, P3 = 8. Media = 14 / 3 ≈ **4,67**.

</details>

**6.** ¿Cuál de las siguientes NO es una de las condiciones de Coffman para el interbloqueo?
- a) Exclusión mutua
- b) Retención y espera
- c) Expropiación de recursos
- d) Espera circular

<details><summary>Solución</summary>

**Correcta: c)** La condición es la NO expropiación. Si los recursos se pudieran expropiar, no habría interbloqueo.

</details>

**7.** El algoritmo del banquero de Dijkstra es una técnica de:
- a) Prevención del interbloqueo
- b) Evitación del interbloqueo
- c) Detección del interbloqueo
- d) Planificación de la CPU

<details><summary>Solución</summary>

**Correcta: b)** El algoritmo del banquero evita el interbloqueo concediendo recursos solo si el sistema queda en un estado seguro.

</details>

**8.** ¿Qué algoritmo de reemplazo de páginas puede sufrir la anomalía de Belady?
- a) Óptimo
- b) LRU
- c) FIFO
- d) LFU

<details><summary>Solución</summary>

**Correcta: c)** En FIFO, aumentar el número de marcos puede aumentar el número de fallos de página. Es la anomalía de Belady.

</details>

**9.** ¿Cómo se llama la situación en la que el sistema dedica más tiempo a paginar que a ejecutar procesos?
- a) Interbloqueo
- b) Inanición
- c) Hiperpaginación (thrashing)
- d) Fragmentación interna

<details><summary>Solución</summary>

**Correcta: c)** Es la hiperpaginación o thrashing, que ocurre cuando los procesos no tienen en memoria las páginas que necesitan.

</details>

**10.** ¿Cuál es el tamaño máximo de un fichero en un sistema de ficheros FAT32?
- a) 2 GiB
- b) 4 GiB (menos 1 byte)
- c) 16 GiB
- d) 2 TiB

<details><summary>Solución</summary>

**Correcta: b)** FAT32 limita cada fichero a 4 GiB − 1 byte. Para ficheros mayores se usa exFAT o NTFS.

</details>

**11.** ¿Qué permisos tiene un fichero tras ejecutar `chmod 640 informe.txt`?
- a) rw-r-----
- b) rwxr-----
- c) rw-rw----
- d) r--r-----

<details><summary>Solución</summary>

**Correcta: a)** 6 = rw- (propietario), 4 = r-- (grupo) y 0 = --- (otros).

</details>

**12.** Con una umask de 027, ¿con qué permisos se crea un nuevo directorio?
- a) 750
- b) 640
- c) 755
- d) 770

<details><summary>Solución</summary>

**Correcta: a)** Los directorios parten de 777: 777 − 027 = **750** (rwxr-x---). Un fichero nuevo partiría de 666 y quedaría en 640.

</details>

**13.** ¿Qué permiso especial impide en un directorio compartido como /tmp que un usuario borre los ficheros de otro?
- a) SUID
- b) SGID
- c) Sticky bit
- d) umask

<details><summary>Solución</summary>

**Correcta: c)** Con el sticky bit, solo el propietario de un fichero (o root) puede borrarlo o renombrarlo.

</details>

**14.** ¿En qué directorio de Linux se almacenan principalmente los ficheros de configuración del sistema?
- a) /var
- b) /etc
- c) /usr
- d) /opt

<details><summary>Solución</summary>

**Correcta: b)** /etc contiene la configuración. /var contiene datos variables como los registros (/var/log).

</details>

**15.** Si se borra el fichero original, ¿qué ocurre con un enlace duro a él?
- a) Queda roto
- b) Sigue permitiendo acceder a los datos
- c) Se borra automáticamente
- d) Pasa a apuntar a /dev/null

<details><summary>Solución</summary>

**Correcta: b)** El enlace duro es otro nombre para el mismo inodo. Los datos solo se liberan cuando el número de enlaces llega a cero. Un enlace simbólico sí quedaría roto.

</details>

**16.** ¿Qué comando de Linux muestra el espacio libre y usado de los sistemas de ficheros montados?
- a) du -sh
- b) df -h
- c) free -h
- d) lsblk

<details><summary>Solución</summary>

**Correcta: b)** df muestra el espacio de los sistemas de ficheros. du muestra lo que ocupan ficheros y directorios; free, la memoria RAM; lsblk, los dispositivos de bloques.

</details>

**17.** ¿Qué hace la orden `ls -l /var/log >> listado.txt`?
- a) Sobrescribe listado.txt con el contenido de /var/log
- b) Añade al final de listado.txt el listado detallado de /var/log
- c) Muestra listado.txt por pantalla
- d) Copia /var/log en listado.txt

<details><summary>Solución</summary>

**Correcta: b)** El operador >> añade la salida al final del fichero. Con > se sobrescribiría.

</details>

**18.** ¿Qué núcleo utiliza el sistema operativo Android?
- a) XNU
- b) Windows NT
- c) Linux
- d) Mach

<details><summary>Solución</summary>

**Correcta: c)** Android se basa en el núcleo Linux. iOS y macOS usan XNU, que combina Mach y BSD.

</details>

**19.** ¿Qué edición de Windows 11 es la mínima que permite unir el equipo a un dominio de Active Directory y usar BitLocker?
- a) Home
- b) Pro
- c) Enterprise
- d) S Mode

<details><summary>Solución</summary>

**Correcta: b)** Windows 11 Pro ya permite unirse a un dominio, usar BitLocker, Hyper-V y directivas de grupo. Home no lo permite.

</details>

**20.** ¿Qué modelo de uso de dispositivos móviles permite al empleado utilizar su propio dispositivo personal para trabajar?
- a) COPE
- b) CYOD
- c) BYOD
- d) MDM

<details><summary>Solución</summary>

**Correcta: c)** BYOD significa Bring Your Own Device. En COPE el dispositivo es de la organización y MDM es la herramienta de gestión.

</details>
