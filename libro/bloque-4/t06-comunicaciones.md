# Tema 6. Comunicaciones: medios de transmisión, técnicas y redes

> **Programa oficial (resumen):** Conceptos de comunicaciones. Medios de transmisión. Modos de comunicación. Técnicas de transmisión y multiplexación. Redes de telecomunicación: conmutación de circuitos y de paquetes. Redes de acceso (xDSL, fibra, cable) y redes móviles. Comunicaciones unificadas y VoIP.

## Mapa del tema

```mermaid
mindmap
  root((Comunicaciones))
    Conceptos
      Señal analógica y digital
      Ancho de banda y velocidad
      Nyquist y Shannon
      Perturbaciones
    Medios
      Par trenzado
      Coaxial
      Fibra óptica
      Inalámbricos
    Modos
      Símplex semidúplex dúplex
      Serie y paralelo
      Síncrona y asíncrona
    Técnicas
      Modulación
      Codificación
      Multiplexación
    Redes
      Circuitos y paquetes
      Redes de acceso
      Redes móviles
    Voz
      VoIP SIP
      Comunicaciones unificadas
```

## 1. Conceptos básicos

### 1.1 Elementos de un sistema de comunicación

```mermaid
flowchart LR
    E["<b>Emisor</b><br/>(fuente)"] --> T["Transmisor<br/>(codifica /<br/>modula)"] --> C["<b>Canal</b><br/>(medio de transmisión)"] --> R["Receptor<br/>(demodula /<br/>decodifica)"] --> D["<b>Destino</b>"]
    N(("Ruido")) -.-> C
```

* **ETD** (Equipo Terminal de Datos, **DTE**): el equipo que genera o recibe los datos (ordenador).
* **ETCD** (Equipo Terminal de Circuito de Datos, **DCE**): adapta los datos al medio (módem, router de acceso).

### 1.2 Señales

| | **Analógica** | **Digital** |
|---|---|---|
| Valores | **Continuos** (infinitos valores) | **Discretos** (un número finito de niveles, normalmente 2) |
| Ejemplo | Voz en el teléfono clásico | Datos binarios |
| Ruido | Se **acumula** al amplificar | Se puede **regenerar** (repetidores) |

**Parámetros de una señal periódica:** **amplitud** (altura), **frecuencia** *f* (ciclos por segundo, en **hercios**, Hz), **periodo** T = 1/f y **fase**. **Longitud de onda** λ = v / f.

### 1.3 Ancho de banda y velocidad

| Concepto | Unidad | Significado |
|---|---|---|
| **Ancho de banda** (analógico) | **Hz** | Rango de frecuencias que deja pasar un canal (la voz telefónica: **300-3.400 Hz**, unos 3,1 kHz) |
| **Velocidad de transmisión** (*bit rate*) | **bit/s** (bps) | Bits transmitidos por segundo. En el lenguaje común también se llama «ancho de banda» |
| **Velocidad de modulación** | **baudios** | **Símbolos** (cambios de señal) por segundo |
| **Relación** | | **bit/s = baudios × log₂(M)**, siendo M el número de niveles (símbolos) distintos |

**Ejemplo:** con 2.400 baudios y **16 niveles** (cada símbolo lleva log₂16 = **4 bits**): 2.400 × 4 = **9.600 bit/s**.

> [!WARNING]
> **Bits y bytes:** 1 byte = 8 bits. Las velocidades de red se dan en **bits por segundo** (Mbit/s, **Mbps**) y los tamaños de los ficheros en **bytes** (MB). Descargar un fichero de **100 MB** con una conexión de **100 Mbit/s** tarda, como mínimo, **8 segundos** (100 × 8 / 100). Además, en telecomunicaciones los prefijos son **decimales**: 1 kbit/s = **1.000** bit/s.

### 1.4 Límites teóricos

| Teorema | Fórmula | Qué dice |
|---|---|---|
| **Nyquist** (canal **sin ruido**) | $C = 2B \log_2 M$ | Capacidad máxima según el ancho de banda **B** y el número de niveles **M**. Además, para **muestrear** una señal sin perder información, hay que hacerlo al menos al **doble de su frecuencia máxima** (por eso la voz, hasta 4 kHz, se muestrea a **8.000 muestras/s**) |
| **Shannon** (canal **con ruido**) | $C = B \log_2(1 + S/N)$ | Capacidad máxima según el ancho de banda y la **relación señal/ruido (S/N)**, que se expresa en **decibelios**: $S/N_{dB} = 10 \log_{10}(S/N)$ |

**Ejemplo de Shannon:** canal telefónico con B = 3.000 Hz y S/N = 30 dB (es decir, S/N = 1.000): C = 3.000 × log₂(1.001) ≈ 3.000 × 10 ≈ **30 kbit/s**. Por eso los módems analógicos se quedaron en 33,6-56 kbit/s.

### 1.5 Perturbaciones

| Perturbación | Descripción |
|---|---|
| **Atenuación** | **Pérdida de potencia** de la señal con la distancia (se mide en **dB**). Se compensa con **amplificadores** (analógico) o **repetidores** (digital) |
| **Distorsión** | Cambio de la **forma** de la señal porque las distintas frecuencias se atenúan o retrasan de forma distinta |
| **Ruido** | Señales no deseadas: **térmico** (blanco, inevitable), **impulsivo** (picos), **intermodulación** |
| **Diafonía** (*crosstalk*) | Interferencia entre **cables cercanos** (por eso se **trenzan** los pares). **NEXT** (en el extremo cercano) y FEXT |
| **Interferencias electromagnéticas (EMI)** | De motores, fluorescentes, cables eléctricos |
| **Retardo** de propagación | Tiempo que tarda la señal en recorrer el medio |

## 2. Medios de transmisión

### 2.1 Medios guiados

| Medio | Características | Velocidad / distancia | Uso |
|---|---|---|---|
| **Par trenzado** | Pares de hilos de cobre **trenzados** para reducir la **diafonía** y las interferencias. Conector **RJ-45** (8 hilos, 4 pares) | Ethernet hasta **100 m** por segmento | **Redes locales**, telefonía |
| **Cable coaxial** | Conductor central + aislante + **malla** + cubierta. Mejor blindaje que el par | | **TV por cable** (redes HFC), antiguas Ethernet (10Base2, 10Base5) |
| **Fibra óptica** | Transmite **pulsos de luz** por un núcleo de vidrio o plástico mediante **reflexión total interna** | **Muy alta** velocidad y **gran distancia** | **Troncales**, enlaces entre edificios, **FTTH**, CPD, redes de operadores |

**Tipos de par trenzado (según el blindaje):**

| Tipo | Blindaje |
|---|---|
| **UTP** (*Unshielded*) | **Sin blindaje**. El más común y barato |
| **FTP** / **F/UTP** | Una **lámina** (*foil*) que envuelve todos los pares |
| **STP** / **S/FTP** | **Malla** general y **lámina** en cada par: el más protegido frente a interferencias |

**Categorías de cableado (ISO/IEC 11801, TIA-568):**

| Categoría | Frecuencia | Uso típico |
|---|---|---|
| Cat 5e | 100 MHz | **1 Gbit/s** (1000BASE-T) a 100 m |
| **Cat 6** | 250 MHz | 1 Gbit/s; **10 Gbit/s hasta 55 m** |
| **Cat 6A** | **500 MHz** | **10 Gbit/s a 100 m**. **La recomendada hoy** en instalaciones nuevas |
| Cat 7 / 7A | 600 / 1.000 MHz | 10 Gbit/s (blindado) |
| Cat 8 | **2.000 MHz** | **25/40 Gbit/s** hasta **30 m** (CPD) |

**Normas de conexión RJ-45:** **T568A** y **T568B**. Un cable con la misma norma en los dos extremos es **directo** (*straight*); con A en un extremo y B en el otro es **cruzado** (*crossover*, hoy casi innecesario gracias a **Auto-MDI/MDIX**).

**Fibra óptica:**

| | **Monomodo (SMF)** | **Multimodo (MMF)** |
|---|---|---|
| Núcleo | **Muy fino** (~**9 µm**) | **Más grueso** (**50** o 62,5 µm) |
| Modos de propagación | **Uno** (la luz va casi recta) | **Varios** (rebotes) → **dispersión modal** |
| Fuente de luz | **Láser** | **LED** o láser VCSEL |
| Distancia | **Decenas o cientos de km** | **Cientos de metros** (hasta ~**2 km** a baja velocidad) |
| Coste | Cable más barato, **electrónica más cara** | Electrónica más barata |
| Uso | **Larga distancia**, operadores, FTTH | **Dentro de edificios y CPD** |
| Color típico de la cubierta | **Amarillo** | **Naranja** (OM1/OM2) o **aguamarina** (OM3/OM4); lima (OM5) |

**Ventajas de la fibra:** enorme **ancho de banda**, **baja atenuación** (grandes distancias sin repetidores), **inmune a las interferencias electromagnéticas**, no genera radiación (más difícil de **pinchar**: **seguridad**), ligera, sin riesgo eléctrico. **Inconvenientes:** instalación y empalmes (**fusión**) más delicados, más cara la electrónica. Conectores: **LC** (el más usado hoy), SC, ST, MPO (multifibra).

### 2.2 Medios no guiados (inalámbricos)

| Medio | Características | Uso |
|---|---|---|
| **Radiofrecuencia** | Omnidireccional, atraviesa paredes | **WiFi**, telefonía móvil, radio, TV |
| **Microondas terrestres** | **Direccionales**, requieren **visión directa** entre antenas | Radioenlaces punto a punto |
| **Satélite** | Gran cobertura. **Geoestacionario (GEO)**: ~**36.000 km**, latencia alta (~**250 ms** por trayecto, ~500-600 ms ida y vuelta). **Órbita baja (LEO)**: 500-2.000 km, **latencia baja** (constelaciones como **Starlink**) | Zonas remotas, respaldo |
| **Infrarrojos** | Corto alcance, **visión directa**, no atraviesa paredes | Mandos a distancia |
| **Luz visible (Li-Fi)**, láser en espacio libre | | Nichos |

El **espectro radioeléctrico** es un bien de **dominio público** cuya gestión corresponde al **Estado** (Ley 11/2022, General de Telecomunicaciones). Hay **bandas de uso común** sin licencia (las de **2,4 GHz**, **5 GHz** y **6 GHz** de la WiFi).

## 3. Modos de comunicación

### 3.1 Según el sentido

| Modo | Descripción | Ejemplo |
|---|---|---|
| **Símplex** | **Un solo sentido**, siempre | Radio y TV comerciales |
| **Semidúplex** (*half-duplex*) | **Ambos sentidos, pero no a la vez** (por turnos) | **Walkie-talkie**; Ethernet con concentradores (*hubs*); **WiFi** |
| **Dúplex** (*full-duplex*) | **Ambos sentidos a la vez** | **Teléfono**; Ethernet conmutada |

### 3.2 Serie y paralelo

* **Paralelo:** varios bits **a la vez** por varios hilos. Problema: el **desfase** (*skew*) entre hilos a alta velocidad y distancia.
* **Serie:** los bits **uno tras otro** por un hilo. **Lo habitual hoy** (USB, SATA, PCIe, Ethernet), porque permite frecuencias mucho más altas.

### 3.3 Síncrona y asíncrona

| | **Asíncrona** | **Síncrona** |
|---|---|---|
| Sincronización | **Carácter a carácter**: cada carácter lleva un bit de **inicio** (*start*) y uno o más de **parada** (*stop*) | **Bloques** grandes con un **reloj** común o con la señal de reloj **incluida** en los datos |
| Eficiencia | **Baja** (de cada 10 bits, 2 son de control: 80 %) | **Alta** |
| Ejemplo | Puerto serie RS-232 (UART) | Ethernet, SDH |

## 4. Técnicas de transmisión

### 4.1 Modulación (transmitir datos por un canal analógico)

La **modulación** modifica una **portadora** (una onda) según los datos. El **módem** (**mo**dulador-**dem**odulador) es el dispositivo que lo hace.

| Técnica (digital) | Qué varía | Ejemplo |
|---|---|---|
| **ASK** (amplitud) | La **amplitud** | Fibra óptica (encendido/apagado) |
| **FSK** (frecuencia) | La **frecuencia** | Módems antiguos, Bluetooth (GFSK) |
| **PSK** (fase) | La **fase** | BPSK, QPSK (4 fases = 2 bits por símbolo) |
| **QAM** (cuadratura) | **Amplitud y fase** a la vez | **16-QAM** (4 bits/símbolo), 64-QAM (6), **256-QAM** (8), **1024-QAM** (WiFi 6), 4096-QAM (WiFi 7). Usada en **xDSL, cable, WiFi y 4G/5G** |

Las analógicas equivalentes son **AM**, **FM** y **PM**.

**OFDM** (*Orthogonal Frequency-Division Multiplexing*): reparte los datos entre **muchas subportadoras ortogonales**; es muy robusta frente a las interferencias y los ecos. La usan **WiFi**, **4G/5G**, **ADSL** (como DMT) y la **TDT**.

### 4.2 Digitalización de la voz: PCM

**PCM** (*Pulse Code Modulation*) convierte la voz analógica en digital:

1. **Muestreo:** **8.000** muestras por segundo (Nyquist: el doble de 4 kHz).
2. **Cuantificación:** cada muestra se aproxima a uno de **256 niveles**.
3. **Codificación:** cada nivel se codifica con **8 bits**.

Resultado: 8.000 × 8 = **64 kbit/s** = un **canal de voz** básico (**DS0**). Es el códec **G.711** de la voz sobre IP.

### 4.3 Codificación en banda base (señal digital por un medio digital)

| Código | Idea | Uso |
|---|---|---|
| **NRZ** (*Non-Return to Zero*) | Un nivel para el 1 y otro para el 0 | Sencillo; problema con largas series de bits iguales (se pierde la sincronización) |
| **Manchester** | **Transición en mitad de cada bit** (lleva el reloj incluido) | **Ethernet 10 Mbit/s** |
| **4B/5B**, **8B/10B**, **64B/66B** | Se añaden bits para garantizar transiciones | Fast Ethernet, Gigabit, 10 Gigabit |
| **PAM** (PAM-4, PAM-5) | Varios niveles de amplitud | 1000BASE-T (PAM-5), 25/100 Gbit (PAM-4) |

### 4.4 Multiplexación

La **multiplexación** permite que **varias comunicaciones compartan un mismo medio**.

```mermaid
flowchart LR
    subgraph FDM["FDM: por FRECUENCIA"]
      F1["Canal A: banda 1"]
      F2["Canal B: banda 2"]
      F3["Canal C: banda 3"]
    end
    subgraph TDM["TDM: por TIEMPO"]
      T1["A | B | C | A | B | C …<br/>(ranuras de tiempo)"]
    end
    subgraph WDM["WDM: por LONGITUD DE ONDA"]
      W1["Colores de luz distintos<br/>en una misma fibra"]
    end
```

| Técnica | Reparto | Ejemplos |
|---|---|---|
| **FDM** (frecuencia) | Cada comunicación usa una **banda de frecuencias** distinta, todas a la vez | Radio, TV, **ADSL** (voz y datos en bandas distintas del mismo par) |
| **TDM** (tiempo) **síncrona** | Cada comunicación tiene **ranuras de tiempo fijas**, aunque no tenga nada que enviar | **E1** (2,048 Mbit/s = **32 canales** de 64 kbit/s, **30 de voz** + 2 de señalización y sincronismo; estándar **europeo**). **T1** (1,544 Mbit/s, 24 canales; **EE. UU.**) |
| **TDM estadística** (asíncrona) | Las ranuras se asignan **según la demanda** | Conmutación de paquetes |
| **WDM** (longitud de onda) | Distintas **longitudes de onda («colores»)** por la **misma fibra**. **CWDM** (pocas, más separadas, barata) y **DWDM** (decenas o cientos, muy juntas: enorme capacidad) | Redes troncales de fibra |
| **CDMA** (código) | Todos transmiten **a la vez en la misma banda**, cada uno con un **código** distinto | Telefonía 3G (UMTS) |
| **OFDMA** | OFDM en el que las subportadoras se reparten entre **varios usuarios** | **4G/5G**, **WiFi 6** |

**Jerarquías digitales de los operadores:** **PDH** (plesiócrona, antigua: E1, E3…) y **SDH** (síncrona, europea; en EE. UU., **SONET**): niveles **STM-1 = 155 Mbit/s**, STM-4 = 622 Mbit/s, STM-16 = 2,5 Gbit/s, STM-64 = 10 Gbit/s.

## 5. Redes de telecomunicación

### 5.1 Conmutación de circuitos y de paquetes

```mermaid
flowchart TB
    subgraph CC["Conmutación de CIRCUITOS"]
      direction LR
      a1["A"] == "circuito DEDICADO<br/>reservado de extremo a extremo" ==> b1["B"]
    end
    subgraph CP["Conmutación de PAQUETES"]
      direction LR
      a2["A"] --> n1(("nodo")) --> n2(("nodo")) --> b2["B"]
      n1 --> n3(("nodo")) --> b2
    end
```

| | **Conmutación de circuitos** | **Conmutación de paquetes** |
|---|---|---|
| Funcionamiento | Se establece un **camino dedicado** antes de comunicarse (3 fases: **establecimiento**, transferencia, **liberación**) | Los datos se dividen en **paquetes** que viajan **independientemente** y comparten los enlaces |
| Recursos | **Reservados** durante toda la comunicación, **aunque no se usen** | **Compartidos**: solo se usan cuando hay datos |
| Retardo | **Constante** y bajo tras el establecimiento | **Variable** (colas en los nodos) |
| Eficiencia | **Baja** para datos (tráfico a ráfagas) | **Alta** |
| Ante un fallo | Se corta la comunicación | Los paquetes pueden **reencaminarse** |
| Ejemplo | **Red telefónica tradicional (RTC)**, RDSI | **Internet (IP)**, X.25, Frame Relay |

**Dos variantes de la conmutación de paquetes:**

| **Datagramas** | **Circuitos virtuales** |
|---|---|
| Cada paquete se encamina **por separado**; pueden llegar **desordenados** | Se establece una **ruta lógica** al principio y todos los paquetes la siguen **en orden** |
| **Sin conexión** | **Orientado a conexión** |
| **IP** | X.25, **Frame Relay**, **ATM**, **MPLS** |

### 5.2 Tecnologías de red de operador (históricas y actuales)

| Tecnología | Características |
|---|---|
| **RTC / RTB** (red telefónica conmutada) | **Analógica** en el bucle del abonado; conmutación de circuitos |
| **RDSI** (ISDN) | **Digital** de extremo a extremo. **Acceso básico: 2B + D** (2 canales B de **64 kbit/s** + 1 canal D de 16 kbit/s = 144 kbit/s). Acceso primario: 30B + D (sobre un E1). **Obsoleta** |
| **X.25** | Conmutación de paquetes con **mucha corrección de errores** en cada nodo (para líneas de mala calidad). Obsoleta |
| **Frame Relay** | Sucesor de X.25, más ligero (sin corrección de errores en los nodos). Circuitos virtuales permanentes (PVC) identificados por **DLCI**. Obsoleta |
| **ATM** | **Celdas de tamaño fijo de 53 bytes** (5 de cabecera + 48 de datos); calidad de servicio. Obsoleta en el núcleo |
| **MPLS** | Conmutación por **etiquetas**: los routers reenvían según una etiqueta corta en lugar de analizar la IP. Permite **VPN de operador** (L2/L3), **ingeniería de tráfico** y **QoS**. **La base de las redes corporativas de los operadores** (y de las redes de la Administración) |
| **SD-WAN** | Red de área extensa **definida por software**: combina varios accesos (MPLS, fibra, 4G/5G) con políticas centralizadas |

### 5.3 Redes de acceso

| Tecnología | Medio | Características |
|---|---|---|
| **ADSL** (*Asymmetric DSL*) | **Par de cobre telefónico** | **Asimétrica** (más bajada que subida). Separa voz y datos por frecuencia con un **filtro (*splitter*)**. La velocidad **disminuye mucho con la distancia** a la central. ADSL2+: hasta 24 Mbit/s de bajada |
| **VDSL2** | Par de cobre | Más rápida (decenas o algún centenar de Mbit/s) en **distancias cortas**: se combina con fibra hasta el armario (**FTTC**) |
| **HFC** (híbrido fibra-coaxial) | Fibra + coaxial | Redes de **cable**; estándar **DOCSIS** |
| **FTTH** (fibra hasta el hogar) | **Fibra hasta el domicilio** | Arquitectura **GPON** / **XGS-PON**: red óptica **pasiva** con **divisores** (*splitters*) que reparten una fibra entre varios abonados. **OLT** en la central y **ONT** en casa del cliente. GPON: 2,5 Gbit/s de bajada compartidos; XGS-PON: **10 Gbit/s simétricos** |
| **FTTx** | | **FTTH** (hogar), **FTTB** (edificio), **FTTC** (armario de la calle), FTTN (nodo) |
| **Acceso radio fijo**, **satélite**, **4G/5G fijo** | | Zonas sin fibra |

> [!NOTE]
> España tiene una de las mayores coberturas de **FTTH** de Europa. El **apagado del cobre** (ADSL) por parte del operador histórico se completó en **2025**, sustituido por fibra y otras tecnologías.

### 5.4 Redes móviles

| Generación | Tecnologías | Características |
|---|---|---|
| **1G** (años 80) | TACS | **Analógica**, solo voz |
| **2G** (1992) | **GSM**; GPRS (2,5G), EDGE (2,75G) | **Digital**; voz, **SMS**; datos por paquetes con GPRS. Usa **TDMA** |
| **3G** (2001) | **UMTS** (W-CDMA), HSPA (3,5G) | **Banda ancha móvil**, videollamada. Usa **CDMA** |
| **4G** (2009) | **LTE**, LTE-Advanced | **Todo IP** (la voz va por IP: **VoLTE**); **OFDMA**; **MIMO**; cientos de Mbit/s |
| **5G** (2019) | **5G NR** (*New Radio*); **NSA** (sobre núcleo 4G) y **SA** (*standalone*, núcleo 5G propio) | **eMBB** (banda ancha mejorada: Gbit/s), **URLLC** (**latencia ultrabaja**, ~1 ms, y alta fiabilidad), **mMTC** (**comunicaciones masivas** entre máquinas: IoT). ***Network slicing*** (**porciones de red** virtuales con características distintas), *edge computing*. Bandas de **700 MHz**, **3,5 GHz** y **26 GHz** (milimétrica) |

**Estándares:** los elabora el **3GPP** y la UIT los aprueba (IMT-2000 = 3G, IMT-Advanced = 4G, IMT-2020 = 5G).

**Otras redes inalámbricas de área extensa:** **LPWAN** para **IoT** (poca velocidad, poco consumo, gran alcance): **LoRaWAN**, Sigfox, **NB-IoT** y LTE-M (de los operadores móviles).

**Comunicaciones críticas del Estado:** la red de radio digital **SIRDEE** (sistema **TETRA**) de las Fuerzas y Cuerpos de Seguridad, que evoluciona hacia la banda ancha móvil de misión crítica.

## 6. Voz sobre IP y comunicaciones unificadas

### 6.1 VoIP

La **VoIP** transporta la **voz digitalizada** en **paquetes IP**. **Telefonía IP** = un servicio telefónico completo basado en VoIP.

```mermaid
sequenceDiagram
    participant A as Teléfono IP de Ana
    participant P as Servidor SIP (proxy / centralita IP)
    participant B as Teléfono IP de Luis
    A->>P: INVITE (quiero llamar a Luis; SDP: códecs)
    P->>B: INVITE
    B-->>P: 180 Ringing
    P-->>A: 180 Ringing
    B-->>P: 200 OK
    P-->>A: 200 OK
    A->>B: ACK
    Note over A,B: Voz por RTP (UDP), directa entre los terminales
    A->>B: BYE
    B-->>A: 200 OK
```

| Protocolo / elemento | Función |
|---|---|
| **SIP** (*Session Initiation Protocol*, IETF, RFC 3261) | **Señalización**: establecer, modificar y terminar sesiones. Basado en **texto**, parecido a HTTP. Mensajes **INVITE**, ACK, BYE, CANCEL, **REGISTER**, OPTIONS. Puertos **5060** (UDP/TCP) y **5061** (TLS) |
| **SDP** | Describe la sesión dentro de SIP: **qué códecs** se usarán, IP y puertos |
| **H.323** (UIT-T) | Conjunto de protocolos de señalización más antiguo (videoconferencia) |
| **RTP** (*Real-time Transport Protocol*) | Transporta el **audio y el vídeo** sobre **UDP**, con número de secuencia y marca de tiempo. **SRTP**: versión **cifrada** |
| **RTCP** | Estadísticas de calidad de la sesión RTP |
| **Códecs** | **G.711** (64 kbit/s, sin compresión, calidad telefónica), **G.729** (8 kbit/s, comprimido), G.722 (banda ancha, «HD»), **Opus** (adaptable; WebRTC) |
| **Centralita IP (IP-PBX)** | Gestiona las extensiones y las llamadas: **Asterisk** (libre), Cisco CUCM, centralitas en la nube |
| **Pasarela (*gateway*)** | Conecta la red IP con la **red telefónica tradicional** |
| **SBC** (*Session Border Controller*) | «Cortafuegos» de la VoIP en la frontera de la red: seguridad, NAT, interconexión con el operador (*troncal SIP*) |
| **PoE** (*Power over Ethernet*, IEEE 802.3af/at/bt) | **Alimentar** los teléfonos IP (y cámaras, puntos de acceso) **por el propio cable de red** |

**Parámetros de calidad de la voz:**

| Parámetro | Valor recomendado |
|---|---|
| **Latencia** (retardo en un sentido) | **< 150 ms** (UIT-T **G.114**) |
| **Fluctuación (*jitter*)** | **< 30 ms** (se compensa con un ***jitter buffer***) |
| **Pérdida de paquetes** | **< 1 %** |
| **MOS** (*Mean Opinion Score*) | Puntuación de **1 a 5** de la calidad percibida (≥ 4 = buena) |

Para garantizarlos: **QoS** (marcado **DSCP EF**), **VLAN de voz** separada y **PoE** en los conmutadores.

### 6.2 Comunicaciones unificadas (UC)

Integración en **una sola plataforma** de **telefonía**, **mensajería instantánea**, **presencia** (ver si alguien está disponible), **videoconferencia**, **correo y buzón de voz**, **compartición de escritorio** y colaboración. Ejemplos: **Microsoft Teams** (con telefonía), Cisco Webex, Zoom. **UCaaS**: comunicaciones unificadas **como servicio** en la nube. **WebRTC** permite llamadas y videoconferencias **desde el navegador** sin instalar nada.

**Seguridad de la VoIP:** **cifrado** (SIP sobre **TLS** + **SRTP**), segmentación en una VLAN de voz, **SBC**, contraseñas robustas en las extensiones y vigilancia del **fraude telefónico** (llamadas internacionales no autorizadas desde centralitas comprometidas).

## 7. Resumen para repasar

* **Analógica** (continua) / **digital** (discreta, regenerable). **Ancho de banda en Hz; velocidad en bit/s; modulación en baudios. bit/s = baudios × log₂M.** 1 byte = 8 bits.
* **Nyquist** (sin ruido): $C = 2B\log_2 M$; muestrear al **doble** de la frecuencia máxima. **Shannon** (con ruido): $C = B\log_2(1+S/N)$.
* **Atenuación** (dB), distorsión, ruido, **diafonía** (por eso se trenzan los pares), EMI.
* **UTP/FTP/STP. Cat 6A = 10 Gbit/s a 100 m.** Ethernet de cobre: **100 m**. RJ-45, T568A/B.
* **Fibra monomodo** (9 µm, láser, **largas distancias**, amarilla) / **multimodo** (50/62,5 µm, LED/VCSEL, **cortas**, naranja/aguamarina). Inmune a EMI. Conector LC.
* **Satélite GEO** ~36.000 km, latencia alta; **LEO** baja latencia.
* **Símplex** (un sentido), **semidúplex** (por turnos: walkie, WiFi), **dúplex** (a la vez: teléfono).
* **ASK, FSK, PSK, QAM** (amplitud + fase). **OFDM** (WiFi, 4G/5G, ADSL, TDT). **PCM = 8.000 × 8 = 64 kbit/s (G.711).** **Manchester** (Ethernet 10 Mbit/s).
* **FDM** (frecuencia), **TDM** (tiempo; **E1 = 2,048 Mbit/s, 32 canales**), **WDM/DWDM** (colores en la fibra), CDMA (códigos), OFDMA. **SDH: STM-1 = 155 Mbit/s.**
* **Circuitos** (camino dedicado, RTC) / **paquetes** (recursos compartidos, Internet). **Datagramas** (IP, sin conexión) / **circuitos virtuales** (X.25, Frame Relay, ATM, MPLS). **ATM: celdas de 53 bytes.** **RDSI básico 2B+D.** **MPLS = etiquetas, VPN de operador.**
* **ADSL** asimétrico, *splitter*, depende de la distancia. **FTTH: GPON/XGS-PON, OLT y ONT, divisores pasivos.**
* **2G GSM** (SMS) → **3G UMTS** → **4G LTE** (todo IP, VoLTE) → **5G NR** (**eMBB, URLLC, mMTC**, *network slicing*). 3GPP. LPWAN: LoRaWAN, NB-IoT.
* **VoIP: SIP** (señalización, 5060/5061; INVITE, BYE, REGISTER) + **RTP/SRTP** (voz sobre UDP). Códecs G.711, G.729, Opus. **Latencia < 150 ms**, *jitter* < 30 ms, pérdidas < 1 %, **MOS**. IP-PBX (Asterisk), SBC, **PoE**. **Comunicaciones unificadas**, WebRTC.

## 🧪 Test de autoevaluación

**1.** Un módem transmite a 2.400 baudios usando 16 símbolos distintos. ¿Cuál es su velocidad de transmisión?
- a) 2.400 bit/s
- b) 4.800 bit/s
- c) 9.600 bit/s
- d) 38.400 bit/s

<details><summary>Solución</summary>

**Correcta: c)** Cada símbolo lleva log₂16 = 4 bits: 2.400 × 4 = 9.600 bit/s.

</details>

**2.** Según el teorema de muestreo de Nyquist, ¿a qué frecuencia mínima hay que muestrear una señal cuya frecuencia máxima es 4 kHz?
- a) 4.000 muestras/s
- b) 8.000 muestras/s
- c) 16.000 muestras/s
- d) 2.000 muestras/s

<details><summary>Solución</summary>

**Correcta: b)** Hay que muestrear al menos al doble de la frecuencia máxima.

</details>

**3.** ¿Qué teorema establece la capacidad máxima de un canal en función de su ancho de banda y de su relación señal/ruido?
- a) Nyquist
- b) Shannon
- c) Böhm-Jacopini
- d) Moore

<details><summary>Solución</summary>

**Correcta: b)** El teorema de Shannon: C = B log₂(1 + S/N).

</details>

**4.** ¿Por qué se trenzan los pares de hilos en un cable de par trenzado?
- a) Para aumentar la resistencia mecánica
- b) Para reducir la diafonía y las interferencias electromagnéticas
- c) Para transmitir luz
- d) Para poder usar conectores RJ-11

<details><summary>Solución</summary>

**Correcta: b)** El trenzado reduce la diafonía entre pares y la captación de interferencias.

</details>

**5.** ¿Qué categoría de cable de par trenzado permite 10 Gbit/s en los 100 metros completos de un enlace?
- a) Cat 5e
- b) Cat 6
- c) Cat 6A
- d) Cat 3

<details><summary>Solución</summary>

**Correcta: c)** Cat 6A (500 MHz) soporta 10GBASE-T a 100 m. Cat 6 solo llega a unos 55 m a esa velocidad.

</details>

**6.** ¿Qué característica corresponde a la fibra óptica monomodo frente a la multimodo?
- a) Núcleo más grueso y alcance de pocos metros
- b) Núcleo muy fino (unos 9 µm), fuente láser y alcance de decenas de kilómetros
- c) Usa siempre LED
- d) Es sensible a las interferencias electromagnéticas

<details><summary>Solución</summary>

**Correcta: b)** La monomodo propaga un único modo y evita la dispersión modal, por lo que alcanza grandes distancias.

</details>

**7.** Un walkie-talkie, que permite hablar en ambos sentidos pero no a la vez, es un ejemplo de comunicación:
- a) Símplex
- b) Semidúplex
- c) Dúplex
- d) Paralela

<details><summary>Solución</summary>

**Correcta: b)** En el semidúplex se transmite en ambos sentidos, pero por turnos.

</details>

**8.** ¿Qué técnica de modulación varía simultáneamente la amplitud y la fase de la portadora?
- a) ASK
- b) FSK
- c) QAM
- d) PCM

<details><summary>Solución</summary>

**Correcta: c)** QAM combina modulación en amplitud y en fase.

</details>

**9.** ¿Qué velocidad tiene un canal de voz digitalizado con PCM?
- a) 8 kbit/s
- b) 16 kbit/s
- c) 64 kbit/s
- d) 2 Mbit/s

<details><summary>Solución</summary>

**Correcta: c)** 8.000 muestras por segundo × 8 bits por muestra = 64 kbit/s.

</details>

**10.** ¿Qué técnica de multiplexación transmite varias señales por una misma fibra óptica usando distintas longitudes de onda?
- a) TDM
- b) FDM
- c) WDM
- d) CDMA

<details><summary>Solución</summary>

**Correcta: c)** La multiplexación por división de longitud de onda (WDM, y su variante densa DWDM) usa distintos «colores» de luz.

</details>

**11.** ¿Cuál es la velocidad de una línea E1?
- a) 1,544 Mbit/s
- b) 2,048 Mbit/s
- c) 64 kbit/s
- d) 155 Mbit/s

<details><summary>Solución</summary>

**Correcta: b)** El E1 europeo tiene 32 canales de 64 kbit/s: 2,048 Mbit/s. El T1 americano es de 1,544 Mbit/s y el STM-1, de 155 Mbit/s.

</details>

**12.** ¿Qué característica es propia de la conmutación de circuitos?
- a) Los recursos se comparten entre muchas comunicaciones
- b) Se reserva un camino dedicado durante toda la comunicación, aunque no se transmita nada
- c) Cada paquete puede seguir una ruta distinta
- d) Es la técnica que usa Internet

<details><summary>Solución</summary>

**Correcta: b)** La conmutación de circuitos, típica de la red telefónica tradicional, reserva los recursos de extremo a extremo.

</details>

**13.** ¿Qué tamaño tienen las celdas de ATM?
- a) 1.500 bytes
- b) 64 bytes
- c) 53 bytes
- d) Variable

<details><summary>Solución</summary>

**Correcta: c)** ATM usa celdas fijas de 53 bytes: 5 de cabecera y 48 de datos.

</details>

**14.** ¿Qué tecnología, muy utilizada por los operadores para las redes corporativas, reenvía los paquetes en función de etiquetas cortas?
- a) X.25
- b) MPLS
- c) RDSI
- d) ADSL

<details><summary>Solución</summary>

**Correcta: b)** MPLS (Multiprotocol Label Switching) permite VPN de operador, ingeniería de tráfico y QoS.

</details>

**15.** En una red FTTH con arquitectura GPON, ¿cómo se llama el equipo instalado en el domicilio del cliente?
- a) OLT
- b) ONT
- c) DSLAM
- d) CMTS

<details><summary>Solución</summary>

**Correcta: b)** La ONT está en casa del cliente y la OLT en la central del operador.

</details>

**16.** ¿Qué escenario de uso del 5G se caracteriza por una latencia de alrededor de 1 milisegundo y muy alta fiabilidad?
- a) eMBB
- b) URLLC
- c) mMTC
- d) VoLTE

<details><summary>Solución</summary>

**Correcta: b)** URLLC (Ultra-Reliable Low-Latency Communications). eMBB es la banda ancha mejorada y mMTC, las comunicaciones masivas de IoT.

</details>

**17.** ¿Qué protocolo se encarga de la señalización (establecer y terminar llamadas) en la telefonía IP?
- a) RTP
- b) SIP
- c) SNMP
- d) SMTP

<details><summary>Solución</summary>

**Correcta: b)** SIP establece, modifica y termina las sesiones. La voz viaja por RTP.

</details>

**18.** ¿Qué protocolo transporta el audio de una llamada de voz sobre IP?
- a) TCP
- b) RTP sobre UDP
- c) SIP
- d) HTTP

<details><summary>Solución</summary>

**Correcta: b)** RTP sobre UDP transporta el audio en tiempo real. TCP no es adecuado porque las retransmisiones añaden retardo.

</details>

**19.** Según la recomendación G.114 de la UIT-T, ¿cuál es la latencia máxima recomendada en un sentido para una conversación de voz de buena calidad?
- a) 15 ms
- b) 150 ms
- c) 500 ms
- d) 1 segundo

<details><summary>Solución</summary>

**Correcta: b)** Por debajo de 150 ms la conversación resulta natural.

</details>

**20.** ¿Qué tecnología permite alimentar los teléfonos IP a través del propio cable de red?
- a) PoE (Power over Ethernet)
- b) SAI
- c) VLAN
- d) QoS

<details><summary>Solución</summary>

**Correcta: a)** PoE (IEEE 802.3af/at/bt) suministra corriente por el cable Ethernet.

</details>
