# Tema 4. Administración de redes de área local

> **Programa oficial (resumen):** Administración de redes de área local. Gestión de usuarios. Gestión de dispositivos. Monitorización y control de tráfico.

## Mapa del tema

```mermaid
mindmap
  root((Administración LAN))
    Modelo de gestión
      FCAPS
      Gestor y agentes
    Servicios de red
      DHCP
      DNS interno
      NTP
      Directorio
    Usuarios
      Identidades
      AAA RADIUS TACACS+
      802.1X y NAC
    Dispositivos
      Inventario
      Configuración y copias
      Firmware
      Acceso seguro
    Monitorización
      SNMP
      Syslog
      NetFlow
      Herramientas
    Tráfico
      Análisis de paquetes
      QoS
      Segmentación
```

## 1. La gestión de red

### 1.1 Modelo FCAPS (ISO)

La **ISO** (en el marco de gestión OSI, ISO/IEC 10040) y la UIT-T (**M.3400**) dividen la gestión de red en **cinco áreas funcionales**, conocidas como **FCAPS**:

| Área | Objetivo | Ejemplos |
|---|---|---|
| **F**allos (*Fault*) | **Detectar, aislar, notificar y corregir** los fallos | Alarmas de un enlace caído, *traps* SNMP |
| **C**onfiguración (*Configuration*) | Controlar e **inventariar** la configuración de los equipos y sus cambios | Copias de configuración, plantillas, versiones de firmware |
| **C**ontabilidad (*Accounting*) | **Medir el uso** de los recursos por usuario o servicio (para facturar o repartir costes) | Consumo de ancho de banda por departamento |
| **P**restaciones (*Performance*) | Medir y garantizar el **rendimiento** | Utilización, latencia, pérdida de paquetes, *jitter* |
| **S**eguridad (*Security*) | Controlar el **acceso** a la red y a los recursos de gestión | Autenticación, listas de acceso, registros |

### 1.2 Arquitectura gestor-agente

```mermaid
flowchart LR
    NMS["<b>Gestor (NMS)</b><br/>estación de gestión<br/>(Zabbix, PRTG…)"] -- "GET / SET<br/>(consulta, puerto 161)" --> A1["<b>Agente</b><br/>conmutador"]
    NMS -- "GET / SET" --> A2["<b>Agente</b><br/>router"]
    NMS -- "GET / SET" --> A3["<b>Agente</b><br/>servidor"]
    A1 -. "TRAP / INFORM<br/>(aviso espontáneo, puerto 162)" .-> NMS
    A2 -. "TRAP" .-> NMS
    A1 --- M1[("MIB")]
    A2 --- M2[("MIB")]
```

* **Gestor (NMS, *Network Management Station*):** la consola que **consulta** y **recibe avisos**.
* **Agente:** software en cada **dispositivo gestionado** que responde a las consultas y envía notificaciones.
* **MIB** (*Management Information Base*): **base de información** con los **objetos gestionables** del dispositivo (contadores, estados, configuración), organizados en un **árbol** jerárquico y escritos en **SMI** (ASN.1).
* **OID** (*Object Identifier*): identificador numérico de cada objeto del árbol. Ejemplo: `1.3.6.1.2.1.1.5.0` = **sysName** (nombre del equipo); `1.3.6.1.2.1.2.2.1.10` = **ifInOctets** (bytes recibidos por una interfaz). La **MIB-II** (RFC 1213) es la MIB estándar.

## 2. SNMP

**SNMP** (*Simple Network Management Protocol*) es el protocolo estándar de **gestión de red**. Funciona sobre **UDP**: puerto **161** (consultas al agente) y **162** (*traps* al gestor).

| Operación | Dirección | Función |
|---|---|---|
| **GetRequest** | Gestor → agente | **Leer** el valor de uno o varios objetos |
| **GetNextRequest** | Gestor → agente | Leer el **siguiente** objeto (recorrer la MIB: *walk*) |
| **GetBulkRequest** (v2c) | Gestor → agente | Leer **muchos objetos** de una vez |
| **SetRequest** | Gestor → agente | **Modificar** un valor (configurar) |
| **Response** | Agente → gestor | Respuesta |
| **Trap** | **Agente → gestor** | **Aviso espontáneo** de un evento (interfaz caída, reinicio), **sin confirmación** |
| **InformRequest** (v2c) | Agente → gestor | Aviso **con confirmación** |

| Versión | Seguridad | Notas |
|---|---|---|
| **SNMPv1** | **Comunidades** en **texto claro** (`public` para leer, `private` para escribir) | Inseguro |
| **SNMPv2c** | Igual: **comunidades en claro** | Añade GetBulk e Inform. **La más usada**, pero insegura |
| **SNMPv3** | **Autenticación** (HMAC con SHA) y **cifrado** (AES) por **usuario** (modelo **USM**) y control de acceso (VACM). Niveles: *noAuthNoPriv*, *authNoPriv*, **authPriv** | **La recomendada** |

> [!CAUTION]
> **SNMPv1 y v2c envían la comunidad en texto claro** y las comunidades por defecto (`public`/`private`) son un clásico de las auditorías. Usa **SNMPv3 con authPriv**, restringe qué IP pueden consultar y, si no hace falta modificar configuración por SNMP, **no habilites el acceso de escritura**.

```bash
snmpget  -v2c -c public 10.0.0.1 1.3.6.1.2.1.1.5.0       # nombre del equipo
snmpwalk -v3 -l authPriv -u monitor -a SHA -A 'clave1' -x AES -X 'clave2' 10.0.0.1 1.3.6.1.2.1.2.2
```

**RMON** (*Remote MONitoring*): extensión de la MIB para que el propio dispositivo (una **sonda**) recoja **estadísticas del tráfico** del segmento (RMON1: niveles 1-2; RMON2: hasta la capa de aplicación).

## 3. Servicios de red básicos

### 3.1 DHCP

**DHCP** (*Dynamic Host Configuration Protocol*) asigna **automáticamente** la configuración de red a los equipos: **dirección IP**, **máscara**, **puerta de enlace**, **servidores DNS**, dominio, servidor NTP… Usa **UDP**: puerto **67** (servidor) y **68** (cliente).

**Proceso DORA:**

```mermaid
sequenceDiagram
    participant C as Cliente (sin IP)
    participant S as Servidor DHCP
    C->>S: <b>D</b>ISCOVER (difusión 255.255.255.255): ¿hay algún servidor DHCP?
    S-->>C: <b>O</b>FFER: te ofrezco 192.168.10.57
    C->>S: <b>R</b>EQUEST (difusión): acepto la 192.168.10.57
    S-->>C: <b>A</b>CK: confirmada, concesión de 8 horas
    Note over C: Renovación al 50 % del tiempo de concesión (T1)<br/>y reenlace al 87,5 % (T2)
```

| Concepto | Descripción |
|---|---|
| **Ámbito** (*scope*) / *pool* | Rango de direcciones que reparte el servidor |
| **Exclusiones** | Direcciones del rango que **no** se reparten (servidores, impresoras con IP fija) |
| **Reservas** | Una **IP fija** para una **MAC** concreta |
| **Concesión** (*lease*) | **Tiempo** durante el que el cliente puede usar la IP |
| **Agente de retransmisión DHCP** (*DHCP relay*, `ip helper-address`) | Como DISCOVER es una **difusión** y los routers no reenvían difusiones, el **router** reenvía las peticiones a un servidor DHCP de **otra subred** |
| **APIPA** (169.254.0.0/16) | Dirección **autoasignada** cuando no responde ningún servidor DHCP: indica un **problema de DHCP** |

**Amenazas:** **servidor DHCP falso** (*rogue DHCP*) que reparte una puerta de enlace maliciosa → defensa: **DHCP snooping** en los conmutadores (solo los puertos de confianza pueden responder como servidor). **Agotamiento** del *pool* (*DHCP starvation*) → **seguridad de puerto**.

### 3.2 DNS interno, NTP y directorio

| Servicio | Por qué es crítico en la LAN |
|---|---|
| **DNS interno** | Resolver los nombres de los equipos y servicios internos; **imprescindible para Active Directory** (registros SRV). Conviene **separar** el DNS interno del público (**DNS dividido**, *split-horizon*) |
| **NTP** (*Network Time Protocol*, **UDP 123**) | **Sincronizar la hora** de todos los equipos. Es esencial para **Kerberos** (tolera solo unos minutos de diferencia: 5 por defecto), para **correlacionar registros** en una investigación y para la validez de las **firmas y sellos de tiempo**. Jerarquía de **estratos** (*stratum* 0 = reloj de referencia; 1 = servidor conectado a él…). En España, la hora oficial la mantiene el **Real Instituto y Observatorio de la Armada (ROA)** |
| **Directorio** (LDAP, Active Directory) | Identidades centralizadas (tema 1) |

## 4. Gestión de usuarios en la red

### 4.1 AAA

**AAA** = **Autenticación** (¿quién eres?), **Autorización** (¿qué puedes hacer?) y **Contabilidad/Auditoría** (*Accounting*: ¿qué has hecho?).

| Protocolo | Transporte | Características | Uso típico |
|---|---|---|---|
| **RADIUS** | **UDP** (**1812** autenticación, **1813** *accounting*; antiguamente 1645/1646) | Estándar abierto (IETF). **Combina** autenticación y autorización. **Solo cifra la contraseña** | Acceso de **usuarios a la red**: **WiFi corporativa**, **802.1X**, VPN |
| **TACACS+** | **TCP 49** | Origen Cisco (hoy RFC 8907). **Separa** las tres A. **Cifra todo el cuerpo** del paquete. Permite **autorizar comando a comando** | **Administración de dispositivos** de red (quién puede ejecutar qué comando en un router) |
| **Diameter** | TCP/SCTP | Sucesor de RADIUS | Redes móviles (4G/5G) |

**Servidores:** **FreeRADIUS**, **Microsoft NPS** (*Network Policy Server*), **Cisco ISE**, Aruba ClearPass.

### 4.2 802.1X y control de acceso a la red (NAC)

**IEEE 802.1X** es el estándar de **control de acceso a la red basado en puertos**: un equipo que se conecta a un puerto del conmutador (o a la WiFi) **no tiene acceso** a la red hasta que **se autentica**.

```mermaid
sequenceDiagram
    participant S as Suplicante<br/>(equipo del usuario)
    participant A as Autenticador<br/>(conmutador o punto de acceso)
    participant R as Servidor de autenticación<br/>(RADIUS)
    S->>A: Se conecta (el puerto solo deja pasar EAP)
    A->>S: Petición de identidad (EAPOL)
    S->>A: Credenciales (EAP: certificado o usuario/contraseña)
    A->>R: Reenvía dentro de RADIUS
    R-->>A: Access-Accept (+ VLAN asignada)
    A-->>S: Puerto abierto: acceso a la red (VLAN de su perfil)
```

* **Suplicante:** el cliente que quiere acceder.
* **Autenticador:** el conmutador o punto de acceso.
* **Servidor de autenticación:** normalmente **RADIUS**.
* **EAP** (*Extensible Authentication Protocol*): métodos como **EAP-TLS** (con **certificados** en cliente y servidor: **el más seguro**), **PEAP** (usuario y contraseña dentro de un túnel TLS) o EAP-TTLS.

**NAC** (*Network Access Control*): además de autenticar, comprueba el **estado de seguridad** del equipo (**postura**: antivirus actualizado, parches) y lo coloca en una **VLAN** según el resultado (corporativa, invitados, **cuarentena**/remediación). Productos: Cisco ISE, Aruba ClearPass, FortiNAC, PacketFence.

### 4.3 Buenas prácticas de gestión de usuarios

* **Cuentas nominativas** (nada de cuentas genéricas compartidas), **mínimo privilegio** y **separación** entre las cuentas de uso diario y las de **administración**.
* Procedimiento de **altas, bajas y cambios** coordinado con Recursos Humanos (deshabilitar **de inmediato** las cuentas de quien deja el puesto).
* **Revisión periódica** de permisos y de cuentas inactivas.
* **Doble factor (MFA)** para accesos remotos y privilegiados.
* **Red de invitados** separada para visitantes.
* Requisitos del **ENS**: **op.acc** (control de acceso: identificación, requisitos de acceso, segregación, proceso de gestión de derechos, mecanismos de autenticación).

## 5. Gestión de dispositivos de red

| Tarea | Buenas prácticas |
|---|---|
| **Inventario** | Registro de todos los dispositivos (modelo, número de serie, ubicación, versión de firmware, contrato de soporte) en la **CMDB**. Descubrimiento automático (LLDP/CDP, escaneos) |
| **Gestión de la configuración** | **Copias de seguridad de las configuraciones** (automatizadas: Oxidized, RANCID) y control de versiones; **plantillas** normalizadas; gestión de **cambios** (ITIL) |
| **Firmware** | Mantenerlo **actualizado** frente a vulnerabilidades; comprobar la **integridad** de las imágenes |
| **Acceso de administración seguro** | **SSH** (nunca **Telnet**, que va en claro), **HTTPS** (nunca HTTP), **SNMPv3**; autenticación centralizada con **TACACS+/RADIUS** y cuenta local solo de emergencia; **red de gestión separada** (*out-of-band* o VLAN de gestión) |
| **Bastionado** | Desactivar servicios innecesarios, cambiar las credenciales por defecto, *banners* legales, guías **CCN-STIC** de equipos de red |
| **Sincronización horaria** | Todos los dispositivos con **NTP** para que los registros sean coherentes |
| **Registro** | Enviar los **logs** a un servidor **syslog** central |
| **Automatización** | **Ansible**, NETCONF/**RESTCONF** con modelos **YANG**, **SDN** (redes definidas por software, con un **controlador** centralizado) |

> [!TIP]
> **Protocolos de descubrimiento de vecinos:** **LLDP** (estándar IEEE 802.1AB) y **CDP** (propietario de Cisco) permiten que cada equipo anuncie quién es a sus vecinos directos: muy útiles para **documentar la topología**, pero conviene **desactivarlos** en los puertos de usuario porque revelan información.

## 6. Monitorización

### 6.1 Qué se monitoriza

| Métrica | Descripción |
|---|---|
| **Disponibilidad** | ¿Responde el equipo o el servicio? (ping/ICMP, comprobación del puerto, del servicio) |
| **Utilización** | % del **ancho de banda** usado en cada interfaz; CPU y memoria de los equipos |
| **Latencia (retardo)** | Tiempo que tarda un paquete (**RTT**: ida y vuelta) |
| **Fluctuación (*jitter*)** | **Variación** de la latencia. **Crítica para voz y vídeo** |
| **Pérdida de paquetes** | % de paquetes que no llegan |
| **Errores** | Errores CRC, colisiones, descartes en las interfaces |
| **Rendimiento efectivo** (*throughput*) | Datos útiles transmitidos por unidad de tiempo |

**Indicadores de disponibilidad:**

| Indicador | Significado | Fórmula / ejemplo |
|---|---|---|
| **MTBF** (*Mean Time Between Failures*) | Tiempo **medio entre fallos** | Cuanto **mayor**, mejor |
| **MTTR** (*Mean Time To Repair/Recover*) | Tiempo **medio de reparación** | Cuanto **menor**, mejor |
| **Disponibilidad** | % del tiempo en servicio | $D = \frac{MTBF}{MTBF + MTTR}$ |

**Tabla de los «nueves»:**

| Disponibilidad | Indisponibilidad máxima al año |
|---|---|
| 99 % («dos nueves») | ≈ **3,65 días** |
| 99,9 % («tres nueves») | ≈ **8,76 horas** |
| 99,99 % («cuatro nueves») | ≈ **52,6 minutos** |
| 99,999 % («cinco nueves») | ≈ **5,26 minutos** |

**Ejemplo:** un equipo con MTBF = 9.990 h y MTTR = 10 h tiene una disponibilidad de 9.990 / 10.000 = **99,9 %**.

**Disponibilidad de sistemas en serie y en paralelo:**

* **En serie** (todos deben funcionar): $D = D_1 \times D_2$. Dos equipos al 99 % en serie: **98,01 %** (empeora).
* **En paralelo** (basta con que funcione uno, redundancia): $D = 1 - (1-D_1)(1-D_2)$. Dos al 99 %: 1 − 0,01 × 0,01 = **99,99 %** (mejora).

### 6.2 Herramientas y protocolos de monitorización

| Herramienta / protocolo | Función |
|---|---|
| **SNMP** | Consultar contadores y recibir *traps* |
| **Syslog** (UDP/TCP **514**; TLS 6514) | Recoger **mensajes de registro** de los dispositivos. **8 niveles de gravedad**: 0 **Emergencia**, 1 Alerta, 2 Crítico, 3 **Error**, 4 **Advertencia**, 5 Aviso, 6 Informativo, 7 **Depuración** (cuanto **menor** el número, **más grave**) |
| **NetFlow** (Cisco), **IPFIX** (estándar IETF), **sFlow** | Exportar **estadísticas de flujos** (quién habla con quién, cuánto, por qué puerto y protocolo) sin capturar el contenido. Ideal para ver **qué consume el ancho de banda** y detectar anomalías |
| **ICMP** (`ping`, `traceroute`) | Disponibilidad y ruta |
| **Plataformas de monitorización** | **Nagios**, **Zabbix**, **PRTG**, Icinga, LibreNMS, Cacti (gráficas con **RRDtool**), **Prometheus + Grafana**, SolarWinds |
| **SIEM** | **Correlación** de eventos de seguridad de muchas fuentes (Splunk, QRadar, Elastic, Wazuh; en el sector público, las soluciones del **CCN-CERT** como **GLORIA**) |
| **Sondas del CCN-CERT** | **Sistema de Alerta Temprana (SAT)**: el **SAT-SARA** vigila el tráfico de la Red SARA y el **SAT-INET** el de las salidas a Internet de los organismos adheridos |

### 6.3 Análisis y captura de tráfico

* **Analizador de protocolos (*sniffer*):** **Wireshark** (gráfico) y **tcpdump** (línea de comandos) capturan los paquetes y los **descodifican** capa por capa. El formato de captura es **pcap/pcapng**.
* Para capturar el tráfico de **otros** equipos en una red conmutada hace falta:
  * **Puerto espejo** (*port mirroring*, **SPAN** en Cisco): el conmutador **copia** el tráfico de unos puertos o VLAN a otro puerto donde está el analizador.
  * **TAP** de red: dispositivo físico que copia el tráfico de un enlace.
* La interfaz del analizador debe estar en **modo promiscuo** (acepta todas las tramas, no solo las dirigidas a ella).

```bash
tcpdump -i eth0 -nn host 10.0.0.5 and port 443 -w captura.pcap
# Filtros de visualización en Wireshark: ip.addr == 10.0.0.5 && tcp.port == 443 · dns · http.request
```

> [!WARNING]
> **Capturar tráfico puede afectar a datos personales y a la confidencialidad de las comunicaciones:** solo debe hacerse por personal autorizado, con una **finalidad legítima** (diagnóstico, seguridad), de forma proporcionada y conforme a la política de la organización y al RGPD.

### 6.4 Control del tráfico

| Técnica | Descripción |
|---|---|
| **Segmentación con VLAN** | Separar el tráfico por departamentos o funciones (usuarios, servidores, voz, gestión, invitados) para reducir los **dominios de difusión** y mejorar la **seguridad** (tema 10) |
| **Listas de control de acceso (ACL)** | Reglas en routers y conmutadores de capa 3 que **permiten o deniegan** tráfico por IP, puerto o protocolo |
| **Calidad de servicio (QoS)** | **Priorizar** el tráfico sensible (**voz** y vídeo) frente al menos crítico. Técnicas: **clasificación y marcado** (**DSCP** en IP, **802.1p**/CoS en Ethernet; la voz se marca **EF**, *Expedited Forwarding*), **colas** con prioridad, **conformado** (*shaping*) y **vigilancia** (*policing*) del tráfico |
| **Limitación de difusiones** (*storm control*) | Evitar las **tormentas de difusión** |
| **Seguridad de puerto** (*port security*) | Limitar las **MAC** permitidas en un puerto |
| **Spanning Tree (STP)** | Evitar **bucles** en la capa 2 (tema 10) |
| **Proxy y filtrado web** | Controlar el acceso a Internet, con caché y filtrado de contenidos |
| **Balanceo de carga** | Repartir el tráfico entre varios servidores o enlaces |

## 7. Resolución de problemas de red

**Método por capas (de abajo arriba):**

```mermaid
flowchart TB
    F["1. <b>Física</b>: ¿cable conectado? ¿luz de enlace? ¿puerto activo?"] --> E["2. <b>Enlace</b>: ¿VLAN correcta? ¿MAC aprendida? ¿puerto bloqueado por STP o port security?"]
    E --> R["3. <b>Red</b>: ¿IP, máscara y puerta de enlace correctas? ¿APIPA (169.254.x.x)? ping a la puerta de enlace, tracert"]
    R --> T["4. <b>Transporte</b>: ¿puerto abierto? ¿cortafuegos? (telnet/nc/Test-NetConnection al puerto)"]
    T --> A["7. <b>Aplicación</b>: ¿DNS resuelve? (nslookup/dig) ¿el servicio responde?"]
```

| Síntoma | Causa probable | Comprobación |
|---|---|---|
| IP **169.254.x.x** | El equipo **no recibe respuesta del DHCP** | `ipconfig /all`, servidor DHCP, *relay*, VLAN |
| Funciona `ping 8.8.8.8` pero **no** `ping www.ejemplo.es` | Problema de **DNS** | `nslookup`, servidores DNS configurados |
| Se llega a los equipos de la subred pero **no fuera** | **Puerta de enlace** incorrecta o caída | `ipconfig`, `ping` a la puerta de enlace, `tracert` |
| Conflicto de IP | Dos equipos con la **misma IP** | `arp -a`, reservas DHCP |
| Red muy lenta y luces del conmutador parpadeando sin parar | **Bucle** / tormenta de difusión | STP, *storm control* |
| Cortes en la voz sobre IP | ***Jitter***, pérdidas, falta de QoS | Monitorización, QoS |

**Herramientas:** `ping`, `tracert`/`traceroute`, **`pathping`** (Windows: ruta + pérdidas por salto), `mtr`, `ipconfig`/`ip`, `arp -a`, `nslookup`/`dig`, `netstat`/`ss`, `nmap` (escaneo de puertos, solo con autorización), Wireshark, **comprobadores de cable** y **reflectómetros (OTDR)** para la fibra.

## 8. Resumen para repasar

* **FCAPS:** Fallos, Configuración, Contabilidad, Prestaciones, Seguridad.
* **SNMP (UDP 161 consultas; 162 *traps*)**: gestor, agente, **MIB**, **OID**. Get, GetNext, GetBulk, **Set**, **Trap** (sin confirmación), Inform. **v1/v2c = comunidades en claro**; **v3 = autenticación y cifrado (authPriv)**. RMON.
* **DHCP (UDP 67/68): DORA** (Discover, Offer, Request, Ack). Ámbito, exclusiones, **reservas** (IP-MAC), concesión. **Relay** (`ip helper-address`). **169.254.x.x = APIPA = falla el DHCP.** **DHCP snooping**.
* **NTP (UDP 123)**: esencial para **Kerberos** y los registros. Estratos.
* **AAA. RADIUS (UDP 1812/1813)**: acceso a la red, cifra solo la contraseña. **TACACS+ (TCP 49)**: administración de dispositivos, cifra todo, separa las tres A.
* **802.1X:** suplicante, autenticador, servidor RADIUS; **EAP-TLS** (certificados, el más seguro). **NAC** = autenticación + **postura** → VLAN.
* **Dispositivos:** inventario, **copias de configuración**, firmware, **SSH/HTTPS/SNMPv3** (nunca Telnet), TACACS+, red de gestión separada, NTP, syslog. LLDP/CDP.
* **Disponibilidad = MTBF / (MTBF + MTTR).** 99,9 % ≈ 8,76 h/año; 99,99 % ≈ 52,6 min. **Serie** multiplica (empeora); **paralelo** 1 − ∏(1−D) (mejora).
* **Syslog 514**, gravedad **0 (emergencia) a 7 (depuración)**. **NetFlow/IPFIX** = flujos. Nagios, **Zabbix**, PRTG, Grafana. **SAT-SARA / SAT-INET** del CCN-CERT.
* **Wireshark/tcpdump**; **SPAN/puerto espejo**, TAP, modo promiscuo.
* **QoS**: clasificar y marcar (**DSCP**, voz = **EF**), colas, *shaping*/*policing*. VLAN, ACL, *storm control*, *port security*.

## 🧪 Test de autoevaluación

**1.** ¿Qué área del modelo FCAPS se ocupa de medir el uso de los recursos de red por cada usuario o departamento?
- a) Fallos
- b) Configuración
- c) Contabilidad
- d) Prestaciones

<details><summary>Solución</summary>

**Correcta: c)** La gestión de contabilidad (accounting) mide el consumo de recursos para imputar costes.

</details>

**2.** ¿Qué puertos utiliza SNMP?
- a) TCP 161 y 162
- b) UDP 161 para las consultas y UDP 162 para las traps
- c) UDP 514
- d) TCP 49

<details><summary>Solución</summary>

**Correcta: b)** El agente escucha consultas en UDP 161 y el gestor recibe traps en UDP 162. UDP 514 es syslog y TCP 49 es TACACS+.

</details>

**3.** ¿Qué operación SNMP envía un agente al gestor de forma espontánea, sin confirmación, cuando ocurre un evento?
- a) GetRequest
- b) SetRequest
- c) Trap
- d) GetBulk

<details><summary>Solución</summary>

**Correcta: c)** El Trap es una notificación no solicitada. InformRequest es similar, pero con confirmación.

</details>

**4.** ¿Qué versión de SNMP incorpora autenticación y cifrado de los mensajes?
- a) SNMPv1
- b) SNMPv2c
- c) SNMPv3
- d) Ninguna

<details><summary>Solución</summary>

**Correcta: c)** SNMPv3 incorpora el modelo de seguridad basado en usuarios (USM). v1 y v2c usan comunidades en texto claro.

</details>

**5.** ¿Cuál es el orden de los mensajes en la asignación de una dirección por DHCP?
- a) Request, Offer, Discover, Ack
- b) Discover, Offer, Request, Ack
- c) Offer, Discover, Ack, Request
- d) Discover, Request, Offer, Ack

<details><summary>Solución</summary>

**Correcta: b)** DORA: Discover, Offer, Request y Ack.

</details>

**6.** Un equipo Windows muestra la dirección 169.254.12.7. ¿Qué indica?
- a) Que tiene una IP pública
- b) Que no ha recibido respuesta de ningún servidor DHCP y se ha autoasignado una dirección APIPA
- c) Que está en la VLAN de gestión
- d) Que tiene configurada una IP estática correcta

<details><summary>Solución</summary>

**Correcta: b)** El rango 169.254.0.0/16 (APIPA) se autoasigna cuando no hay respuesta del DHCP.

</details>

**7.** ¿Qué función permite que un router reenvíe las peticiones DHCP de una subred a un servidor DHCP situado en otra subred?
- a) NAT
- b) DHCP relay (ip helper-address)
- c) Port mirroring
- d) DHCP snooping

<details><summary>Solución</summary>

**Correcta: b)** El agente de retransmisión (relay) reenvía las difusiones DHCP como unidifusión al servidor.

</details>

**8.** ¿Qué medida de los conmutadores protege frente a servidores DHCP no autorizados en la red?
- a) Spanning Tree
- b) DHCP snooping
- c) QoS
- d) LLDP

<details><summary>Solución</summary>

**Correcta: b)** DHCP snooping solo permite respuestas DHCP desde los puertos marcados como de confianza.

</details>

**9.** ¿Qué protocolo AAA, que usa TCP 49 y cifra todo el cuerpo del paquete, es el más adecuado para controlar qué comandos puede ejecutar cada administrador en los equipos de red?
- a) RADIUS
- b) TACACS+
- c) LDAP
- d) Kerberos

<details><summary>Solución</summary>

**Correcta: b)** TACACS+ separa autenticación, autorización y contabilidad y permite autorizar comando a comando.

</details>

**10.** En la arquitectura IEEE 802.1X, ¿qué papel desempeña el conmutador?
- a) Suplicante
- b) Autenticador
- c) Servidor de autenticación
- d) Autoridad de certificación

<details><summary>Solución</summary>

**Correcta: b)** El conmutador o punto de acceso es el autenticador, que intermedia entre el suplicante (el equipo) y el servidor RADIUS.

</details>

**11.** ¿Qué método EAP, basado en certificados en el cliente y en el servidor, se considera el más seguro para 802.1X?
- a) EAP-MD5
- b) PEAP
- c) EAP-TLS
- d) LEAP

<details><summary>Solución</summary>

**Correcta: c)** EAP-TLS realiza una autenticación mutua con certificados.

</details>

**12.** Un equipo tiene un MTBF de 4.995 horas y un MTTR de 5 horas. ¿Cuál es su disponibilidad?
- a) 99 %
- b) 99,5 %
- c) 99,9 %
- d) 99,99 %

<details><summary>Solución</summary>

**Correcta: c)** D = MTBF / (MTBF + MTTR) = 4.995 / 5.000 = 0,999 = 99,9 %.

</details>

**13.** Dos servidores con una disponibilidad del 99 % cada uno funcionan en paralelo (basta con que funcione uno). ¿Cuál es la disponibilidad del conjunto?
- a) 98,01 %
- b) 99 %
- c) 99,99 %
- d) 100 %

<details><summary>Solución</summary>

**Correcta: c)** D = 1 − (0,01 × 0,01) = 0,9999. Si estuvieran en serie, sería 0,99 × 0,99 = 98,01 %.

</details>

**14.** Una disponibilidad del 99,9 % anual equivale a una indisponibilidad máxima aproximada de:
- a) 52 minutos
- b) 8,76 horas
- c) 3,65 días
- d) 5 minutos

<details><summary>Solución</summary>

**Correcta: b)** El 0,1 % de las 8.760 horas de un año son 8,76 horas.

</details>

**15.** En syslog, ¿qué nivel de gravedad corresponde a «Emergencia»?
- a) 0
- b) 3
- c) 4
- d) 7

<details><summary>Solución</summary>

**Correcta: a)** Los niveles van de 0 (emergencia, el más grave) a 7 (depuración).

</details>

**16.** ¿Qué tecnología exporta estadísticas de los flujos de tráfico (origen, destino, puertos, volumen) sin capturar el contenido de los paquetes?
- a) SNMP Trap
- b) NetFlow / IPFIX
- c) SPAN
- d) DHCP

<details><summary>Solución</summary>

**Correcta: b)** NetFlow (Cisco) e IPFIX (estándar IETF) registran los flujos.

</details>

**17.** Para analizar con Wireshark el tráfico de un servidor conectado a un conmutador, ¿qué hay que configurar en el conmutador?
- a) Una VLAN nativa
- b) Un puerto espejo (SPAN o port mirroring) hacia el puerto del analizador
- c) Spanning Tree
- d) DHCP snooping

<details><summary>Solución</summary>

**Correcta: b)** En una red conmutada, cada puerto solo recibe su propio tráfico. El puerto espejo copia el tráfico deseado hacia el analizador.

</details>

**18.** ¿Qué valor DSCP se utiliza habitualmente para marcar el tráfico de voz sobre IP en la calidad de servicio?
- a) Best Effort (0)
- b) EF (Expedited Forwarding)
- c) CS1 (Scavenger)
- d) AF11

<details><summary>Solución</summary>

**Correcta: b)** La voz se marca como EF (DSCP 46) para darle la máxima prioridad y baja latencia.

</details>

**19.** ¿Por qué es crítico sincronizar la hora de todos los equipos con NTP en un dominio de Active Directory?
- a) Porque DHCP lo necesita para asignar direcciones
- b) Porque Kerberos rechaza la autenticación si la diferencia horaria supera unos pocos minutos, y porque permite correlacionar los registros
- c) Porque mejora el ancho de banda
- d) No es necesario

<details><summary>Solución</summary>

**Correcta: b)** Kerberos tolera por defecto unos 5 minutos de diferencia. Además, sin una hora común no se pueden correlacionar los eventos de distintos equipos.

</details>

**20.** ¿Cuál es el protocolo adecuado para administrar de forma remota un conmutador?
- a) Telnet
- b) SSH
- c) HTTP
- d) TFTP

<details><summary>Solución</summary>

**Correcta: b)** SSH cifra la sesión. Telnet y HTTP envían las credenciales en texto claro.

</details>
