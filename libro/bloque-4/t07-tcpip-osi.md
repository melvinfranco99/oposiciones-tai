# Tema 7. El modelo OSI y la arquitectura TCP/IP: direccionamiento IP y subredes

> **Programa oficial (resumen):** El modelo de referencia de interconexión de sistemas abiertos (OSI) de ISO. Arquitectura TCP/IP: protocolos de las capas de red, transporte y aplicación. Direccionamiento IPv4 e IPv6. Subredes. Encaminamiento.

## Mapa del tema

```mermaid
mindmap
  root((OSI y TCP/IP))
    OSI
      7 capas
      Encapsulación
      PDU
    TCP/IP
      4 capas
      Correspondencia con OSI
    Red
      IPv4
      ICMP ARP
      NAT
      IPv6
      Encaminamiento
    Subredes
      Máscaras y CIDR
      Cálculo
      VLSM
    Transporte
      TCP
      UDP
      Puertos
    Aplicación
      DNS DHCP HTTP
      Correo FTP SSH
```

> [!IMPORTANT]
> **El cálculo de subredes cae casi seguro** en el test y en el supuesto del Bloque IV. Practica hasta hacerlo sin pensar: hay un laboratorio de subnetting en la web y muchos ejercicios resueltos en este tema.

## 1. El modelo OSI

El modelo **OSI** (*Open Systems Interconnection*) de la **ISO** (norma **ISO/IEC 7498-1**, 1984) es un **modelo de referencia** de **7 capas** para describir cómo se comunican los sistemas. **No es una pila de protocolos que se use tal cual** (en la práctica se usa TCP/IP), pero es el **lenguaje común** para hablar de redes.

| N.º | Capa | Función | PDU | Dispositivos / protocolos |
|---|---|---|---|---|
| **7** | **Aplicación** | **Interfaz** con las aplicaciones del usuario: servicios de red | Datos | HTTP, SMTP, DNS, FTP, SSH, SNMP |
| **6** | **Presentación** | **Formato** de los datos: **codificación** (ASCII, UTF-8), **compresión** y **cifrado** | Datos | TLS (en parte), JPEG, MIME |
| **5** | **Sesión** | **Establecer, mantener y terminar** el diálogo entre aplicaciones; **sincronización** (puntos de control) | Datos | NetBIOS, RPC |
| **4** | **Transporte** | Comunicación **extremo a extremo** entre **procesos** (puertos): **fiabilidad**, **control de flujo**, segmentación | **Segmento** (TCP) / datagrama (UDP) | **TCP, UDP** |
| **3** | **Red** | **Direccionamiento lógico** (IP) y **encaminamiento** entre redes distintas | **Paquete** | **IP**, ICMP, OSPF · **Router** |
| **2** | **Enlace de datos** | Transferencia fiable entre nodos **adyacentes** del mismo enlace: **direccionamiento físico (MAC)**, **tramas**, **detección de errores** (CRC), control de acceso al medio | **Trama** | **Ethernet**, WiFi (802.11), PPP · **Conmutador** (*switch*), puente |
| **1** | **Física** | Transmisión de **bits** por el medio: señales, conectores, voltajes, cables | **Bit** | Cables, fibra, RJ-45 · **Concentrador** (*hub*), repetidor |

> [!TIP]
> **Reglas mnemotécnicas:** de abajo arriba, **«Fíjate En Respuestas Tan Sencillas Para Aprobar»** (Física, Enlace, Red, Transporte, Sesión, Presentación, Aplicación). En inglés, de arriba abajo: *All People Seem To Need Data Processing*.
>
> **PDU de abajo arriba:** **bits → tramas → paquetes → segmentos → datos**.
>
> **Dispositivos:** **hub = capa 1, switch = capa 2, router = capa 3.**

### 1.1 Encapsulación

Cada capa **añade su propia cabecera** (y la de enlace, además, una **cola** con el CRC) a los datos de la capa superior. En el receptor se hace el proceso inverso (**desencapsulación**).

```mermaid
flowchart TB
    D["<b>Datos</b> de la aplicación"] --> S["Cabecera <b>TCP</b> | Datos  → <b>segmento</b>"]
    S --> P["Cabecera <b>IP</b> | Cab. TCP | Datos  → <b>paquete</b>"]
    P --> T["Cab. <b>Ethernet</b> | Cab. IP | Cab. TCP | Datos | <b>FCS</b> (CRC)  → <b>trama</b>"]
    T --> B["0101100111010…  → <b>bits</b>"]
```

**Comunicación entre capas:** cada capa se comunica **lógicamente** con su **capa homóloga** del otro equipo (mediante un **protocolo**) y **físicamente** con las capas **adyacentes** de su propio equipo (mediante **interfaces**, a través de **puntos de acceso al servicio, SAP**).

## 2. La arquitectura TCP/IP

**TCP/IP** es la arquitectura de protocolos de **Internet**. Nació en el proyecto **ARPANET** del Departamento de Defensa de EE. UU. (**Vint Cerf y Bob Kahn**, años 70); ARPANET adoptó TCP/IP el **1 de enero de 1983**. Sus estándares son los **RFC** de la **IETF**.

```mermaid
flowchart LR
    subgraph OSI["Modelo OSI (7)"]
      o7["7 Aplicación"]
      o6["6 Presentación"]
      o5["5 Sesión"]
      o4["4 Transporte"]
      o3["3 Red"]
      o2["2 Enlace"]
      o1["1 Física"]
    end
    subgraph TCP["TCP/IP (4)"]
      t4["<b>Aplicación</b><br/>HTTP, DNS, SMTP, SSH…"]
      t3["<b>Transporte</b><br/>TCP, UDP"]
      t2["<b>Internet</b><br/>IP, ICMP, ARP*"]
      t1["<b>Acceso a la red</b><br/>(enlace + física)<br/>Ethernet, WiFi"]
    end
    o7 & o6 & o5 --- t4
    o4 --- t3
    o3 --- t2
    o2 & o1 --- t1
```

| | **OSI** | **TCP/IP** |
|---|---|---|
| Capas | **7** | **4** (algunos autores cuentan 5, separando física y enlace) |
| Origen | **Modelo teórico** de la ISO | **Protocolos reales** que se impusieron (Internet) |
| Sesión y presentación | Capas separadas | **Integradas en la capa de aplicación** |
| Uso | Referencia y docencia | **Implementación real** |

\* **ARP** se sitúa entre las capas 2 y 3 (resuelve direcciones IP en MAC).

## 3. La capa de red: IPv4

### 3.1 El protocolo IP

**IP** (*Internet Protocol*, **RFC 791**) es un protocolo **sin conexión** y **no fiable** (de **«mejor esfuerzo»**, *best effort*): no garantiza la entrega, el orden ni la ausencia de duplicados; eso lo hacen las capas superiores (TCP).

**Campos principales de la cabecera IPv4** (mínimo **20 bytes**):

| Campo | Función |
|---|---|
| **Versión** | 4 |
| **Longitud de la cabecera** (IHL) | En palabras de 32 bits (mínimo 5 = 20 bytes) |
| Tipo de servicio / **DSCP** | Calidad de servicio |
| **Longitud total** | Del paquete completo (máximo 65.535 bytes) |
| Identificación, *flags* (**DF**: no fragmentar; MF: más fragmentos) y desplazamiento | **Fragmentación** cuando el paquete supera la **MTU** del enlace (1.500 bytes en Ethernet) |
| **TTL** (*Time To Live*) | Se **decrementa en 1** en cada router; al llegar a **0**, el paquete **se descarta** y se envía un ICMP «tiempo excedido». **Evita bucles infinitos**. (`traceroute` lo aprovecha) |
| **Protocolo** | Qué lleva dentro: **1 = ICMP**, **6 = TCP**, **17 = UDP** |
| Suma de comprobación de la cabecera | Solo de la cabecera |
| **Dirección IP de origen** y **de destino** | 32 bits cada una |

### 3.2 Direcciones IPv4

Una dirección IPv4 tiene **32 bits**, escritos en **notación decimal con puntos**: 4 **octetos** de 0 a 255 → por ejemplo **192.168.10.57**. En total hay 2³² ≈ **4.300 millones** de direcciones (**agotadas** a nivel mundial desde 2011).

Cada dirección tiene una **parte de red** y una **parte de host**. La **máscara de subred** indica cuántos bits son de red (los **1**) y cuántos de host (los **0**).

```text
IP:       192.168.10.57   = 11000000.10101000.00001010.00111001
Máscara:  255.255.255.0   = 11111111.11111111.11111111.00000000   (/24)
                            └──────────── red ─────────────┘└host┘
Red (IP AND máscara):  192.168.10.0
```

**Notación CIDR:** la máscara se indica con una **barra y el número de bits de red**: 255.255.255.0 = **/24**.

### 3.3 Clases (direccionamiento con clases, histórico)

| Clase | Primer octeto | Bits iniciales | Máscara por defecto | Redes / hosts por red | Uso |
|---|---|---|---|---|---|
| **A** | **1 – 126** | 0 | **255.0.0.0 (/8)** | 126 redes / 16.777.214 hosts | Grandes redes |
| **B** | **128 – 191** | 10 | **255.255.0.0 (/16)** | 16.384 / 65.534 | Medianas |
| **C** | **192 – 223** | 110 | **255.255.255.0 (/24)** | 2.097.152 / **254** | Pequeñas |
| **D** | **224 – 239** | 1110 | — | — | **Multidifusión (*multicast*)** |
| **E** | **240 – 255** | 1111 | — | — | **Experimental** / reservada |

El **127.x.x.x** está reservado para el **bucle local (*loopback*)**: **127.0.0.1** = «este mismo equipo» (*localhost*). Por eso la clase A llega solo hasta el 126.

> [!NOTE]
> Desde **1993** se usa **CIDR** (*Classless Inter-Domain Routing*): las redes se definen con **cualquier longitud de prefijo**, sin clases. Pero las clases se siguen preguntando y sirven para conocer las máscaras «por defecto».

### 3.4 Direcciones especiales

| Dirección | Significado |
|---|---|
| **Dirección de red** | Todos los **bits de host a 0**. Identifica la red; **no se asigna** a ningún equipo. Ej.: 192.168.10.**0**/24 |
| **Dirección de difusión (*broadcast*)** | Todos los **bits de host a 1**. Llega a **todos los equipos de la red**; no se asigna. Ej.: 192.168.10.**255**/24 |
| **255.255.255.255** | Difusión **limitada** (la red local; la usa el DHCP DISCOVER) |
| **0.0.0.0** | «Esta red / cualquier dirección»; ruta **por defecto** (0.0.0.0/0) |
| **127.0.0.0/8** | ***Loopback*** |
| **169.254.0.0/16** | **APIPA / enlace local** (autoasignada sin DHCP) |
| **100.64.0.0/10** | Espacio compartido para el **CGNAT** de los operadores |
| **224.0.0.0/4** | Multidifusión |

**Direcciones privadas (RFC 1918):** **no se encaminan por Internet**; se usan **dentro** de las organizaciones y salen a Internet mediante **NAT**.

| Rango privado | Prefijo | Clase |
|---|---|---|
| **10.0.0.0 – 10.255.255.255** | **10.0.0.0/8** | A |
| **172.16.0.0 – 172.31.255.255** | **172.16.0.0/12** | B |
| **192.168.0.0 – 192.168.255.255** | **192.168.0.0/16** | C |

> [!WARNING]
> **Trampa típica:** 172.**32**.0.1 **no** es privada (el rango privado de la clase B acaba en 172.**31**). Y 192.**169**.1.1 tampoco.

**Tipos de comunicación:** **unidifusión** (*unicast*, uno a uno), **difusión** (*broadcast*, uno a todos los de la red), **multidifusión** (*multicast*, uno a un grupo), y en IPv6 **anycast** (uno al más cercano de un grupo).

## 4. Cálculo de subredes

### 4.1 Fórmulas

| Concepto | Fórmula |
|---|---|
| **Número de hosts útiles** por subred | $2^h - 2$, siendo **h** los bits de host (se restan la dirección de red y la de difusión) |
| **Número de subredes** | $2^s$, siendo **s** los bits que se **toman prestados** de la parte de host |
| **Tamaño del bloque** (salto entre subredes) | $256 - \text{valor del octeto «interesante» de la máscara}$ |

### 4.2 Tabla de prefijos (memorízala)

| Prefijo | Máscara | Bits de host | Direcciones | **Hosts útiles** | Tamaño del bloque (último octeto) |
|---|---|---|---|---|---|
| /8 | 255.0.0.0 | 24 | 16.777.216 | 16.777.214 | — |
| /16 | 255.255.0.0 | 16 | 65.536 | 65.534 | — |
| /20 | 255.255.240.0 | 12 | 4.096 | 4.094 | 16 (en el **3.er** octeto) |
| /22 | 255.255.252.0 | 10 | 1.024 | 1.022 | 4 (en el **3.er** octeto) |
| /23 | 255.255.254.0 | 9 | 512 | 510 | 2 (en el **3.er** octeto) |
| **/24** | 255.255.255.**0** | 8 | 256 | **254** | 256 |
| **/25** | 255.255.255.**128** | 7 | 128 | **126** | **128** |
| **/26** | 255.255.255.**192** | 6 | 64 | **62** | **64** |
| **/27** | 255.255.255.**224** | 5 | 32 | **30** | **32** |
| **/28** | 255.255.255.**240** | 4 | 16 | **14** | **16** |
| **/29** | 255.255.255.**248** | 3 | 8 | **6** | **8** |
| **/30** | 255.255.255.**252** | 2 | 4 | **2** | **4** (enlaces punto a punto) |
| /31 | 255.255.255.254 | 1 | 2 | 2 (solo en enlaces punto a punto, RFC 3021) | 2 |
| /32 | 255.255.255.255 | 0 | 1 | 1 (un único equipo) | 1 |

**Valores posibles de un octeto de máscara** (bits a 1 de izquierda a derecha): **0, 128, 192, 224, 240, 248, 252, 254, 255**.

### 4.3 Ejercicio resuelto 1: analizar una dirección

**¿Cuál es la red, la difusión y el rango de hosts de 192.168.10.75/26?**

1. **/26** → máscara **255.255.255.192**. El octeto interesante es el **cuarto**.
2. **Tamaño del bloque:** 256 − 192 = **64**. Las subredes empiezan en **0, 64, 128, 192**.
3. **75** está entre 64 y 127 → la subred empieza en **64**.

| Resultado | Valor |
|---|---|
| **Dirección de red** | **192.168.10.64** |
| **Primer host** | 192.168.10.**65** |
| **Último host** | 192.168.10.**126** |
| **Difusión** | **192.168.10.127** (la siguiente subred empieza en 128, menos 1) |
| **Hosts útiles** | 2⁶ − 2 = **62** |

### 4.4 Ejercicio resuelto 2: dividir una red

**Se dispone de la red 192.168.1.0/24 y se necesitan 6 subredes iguales. ¿Qué máscara se usa y cuántos equipos caben en cada una?**

1. Bits a tomar prestados: 2ˢ ≥ 6 → **s = 3** (2³ = 8 subredes; con 2 bits solo habría 4).
2. Nuevo prefijo: 24 + 3 = **/27** → máscara **255.255.255.224**.
3. Bits de host: 32 − 27 = 5 → **2⁵ − 2 = 30 hosts** por subred.
4. Tamaño del bloque: 256 − 224 = **32**.

| Subred | Red | Rango de hosts | Difusión |
|---|---|---|---|
| 1 | 192.168.1.0 | .1 – .30 | .31 |
| 2 | 192.168.1.32 | .33 – .62 | .63 |
| 3 | 192.168.1.64 | .65 – .94 | .95 |
| 4 | 192.168.1.96 | .97 – .126 | .127 |
| 5 | 192.168.1.128 | .129 – .158 | .159 |
| 6 | 192.168.1.160 | .161 – .190 | .191 |
| 7 | 192.168.1.192 | .193 – .222 | .223 |
| 8 | 192.168.1.224 | .225 – .254 | .255 |

Sobran 2 subredes para el futuro.

### 4.5 Ejercicio resuelto 3: elegir la máscara por número de equipos

**Una oficina necesita una subred para 100 equipos. ¿Cuál es la máscara más ajustada?**

Hay que encontrar el menor **h** con 2ʰ − 2 ≥ 100 → h = **7** (2⁷ − 2 = **126**; con 6 bits solo hay 62). Prefijo: 32 − 7 = **/25** → **255.255.255.128**.

### 4.6 Ejercicio resuelto 4: máscara en el tercer octeto

**Analiza 172.16.37.200/20.**

1. /20 → máscara **255.255.240.0**. El octeto interesante es el **tercero** (240).
2. Tamaño del bloque: 256 − 240 = **16**. Las subredes en el 3.er octeto empiezan en 0, 16, **32**, 48…
3. **37** está entre 32 y 47.

| Resultado | Valor |
|---|---|
| Red | **172.16.32.0** |
| Primer host | 172.16.32.1 |
| Último host | 172.16.47.254 |
| Difusión | **172.16.47.255** |
| Hosts | 2¹² − 2 = **4.094** |

### 4.7 ¿Están dos equipos en la misma subred?

**¿Pueden comunicarse directamente (sin router) 10.0.5.20/23 y 10.0.4.200/23?**

/23 → 255.255.**254**.0; bloque de **2** en el tercer octeto: redes 10.0.**4**.0, 10.0.6.0… Las dos direcciones están en **10.0.4.0/23** (de 10.0.4.0 a 10.0.5.255) → **sí, están en la misma subred**.

### 4.8 VLSM y superredes

* **VLSM** (*Variable Length Subnet Mask*): usar **máscaras de distinto tamaño** dentro de la misma red para **no desperdiciar direcciones**. Se asignan primero las subredes **más grandes**.

**Ejemplo:** con 192.168.50.0/24 se necesitan subredes para **100**, **50** y **20** equipos y **2 enlaces punto a punto**:

| Necesidad | Prefijo | Subred asignada | Hosts |
|---|---|---|---|
| 100 equipos | /25 | 192.168.50.0/25 | 126 |
| 50 equipos | /26 | 192.168.50.128/26 | 62 |
| 20 equipos | /27 | 192.168.50.192/27 | 30 |
| Enlace 1 | /30 | 192.168.50.224/30 | 2 |
| Enlace 2 | /30 | 192.168.50.228/30 | 2 |

* **Superredes / agregación de rutas (sumarización):** agrupar varias redes contiguas en un prefijo más corto para **reducir las tablas de encaminamiento**. Ej.: 192.168.0.0/24 + 192.168.1.0/24 + 192.168.2.0/24 + 192.168.3.0/24 = **192.168.0.0/22**.

## 5. Otros protocolos de la capa de red

### 5.1 ICMP

**ICMP** (*Internet Control Message Protocol*) envía **mensajes de control y de error**. Va **dentro de IP** (protocolo 1).

| Tipo | Mensaje | Uso |
|---|---|---|
| **8** | **Echo Request** | **`ping`** (petición) |
| **0** | **Echo Reply** | Respuesta al `ping` |
| **3** | **Destination Unreachable** (destino inalcanzable) | Red, host o puerto inalcanzable; «necesita fragmentar» (*Path MTU Discovery*) |
| **11** | **Time Exceeded** (tiempo excedido) | El **TTL** llegó a 0: lo usa **`traceroute`/`tracert`** |
| 5 | Redirect | Indicar una ruta mejor |

> [!NOTE]
> **Cómo funciona traceroute:** envía paquetes con **TTL = 1, 2, 3…**; cada router que descarta un paquete por TTL = 0 responde con un **ICMP Time Exceeded**, revelando su dirección. Así se descubre cada **salto** del camino.

### 5.2 ARP

**ARP** (*Address Resolution Protocol*) **averigua la dirección MAC** que corresponde a una **dirección IP** de la **red local**.

```mermaid
sequenceDiagram
    participant A as Equipo A (192.168.1.10)
    participant T as Todos los equipos de la LAN
    participant B as Equipo B (192.168.1.20)
    A->>T: ARP Request (DIFUSIÓN, MAC FF:FF:FF:FF:FF:FF):<br/>¿quién tiene la 192.168.1.20?
    B-->>A: ARP Reply (UNIDIFUSIÓN): la 192.168.1.20 soy yo,<br/>mi MAC es 00:1A:2B:3C:4D:5E
    Note over A: Lo guarda en su caché ARP (arp -a)
```

* Si el destino está en **otra red**, el equipo pregunta por la MAC de su **puerta de enlace** (el router), no por la del destino final.
* **Riesgo:** **envenenamiento ARP** (*ARP spoofing*): un atacante responde con su MAC para interceptar el tráfico (MitM). Defensa: **Dynamic ARP Inspection** en los conmutadores.
* En IPv6, ARP se sustituye por **NDP** (*Neighbor Discovery Protocol*, sobre ICMPv6).

### 5.3 NAT

**NAT** (*Network Address Translation*) **traduce direcciones IP** (normalmente **privadas** a **públicas**) en el router de salida. Nació para **paliar el agotamiento de IPv4**.

| Tipo | Funcionamiento |
|---|---|
| **NAT estático** | **Una IP privada ↔ una IP pública fija** (1:1). Para **publicar** un servidor interno |
| **NAT dinámico** | Asigna IP públicas de un **conjunto** según se necesitan |
| **PAT / NAPT / NAT con sobrecarga** (*masquerading*) | **Muchas IP privadas comparten una única IP pública**, distinguiéndose por el **número de puerto**. **El más habitual** (los routers domésticos) |
| **Redirección de puertos** (*port forwarding*, DNAT) | Las conexiones que llegan a un puerto de la IP pública se envían a un equipo interno |
| **CGNAT** | NAT del **operador**, compartiendo una IP pública entre muchos clientes |

**Inconvenientes:** rompe el principio **extremo a extremo**, complica protocolos como SIP o IPsec, y dificulta identificar a los usuarios.

### 5.4 Encaminamiento (routing)

Un **router** decide por qué interfaz reenviar cada paquete consultando su **tabla de encaminamiento**: elige la ruta con el **prefijo más largo que coincida** (*longest prefix match*, la más **específica**). Si ninguna coincide, usa la **ruta por defecto** (0.0.0.0/0); si no la hay, descarta el paquete.

| Tipo | Descripción |
|---|---|
| **Estático** | Rutas configuradas **a mano**. Sencillo y seguro, pero **no se adapta** a los cambios |
| **Dinámico** | Los routers **intercambian información** mediante protocolos y se adaptan automáticamente a los fallos |

**Protocolos de encaminamiento dinámico:**

| Protocolo | Tipo | Algoritmo / métrica | Ámbito |
|---|---|---|---|
| **RIP** (v1, **v2**) | **Vector distancia** | **Número de saltos** (máximo **15**; 16 = inalcanzable). Envía la tabla completa cada **30 s**. Convergencia **lenta** | **IGP** (dentro de una organización); redes pequeñas |
| **OSPF** | **Estado de enlace** | Algoritmo de **Dijkstra** (SPF, el camino más corto). Métrica: **coste** (según el ancho de banda). **Áreas** (el **área 0** es la troncal). Convergencia **rápida**. Estándar abierto | **IGP**; el más usado en redes corporativas |
| **IS-IS** | Estado de enlace | Dijkstra | IGP (operadores) |
| **EIGRP** | Vector distancia avanzado («híbrido») | Ancho de banda y retardo | IGP; de origen Cisco |
| **BGP** (v4) | **Vector de rutas** (*path vector*) | **Atributos** y **políticas** (AS-PATH…) | **EGP**: **entre sistemas autónomos**. **Es el protocolo que interconecta Internet**. Usa **TCP 179** |

* **Sistema autónomo (AS):** conjunto de redes bajo una **misma administración** y política de encaminamiento (un operador, una gran organización), identificado por un **número de AS**.
* **IGP** (*Interior Gateway Protocol*): **dentro** de un AS. **EGP** (*Exterior*): **entre** AS.
* **Distancia administrativa:** cuando se conoce una red por varios orígenes, se prefiere el más fiable (en Cisco: directamente conectada 0, estática 1, OSPF 110, RIP 120).

## 6. IPv6

### 6.1 Por qué IPv6

**IPv6** (RFC 8200) resuelve el **agotamiento de IPv4** con direcciones de **128 bits**: 2¹²⁸ ≈ **3,4 × 10³⁸** direcciones.

| Aspecto | **IPv4** | **IPv6** |
|---|---|---|
| Longitud de la dirección | **32 bits** | **128 bits** |
| Notación | Decimal con puntos | **Hexadecimal**, **8 grupos de 16 bits** separados por **dos puntos** |
| Cabecera | Variable (mín. 20 bytes), con suma de comprobación | **Fija de 40 bytes**, **simplificada** (sin suma de comprobación); **cabeceras de extensión** |
| Fragmentación | Routers y origen | **Solo el origen** (los routers no fragmentan) |
| Difusión (*broadcast*) | Sí | **No existe**: se usa **multidifusión** |
| Configuración automática | DHCP | **SLAAC** (autoconfiguración sin estado) o **DHCPv6** |
| Resolución de MAC | **ARP** | **NDP** (ICMPv6) |
| NAT | Imprescindible en la práctica | **Innecesario** (sobran direcciones) |
| IPsec | Opcional | Soporte **obligatorio** en la especificación original (hoy recomendado) |
| Campo TTL | TTL | **Límite de saltos** (*Hop Limit*) |

### 6.2 Notación y simplificación

```text
Dirección completa:  2001:0db8:0000:0000:0000:ff00:0042:8329
Regla 1 (ceros a la izquierda de cada grupo se pueden omitir):
                     2001:db8:0:0:0:ff00:42:8329
Regla 2 (UNA secuencia de grupos de ceros consecutivos se sustituye por ::):
                     2001:db8::ff00:42:8329
```

> [!WARNING]
> **`::` solo puede aparecer UNA vez** en una dirección (si no, no se sabría cuántos grupos de ceros representa cada uno). `2001::25de::cade` es **incorrecta**.

### 6.3 Tipos de direcciones IPv6

| Tipo | Prefijo | Equivalente IPv4 |
|---|---|---|
| **Unidifusión global** (GUA) | **2000::/3** (empiezan por **2** o **3**) | Direcciones **públicas** |
| **Enlace local** (*link-local*) | **fe80::/10** | 169.254.0.0/16. **Toda interfaz IPv6 tiene una**; solo válida en el enlace |
| **Local única** (ULA) | **fc00::/7** (en la práctica **fd00::/8**) | **Privadas** (RFC 1918) |
| ***Loopback*** | **::1** | 127.0.0.1 |
| No especificada | **::** | 0.0.0.0 |
| **Multidifusión** | **ff00::/8** | 224.0.0.0/4 (ff02::1 = todos los nodos del enlace) |
| **Documentación** | **2001:db8::/32** | Para ejemplos |

**Estructura típica:** **prefijo de red /64** + **identificador de interfaz de 64 bits**. Las subredes de una organización suelen ser **/64**; a una sede se le asigna, por ejemplo, un **/48** (65.536 subredes /64).

**Transición IPv4 → IPv6:** **doble pila** (*dual stack*: los equipos usan ambos protocolos; lo más común), **túneles** (IPv6 encapsulado en IPv4: 6to4, 6in4) y **traducción** (**NAT64** + **DNS64**).

## 7. La capa de transporte

### 7.1 TCP y UDP

| | **TCP** (*Transmission Control Protocol*) | **UDP** (*User Datagram Protocol*) |
|---|---|---|
| Conexión | **Orientado a conexión** (establecimiento en **3 pasos**) | **Sin conexión** |
| Fiabilidad | **Fiable**: **confirmaciones (ACK)**, **retransmisiones**, **orden** (números de secuencia), sin duplicados | **No fiable**: ni confirma ni reordena |
| Control de flujo | **Sí** (ventana deslizante) | No |
| Control de congestión | **Sí** | No |
| Cabecera | **20 bytes** (mínimo) | **8 bytes** |
| Velocidad / sobrecarga | Más lento, más sobrecarga | **Más rápido y ligero** |
| Unidad | Segmento | Datagrama |
| Uso | **Web (HTTP)**, **correo**, **transferencia de ficheros**, **SSH**: todo lo que debe llegar **completo y en orden** | **DNS** (consultas), **DHCP**, **VoIP y vídeo en tiempo real**, **streaming**, juegos, **SNMP**, NTP, TFTP: lo que necesita **rapidez** o mensajes cortos |

### 7.2 Establecimiento y cierre de una conexión TCP

```mermaid
sequenceDiagram
    participant C as Cliente
    participant S as Servidor
    Note over C,S: Establecimiento: saludo en 3 pasos (three-way handshake)
    C->>S: SYN (seq = x)
    S-->>C: SYN + ACK (seq = y, ack = x+1)
    C->>S: ACK (ack = y+1)
    Note over C,S: Transferencia de datos con ACK
    Note over C,S: Cierre en 4 pasos
    C->>S: FIN
    S-->>C: ACK
    S-->>C: FIN
    C->>S: ACK
```

**Indicadores (*flags*) de TCP:** **SYN** (sincronizar: iniciar conexión), **ACK** (confirmación), **FIN** (terminar ordenadamente), **RST** (abortar la conexión), PSH, URG.

**Control de flujo con ventana deslizante:** el receptor indica cuántos bytes puede recibir sin confirmar (**tamaño de ventana**), para que un emisor rápido no lo desborde.

**Ataque de inundación SYN (*SYN flood*):** el atacante envía muchos SYN sin completar el saludo, dejando **conexiones a medio abrir** que agotan los recursos del servidor (DoS). Defensa: ***SYN cookies***.

### 7.3 Puertos

Un **puerto** (16 bits: **0 – 65.535**) identifica el **proceso** (la aplicación) dentro del equipo. **Socket** = **IP + protocolo + puerto** (una conexión TCP se identifica por los dos *sockets*).

| Rango | Nombre | Uso |
|---|---|---|
| **0 – 1023** | **Bien conocidos** (*well-known*) | Servicios estándar (asignados por la **IANA**) |
| **1024 – 49151** | **Registrados** | Aplicaciones concretas |
| **49152 – 65535** | **Dinámicos / privados / efímeros** | Puertos de origen **temporales** de los clientes |

**Puertos que tienes que saberte:**

| Puerto | Protocolo | Transporte | Servicio |
|---|---|---|---|
| **20 / 21** | **FTP** | TCP | **20 datos / 21 control** |
| **22** | **SSH** (y SFTP, SCP) | TCP | Acceso remoto **seguro** |
| **23** | **Telnet** | TCP | Acceso remoto **inseguro** (en claro) |
| **25** | **SMTP** | TCP | Correo entre servidores |
| **53** | **DNS** | **UDP** (consultas) y **TCP** (transferencias de zona y respuestas grandes) | Resolución de nombres |
| **67 / 68** | **DHCP** | UDP | Servidor / cliente |
| **69** | **TFTP** | UDP | Transferencia trivial de ficheros (sin autenticación) |
| **80** | **HTTP** | TCP | Web |
| **88** | **Kerberos** | TCP/UDP | Autenticación |
| **110** | **POP3** | TCP | Correo (descarga) |
| **123** | **NTP** | UDP | Hora |
| **137-139** | **NetBIOS** | UDP/TCP | Compartición antigua de Windows |
| **143** | **IMAP** | TCP | Correo |
| **161 / 162** | **SNMP** / *traps* | UDP | Gestión de red |
| **179** | **BGP** | TCP | Encaminamiento entre AS |
| **389** | **LDAP** | TCP/UDP | Directorio |
| **443** | **HTTPS** | TCP (y **UDP** con HTTP/3-QUIC) | Web segura |
| **445** | **SMB** | TCP | Compartición de ficheros de Windows |
| **465 / 587** | **SMTPS / envío** | TCP | Correo |
| **514** | **Syslog** | UDP | Registros |
| **636** | **LDAPS** | TCP | LDAP sobre TLS |
| **993 / 995** | **IMAPS / POP3S** | TCP | Correo seguro |
| **1433** | SQL Server | TCP | Base de datos |
| **1521** | Oracle | TCP | Base de datos |
| **1812 / 1813** | **RADIUS** | UDP | AAA |
| **3306** | **MySQL** / MariaDB | TCP | Base de datos |
| **3389** | **RDP** | TCP/UDP | Escritorio remoto |
| **5060 / 5061** | **SIP** / SIP-TLS | UDP/TCP | VoIP |
| **5432** | **PostgreSQL** | TCP | Base de datos |
| **8080** | HTTP alternativo | TCP | Proxies, servidores de aplicaciones |

## 8. La capa de aplicación: DNS

**DNS** (*Domain Name System*) traduce **nombres de dominio** a **direcciones IP** (y viceversa). Es una **base de datos distribuida y jerárquica**.

```mermaid
flowchart TB
    R["<b>Raíz</b> ( . )<br/>13 identidades de servidores raíz<br/>(a.root-servers.net … m.)"] --> TLD1["<b>.es</b><br/>(gestionado por Red.es)"]
    R --> TLD2[".com"]
    R --> TLD3[".org"]
    TLD1 --> D1["<b>gob.es</b>"]
    D1 --> D2["<b>ejemplo.gob.es</b><br/>(servidor autoritativo)"]
    D2 --> H["<b>sede</b>.ejemplo.gob.es"]
```

**Resolución de un nombre:**

```mermaid
sequenceDiagram
    participant C as Cliente
    participant R as Resolvedor recursivo<br/>(DNS del operador o de la organización)
    participant Root as Servidor raíz
    participant TLD as Servidor de .es
    participant A as Servidor autoritativo<br/>de ejemplo.gob.es
    C->>R: ¿IP de sede.ejemplo.gob.es? (consulta RECURSIVA)
    R->>Root: ¿sede.ejemplo.gob.es? (consultas ITERATIVAS)
    Root-->>R: Pregunta a los servidores de .es
    R->>TLD: ¿sede.ejemplo.gob.es?
    TLD-->>R: Pregunta a los servidores de gob.es / ejemplo.gob.es
    R->>A: ¿sede.ejemplo.gob.es?
    A-->>R: 203.0.113.10 (TTL 3600)
    R-->>C: 203.0.113.10 (y lo guarda en CACHÉ)
```

**Registros DNS:**

| Registro | Función | Ejemplo |
|---|---|---|
| **A** | Nombre → **IPv4** | `sede IN A 203.0.113.10` |
| **AAAA** | Nombre → **IPv6** | `sede IN AAAA 2001:db8::10` |
| **CNAME** | **Alias** de otro nombre | `www IN CNAME sede.ejemplo.gob.es.` |
| **MX** | **Servidor de correo** del dominio (con prioridad) | `IN MX 10 correo.ejemplo.gob.es.` |
| **NS** | **Servidores autoritativos** de la zona | `IN NS ns1.ejemplo.gob.es.` |
| **PTR** | IP → nombre (**resolución inversa**, zona `in-addr.arpa`) | `10.113.0.203.in-addr.arpa. IN PTR sede.ejemplo.gob.es.` |
| **SOA** | **Inicio de autoridad**: datos de la zona (servidor primario, contacto, **número de serie**, tiempos de refresco) | |
| **TXT** | Texto libre: **SPF**, DKIM, DMARC, verificaciones | |
| **SRV** | Localizar **servicios** (protocolo, puerto) | `_ldap._tcp.ejemplo.local` (Active Directory) |
| **CAA** | Qué autoridades de certificación pueden emitir certificados para el dominio | |

* **Servidor primario** (maestro: tiene la copia original de la zona) y **secundarios** (esclavos: copian la zona mediante **transferencia de zona**, AXFR/IXFR, por **TCP 53**).
* **TTL** de los registros: cuánto tiempo pueden guardarse en **caché**.
* **Seguridad:** **DNSSEC** (**firma** los registros para garantizar su **autenticidad e integridad**, frente al envenenamiento de caché; **no cifra**), **DoH** (DNS sobre HTTPS) y **DoT** (DNS sobre TLS, puerto **853**) **cifran** las consultas. Restringir las transferencias de zona y la recursividad abierta.

## 9. Otros protocolos de aplicación

| Protocolo | Función |
|---|---|
| **HTTP / HTTPS** | Web (tema 8) |
| **FTP** | Transferencia de ficheros. **Dos conexiones**: **control (21)** y **datos (20 en modo activo)**. **Modo activo** (el servidor abre la conexión de datos hacia el cliente) y **modo pasivo** (el cliente abre ambas: funciona mejor con cortafuegos y NAT). **Inseguro** (credenciales en claro) |
| **SFTP** | Transferencia de ficheros **sobre SSH** (puerto **22**). **No es FTP** |
| **FTPS** | FTP **sobre TLS** |
| **TFTP** | Trivial (UDP 69), sin autenticación: arranque de equipos por red, firmware |
| **SSH** | Acceso remoto **cifrado**, ejecución de órdenes, túneles, `scp` |
| **Telnet** | Acceso remoto **en claro**: no usar |
| **SMB/CIFS** | Compartición de ficheros e impresoras en Windows (puerto 445). Samba en Linux |
| **NFS** | Compartición de ficheros en Unix/Linux (puerto 2049) |
| **LDAP** | Acceso a directorios |
| **SNMP**, **Syslog**, **NTP**, **DHCP** | Tema 4 |

## 10. Resumen para repasar

* **OSI (ISO 7498): Física, Enlace, Red, Transporte, Sesión, Presentación, Aplicación.** PDU: **bit, trama, paquete, segmento, datos**. **Hub (1), switch (2), router (3).** Presentación = formato, cifrado, compresión. Sesión = diálogo.
* **TCP/IP: 4 capas** (acceso a la red, Internet, transporte, aplicación). RFC de la IETF. ARPANET adoptó TCP/IP en 1983.
* **IPv4: 32 bits**, sin conexión, mejor esfuerzo. **TTL** (−1 por router). Protocolo 1 = ICMP, 6 = TCP, 17 = UDP. MTU Ethernet 1.500.
* **Clases:** A **1-126** (/8), B **128-191** (/16), C **192-223** (/24), D 224-239 (multidifusión), E 240-255. **127 = loopback.**
* **Privadas: 10/8, 172.16/12 (hasta 172.31), 192.168/16.** APIPA 169.254/16. CGNAT 100.64/10.
* **Hosts = 2ʰ − 2. Subredes = 2ˢ. Bloque = 256 − octeto de la máscara.** Red = bits de host a 0; difusión = a 1. **/24 → 254, /25 → 126, /26 → 62, /27 → 30, /28 → 14, /29 → 6, /30 → 2.**
* **VLSM** (de mayor a menor). **Sumarización** (4 × /24 contiguas = /22).
* **ICMP:** 8 Echo Request, 0 Echo Reply, 3 inalcanzable, **11 TTL excedido (traceroute)**. **ARP** IP → MAC (petición en difusión). **NAT/PAT** (muchas privadas, una pública, por puertos).
* **Encaminamiento:** prefijo **más largo**; estático/dinámico. **RIP** (vector distancia, saltos, máx. 15), **OSPF** (estado de enlace, Dijkstra, coste, área 0), **BGP** (entre AS, TCP 179). **IGP/EGP.**
* **IPv6: 128 bits, hexadecimal, 8 grupos**; cabecera fija de **40 bytes**; **sin broadcast**; **SLAAC**; **NDP**. **`::` solo una vez.** **2000::/3 global, fe80::/10 enlace local, fc00::/7 ULA, ::1 loopback, ff00::/8 multidifusión.** /64 por subred. Doble pila, túneles, NAT64.
* **TCP** (conexión, fiable, **SYN – SYN/ACK – ACK**, ventana, 20 bytes) / **UDP** (sin conexión, rápido, 8 bytes: DNS, DHCP, VoIP, streaming).
* **Puertos 0-1023 bien conocidos.** 20/21 FTP, 22 SSH, 23 Telnet, 25 SMTP, **53 DNS**, 67/68 DHCP, 80 HTTP, 110 POP3, 123 NTP, 143 IMAP, 161/162 SNMP, 389 LDAP, **443 HTTPS**, 445 SMB, 3389 RDP, 3306 MySQL, 5432 PostgreSQL.
* **DNS:** jerárquico; consulta **recursiva** (cliente → resolvedor) e **iterativa** (resolvedor → raíz → TLD → autoritativo). **A, AAAA, CNAME, MX, NS, PTR, SOA, TXT, SRV.** **DNSSEC** firma (no cifra); **DoH/DoT** cifran.

## 🧪 Test de autoevaluación

**1.** ¿En qué capa del modelo OSI trabaja un router?
- a) Física
- b) Enlace de datos
- c) Red
- d) Transporte

<details><summary>Solución</summary>

**Correcta: c)** El router encamina paquetes según las direcciones IP (capa 3). El conmutador trabaja en la capa 2 y el concentrador en la 1.

</details>

**2.** ¿Qué capa del modelo OSI se ocupa del cifrado, la compresión y el formato de los datos?
- a) Sesión
- b) Presentación
- c) Aplicación
- d) Transporte

<details><summary>Solución</summary>

**Correcta: b)** La capa de presentación se encarga de la representación de los datos.

</details>

**3.** ¿Cómo se denomina la PDU de la capa de enlace de datos?
- a) Segmento
- b) Paquete
- c) Trama
- d) Bit

<details><summary>Solución</summary>

**Correcta: c)** Capa 2: trama; capa 3: paquete; capa 4: segmento; capa 1: bits.

</details>

**4.** ¿Cuál de las siguientes direcciones es privada según la RFC 1918?
- a) 172.32.10.5
- b) 192.169.1.1
- c) 172.20.5.4
- d) 11.0.0.1

<details><summary>Solución</summary>

**Correcta: c)** El rango privado de la clase B va de 172.16.0.0 a 172.31.255.255. 172.32 y 192.169 no son privadas.

</details>

**5.** ¿A qué clase pertenece la dirección 130.45.12.8?
- a) A
- b) B
- c) C
- d) D

<details><summary>Solución</summary>

**Correcta: b)** El primer octeto 130 está entre 128 y 191, que corresponde a la clase B.

</details>

**6.** ¿Cuántos hosts útiles admite una subred /27?
- a) 32
- b) 30
- c) 62
- d) 14

<details><summary>Solución</summary>

**Correcta: b)** Quedan 5 bits de host: 2⁵ − 2 = 30.

</details>

**7.** ¿Cuál es la dirección de red de 192.168.10.75/26?
- a) 192.168.10.0
- b) 192.168.10.64
- c) 192.168.10.75
- d) 192.168.10.128

<details><summary>Solución</summary>

**Correcta: b)** Con /26 el bloque es de 64 (subredes en 0, 64, 128 y 192). 75 pertenece a la subred que empieza en 64.

</details>

**8.** ¿Cuál es la dirección de difusión de la red 10.1.1.32/28?
- a) 10.1.1.47
- b) 10.1.1.63
- c) 10.1.1.255
- d) 10.1.1.48

<details><summary>Solución</summary>

**Correcta: a)** /28 da bloques de 16: la subred va de .32 a .47, y la difusión es la última dirección, .47.

</details>

**9.** Se necesita una subred para 50 equipos. ¿Cuál es la máscara más ajustada?
- a) 255.255.255.128
- b) 255.255.255.192
- c) 255.255.255.224
- d) 255.255.255.240

<details><summary>Solución</summary>

**Correcta: b)** /26 (255.255.255.192) da 62 hosts. /27 solo da 30.

</details>

**10.** Se quiere dividir la red 192.168.1.0/24 en 4 subredes iguales. ¿Qué máscara hay que usar?
- a) /25
- b) /26
- c) /27
- d) /28

<details><summary>Solución</summary>

**Correcta: b)** Se toman prestados 2 bits (2² = 4 subredes): /24 + 2 = /26, con 62 hosts cada una.

</details>

**11.** ¿Qué máscara es la más adecuada para un enlace punto a punto entre dos routers?
- a) /24
- b) /28
- c) /30
- d) /16

<details><summary>Solución</summary>

**Correcta: c)** /30 ofrece exactamente 2 direcciones utilizables.

</details>

**12.** ¿Qué mensaje ICMP aprovecha traceroute para descubrir los routers del camino?
- a) Echo Request
- b) Echo Reply
- c) Time Exceeded (TTL excedido)
- d) Redirect

<details><summary>Solución</summary>

**Correcta: c)** traceroute envía paquetes con TTL creciente, y cada router que lo agota responde con un ICMP Time Exceeded.

</details>

**13.** ¿Qué protocolo obtiene la dirección MAC asociada a una dirección IP de la red local?
- a) DNS
- b) ARP
- c) DHCP
- d) ICMP

<details><summary>Solución</summary>

**Correcta: b)** ARP resuelve direcciones IP en direcciones MAC mediante una petición de difusión.

</details>

**14.** ¿Qué tipo de NAT permite que muchos equipos con direcciones privadas compartan una única dirección pública, distinguiéndolos por el puerto?
- a) NAT estático
- b) NAT dinámico
- c) PAT (NAT con sobrecarga)
- d) DNAT

<details><summary>Solución</summary>

**Correcta: c)** PAT o NAPT traduce las direcciones y los puertos.

</details>

**15.** ¿Qué protocolo de encaminamiento es de estado de enlace y utiliza el algoritmo de Dijkstra?
- a) RIP
- b) OSPF
- c) BGP
- d) EIGRP

<details><summary>Solución</summary>

**Correcta: b)** OSPF es de estado de enlace y calcula el camino más corto con Dijkstra. RIP es de vector distancia y BGP de vector de rutas.

</details>

**16.** ¿Qué protocolo se utiliza para el encaminamiento entre sistemas autónomos en Internet?
- a) OSPF
- b) RIP
- c) BGP
- d) IS-IS

<details><summary>Solución</summary>

**Correcta: c)** BGP es el protocolo de pasarela exterior (EGP) que interconecta los sistemas autónomos de Internet.

</details>

**17.** ¿Cuál de las siguientes es una representación válida de una dirección IPv6?
- a) 2001:db8::25de::cade
- b) 2001:db8:0:0:8:800:200c:417a
- c) 2001:db8:g1::1
- d) 192.168.1.1::1

<details><summary>Solución</summary>

**Correcta: b)** a) usa :: dos veces, c) contiene la letra g (no es hexadecimal) y d) mezcla formatos de forma incorrecta.

</details>

**18.** ¿Qué prefijo IPv6 corresponde a las direcciones de enlace local?
- a) 2000::/3
- b) fe80::/10
- c) fc00::/7
- d) ff00::/8

<details><summary>Solución</summary>

**Correcta: b)** fe80::/10 es el enlace local. 2000::/3 son las globales, fc00::/7 las locales únicas y ff00::/8 la multidifusión.

</details>

**19.** ¿Qué afirmación sobre IPv6 es correcta?
- a) Las direcciones tienen 64 bits
- b) No existe la difusión (broadcast); se usa la multidifusión
- c) Usa ARP para resolver direcciones MAC
- d) La cabecera tiene suma de comprobación

<details><summary>Solución</summary>

**Correcta: b)** IPv6 elimina el broadcast. Las direcciones tienen 128 bits, NDP sustituye a ARP y la cabecera no tiene suma de comprobación.

</details>

**20.** ¿Cuál es la secuencia del establecimiento de una conexión TCP?
- a) SYN, ACK, FIN
- b) SYN, SYN-ACK, ACK
- c) ACK, SYN, SYN-ACK
- d) SYN, FIN, ACK

<details><summary>Solución</summary>

**Correcta: b)** Es el saludo en tres pasos (three-way handshake).

</details>

**21.** ¿Qué protocolo de transporte es el más adecuado para una llamada de voz sobre IP?
- a) TCP, porque garantiza la entrega
- b) UDP, porque prima la rapidez y retransmitir paquetes de voz retrasados no tiene sentido
- c) ICMP
- d) ARP

<details><summary>Solución</summary>

**Correcta: b)** En tiempo real, un paquete retransmitido llegaría tarde. UDP, con RTP encima, es lo adecuado.

</details>

**22.** ¿Qué puerto utiliza por defecto el protocolo SSH?
- a) 21
- b) 22
- c) 23
- d) 25

<details><summary>Solución</summary>

**Correcta: b)** SSH usa el 22. 21 es FTP (control), 23 Telnet y 25 SMTP.

</details>

**23.** ¿Qué registro DNS se usa para la resolución inversa (de dirección IP a nombre)?
- a) A
- b) CNAME
- c) PTR
- d) MX

<details><summary>Solución</summary>

**Correcta: c)** El registro PTR, en la zona in-addr.arpa (o ip6.arpa).

</details>

**24.** ¿Qué proporciona DNSSEC?
- a) Cifrado de las consultas DNS
- b) Autenticidad e integridad de las respuestas DNS mediante firmas digitales
- c) Balanceo de carga
- d) Asignación de direcciones IP

<details><summary>Solución</summary>

**Correcta: b)** DNSSEC firma los registros para evitar respuestas falsificadas, pero no cifra. DoH y DoT cifran las consultas.

</details>
