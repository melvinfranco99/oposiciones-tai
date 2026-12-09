# Tema 9. Seguridad en redes: cortafuegos, IDS/IPS, VPN y redes privadas

> **Programa oficial (resumen):** Seguridad en redes. Control de accesos. Técnicas criptográficas y protocolos seguros. Mecanismos de firma digital. Cortafuegos. Sistemas de detección y prevención de intrusiones. Redes privadas virtuales (VPN). Redes de la Administración.

## Mapa del tema

```mermaid
mindmap
  root((Seguridad en redes))
    Arquitectura
      Defensa en profundidad
      Segmentación y DMZ
      Zero Trust
    Cortafuegos
      Filtrado de paquetes
      Con estado
      Proxy de aplicación
      NGFW
      Reglas
    Detección
      IDS e IPS
      Firmas y anomalías
      Honeypots
      SIEM y SOC
    Protocolos seguros
      IPsec
      TLS
      SSH
      WiFi segura
    VPN
      Sitio a sitio
      Acceso remoto
      IPsec SSL WireGuard
    Redes de la Administración
      Red SARA
      sTESTA
      Red 060
```

## 1. Arquitectura de red segura

### 1.1 Defensa en profundidad y segmentación

**Defensa en profundidad:** **varias capas** de protección independientes (perímetro, red interna, equipos, aplicaciones, datos, personas), de forma que si una falla, otra detenga el ataque.

**Segmentación:** dividir la red en **zonas** con distinto nivel de confianza y **controlar el tráfico entre ellas**. Limita el **movimiento lateral** de un atacante. Se hace con **VLAN**, **subredes**, **cortafuegos internos** y **microsegmentación** (reglas por cada carga de trabajo, típico de la virtualización y la nube).

### 1.2 La DMZ

La **DMZ** (*zona desmilitarizada*) es una **red intermedia** entre Internet y la red interna donde se colocan los **servidores que deben ser accesibles desde Internet** (web, correo, DNS público, proxy inverso). Si un servidor de la DMZ se ve comprometido, el atacante **todavía no está en la red interna**.

```mermaid
flowchart LR
    I(("Internet")) --> FW1["Cortafuegos<br/>exterior"]
    FW1 --> DMZ
    subgraph DMZ["<b>DMZ</b>"]
      W["Servidor web /<br/>proxy inverso"]
      M["Pasarela de correo"]
      D["DNS público"]
    end
    DMZ --> FW2["Cortafuegos<br/>interior"]
    FW2 --> LAN
    subgraph LAN["<b>Red interna</b>"]
      A["Servidores de<br/>aplicaciones y BD"]
      U["Puestos de usuario"]
    end
```

| Arquitectura | Descripción |
|---|---|
| **Cortafuegos de doble barrera** (dos cortafuegos) | La DMZ queda **entre** un cortafuegos exterior y otro interior. **Más segura**, sobre todo si son de **fabricantes distintos** (una vulnerabilidad de uno no afecta al otro) |
| **Cortafuegos de tres patas** (*three-legged*) | Un solo cortafuegos con **tres interfaces**: Internet, DMZ y red interna. Más barato; es un punto único de fallo |
| **Host bastión** | Equipo **muy bastionado** expuesto a Internet, preparado para resistir ataques |

**Reglas típicas de flujo:**

* Internet → DMZ: **solo** los servicios publicados (443 al proxy inverso, 25 a la pasarela de correo).
* DMZ → red interna: **solo** lo imprescindible (el proxy inverso al servidor de aplicaciones, en su puerto).
* **Internet → red interna: nunca directamente.**
* Red interna → Internet: a través del **proxy** de navegación y los servicios autorizados.

### 1.3 Confianza cero (*Zero Trust*)

El modelo clásico de **perímetro** («dentro es de confianza, fuera no») ya no basta: hay teletrabajo, nube, móviles y atacantes que entran por phishing. **Zero Trust** (NIST **SP 800-207**):

* **Nunca confiar, verificar siempre**, aunque la petición venga de la red interna.
* Cada acceso se **autentica y autoriza** según la **identidad**, el **estado del dispositivo** y el **contexto**.
* **Mínimo privilegio** y **microsegmentación**.
* **Suponer que ya hay una brecha** (*assume breach*) y **vigilar** continuamente.
* **ZTNA** (*Zero Trust Network Access*): sustituye a la VPN tradicional dando acceso **a aplicaciones concretas**, no a toda la red. **SASE** combina ZTNA, SD-WAN y seguridad en la nube.

## 2. Cortafuegos

Un **cortafuegos** (*firewall*) **controla el tráfico** entre redes de distinto nivel de confianza aplicando una **política** de reglas que **permiten o deniegan** las comunicaciones.

### 2.1 Tipos de cortafuegos

| Tipo | Capa OSI | Qué examina | Ventajas | Inconvenientes |
|---|---|---|---|---|
| **Filtrado de paquetes sin estado** (*stateless*) | **3-4** | **Cada paquete por separado**: IP de origen y destino, protocolo, puertos | Muy **rápido** y sencillo (las **ACL** de los routers) | **No sabe** si un paquete pertenece a una conexión legítima: hay que abrir reglas para el tráfico de vuelta |
| **Con inspección de estado** (*stateful*) | **3-4** | Además, el **estado de las conexiones** (tabla de estados): permite automáticamente las **respuestas** de conexiones iniciadas desde dentro | Más seguro y cómodo. **El estándar** | No entiende el contenido de las aplicaciones |
| **Pasarela de aplicación / proxy** | **7** | **Entiende el protocolo** de la aplicación (HTTP, FTP, SMTP): el cliente se conecta al **proxy**, que abre otra conexión con el destino | **Inspección profunda**, autenticación de usuarios, registro detallado | Más lento; un proxy por protocolo |
| **Cortafuegos de nueva generación (NGFW)** | **3-7** | Estado + **identificación de aplicaciones** (aunque usen el puerto 443), **usuarios**, **IPS integrado**, **inspección TLS**, filtrado de URL, antimalware, *sandboxing* | **Todo en uno**, control por aplicación y usuario | Coste; la inspección TLS tiene implicaciones de privacidad y rendimiento |
| **WAF** | **7** (HTTP) | Ataques a **aplicaciones web** (inyección, XSS) | Protección específica de la web | Solo HTTP |
| **Cortafuegos personal / de equipo** | | El tráfico de **un equipo** (Windows Defender Firewall, `iptables`/`nftables`/`firewalld` en Linux) | Protección en cada puesto y servidor | Gestión distribuida |

**UTM** (*Unified Threat Management*): equipo que reúne cortafuegos, antivirus, antispam, IPS, VPN y filtrado web (típico de organizaciones medianas).

### 2.2 Reglas de un cortafuegos

| # | Origen | Destino | Servicio | Acción | Comentario |
|---|---|---|---|---|---|
| 1 | Cualquiera | 203.0.113.10 (web en la DMZ) | TCP 443 | **Permitir** | Publicación de la sede |
| 2 | 203.0.113.10 | 10.0.20.5 (aplicaciones) | TCP 8443 | **Permitir** | Proxy inverso → backend |
| 3 | 10.0.0.0/16 (red interna) | Cualquiera | TCP 80, 443 vía proxy | **Permitir** | Navegación |
| 4 | Red de administración | Servidores | TCP 22 | **Permitir** | SSH |
| … | | | | | |
| **Última** | **Cualquiera** | **Cualquiera** | **Cualquiera** | **DENEGAR (y registrar)** | **Política por defecto** |

> [!IMPORTANT]
> **Principios clave:**
> * **Denegación por defecto** (lista blanca): **todo lo que no está expresamente permitido está prohibido**. Es más seguro que «permitido por defecto».
> * Las reglas se evalúan **en orden, de arriba abajo**, y se aplica la **primera que coincide**. Por eso las reglas **más específicas** van **antes** que las generales.
> * Filtrar también el tráfico **de salida** (*egress*), no solo el de entrada.
> * **Registrar** los intentos denegados y revisar las reglas periódicamente (eliminar las que ya no se usan).

**Ejemplo de orden incorrecto:** si la regla 1 es «permitir cualquier tráfico de la red 10.0.0.0/16» y la regla 2 es «denegar el tráfico de 10.0.5.0/24 al puerto 3389», la regla 2 **nunca se aplicará**, porque la 1 ya ha permitido ese tráfico. La regla específica debe ir **antes**.

```bash
# nftables / iptables (Linux): política por defecto DROP y permitir lo necesario
iptables -P INPUT DROP
iptables -A INPUT -m state --state ESTABLISHED,RELATED -j ACCEPT   # respuestas (con estado)
iptables -A INPUT -i lo -j ACCEPT                                   # loopback
iptables -A INPUT -p tcp --dport 22 -s 10.0.99.0/24 -j ACCEPT       # SSH solo desde gestión
iptables -A INPUT -p tcp --dport 443 -j ACCEPT                      # HTTPS
```

## 3. Detección y prevención de intrusiones

### 3.1 IDS e IPS

| | **IDS** (*Intrusion Detection System*) | **IPS** (*Intrusion Prevention System*) |
|---|---|---|
| Función | **Detecta** y **alerta** | **Detecta y bloquea** |
| Ubicación | **Fuera de línea** (pasivo): recibe una **copia** del tráfico (puerto espejo, TAP) | **En línea** (*inline*): el tráfico **pasa a través** de él |
| Efecto de un falso positivo | Una alerta innecesaria | **Bloquea tráfico legítimo** |
| Impacto en la red | Ninguno | Puede añadir latencia; si falla, puede cortar el tráfico (*fail-open* / *fail-closed*) |

| Por ubicación | Descripción |
|---|---|
| **NIDS / NIPS** (de red) | Analiza el **tráfico de un segmento** de red |
| **HIDS / HIPS** (de host) | Vigila **un equipo**: ficheros del sistema (**comprobación de integridad**), registros, procesos. Ejemplos: OSSEC, **Wazuh**, el EDR |

| Método de detección | Funcionamiento | Ventajas | Inconvenientes |
|---|---|---|---|
| **Por firmas** (*signatures*, por uso indebido) | Compara el tráfico con **patrones de ataques conocidos** (como un antivirus) | **Pocos falsos positivos**; fácil de entender | **No detecta ataques nuevos** (de día cero) hasta que hay firma |
| **Por anomalías** (comportamiento) | Aprende el **comportamiento normal** y alerta de las **desviaciones** (estadística, *machine learning*) | Puede detectar **ataques desconocidos** | **Más falsos positivos**; necesita un periodo de aprendizaje |
| **Por análisis de protocolo** (con estado) | Comprueba que el uso del protocolo sea conforme a su especificación | | |

**Herramientas:** **Snort**, **Suricata** (IDS/IPS de red libres), **Zeek** (análisis de tráfico), Wazuh/OSSEC (HIDS).

**Resultados de la detección:**

| | Hay ataque | No hay ataque |
|---|---|---|
| **Alerta** | **Verdadero positivo** ✅ | **Falso positivo** (alarma innecesaria) |
| **No alerta** | **Falso negativo** ❌ (**el más peligroso**: el ataque pasa inadvertido) | Verdadero negativo ✅ |

### 3.2 Otras herramientas

| Herramienta | Función |
|---|---|
| **Honeypot** (tarro de miel) | **Sistema señuelo**, sin uso legítimo, diseñado para **atraer** a los atacantes, detectar su presencia y **estudiar** sus técnicas. Cualquier acceso es sospechoso. Una red de honeypots es una ***honeynet*** |
| **SIEM** | **Recoge y correlaciona** eventos de muchas fuentes para detectar ataques |
| **SOC** (*Security Operations Center*) | **Equipo y centro** que vigila la seguridad **24 × 7**. En la AGE, el **Centro de Operaciones de Ciberseguridad (COCS)** de la Administración, junto con el CCN-CERT |
| **EDR / XDR** | Detección y respuesta en los **equipos** (y extendida a red, correo, nube) |
| **NAC** | Control de acceso a la red (tema 4) |
| **Escáneres de vulnerabilidades** | Nessus, OpenVAS/Greenbone, Qualys; **ANA** (CCN) |
| **Análisis de tráfico (NDR)** | Detección de anomalías en la red |
| **Sondas del SAT** (CCN-CERT) | **SAT-SARA** y **SAT-INET** |

## 4. Protocolos seguros

### 4.1 IPsec

**IPsec** es un conjunto de protocolos (IETF) que asegura las comunicaciones **en la capa de red (capa 3)**: protege **todo el tráfico IP**, sea cual sea la aplicación. Es la base de muchas **VPN**.

| Componente | Función |
|---|---|
| **AH** (*Authentication Header*, protocolo IP **51**) | **Autenticación e integridad** de todo el paquete (incluida la cabecera IP) y protección frente a la **repetición**. **NO cifra**. Incompatible con NAT |
| **ESP** (*Encapsulating Security Payload*, protocolo IP **50**) | **Confidencialidad (cifrado)** + autenticación e integridad de los datos + antirrepetición. **El más usado** |
| **IKE** (*Internet Key Exchange*; **IKEv2**) | **Negocia** los algoritmos y **acuerda las claves** (asociaciones de seguridad, **SA**). Usa **UDP 500** (y **4500** cuando hay NAT: **NAT-T**) |
| **SA** (asociación de seguridad) | Acuerdo **unidireccional** sobre algoritmos y claves entre dos extremos |

| Modo | Qué protege | Uso típico |
|---|---|---|
| **Transporte** | Solo la **carga útil** (los datos); se mantiene la **cabecera IP original** | Comunicación **extremo a extremo** entre dos equipos |
| **Túnel** | **Todo el paquete IP original**, que se encapsula dentro de un **nuevo paquete IP** con otra cabecera | **VPN entre redes (sitio a sitio)** entre dos pasarelas |

```mermaid
flowchart TB
    subgraph TR["Modo TRANSPORTE (ESP)"]
      t1["Cabecera IP original"] --- t2["Cab. ESP"] --- t3["🔒 TCP + datos"] --- t4["Cola + autenticación ESP"]
    end
    subgraph TU["Modo TÚNEL (ESP)"]
      u0["<b>NUEVA</b> cabecera IP<br/>(pasarela A → pasarela B)"] --- u1["Cab. ESP"] --- u2["🔒 Cabecera IP original + TCP + datos"] --- u3["Cola + autenticación ESP"]
    end
```

### 4.2 Otros protocolos seguros

| Protocolo inseguro | Alternativa segura |
|---|---|
| **Telnet** (23) | **SSH** (22) |
| **FTP** (20/21) | **SFTP** (22) o **FTPS** |
| **HTTP** (80) | **HTTPS** (443) |
| SMTP / POP3 / IMAP en claro | Con **STARTTLS** o **SMTPS (465)**, **POP3S (995)**, **IMAPS (993)** |
| **LDAP** (389) | **LDAPS** (636) o LDAP + StartTLS |
| **SNMPv1/v2c** | **SNMPv3** |
| DNS en claro | **DNSSEC** (autenticidad), **DoH/DoT** (cifrado) |
| WEP / WPA | **WPA2/WPA3** |

**SSH** (*Secure Shell*, v2): acceso remoto cifrado con **autenticación por contraseña o por clave pública** (más segura: la clave pública del usuario se pone en `~/.ssh/authorized_keys` del servidor), comprobación de la **huella del servidor** (`known_hosts`), **túneles** y reenvío de puertos, `scp`/`sftp`.

### 4.3 Seguridad de las redes inalámbricas

| Estándar | Cifrado | Estado |
|---|---|---|
| **WEP** | RC4 | **Roto**: se descifra en minutos. **No usar** |
| **WPA** | TKIP (RC4) | **Obsoleto** |
| **WPA2** (802.11i) | **AES-CCMP** | Aceptable. Vulnerable al ataque **KRACK** (corregido con parches) y a diccionario sobre la clave compartida |
| **WPA3** (2018) | AES (GCMP-256 en Enterprise) | **El recomendado**. **SAE** (*Simultaneous Authentication of Equals*) en lugar de PSK: resiste los ataques de diccionario sin conexión; **secreto hacia adelante**; **OWE** (cifrado en redes abiertas) |

| Modo | Autenticación | Uso |
|---|---|---|
| **Personal** (PSK / SAE) | **Una clave compartida** por todos | Hogares y pequeñas oficinas |
| **Enterprise** (802.1X) | **Credenciales individuales** mediante **RADIUS** (EAP-TLS, PEAP) | **Organizaciones**: cada usuario se autentica con lo suyo y se puede revocar individualmente |

**Otras medidas WiFi:** red de **invitados** aislada, desactivar **WPS** (vulnerable), detección de **puntos de acceso falsos** (*rogue AP*, *evil twin*) con **WIDS/WIPS**, ajustar la potencia, **802.11w** (protección de las tramas de gestión, obligatoria en WPA3). Ocultar el **SSID** o filtrar por **MAC** **no** son medidas de seguridad eficaces (se descubren y falsifican fácilmente).

## 5. Redes privadas virtuales (VPN)

Una **VPN** crea un **túnel cifrado** a través de una **red pública** (Internet) para conectar de forma segura **equipos o redes** como si estuvieran en la **misma red privada**. Proporciona **confidencialidad**, **integridad** y **autenticación** de los extremos.

```mermaid
flowchart LR
    subgraph S2S["VPN SITIO A SITIO"]
      O1["Red de la sede central"] --- G1["Pasarela VPN"] == "túnel cifrado<br/>por Internet" ==> G2["Pasarela VPN"] --- O2["Red de la delegación"]
    end
    subgraph RA["VPN DE ACCESO REMOTO"]
      T["💻 Teletrabajador<br/>(cliente VPN)"] == "túnel cifrado<br/>por Internet" ==> C["Concentrador VPN"] --- R["Red corporativa"]
    end
```

| Tipo | Descripción | Tecnología típica |
|---|---|---|
| **Sitio a sitio** (*site-to-site*, LAN a LAN) | Une **redes completas** (sedes) de forma **permanente** entre **pasarelas**; los usuarios no hacen nada | **IPsec en modo túnel** |
| **Acceso remoto** (*remote access*, cliente a sitio) | Un **usuario** (teletrabajador) se conecta a la red corporativa con un **cliente VPN** | **SSL/TLS VPN**, IPsec (IKEv2), WireGuard |
| **VPN de operador** | El operador separa el tráfico de cada cliente en su red | **MPLS** (L2VPN, L3VPN) |

**Tecnologías VPN:**

| Tecnología | Capa | Características |
|---|---|---|
| **IPsec** | **3** | Estándar, robusto, muy usado **entre sedes**; configuración compleja; problemas con NAT (se resuelve con **NAT-T**) |
| **SSL/TLS VPN** | 4-7 | Usa **TLS** (puerto **443**, que casi nunca está bloqueado): atraviesa cortafuegos y NAT fácilmente. Puede ser **sin cliente** (portal web) o con cliente. **OpenVPN** (libre), soluciones de los fabricantes (FortiClient, GlobalProtect, AnyConnect) |
| **WireGuard** | 3 | **Moderna**, **muy sencilla** (unas pocas miles de líneas de código), **rápida**, criptografía actual (ChaCha20, Curve25519); funciona sobre **UDP**. Integrada en el núcleo Linux |
| **L2TP/IPsec** | 2 | L2TP no cifra; se combina con IPsec |
| **PPTP** | 2 | **Inseguro**: **no usar** |

**Túnel dividido (*split tunneling*):** solo el tráfico **dirigido a la red corporativa** va por la VPN y el resto sale directamente a Internet. **Ahorra ancho de banda**, pero **reduce el control** de seguridad sobre la navegación del usuario. El **túnel completo** (*full tunnel*) envía **todo** por la VPN.

> [!TIP]
> **Buenas prácticas de VPN:** autenticación **multifactor** (o certificados), **mantener actualizadas** las pasarelas VPN (son objetivo prioritario de los atacantes y tienen vulnerabilidades críticas frecuentes), comprobar el **estado del equipo** que se conecta, **mínimo privilegio** (no dar acceso a toda la red), registrar las conexiones. El CCN publica guías de **teletrabajo seguro** y de configuración de VPN.

## 6. Redes de la Administración

### 6.1 Red SARA

La **Red SARA** (*Sistemas de Aplicaciones y Redes para las Administraciones*) es la **red privada** que **interconecta** a las Administraciones públicas españolas: los **ministerios** de la AGE, las **comunidades autónomas**, las **entidades locales** (a través de las CCAA o de las diputaciones), los órganos constitucionales y otras instituciones. La gestiona la **Secretaría General de Administración Digital (SGAD)**.

| Característica | Descripción |
|---|---|
| **Objetivo** | Permitir la **interoperabilidad** y el **intercambio seguro de información** entre Administraciones, y el acceso a los **servicios comunes** |
| **Seguridad** | Red **separada de Internet**, con **cifrado** de las comunicaciones, alta **disponibilidad** y vigilancia del **CCN-CERT** (**SAT-SARA**) |
| **Base legal** | **Ley 40/2015**, art. 155 (transmisiones de datos entre Administraciones) y el **ENI** (RD 4/2010), que establece que las Administraciones usarán preferentemente la Red SARA para comunicarse |
| **Servicios que se prestan a través de ella** | **Plataforma de Intermediación de Datos (PID)** (consultar datos de otras Administraciones para no pedírselos al ciudadano: identidad, residencia, estar al corriente con Hacienda y la Seguridad Social, títulos…), **SIR** (registro electrónico común), **@firma**, **Cl@ve**, **Notific@**, **DIR3**, servicios de verificación, **Nube SARA**, correo, etc. (tema 9 del Bloque I) |
| **Conexión europea** | A través de **sTESTA** |

```mermaid
flowchart TB
    EU["<b>sTESTA</b><br/>(red de las instituciones<br/>y Estados de la UE)"] --- SARA
    subgraph SARA["<b>RED SARA</b> (gestionada por la SGAD)"]
      CC["Centros de proceso<br/>y servicios comunes<br/>(PID, SIR, @firma, Cl@ve…)"]
    end
    SARA --- AGE["Ministerios y<br/>organismos de la AGE"]
    SARA --- CCAA["Comunidades<br/>autónomas"]
    CCAA --- EELL["Entidades locales<br/>(diputaciones, ayuntamientos)"]
    SARA --- OTROS["Órganos constitucionales,<br/>Justicia, universidades…"]
```

### 6.2 sTESTA

**sTESTA** (*Secure Trans European Services for Telematics between Administrations*) es la **red privada de la Unión Europea** que interconecta las redes de las **Administraciones de los Estados miembros** y las **instituciones europeas**, para el intercambio seguro de información (por ejemplo, Schengen, Europol, Eurodac, sistemas aduaneros). España se conecta a ella **a través de la Red SARA**. (Está evolucionando hacia **TESTA-ng** y el programa **EuroDomain**.)

### 6.3 Otros servicios y redes

* **Red 060** / punto de acceso general: históricamente, la red de oficinas y canales de atención al ciudadano de la AGE (hoy, el **Punto de Acceso General Electrónico, PAGe**, administracion.gob.es).
* **Redes ministeriales** y **red de comunicaciones de la AGE** (contratación centralizada de las comunicaciones).
* **RedIRIS** (red académica).
* **SIRDEE** (radio de las Fuerzas de Seguridad, tema 6).

## 7. Resumen para repasar

* **Defensa en profundidad**, **segmentación** (VLAN, subredes, microsegmentación). **DMZ** = servidores públicos entre Internet y la red interna. **Doble barrera** (dos cortafuegos, mejor de distinto fabricante) o **tres patas**. **Internet → red interna: nunca directo.**
* **Zero Trust** (NIST 800-207): nunca confiar, verificar siempre; ZTNA, SASE.
* **Cortafuegos:** **sin estado** (paquete a paquete, ACL), **con estado** (tabla de conexiones; el estándar), **proxy de aplicación** (capa 7), **NGFW** (aplicaciones, usuarios, IPS, inspección TLS), **WAF** (web), UTM.
* **Reglas: denegación por defecto; se evalúan en orden y gana la primera que coincide; lo específico antes que lo general;** filtrar también la salida; registrar.
* **IDS** (detecta y alerta, fuera de línea) / **IPS** (bloquea, en línea). **NIDS/HIDS.** **Firmas** (conocidos, pocos falsos positivos) / **anomalías** (desconocidos, más falsos positivos). **Falso negativo = el más peligroso.** Snort, Suricata. **Honeypot** = señuelo. SIEM, SOC.
* **IPsec (capa 3): AH (IP 51, integridad sin cifrado) / ESP (IP 50, cifrado + integridad). IKE (UDP 500/4500).** **Transporte** (solo datos, extremo a extremo) / **túnel** (todo el paquete, entre pasarelas).
* Seguros: **SSH, SFTP, HTTPS, LDAPS, SNMPv3, IMAPS…**
* **WiFi: WEP y WPA rotos; WPA2 (AES-CCMP); WPA3 (SAE).** **Enterprise = 802.1X + RADIUS.** Ocultar el SSID o filtrar MAC no son seguridad. Desactivar WPS.
* **VPN:** **sitio a sitio** (IPsec túnel, entre pasarelas) / **acceso remoto** (SSL/TLS VPN, IPsec, WireGuard). **PPTP inseguro.** *Split tunneling* (ahorra, pero reduce el control). MFA y parches en las pasarelas.
* **Red SARA** (SGAD): interconecta AGE, CCAA y EELL; Ley 40/2015 art. 155 y ENI; PID, SIR, @firma, Cl@ve; vigilada por SAT-SARA. **sTESTA** = red de la UE (a través de SARA).

## 🧪 Test de autoevaluación

**1.** ¿Dónde deben ubicarse los servidores que tienen que ser accesibles desde Internet, como el servidor web público?
- a) En la red interna de usuarios
- b) En la DMZ
- c) En la misma VLAN que las bases de datos
- d) Fuera de cualquier cortafuegos

<details><summary>Solución</summary>

**Correcta: b)** La DMZ aísla los servicios expuestos de la red interna.

</details>

**2.** ¿Qué tipo de cortafuegos mantiene una tabla de las conexiones establecidas y permite automáticamente el tráfico de respuesta?
- a) Filtrado de paquetes sin estado
- b) Cortafuegos con inspección de estado (stateful)
- c) Proxy de aplicación
- d) Honeypot

<details><summary>Solución</summary>

**Correcta: b)** El cortafuegos con estado recuerda las conexiones y deja pasar las respuestas a las iniciadas desde dentro.

</details>

**3.** ¿Qué característica distingue a un cortafuegos de nueva generación (NGFW)?
- a) Solo filtra por dirección IP
- b) Identifica aplicaciones y usuarios e integra funciones como IPS e inspección TLS
- c) Funciona solo en la capa física
- d) No mantiene estado

<details><summary>Solución</summary>

**Correcta: b)** Los NGFW llegan hasta la capa de aplicación y combinan varias funciones de seguridad.

</details>

**4.** ¿Qué política por defecto es la más segura en un cortafuegos?
- a) Permitir todo salvo lo expresamente prohibido
- b) Denegar todo salvo lo expresamente permitido
- c) Permitir todo el tráfico de salida sin registro
- d) No tener política por defecto

<details><summary>Solución</summary>

**Correcta: b)** La denegación por defecto (lista blanca) solo deja pasar lo necesario.

</details>

**5.** En un cortafuegos que aplica la primera regla que coincide, la regla 1 permite todo el tráfico de la red 10.0.0.0/16 y la regla 2 deniega el tráfico de 10.0.5.0/24 al puerto 3389. ¿Qué ocurre con el tráfico de 10.0.5.7 al puerto 3389?
- a) Se deniega por la regla 2
- b) Se permite por la regla 1, y la regla 2 nunca se aplica
- c) Se registra y se descarta
- d) Depende del protocolo

<details><summary>Solución</summary>

**Correcta: b)** La regla 1 coincide primero. La regla específica debería colocarse antes que la general.

</details>

**6.** ¿Cuál es la diferencia principal entre un IDS y un IPS?
- a) El IDS bloquea y el IPS solo alerta
- b) El IDS detecta y alerta; el IPS, situado en línea, además bloquea el tráfico malicioso
- c) No hay diferencia
- d) El IPS solo funciona en equipos individuales

<details><summary>Solución</summary>

**Correcta: b)** El IDS es pasivo y recibe una copia del tráfico. El IPS está en línea y puede bloquear.

</details>

**7.** ¿Qué inconveniente tiene la detección de intrusiones basada en firmas?
- a) Genera muchísimos falsos positivos
- b) No detecta ataques nuevos para los que todavía no existe firma
- c) Necesita un largo periodo de aprendizaje
- d) No puede usarse en redes

<details><summary>Solución</summary>

**Correcta: b)** Las firmas solo reconocen patrones conocidos. La detección por anomalías puede descubrir ataques nuevos, a costa de más falsos positivos.

</details>

**8.** Un ataque real que el IDS no detecta es un:
- a) Verdadero positivo
- b) Falso positivo
- c) Falso negativo
- d) Verdadero negativo

<details><summary>Solución</summary>

**Correcta: c)** El falso negativo es el error más peligroso, porque el ataque pasa inadvertido.

</details>

**9.** ¿Qué es un honeypot?
- a) Un cortafuegos de aplicación
- b) Un sistema señuelo diseñado para atraer a los atacantes y estudiar sus técnicas
- c) Un tipo de VPN
- d) Una herramienta de copias de seguridad

<details><summary>Solución</summary>

**Correcta: b)** Como no tiene uso legítimo, cualquier interacción con él es sospechosa.

</details>

**10.** ¿Qué protocolo de IPsec proporciona cifrado de los datos?
- a) AH
- b) ESP
- c) IKE
- d) GRE

<details><summary>Solución</summary>

**Correcta: b)** ESP (protocolo IP 50) cifra y autentica. AH (protocolo 51) solo autentica y protege la integridad.

</details>

**11.** ¿Qué modo de IPsec encapsula el paquete IP original completo dentro de un nuevo paquete y se usa en las VPN entre sedes?
- a) Modo transporte
- b) Modo túnel
- c) Modo agresivo
- d) Modo principal

<details><summary>Solución</summary>

**Correcta: b)** El modo túnel protege todo el paquete original. El modo transporte protege solo la carga útil y mantiene la cabecera original.

</details>

**12.** ¿Qué protocolo negocia las asociaciones de seguridad y las claves en IPsec?
- a) IKE
- b) SSH
- c) TLS
- d) RADIUS

<details><summary>Solución</summary>

**Correcta: a)** IKE (IKEv2) usa UDP 500, y UDP 4500 cuando hay NAT.

</details>

**13.** ¿Qué estándar de seguridad WiFi utiliza SAE para proteger frente a los ataques de diccionario sin conexión?
- a) WEP
- b) WPA
- c) WPA2-Personal
- d) WPA3

<details><summary>Solución</summary>

**Correcta: d)** WPA3 sustituye la clave precompartida (PSK) por SAE.

</details>

**14.** En una organización, ¿qué modo de autenticación WiFi permite que cada usuario se autentique con sus propias credenciales a través de un servidor RADIUS?
- a) WPA2-Personal
- b) WPA2/WPA3-Enterprise (802.1X)
- c) WEP
- d) Red abierta con filtrado MAC

<details><summary>Solución</summary>

**Correcta: b)** El modo Enterprise usa 802.1X con RADIUS y credenciales individuales.

</details>

**15.** ¿Cuál de las siguientes medidas NO es una protección eficaz para una red WiFi?
- a) WPA3
- b) Autenticación 802.1X
- c) Ocultar el SSID
- d) Desactivar WPS

<details><summary>Solución</summary>

**Correcta: c)** El SSID oculto se descubre fácilmente analizando el tráfico. Ocurre lo mismo con el filtrado MAC.

</details>

**16.** ¿Qué tipo de VPN se utiliza para conectar de forma permanente la red de una delegación con la de la sede central?
- a) VPN de acceso remoto
- b) VPN sitio a sitio
- c) VPN sin cliente
- d) Proxy inverso

<details><summary>Solución</summary>

**Correcta: b)** La VPN sitio a sitio une redes completas mediante pasarelas, normalmente con IPsec en modo túnel.

</details>

**17.** ¿Qué ventaja tienen las VPN SSL/TLS frente a IPsec para el acceso remoto?
- a) Son más inseguras
- b) Usan el puerto 443, por lo que atraviesan fácilmente cortafuegos y NAT
- c) No necesitan autenticación
- d) Funcionan en la capa física

<details><summary>Solución</summary>

**Correcta: b)** Como usan TLS por el 443, casi nunca están bloqueadas, y pueden funcionar incluso sin cliente desde el navegador.

</details>

**18.** ¿Qué protocolo VPN se considera inseguro y no debe utilizarse?
- a) WireGuard
- b) IPsec con IKEv2
- c) PPTP
- d) OpenVPN

<details><summary>Solución</summary>

**Correcta: c)** PPTP tiene vulnerabilidades criptográficas conocidas.

</details>

**19.** ¿Qué inconveniente de seguridad tiene el túnel dividido (split tunneling) en una VPN de acceso remoto?
- a) Consume más ancho de banda de la VPN
- b) El tráfico a Internet del usuario no pasa por los controles de seguridad corporativos
- c) Impide acceder a la red corporativa
- d) Obliga a usar PPTP

<details><summary>Solución</summary>

**Correcta: b)** Ahorra ancho de banda, pero la navegación del usuario escapa a los controles corporativos.

</details>

**20.** ¿Qué es la Red SARA?
- a) La red académica española
- b) La red privada que interconecta las Administraciones públicas españolas y da acceso a los servicios comunes
- c) La red de radio de las Fuerzas de Seguridad
- d) Un servicio de correo electrónico

<details><summary>Solución</summary>

**Correcta: b)** La Red SARA, gestionada por la SGAD, conecta la AGE, las CCAA y las entidades locales. La red académica es RedIRIS y la de radio, SIRDEE.

</details>

**21.** ¿Cómo se conectan las Administraciones españolas con la red de las instituciones y Estados de la Unión Europea?
- a) A través de Internet sin cifrar
- b) A través de la Red SARA, que se conecta con sTESTA
- c) Mediante RedIRIS
- d) No existe tal red

<details><summary>Solución</summary>

**Correcta: b)** sTESTA es la red privada europea, y España accede a ella a través de la Red SARA.

</details>

**22.** ¿Qué servicio de la Red SARA permite a una Administración consultar datos de un ciudadano que ya obran en poder de otra, para no pedírselos?
- a) SIR
- b) Plataforma de Intermediación de Datos (PID)
- c) DIR3
- d) Notific@

<details><summary>Solución</summary>

**Correcta: b)** La PID permite consultar, por ejemplo, la identidad, la residencia o el estar al corriente con Hacienda. El SIR es el registro, DIR3 el directorio de unidades y Notific@ el servicio de notificaciones.

</details>
