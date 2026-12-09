# Supuesto 3 (Bloques II + IV). Red y sistemas de una oficina ministerial

> **Cómo usar este supuesto:** este tipo de supuesto (sistemas y redes) siempre incluye **cálculo de subredes**, **comandos** y **servicios de red**. Ten papel a mano para las cuentas binarias. Las preguntas 21 a 25 son de reserva.

## Enunciado

Un ministerio va a trasladar su **Delegación Territorial** a un edificio nuevo de **tres plantas**. Trabajan en ella **150 empleados**. Te encargan diseñar y poner en marcha la red y los sistemas.

**Necesidades**

* **Planta baja:** registro y atención al público: **25 puestos**, **6 impresoras** y una **red WiFi de invitados** para los ciudadanos que esperan.
* **Planta 1:** gestión: **90 puestos** y **teléfonos IP** (uno por puesto).
* **Planta 2:** dirección y sala de reuniones: **30 puestos**, una **sala de equipos** con **4 servidores** (controlador de dominio, servidor de ficheros, servidor de impresión y servidor de aplicaciones Linux) y el **armario principal**.
* Se dispone del bloque **10.40.0.0/22**, asignado por los servicios centrales para toda la Delegación.

**Diseño propuesto**

* **VLAN:** 10 Usuarios, 20 Voz, 30 Impresoras, 40 WiFi invitados, 50 Servidores, 99 Gestión.
* **Conmutadores de acceso** en cada planta con **PoE**, conectados por **fibra** a un **conmutador de capa 3** en el armario principal, que encamina entre VLAN.
* **Cableado:** **Cat 6A** en horizontal y fibra multimodo en vertical.
* **Servicios:** DHCP, DNS, **Active Directory** (dominio `deleg.ministerio.local`), directivas de grupo (GPO), servidor de ficheros con **cuotas**, copias de seguridad.
* **Comunicaciones con los servicios centrales y con la Red SARA:** a través de una **VPN** sobre la conexión de fibra contratada.
* **Servidor de ficheros:** 6 discos de **4 TB** en **RAID 6**.
* El servidor Linux tiene **Ubuntu Server** y ejecuta una aplicación web con **Nginx**.

## Preguntas

**1.** ¿Cuántas direcciones IP tiene en total el bloque 10.40.0.0/22?
- a) 256
- b) 512
- c) 1.024
- d) 4.096

<details><summary>Solución</summary>

**Correcta: c)** Quedan 32 − 22 = 10 bits de host: 2¹⁰ = 1.024 direcciones (1.022 utilizables si fuera una sola subred).

</details>

**2.** ¿Cuál es el rango de direcciones del bloque 10.40.0.0/22?
- a) 10.40.0.0 – 10.40.0.255
- b) 10.40.0.0 – 10.40.3.255
- c) 10.40.0.0 – 10.40.7.255
- d) 10.40.0.0 – 10.40.255.255

<details><summary>Solución</summary>

**Correcta: b)** /22 da un bloque de 4 en el tercer octeto: de 10.40.0.0 a 10.40.3.255.

</details>

**3.** La VLAN 10 (Usuarios) debe dar servicio a los 145 puestos de las tres plantas (25 + 90 + 30). ¿Cuál es el prefijo más ajustado?
- a) /25
- b) /24
- c) /23
- d) /26

<details><summary>Solución</summary>

**Correcta: b)** /25 da solo 126 hosts. /24 da 254, suficientes para 145 puestos más la puerta de enlace y crecimiento.

</details>

**4.** La VLAN 50 (Servidores) tiene 4 servidores más la puerta de enlace. Si se quiere la subred más pequeña posible, ¿qué prefijo se usa?
- a) /30
- b) /29
- c) /28
- d) /27

<details><summary>Solución</summary>

**Correcta: b)** /29 ofrece 6 hosts (5 necesarios). /30 solo ofrece 2. En la práctica se deja margen, pero la pregunta pide la más pequeña.

</details>

**5.** Se asigna a la VLAN 30 (Impresoras) la subred 10.40.2.64/27. ¿Cuál es su dirección de difusión?
- a) 10.40.2.95
- b) 10.40.2.127
- c) 10.40.2.255
- d) 10.40.2.96

<details><summary>Solución</summary>

**Correcta: a)** /27 son bloques de 32: la subred va de .64 a .95, y la difusión es .95.

</details>

**6.** Un equipo de la VLAN Usuarios tiene la IP 10.40.1.37/24 y la puerta de enlace 10.40.0.1. No puede salir de su red. ¿Cuál es el problema?
- a) La máscara es demasiado grande
- b) La puerta de enlace no pertenece a la subred del equipo (10.40.1.0/24)
- c) La IP es de difusión
- d) No hay ningún problema

<details><summary>Solución</summary>

**Correcta: b)** La puerta de enlace debe estar en la misma subred que el equipo. Por ejemplo, 10.40.1.1.

</details>

**7.** El conmutador de capa 3 encamina entre VLAN. ¿Qué se configura en él para cada VLAN?
- a) Una interfaz virtual (SVI) con la IP de la puerta de enlace de esa VLAN
- b) Un servidor DHCP distinto en cada puerto
- c) Un concentrador (hub)
- d) Un punto de acceso

<details><summary>Solución</summary>

**Correcta: a)** Cada SVI (por ejemplo, `interface vlan 10`) actúa como puerta de enlace de su VLAN.

</details>

**8.** Los puestos de la planta 1 tienen el teléfono IP y el ordenador en la misma toma (el ordenador se conecta al teléfono). ¿Cómo se configura habitualmente el puerto del conmutador?
- a) Como puerto de acceso de la VLAN 10 con una VLAN de voz 20; el teléfono etiqueta su tráfico de voz
- b) Como puerto troncal con todas las VLAN
- c) Sin VLAN
- d) Como puerto espejo

<details><summary>Solución</summary>

**Correcta: a)** La VLAN de voz permite separar el tráfico del teléfono (etiquetado, con prioridad 802.1p/DSCP) del tráfico del PC (sin etiquetar).

</details>

**9.** ¿Qué tecnología permite alimentar los teléfonos IP y los puntos de acceso WiFi desde el conmutador?
- a) STP
- b) PoE (IEEE 802.3af/at/bt)
- c) LACP
- d) VRRP

<details><summary>Solución</summary>

**Correcta: b)** Power over Ethernet suministra la corriente por el cable de datos.

</details>

**10.** ¿Qué debe impedir el cortafuegos o las ACL respecto a la VLAN 40 (WiFi de invitados)?
- a) Su acceso a Internet
- b) Su acceso a las VLAN internas (usuarios, servidores, gestión); solo debe salir a Internet
- c) Su acceso al servidor DHCP
- d) Nada

<details><summary>Solución</summary>

**Correcta: b)** La red de invitados debe estar aislada de la red corporativa.

</details>

**11.** Con el cableado horizontal Cat 6A, ¿qué velocidad máxima de Ethernet puede alcanzarse en los 100 m del canal?
- a) 100 Mbit/s
- b) 1 Gbit/s
- c) 10 Gbit/s
- d) 40 Gbit/s

<details><summary>Solución</summary>

**Correcta: c)** Cat 6A admite 10GBASE-T a 100 m.

</details>

**12.** Se conectan los conmutadores de planta al de capa 3 con **dos** fibras cada uno para tener redundancia. ¿Qué protocolo evita los bucles que esto crearía, si no se agregan los enlaces?
- a) RIP
- b) STP / RSTP
- c) DHCP
- d) SNMP

<details><summary>Solución</summary>

**Correcta: b)** El árbol de expansión bloquea los enlaces redundantes. La alternativa es agregarlos con LACP, de modo que funcionen como un único enlace lógico.

</details>

**13.** ¿Qué secuencia sigue un puesto para obtener su dirección IP por DHCP?
- a) Request, Offer, Discover, Ack
- b) Discover, Offer, Request, Ack
- c) Offer, Discover, Ack, Request
- d) Discover, Request, Offer, Ack

<details><summary>Solución</summary>

**Correcta: b)** El proceso DORA: Discover, Offer, Request, Acknowledge.

</details>

**14.** El servidor DHCP está en la VLAN 50, pero los puestos de la VLAN 10 envían el DHCP Discover por difusión. ¿Qué hay que configurar en el conmutador de capa 3?
- a) Un agente de retransmisión DHCP (DHCP relay o `ip helper-address`)
- b) Una VLAN nativa
- c) Un honeypot
- d) NAT

<details><summary>Solución</summary>

**Correcta: a)** Las difusiones no atraviesan el router. El agente de retransmisión reenvía las peticiones DHCP al servidor como unidifusión.

</details>

**15.** ¿Qué registro DNS necesitan los equipos para localizar los controladores de dominio de Active Directory?
- a) MX
- b) SRV (por ejemplo, `_ldap._tcp.deleg.ministerio.local`)
- c) PTR
- d) CNAME

<details><summary>Solución</summary>

**Correcta: b)** Active Directory publica registros SRV para que los clientes encuentren los servicios LDAP y Kerberos.

</details>

**16.** Se quiere que todos los equipos de la planta baja bloqueen la pantalla tras 5 minutos de inactividad. ¿Qué mecanismo de Active Directory se usa?
- a) Una directiva de grupo (GPO) vinculada a la unidad organizativa de esos equipos
- b) Un registro DNS
- c) Un script en cada equipo, aplicado a mano
- d) Una VLAN

<details><summary>Solución</summary>

**Correcta: a)** Las GPO aplican la configuración de forma centralizada a las unidades organizativas.

</details>

**17.** ¿Qué capacidad útil tiene el servidor de ficheros con 6 discos de 4 TB en RAID 6?
- a) 24 TB
- b) 20 TB
- c) 16 TB
- d) 12 TB

<details><summary>Solución</summary>

**Correcta: c)** RAID 6 dedica el equivalente a 2 discos a la paridad: (6 − 2) × 4 = 16 TB.

</details>

**18.** ¿Cuántos discos pueden fallar a la vez en ese RAID 6 sin perder datos?
- a) Ninguno
- b) 1
- c) 2
- d) 3

<details><summary>Solución</summary>

**Correcta: c)** La doble paridad de RAID 6 tolera el fallo simultáneo de dos discos. RAID 5 solo tolera uno.

</details>

**19.** En el servidor Ubuntu, ¿qué orden muestra si el servicio Nginx está en ejecución?
- a) `systemctl status nginx`
- b) `ps -nginx`
- c) `chmod nginx`
- d) `service --all nginx stop`

<details><summary>Solución</summary>

**Correcta: a)** systemd gestiona los servicios con `systemctl` (start, stop, restart, enable, status).

</details>

**20.** En el servidor Linux, ¿qué orden comprueba qué procesos están escuchando en los puertos TCP?
- a) `ss -tlnp` (o `netstat -tlnp`)
- b) `ls -l`
- c) `df -h`
- d) `top -port`

<details><summary>Solución</summary>

**Correcta: a)** `ss` muestra los sockets: -t TCP, -l en escucha, -n numérico, -p proceso.

</details>

**21.** (Reserva) Para conectar la Delegación con los servicios centrales a través de Internet de forma permanente y cifrada, ¿qué solución es la más adecuada?
- a) Una VPN sitio a sitio con IPsec en modo túnel
- b) Telnet
- c) Una VPN de acceso remoto para cada empleado
- d) FTP

<details><summary>Solución</summary>

**Correcta: a)** La VPN sitio a sitio une las dos redes entre pasarelas, de forma transparente para los usuarios.

</details>

**22.** (Reserva) Se quiere que la carpeta de cada usuario en el servidor de ficheros no supere los 5 GB. ¿Qué funcionalidad se usa?
- a) Cuotas de disco
- b) RAID 0
- c) Desfragmentación
- d) DFS

<details><summary>Solución</summary>

**Correcta: a)** Las cuotas limitan el espacio por usuario o por carpeta (en Windows, con el Administrador de recursos del servidor de archivos).

</details>

**23.** (Reserva) Un usuario dice que no puede navegar. Hace `ping 8.8.8.8` y responde, pero `ping www.boe.es` dice que no encuentra el host. ¿Dónde está el problema más probable?
- a) En el cable de red
- b) En la resolución de nombres (DNS)
- c) En la tarjeta de red
- d) En la VLAN

<details><summary>Solución</summary>

**Correcta: b)** Hay conectividad IP con el exterior, pero no se resuelven los nombres. Hay que revisar la configuración DNS (`nslookup`, `ipconfig /all`).

</details>

**24.** (Reserva) ¿Qué estrategia de copias sigue la regla 3-2-1?
- a) 3 copias, en 2 soportes distintos, 1 fuera de las instalaciones
- b) 3 discos en RAID, 2 servidores, 1 cinta
- c) 3 copias diarias, 2 semanales, 1 mensual
- d) 3 administradores, 2 contraseñas, 1 servidor

<details><summary>Solución</summary>

**Correcta: a)** Hoy se amplía a 3-2-1-1-0: una copia inmutable o desconectada y cero errores en la verificación de la restauración.

</details>

**25.** (Reserva) ¿Qué protocolo y versión deben usarse para monitorizar los conmutadores de forma segura, con autenticación y cifrado?
- a) SNMPv1
- b) SNMPv2c
- c) SNMPv3
- d) Telnet

<details><summary>Solución</summary>

**Correcta: c)** SNMPv3 añade autenticación y cifrado. Las versiones v1 y v2c usan comunidades en claro.

</details>

## Claves para resolverlo

* **Subnetting:** escribe la tabla de prefijos (/24 → 254, /25 → 126, /26 → 62, /27 → 30, /28 → 14, /29 → 6, /30 → 2) **en cuanto empiece el examen**. Para un número de equipos, busca el menor 2ʰ − 2 que lo cubra. La **puerta de enlace** siempre está en la misma subred que el equipo.
* **VLAN:** cada VLAN es una subred; **capa 3 (SVI)** para comunicarlas; **DHCP relay**; VLAN de **voz** con PoE; **invitados aislados**.
* **Redundancia:** **STP/RSTP** o **LACP**.
* **RAID:** RAID 1 → n/2; RAID 5 → n − 1 (tolera 1); **RAID 6 → n − 2 (tolera 2)**; RAID 10 → n/2.
* **Diagnóstico:** ¿responde una IP pero no un nombre? → **DNS**. `systemctl status`, `ss -tlnp`, `ipconfig /all`, `nslookup`.
* **AD:** registros **SRV**, **GPO** sobre unidades organizativas.
