# Tema 10. Redes locales: topologías, Ethernet, conmutación, VLAN y redes inalámbricas

> **Programa oficial (resumen):** Redes locales. Tipología. Técnicas de transmisión. Métodos de acceso. Dispositivos de interconexión. Ethernet. Conmutación, VLAN y STP. Redes inalámbricas: estándares IEEE 802.11. Cableado estructurado.

## Mapa del tema

```mermaid
mindmap
  root((Redes locales))
    Conceptos
      PAN LAN MAN WAN
      Topologías
      IEEE 802
    Acceso al medio
      CSMA/CD
      CSMA/CA
      Token
    Ethernet
      Trama y MAC
      Estándares de velocidad
      Dominios de colisión y difusión
    Dispositivos
      Hub switch router
      Puntos de acceso
    Conmutación
      Tabla MAC
      VLAN 802.1Q
      STP
      Agregación
    WiFi
      802.11 a/b/g/n/ac/ax/be
      Canales y bandas
    Cableado estructurado
      Subsistemas
      Normas
```

## 1. Clasificación de las redes

| Tipo | Alcance | Ejemplo |
|---|---|---|
| **PAN** (personal) | Unos metros | **Bluetooth**, USB |
| **LAN** (local) | **Un edificio o campus** | Red de una oficina |
| **CAN** (campus) | Varios edificios cercanos | Una universidad |
| **MAN** (metropolitana) | Una ciudad | Red de un ayuntamiento entre sedes |
| **WAN** (área extensa) | Países, continentes | **Internet**, la red de un operador |

**Por titularidad:** redes **privadas** (de una organización) y **públicas** (de un operador, ofrecidas a terceros). **Por relación entre equipos:** **cliente-servidor** (servidores dedicados) y **entre iguales** (*peer-to-peer*, todos los equipos actúan como clientes y servidores).

### 1.1 Topologías

```mermaid
flowchart TB
    subgraph BUS["BUS"]
      direction LR
      b1["PC"] --- bl["━━━━━ cable común ━━━━━"] --- b2["PC"]
      b3["PC"] --- bl
    end
    subgraph EST["ESTRELLA"]
      s0(("Switch")) --- s1["PC"]
      s0 --- s2["PC"]
      s0 --- s3["PC"]
    end
    subgraph ANI["ANILLO"]
      direction LR
      r1["PC"] --> r2["PC"] --> r3["PC"] --> r1
    end
    subgraph MAL["MALLA"]
      m1["R"] --- m2["R"]
      m2 --- m3["R"]
      m3 --- m1
    end
```

| Topología | Descripción | Ventajas | Inconvenientes |
|---|---|---|---|
| **Bus** | Todos los equipos en un **cable común** | Barata, sencilla | **Un corte del cable tumba la red**; colisiones; difícil de diagnosticar. Obsoleta (10Base2) |
| **Estrella** | Todos conectados a un **nodo central** (conmutador) | **Fácil de gestionar y ampliar**; el fallo de un cable solo afecta a un equipo. **La más usada en LAN** | El nodo central es un **punto único de fallo** |
| **Anillo** | Cada equipo conectado al siguiente formando un círculo | Sin colisiones (testigo) | Un fallo corta el anillo (salvo doble anillo: **FDDI**) |
| **Árbol / jerárquica** | Estrellas unidas jerárquicamente | Escalable: el diseño típico de un edificio | Dependencia de los niveles superiores |
| **Malla** (*mesh*) | Varios caminos entre los nodos: **completa** (todos con todos: **n(n−1)/2 enlaces**) o **parcial** | **Máxima redundancia y fiabilidad** | **Cara**, muchos enlaces |

> [!NOTE]
> **Topología física y lógica:** la física es cómo están **conectados los cables**; la lógica, cómo **circula la información**. Una red con un *hub* es físicamente en **estrella** pero lógicamente un **bus** (todos reciben todo).

**Diseño jerárquico de las redes de campus (modelo de tres capas):** **núcleo** (*core*: conmutación muy rápida entre edificios), **distribución** (políticas, encaminamiento entre VLAN, agregación) y **acceso** (donde se conectan los usuarios). En redes medianas se juntan núcleo y distribución (**núcleo colapsado**). En los CPD se usa **hoja-columna** (*leaf-spine*).

### 1.2 Normas IEEE 802

El comité **IEEE 802** normaliza las **redes locales y metropolitanas**. Divide la **capa de enlace** de OSI en dos subcapas:

| Subcapa | Función |
|---|---|
| **LLC** (*Logical Link Control*, **IEEE 802.2**) | Interfaz con la capa de red, común a todas las tecnologías |
| **MAC** (*Medium Access Control*) | **Control de acceso al medio** y direccionamiento físico; **específica** de cada tecnología |

| Norma | Contenido |
|---|---|
| **802.1** | Gestión e interconexión: **802.1Q** (VLAN), **802.1D** (puentes, **STP**), **802.1w** (RSTP), **802.1s** (MSTP), **802.1X** (control de acceso por puerto), 802.1AX (agregación de enlaces, antes **802.3ad**), 802.1AE (MACsec) |
| **802.2** | LLC |
| **802.3** | **Ethernet** |
| 802.5 | Token Ring (obsoleta) |
| **802.11** | **WiFi** (redes locales inalámbricas, WLAN) |
| **802.15** | **Redes personales inalámbricas**: 802.15.1 (**Bluetooth**), 802.15.4 (**Zigbee**, Thread) |
| 802.16 | WiMAX (obsoleta) |

## 2. Control de acceso al medio

Cuando varios equipos **comparten un medio**, hace falta una regla para decidir **quién transmite**.

| Método | Funcionamiento | Uso |
|---|---|---|
| **CSMA/CD** (*Carrier Sense Multiple Access with Collision Detection*) | **Escucha** antes de transmitir; si el medio está libre, transmite; si **detecta una colisión**, deja de transmitir, envía una señal de interferencia (*jam*) y espera un **tiempo aleatorio** (*backoff* exponencial binario) antes de reintentarlo | **Ethernet clásica semidúplex** (con *hubs*). **En la Ethernet conmutada dúplex actual no hay colisiones** y CSMA/CD no se usa |
| **CSMA/CA** (*Collision Avoidance*) | Escucha y, en lugar de detectar colisiones (no se puede en radio), **intenta evitarlas**: espera un tiempo aleatorio antes de transmitir y el receptor **confirma (ACK)** cada trama. Opcionalmente, **RTS/CTS** (solicitud y permiso para transmitir) frente al problema del **nodo oculto** | **WiFi (802.11)** |
| **Paso de testigo** (*token passing*) | Un **testigo** circula y solo transmite quien lo tiene: **sin colisiones**, acceso determinista | Token Ring, FDDI (obsoletas) |
| **Sondeo** (*polling*) | Un nodo central pregunta a cada uno por turnos | Sistemas industriales |

> [!TIP]
> **CD = Detección** (cable: Ethernet). **CA = Evitación** (*Avoidance*: inalámbrico, WiFi). En radio no se puede «escuchar mientras se transmite», por eso se evita en lugar de detectar.

## 3. Ethernet (IEEE 802.3)

### 3.1 La dirección MAC

Cada interfaz de red tiene una **dirección MAC** de **48 bits** (6 bytes), escrita en **hexadecimal**: `00:1A:2B:3C:4D:5E` o `00-1A-2B-3C-4D-5E`.

* Los **3 primeros bytes** son el **OUI** (identificador del **fabricante**, asignado por el IEEE); los 3 últimos, el número de la interfaz.
* **`FF:FF:FF:FF:FF:FF`** = dirección de **difusión** (*broadcast*).
* El bit menos significativo del primer byte indica si es **multidifusión**.
* Se puede **falsificar** por software (*MAC spoofing*), y los móviles usan **MAC aleatorias** para proteger la privacidad.

### 3.2 La trama Ethernet

| Preámbulo + SFD | MAC destino | MAC origen | (Etiqueta 802.1Q) | Tipo / longitud | **Datos** | **FCS** |
|---|---|---|---|---|---|---|
| 7 + 1 bytes (sincronización) | **6** | **6** | 4 (opcional) | 2 (**0x0800 = IPv4**, 0x86DD = IPv6, 0x0806 = ARP) | **46 – 1.500 bytes** | **4** (**CRC-32**: detección de errores) |

* **Tamaño de la trama:** mínimo **64 bytes**, máximo **1.518** (1.522 con etiqueta VLAN). La **MTU** de Ethernet (la carga útil máxima) es de **1.500 bytes**. Las ***jumbo frames*** (hasta ~9.000 bytes) se usan en CPD y redes de almacenamiento.
* El **FCS** **detecta** errores, pero Ethernet **no corrige ni retransmite**: la trama errónea se **descarta** (lo resolverán las capas superiores, como TCP).

### 3.3 Estándares de Ethernet

Nomenclatura: **velocidad + BASE (banda base) + medio**. Ej.: **1000BASE-T** = 1.000 Mbit/s en banda base sobre par trenzado.

| Nombre | Estándar | Velocidad | Medio | Distancia |
|---|---|---|---|---|
| 10BASE5 / 10BASE2 | 802.3 | 10 Mbit/s | Coaxial grueso / fino | 500 / 185 m |
| **10BASE-T** | 802.3i | **10 Mbit/s** | Par trenzado (Cat 3) | 100 m |
| **100BASE-TX** (*Fast Ethernet*) | **802.3u** | **100 Mbit/s** | Par trenzado (Cat 5) | **100 m** |
| 100BASE-FX | 802.3u | 100 Mbit/s | Fibra multimodo | 2 km |
| **1000BASE-T** (*Gigabit Ethernet*) | **802.3ab** | **1 Gbit/s** | Par trenzado **Cat 5e**, los **4 pares** | **100 m** |
| 1000BASE-SX / LX | **802.3z** | 1 Gbit/s | Fibra **multimodo** (SX, ~550 m) / **monomodo** (LX, 5-10 km) | |
| **10GBASE-T** | **802.3an** | **10 Gbit/s** | Par trenzado **Cat 6A** | **100 m** |
| 10GBASE-SR / LR | 802.3ae | 10 Gbit/s | Fibra multimodo (SR, 300-400 m) / monomodo (LR, 10 km) | |
| 2.5GBASE-T / 5GBASE-T | 802.3bz | 2,5 / 5 Gbit/s | Cat 5e / Cat 6 | 100 m (para puntos de acceso WiFi rápidos) |
| 25G, **40G**, **100G**, 400G, 800G | 802.3by, **802.3ba**, 802.3bs… | | **Fibra** (y cobre de muy corta distancia, DAC, en CPD) | CPD y troncales |

> [!TIP]
> **S = *short* (multimodo, corta distancia); L = *long* (monomodo, larga). T = *twisted pair* (par trenzado).**

**Autonegociación:** los dos extremos acuerdan automáticamente la **velocidad** y el **modo dúplex**. Un **desajuste de dúplex** (uno en dúplex y otro en semidúplex) provoca colisiones tardías y un rendimiento pésimo.

**Transceptores:** los conmutadores usan módulos intercambiables **SFP** (1 Gbit/s), **SFP+** (10 Gbit/s), SFP28 (25G), **QSFP+/QSFP28** (40/100G) para elegir el medio (fibra mono o multimodo, cobre).

### 3.4 Dominios de colisión y de difusión

| Concepto | Definición | Qué lo divide |
|---|---|---|
| **Dominio de colisión** | Conjunto de equipos cuyas transmisiones pueden **chocar** entre sí | **Conmutadores (cada puerto es un dominio de colisión)** y routers. **El *hub* NO** lo divide |
| **Dominio de difusión** | Conjunto de equipos que reciben una **difusión** (*broadcast*) de cualquiera de ellos | **Routers** (y las **VLAN**). **El conmutador NO** lo divide (reenvía los *broadcasts* por todos sus puertos) |

**Ejemplo:** un router con dos interfaces, cada una conectada a un conmutador de 8 puertos con 8 equipos (sin VLAN): **2 dominios de difusión** y **16 dominios de colisión** (uno por puerto de conmutador con equipo; más los 2 enlaces router-conmutador si se cuentan: 18). Si en lugar de conmutadores fueran *hubs*: **2 dominios de difusión y 2 de colisión**.

## 4. Dispositivos de interconexión

| Dispositivo | Capa OSI | Funcionamiento |
|---|---|---|
| **Repetidor** | **1** | **Regenera** y amplifica la señal para alcanzar más distancia |
| **Concentrador (*hub*)** | **1** | **Repetidor multipuerto**: lo que llega por un puerto lo **reenvía por todos los demás**. Un único dominio de colisión; **semidúplex**. **Obsoleto** |
| **Puente (*bridge*)** | **2** | Une dos segmentos y **filtra** las tramas por la dirección MAC |
| **Conmutador (*switch*)** | **2** | **Puente multipuerto**: aprende en qué puerto está cada MAC y envía cada trama **solo por el puerto del destino**. Cada puerto es un dominio de colisión; **dúplex**. **El dispositivo básico de las LAN** |
| **Conmutador de capa 3 (*multilayer switch*)** | **2 y 3** | Conmutador que además **encamina entre VLAN** a velocidad de *hardware* |
| **Router (encaminador)** | **3** | Une **redes distintas** y **encamina** los paquetes según la **dirección IP**. Separa dominios de difusión |
| **Pasarela (*gateway*)** | **4-7** | Traduce entre **protocolos distintos** (por ejemplo, de VoIP a la telefonía tradicional). También se llama así a la puerta de enlace predeterminada |
| **Punto de acceso (AP)** | **2** | Conecta los equipos **inalámbricos** con la red cableada |
| **Controlador WiFi (WLC)** | | Gestiona **centralizadamente** muchos puntos de acceso (configuración, itinerancia, seguridad) |

### 4.1 Cómo funciona un conmutador

```mermaid
sequenceDiagram
    participant A as PC A (puerto 1)
    participant SW as Conmutador
    participant B as PC B (puerto 3)
    A->>SW: Trama de A para B
    Note over SW: 1. APRENDE: la MAC de A está en el puerto 1<br/>(la apunta en su tabla MAC / CAM)
    Note over SW: 2. ¿Conoce la MAC de B? NO →<br/>INUNDA (flooding): la envía por todos los puertos menos el 1
    B-->>SW: Respuesta de B para A
    Note over SW: Aprende: la MAC de B está en el puerto 3.<br/>Conoce la de A → la REENVÍA solo por el puerto 1
    Note over SW: A partir de ahora, A ↔ B solo por sus puertos
```

* **Aprendizaje** (de la MAC de **origen**), **reenvío** (*forwarding*, si conoce el destino), **filtrado** (no la envía por el mismo puerto por el que llegó), **inundación** (*flooding*: destino desconocido, difusión o multidifusión) y **envejecimiento** (las entradas caducan, normalmente a los **300 s**).
* **Modos de conmutación:** **almacenamiento y reenvío** (*store-and-forward*: recibe la trama entera y comprueba el **CRC** antes de reenviarla; **el más usado**), **corte** (*cut-through*: reenvía en cuanto lee la MAC de destino: **menor latencia**, pero propaga tramas erróneas) y *fragment-free* (lee los primeros 64 bytes).
* **Ataque de desbordamiento de la tabla MAC** (*MAC flooding*): llenar la tabla con MAC falsas para que el conmutador inunde todo el tráfico como un *hub*. Defensa: **seguridad de puerto** (*port security*: limitar el número de MAC por puerto).

**Conmutador gestionable y no gestionable:** los gestionables permiten configurar **VLAN**, **STP**, **QoS**, **seguridad de puerto**, **802.1X**, **SNMP**, **puertos espejo** (*port mirroring* / SPAN: copiar el tráfico a un IDS o analizador) y **PoE**.

## 5. VLAN

Una **VLAN** (*Virtual LAN*, red local virtual) divide **lógicamente** un conmutador (o varios) en **varias redes independientes**, como si fueran conmutadores separados. **Cada VLAN es un dominio de difusión distinto** y suele corresponder a **una subred IP**.

**Ventajas:** **seguridad** (aislar departamentos, la voz, los invitados, la gestión), **menos tráfico de difusión**, **flexibilidad** (agrupar por función y no por ubicación física) y ahorro de equipos.

| Tipo de puerto | Descripción |
|---|---|
| **De acceso** (*access*, sin etiquetar) | Pertenece a **una sola VLAN**; se conecta a un **equipo final**. Las tramas van **sin etiqueta** |
| **Troncal** (*trunk*, etiquetado) | **Transporta varias VLAN** entre conmutadores (o hacia un router o servidor). Cada trama lleva una **etiqueta 802.1Q** que indica a qué VLAN pertenece |

**IEEE 802.1Q:** inserta en la trama Ethernet una **etiqueta de 4 bytes** con el **identificador de VLAN (VID) de 12 bits** → **4.096 valores** (1 a **4.094** utilizables; la 0 y la 4095 están reservadas). Incluye también **3 bits de prioridad** (**802.1p**: la **QoS** de capa 2). La **VLAN nativa** viaja **sin etiqueta** por el troncal (por defecto la 1; se recomienda cambiarla por seguridad, frente al ***VLAN hopping***).

```mermaid
flowchart TB
    R["Router / conmutador de capa 3<br/>(encaminamiento entre VLAN)"] == "TRONCAL 802.1Q<br/>VLAN 10, 20, 30, 99" ==> SW1["Conmutador planta 1"]
    SW1 == "TRONCAL" ==> SW2["Conmutador planta 2"]
    SW1 -- "acceso VLAN 10" --> P1["PC Gestión"]
    SW1 -- "acceso VLAN 20" --> T1["☎ Teléfono IP (voz)"]
    SW2 -- "acceso VLAN 10" --> P2["PC Gestión"]
    SW2 -- "acceso VLAN 30" --> W["Punto de acceso<br/>invitados"]
```

**Comunicación entre VLAN:** como son redes distintas, necesitan un **dispositivo de capa 3**: un **router** (con un **router en un palo** —*router-on-a-stick*—: una sola interfaz troncal con **subinterfaces**, una por VLAN) o, mejor, un **conmutador de capa 3** con interfaces virtuales (**SVI**). Allí se aplican también las **ACL** que controlan qué VLAN pueden hablar entre sí.

**Ejemplo de plan de VLAN de una oficina:**

| VLAN | Nombre | Subred | Uso |
|---|---|---|---|
| 10 | USUARIOS | 10.20.10.0/24 | Puestos de trabajo |
| 20 | VOZ | 10.20.20.0/24 | Teléfonos IP (con QoS) |
| 30 | IMPRESORAS | 10.20.30.0/26 | Impresoras y escáneres |
| 40 | WIFI-INVITADOS | 10.20.40.0/24 | Solo salida a Internet |
| 50 | SERVIDORES | 10.20.50.0/27 | Servidores locales |
| 99 | GESTIÓN | 10.20.99.0/27 | Administración de los equipos de red |

**Otros tipos:** VLAN **por puerto** (estáticas, las habituales), **dinámicas** (según la MAC o el usuario, asignadas por **802.1X/RADIUS**), **VLAN privadas** (PVLAN: aislar equipos dentro de una misma VLAN). **VXLAN**: extiende redes de capa 2 sobre redes de capa 3 con un identificador de **24 bits** (~16 millones de segmentos), típico de CPD y nube.

## 6. STP y redundancia

### 6.1 El problema de los bucles

Para tener **redundancia**, se conectan los conmutadores por **varios caminos**. Pero en capa 2 un **bucle** es catastrófico: las tramas de difusión **circulan sin fin** (Ethernet no tiene TTL), provocando una **tormenta de difusión** (*broadcast storm*) que satura la red en segundos, y la tabla MAC se vuelve **inestable**.

### 6.2 STP (*Spanning Tree Protocol*, IEEE 802.1D)

**STP** **bloquea lógicamente** los enlaces redundantes para que haya **un único camino activo** (un árbol de expansión, sin bucles). Si un enlace activo falla, **desbloquea** uno de los de reserva.

```mermaid
flowchart TB
    RB["<b>Conmutador RAÍZ</b><br/>(menor ID de puente)"]
    RB -- "puerto designado" --- A["Conmutador A"]
    RB -- "puerto designado" --- B["Conmutador B"]
    A -. "❌ enlace BLOQUEADO<br/>(reserva)" .- B
```

**Funcionamiento:**

1. Los conmutadores intercambian mensajes **BPDU** y eligen el **puente raíz**: el de **menor ID de puente** (**prioridad** —por defecto **32.768**— + **dirección MAC**). Conviene fijar a mano la prioridad para que la raíz sea un conmutador **del núcleo**.
2. Cada conmutador elige su **puerto raíz** (el de menor **coste** hacia la raíz; el coste depende de la velocidad del enlace).
3. En cada segmento se elige un **puerto designado**.
4. Los demás puertos quedan **bloqueados**.

**Estados de los puertos en STP clásico:** **bloqueo** → **escucha** → **aprendizaje** → **reenvío** (y deshabilitado). La **convergencia** es **lenta**: **30 a 50 segundos**.

| Variante | Norma | Características |
|---|---|---|
| **STP** | 802.1D | Original, convergencia lenta (30-50 s) |
| **RSTP** (*Rapid STP*) | **802.1w** | Convergencia **rápida** (segundos o menos). Estados: descarte, aprendizaje, reenvío |
| **MSTP** (*Multiple STP*) | **802.1s** | **Varias instancias** de árbol, cada una para un **grupo de VLAN**: permite repartir la carga entre enlaces |
| PVST+ / Rapid PVST+ | Cisco | Un árbol por VLAN |

**Protecciones:** **PortFast** (los puertos de los **equipos finales** pasan directamente a reenvío) con **BPDU Guard** (si llega una BPDU por un puerto de usuario —alguien ha conectado un conmutador—, el puerto **se desactiva**), **Root Guard** (impide que otro conmutador se convierta en raíz).

### 6.3 Otras técnicas de redundancia y agregación

| Técnica | Descripción |
|---|---|
| **Agregación de enlaces** (**LACP**, IEEE **802.3ad / 802.1AX**; *EtherChannel*, *port-channel*, *bonding*) | Agrupar **varios enlaces físicos** en **uno lógico**: **suma el ancho de banda** y aporta **redundancia** (si cae uno, siguen los demás). STP lo ve como un solo enlace |
| **Apilamiento** (*stacking*) / chasis virtual | Varios conmutadores físicos se gestionan **como uno** |
| **MLAG / vPC** | Agregación de enlaces repartida entre **dos conmutadores** distintos |
| **Protocolos de redundancia de la puerta de enlace (FHRP)**: **VRRP** (estándar), **HSRP** (Cisco), GLBP | Dos o más routers comparten una **IP virtual** que los equipos usan como **puerta de enlace**; si el principal falla, otro toma el relevo sin reconfigurar los equipos |

## 7. Redes inalámbricas (WiFi, IEEE 802.11)

### 7.1 Estándares

| Estándar | Nombre comercial | Año | Banda | Velocidad máx. teórica | Novedades |
|---|---|---|---|---|---|
| 802.11 | — | 1997 | 2,4 GHz | 2 Mbit/s | |
| **802.11b** | (WiFi 1) | 1999 | **2,4 GHz** | **11 Mbit/s** | DSSS |
| **802.11a** | (WiFi 2) | 1999 | **5 GHz** | **54 Mbit/s** | OFDM |
| **802.11g** | (WiFi 3) | 2003 | **2,4 GHz** | **54 Mbit/s** | OFDM, compatible con b |
| **802.11n** | **WiFi 4** | 2009 | **2,4 y 5 GHz** | **600 Mbit/s** | **MIMO** (varias antenas, hasta 4 flujos), canales de 40 MHz |
| **802.11ac** | **WiFi 5** | 2013 | **5 GHz** | ~**3,5-6,9 Gbit/s** | **MU-MIMO** (de bajada), canales de 80/160 MHz, 256-QAM |
| **802.11ax** | **WiFi 6** / **6E** (con **6 GHz**) | 2019 / 2020 | 2,4, 5 (y **6** en 6E) | ~**9,6 Gbit/s** | **OFDMA**, MU-MIMO en ambos sentidos, **1024-QAM**, ***Target Wake Time*** (ahorro de batería), **eficiencia en entornos densos** |
| **802.11be** | **WiFi 7** | 2024 | 2,4, 5 y 6 GHz | ~**46 Gbit/s** | Canales de **320 MHz**, **4096-QAM**, ***Multi-Link Operation*** (MLO: usar varias bandas a la vez) |

> [!NOTE]
> Las velocidades son **teóricas** y **compartidas** entre todos los usuarios del punto de acceso: el rendimiento real suele ser menos de la mitad. Además, la WiFi es **semidúplex** (con CSMA/CA).

### 7.2 Bandas y canales

| Banda | Alcance | Canales | Notas |
|---|---|---|---|
| **2,4 GHz** | **Mayor** (atraviesa mejor las paredes) | 13 en Europa (de 20 MHz), pero **solo 3 no solapados: 1, 6 y 11** | **Muy congestionada** (vecinos, Bluetooth, microondas) |
| **5 GHz** | Menor | **Muchos canales no solapados** | Menos interferencias; algunos canales requieren **DFS** (detectar radares) |
| **6 GHz** | Menor aún | Muchos canales anchos | Solo WiFi 6E/7; **sin dispositivos antiguos**: muy limpia. **WPA3 obligatorio** |

### 7.3 Conceptos de WLAN

| Concepto | Descripción |
|---|---|
| **SSID** | **Nombre de la red** inalámbrica |
| **BSS** / **BSSID** | Conjunto de un punto de acceso y sus clientes / la MAC del punto de acceso |
| **ESS** | Varios puntos de acceso con el **mismo SSID**, que forman una red extendida con **itinerancia** (*roaming*: pasar de uno a otro sin perder la conexión; **802.11r/k/v** la agilizan) |
| **Modo infraestructura** | Los equipos se comunican a través de un **punto de acceso**. Lo habitual |
| **Modo ad hoc** (IBSS) | Equipos conectados **directamente entre sí**, sin punto de acceso |
| **Red en malla** (*mesh*) | Puntos de acceso enlazados entre sí por radio |
| **Puntos de acceso autónomos** / **gestionados por controlador** (WLC, o en la nube) | En una organización, la gestión centralizada es imprescindible |
| **Estudio de cobertura** (*site survey*) | Medir la señal y planificar dónde poner los AP y en qué canales |

La seguridad WiFi (WPA2/WPA3, Enterprise con 802.1X) se ha visto en el tema 9.

**Otras tecnologías inalámbricas de corto alcance:** **Bluetooth** (802.15.1; 2,4 GHz; BLE de bajo consumo), **Zigbee** y Thread (802.15.4; domótica e IoT), **NFC** (unos centímetros: pagos, DNI electrónico), **RFID**.

## 8. Cableado estructurado

El **cableado estructurado** es un sistema de cableado **normalizado, genérico y modular** para un edificio, que admite **cualquier servicio** (datos, voz, vídeo) y facilita los cambios, la gestión y la ampliación.

**Normas:** **ISO/IEC 11801** (internacional), **ANSI/TIA-568** (EE. UU.), **EN 50173** (europea). La **TIA-606** regula el **etiquetado** y la administración, y la **TIA-942**, los **CPD**.

```mermaid
flowchart TB
    EXT(("Operador<br/>(acometida)")) --> EF["<b>Sala de entrada</b><br/>de servicios"]
    EF --> CD["<b>Distribuidor de campus / edificio</b><br/>(armario principal, sala de equipos)"]
    CD == "<b>Cableado VERTICAL (troncal / backbone)</b><br/>fibra óptica entre plantas" ==> FD1["<b>Distribuidor de planta</b><br/>(armario de telecomunicaciones)<br/>planta 1"]
    CD ==> FD2["Distribuidor de planta<br/>planta 2"]
    FD1 -- "<b>Cableado HORIZONTAL</b><br/>par trenzado, máx. 90 m" --> TO1["<b>Toma de usuario</b><br/>(roseta RJ-45)"]
    TO1 -- "latiguillo" --> PC["💻 Puesto"]
```

| Subsistema | Descripción |
|---|---|
| **Sala de entrada** | Donde llegan los **operadores** al edificio |
| **Sala de equipos** / distribuidor principal | Equipos centrales (núcleo de red, servidores, centralita) |
| **Cableado vertical** (troncal, *backbone*) | Une la sala principal con los **armarios de cada planta** (y edificios entre sí). Normalmente **fibra óptica** |
| **Armario (distribuidor) de planta** | ***Rack*** con **paneles de parcheo** (*patch panels*) y conmutadores de acceso |
| **Cableado horizontal** | Del armario de planta a las **tomas de usuario**. Par trenzado (Cat 6/6A). **Máximo 90 m** de cable fijo + **10 m** de latiguillos = **100 m** en total |
| **Área de trabajo** | Tomas (rosetas) y **latiguillos** hasta los equipos |

**Buenas prácticas:** **etiquetado** de cada cable, toma y puerto; documentación actualizada; respetar los **radios de curvatura**; separar el cableado de datos de los cables eléctricos; **certificar** cada enlace con un equipo de medida tras la instalación; dejar **holgura** y capacidad de crecimiento; *racks* de **19 pulgadas** (altura medida en **unidades U** de 44,45 mm).

## 9. Resumen para repasar

* **PAN, LAN, MAN, WAN.** Topologías: **bus**, **estrella** (la de las LAN; punto único de fallo en el centro), **anillo**, **árbol**, **malla** (completa: **n(n−1)/2** enlaces). Física ≠ lógica. Diseño jerárquico **núcleo-distribución-acceso**; CPD **leaf-spine**.
* **IEEE 802: LLC (802.2) + MAC.** **802.3 Ethernet, 802.11 WiFi, 802.15 Bluetooth/Zigbee, 802.1Q VLAN, 802.1D STP, 802.1w RSTP, 802.1s MSTP, 802.1X, 802.3ad/802.1AX LACP.**
* **CSMA/CD** (Ethernet semidúplex; detección de colisiones) / **CSMA/CA** (WiFi; evitación, ACK, RTS/CTS, nodo oculto). Testigo (Token Ring).
* **MAC: 48 bits**, OUI de 24 bits = fabricante; FF:FF:FF:FF:FF:FF = difusión. **Trama: 64-1.518 bytes; MTU 1.500; FCS CRC-32** (detecta, no corrige). Jumbo ~9.000.
* **10BASE-T, 100BASE-TX (802.3u), 1000BASE-T (802.3ab, Cat 5e), 10GBASE-T (802.3an, Cat 6A), 100 m.** S = multimodo, L = monomodo. SFP/SFP+/QSFP.
* **Hub (1): un dominio de colisión. Switch (2): un dominio de colisión por puerto, pero un único dominio de difusión. Router (3): separa dominios de difusión.**
* **Conmutador:** aprende la MAC de **origen**, reenvía, inunda los destinos desconocidos; tabla MAC/CAM; **store-and-forward** (comprueba CRC) / **cut-through** (menor latencia). *Port security*, *port mirroring*.
* **VLAN = dominio de difusión distinto (≈ una subred).** Puertos de **acceso** / **troncales**. **802.1Q: etiqueta de 4 bytes, VID de 12 bits (4.094 VLAN)**, 802.1p prioridad. Entre VLAN hace falta **capa 3** (*router-on-a-stick*, SVI). VXLAN (24 bits).
* **Bucles → tormentas de difusión. STP (802.1D)** bloquea los enlaces redundantes: **puente raíz = menor ID (prioridad 32.768 + MAC)**, BPDU; bloqueo-escucha-aprendizaje-reenvío; 30-50 s. **RSTP (802.1w)** rápido; **MSTP (802.1s)** por grupos de VLAN. PortFast + BPDU Guard.
* **LACP (802.3ad)** suma enlaces. **VRRP/HSRP**: puerta de enlace redundante (IP virtual).
* **WiFi: b (11, 2,4), a (54, 5), g (54, 2,4), n = WiFi 4 (MIMO), ac = WiFi 5 (5 GHz, MU-MIMO), ax = WiFi 6/6E (OFDMA, 6 GHz en 6E), be = WiFi 7 (320 MHz, MLO).** 2,4 GHz: canales **1, 6, 11**. SSID, BSS, ESS, itinerancia; infraestructura / ad hoc.
* **Cableado estructurado (ISO 11801, TIA-568, EN 50173):** sala de entrada, sala de equipos, **vertical (fibra)**, armario de planta, **horizontal (90 m + 10 m de latiguillos)**, área de trabajo. Etiquetado (TIA-606), certificación. *Rack* de 19", unidades U.

## 🧪 Test de autoevaluación

**1.** ¿Qué topología es la más utilizada en las redes locales actuales?
- a) Bus
- b) Anillo
- c) Estrella (o árbol de estrellas)
- d) Malla completa

<details><summary>Solución</summary>

**Correcta: c)** Los equipos se conectan a conmutadores formando estrellas, unidas jerárquicamente.

</details>

**2.** ¿Cuántos enlaces necesita una topología en malla completa con 6 nodos?
- a) 6
- b) 12
- c) 15
- d) 30

<details><summary>Solución</summary>

**Correcta: c)** n(n−1)/2 = 6 × 5 / 2 = 15.

</details>

**3.** ¿Qué norma del IEEE corresponde a las redes locales inalámbricas (WiFi)?
- a) 802.3
- b) 802.11
- c) 802.15
- d) 802.1Q

<details><summary>Solución</summary>

**Correcta: b)** 802.3 es Ethernet, 802.15 las redes personales (Bluetooth) y 802.1Q las VLAN.

</details>

**4.** ¿Qué método de acceso al medio utilizan las redes WiFi?
- a) CSMA/CD
- b) CSMA/CA
- c) Paso de testigo
- d) TDMA

<details><summary>Solución</summary>

**Correcta: b)** En radio no se pueden detectar las colisiones mientras se transmite, así que se intenta evitarlas (Collision Avoidance).

</details>

**5.** ¿Cuántos bits tiene una dirección MAC?
- a) 32
- b) 48
- c) 64
- d) 128

<details><summary>Solución</summary>

**Correcta: b)** 48 bits (6 bytes): los 24 primeros son el OUI del fabricante.

</details>

**6.** ¿Cuál es la MTU (carga útil máxima) estándar de una trama Ethernet?
- a) 64 bytes
- b) 1.500 bytes
- c) 1.518 bytes
- d) 9.000 bytes

<details><summary>Solución</summary>

**Correcta: b)** 1.500 bytes de datos. La trama completa puede alcanzar 1.518 bytes, y las jumbo frames llegan a unos 9.000.

</details>

**7.** ¿Qué categoría mínima de cable necesita 1000BASE-T para alcanzar 100 metros?
- a) Cat 3
- b) Cat 5e
- c) Cat 6A
- d) Cat 8

<details><summary>Solución</summary>

**Correcta: b)** 1000BASE-T (802.3ab) funciona sobre Cat 5e usando los cuatro pares. Para 10GBASE-T a 100 m hace falta Cat 6A.

</details>

**8.** ¿Qué dispositivo de interconexión divide los dominios de difusión?
- a) Hub
- b) Repetidor
- c) Conmutador de capa 2 sin VLAN
- d) Router

<details><summary>Solución</summary>

**Correcta: d)** El router no reenvía las difusiones. El conmutador sí divide los dominios de colisión (uno por puerto), pero no los de difusión.

</details>

**9.** Un conmutador de 24 puertos, sin VLAN y con un equipo en cada puerto, ¿cuántos dominios de colisión y de difusión forma?
- a) 1 de colisión y 1 de difusión
- b) 24 de colisión y 1 de difusión
- c) 24 de colisión y 24 de difusión
- d) 1 de colisión y 24 de difusión

<details><summary>Solución</summary>

**Correcta: b)** Cada puerto del conmutador es un dominio de colisión, pero todos comparten un único dominio de difusión.

</details>

**10.** ¿Qué hace un conmutador cuando recibe una trama cuya MAC de destino no está en su tabla?
- a) La descarta
- b) La reenvía por todos los puertos excepto por el que llegó (inundación)
- c) La devuelve al origen
- d) La envía al router

<details><summary>Solución</summary>

**Correcta: b)** Inunda la trama. Cuando el destino responda, aprenderá en qué puerto está.

</details>

**11.** ¿Qué dirección utiliza un conmutador para aprender en qué puerto está cada equipo?
- a) La MAC de destino
- b) La MAC de origen de las tramas recibidas
- c) La IP de destino
- d) El número de puerto TCP

<details><summary>Solución</summary>

**Correcta: b)** El conmutador asocia la MAC de origen con el puerto por el que llega la trama.

</details>

**12.** ¿Qué modo de conmutación comprueba el CRC de la trama completa antes de reenviarla?
- a) Cut-through
- b) Store-and-forward
- c) Fragment-free
- d) Flooding

<details><summary>Solución</summary>

**Correcta: b)** Store-and-forward recibe la trama entera y descarta las erróneas. Cut-through tiene menor latencia, pero propaga los errores.

</details>

**13.** ¿Qué norma define el etiquetado de tramas para las VLAN?
- a) IEEE 802.1D
- b) IEEE 802.1Q
- c) IEEE 802.1X
- d) IEEE 802.3ad

<details><summary>Solución</summary>

**Correcta: b)** 802.1Q. 802.1D es STP, 802.1X el control de acceso por puerto y 802.3ad la agregación de enlaces.

</details>

**14.** ¿Cuántos bits tiene el identificador de VLAN (VID) de 802.1Q?
- a) 8
- b) 12
- c) 16
- d) 24

<details><summary>Solución</summary>

**Correcta: b)** 12 bits, con 4.094 VLAN utilizables. VXLAN usa 24 bits.

</details>

**15.** ¿Qué tipo de puerto de un conmutador transporta tramas de varias VLAN hacia otro conmutador?
- a) Puerto de acceso
- b) Puerto troncal (trunk)
- c) Puerto espejo
- d) Puerto PortFast

<details><summary>Solución</summary>

**Correcta: b)** El troncal transporta varias VLAN con etiquetas 802.1Q. El de acceso pertenece a una sola VLAN.

</details>

**16.** Dos equipos en VLAN distintas del mismo conmutador de capa 2 necesitan comunicarse. ¿Qué hace falta?
- a) Nada, ya están en el mismo conmutador
- b) Un dispositivo de capa 3 (router o conmutador de capa 3)
- c) Un hub
- d) Activar STP

<details><summary>Solución</summary>

**Correcta: b)** Cada VLAN es una red distinta, y entre redes hay que encaminar.

</details>

**17.** ¿Qué problema evita el protocolo STP?
- a) Las colisiones en un hub
- b) Los bucles de capa 2, que provocan tormentas de difusión
- c) El agotamiento de las direcciones IP
- d) Los ataques de phishing

<details><summary>Solución</summary>

**Correcta: b)** STP bloquea los enlaces redundantes para que exista un único camino activo.

</details>

**18.** En STP, ¿qué conmutador se elige como puente raíz?
- a) El de mayor número de puertos
- b) El de menor identificador de puente (prioridad + MAC)
- c) El más moderno
- d) El que tenga más VLAN

<details><summary>Solución</summary>

**Correcta: b)** Gana el menor ID de puente. Por eso conviene bajar a mano la prioridad del conmutador del núcleo.

</details>

**19.** ¿Qué norma proporciona una convergencia mucho más rápida que el STP clásico?
- a) 802.1w (RSTP)
- b) 802.1Q
- c) 802.11ax
- d) 802.3u

<details><summary>Solución</summary>

**Correcta: a)** RSTP converge en segundos o menos, frente a los 30-50 segundos de STP.

</details>

**20.** ¿Qué tecnología agrupa varios enlaces físicos entre dos conmutadores en un único enlace lógico para sumar el ancho de banda?
- a) STP
- b) LACP (802.3ad / 802.1AX)
- c) VRRP
- d) VLAN

<details><summary>Solución</summary>

**Correcta: b)** La agregación de enlaces con LACP suma el ancho de banda y aporta redundancia.

</details>

**21.** ¿Con qué nombre comercial se conoce el estándar IEEE 802.11ax?
- a) WiFi 4
- b) WiFi 5
- c) WiFi 6
- d) WiFi 7

<details><summary>Solución</summary>

**Correcta: c)** 802.11n es WiFi 4, 802.11ac WiFi 5, 802.11ax WiFi 6 (y 6E en 6 GHz) y 802.11be WiFi 7.

</details>

**22.** En la banda de 2,4 GHz, ¿qué canales no se solapan entre sí?
- a) 1, 2 y 3
- b) 1, 6 y 11
- c) 2, 7 y 12
- d) Todos

<details><summary>Solución</summary>

**Correcta: b)** Con canales de 20 MHz, solo 1, 6 y 11 no se solapan.

</details>

**23.** En el cableado estructurado, ¿cuál es la longitud máxima del cable horizontal fijo entre el armario de planta y la toma de usuario?
- a) 50 m
- b) 90 m
- c) 100 m
- d) 500 m

<details><summary>Solución</summary>

**Correcta: b)** 90 m de cable fijo más 10 m de latiguillos, hasta los 100 m del canal completo.

</details>

**24.** ¿Qué subsistema del cableado estructurado une los armarios de las distintas plantas con la sala de equipos, normalmente con fibra óptica?
- a) Cableado horizontal
- b) Cableado vertical (troncal o backbone)
- c) Área de trabajo
- d) Latiguillos

<details><summary>Solución</summary>

**Correcta: b)** El cableado vertical o troncal interconecta los distribuidores de planta con el principal.

</details>
