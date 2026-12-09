# Tema 5. Seguridad de los sistemas de información

> **Programa oficial (resumen):** Conceptos de seguridad de los sistemas de información. Seguridad física. Seguridad lógica. Amenazas y vulnerabilidades. Infraestructura física de un CPD: acondicionamiento y equipamiento. Sistemas de gestión de incidencias. Control remoto de puestos de usuario.

## Mapa del tema

```mermaid
mindmap
  root((Seguridad SI))
    Conceptos
      Dimensiones CIA y más
      Activo amenaza vulnerabilidad riesgo
      Análisis de riesgos MAGERIT
      Normas ISO 27000 y ENS
    Criptografía
      Simétrica
      Asimétrica
      Hash
      Firma y PKI
    Amenazas
      Malware
      Ingeniería social
      Ataques de red
    Seguridad física
      CPD
      Tier
      Energía y clima
      Incendios
    Seguridad lógica
      Identificación y autenticación
      Control de acceso
      Registro
    Incidentes
      Gestión
      CCN-CERT INCIBE-CERT
      LUCIA
    Control remoto
      RDP VNC SSH
```

## 1. Conceptos básicos

### 1.1 Dimensiones de la seguridad

| Dimensión | Significado | Amenaza típica | Medida típica |
|---|---|---|---|
| **Confidencialidad (C)** | Solo acceden a la información **quienes están autorizados** | Robo de datos, escucha | **Cifrado**, control de acceso |
| **Integridad (I)** | La información **no se altera** sin autorización (es exacta y completa) | Manipulación | **Funciones *hash***, **firma**, control de cambios |
| **Disponibilidad (D)** | La información y los servicios **están accesibles** cuando se necesitan | Denegación de servicio, ransomware, avería | **Redundancia**, **copias**, continuidad |
| **Autenticidad (A)** | La entidad es **quien dice ser** (y el origen de los datos es el declarado) | Suplantación | Autenticación, **firma** |
| **Trazabilidad (T)** | Se puede saber **quién hizo qué y cuándo** | Repudio | **Registros**, sellado de tiempo |

> [!IMPORTANT]
> El triángulo clásico es **CIA** (*Confidentiality, Integrity, Availability*). El **ENS** (RD 311/2022) usa **cinco dimensiones**: **[C] confidencialidad, [I] integridad, [D] disponibilidad, [A] autenticidad y [T] trazabilidad**. El **no repudio** (no poder negar haber enviado o recibido algo) se consigue con la **firma electrónica** y la trazabilidad.

### 1.2 Activos, amenazas, vulnerabilidades y riesgo

| Concepto | Definición | Ejemplo |
|---|---|---|
| **Activo** | Cualquier cosa **con valor** para la organización | Base de datos de expedientes, servidor, personal, reputación |
| **Amenaza** | Causa **potencial** de un incidente que puede dañar un activo | Un atacante, un incendio, un error humano |
| **Vulnerabilidad** | **Debilidad** de un activo que una amenaza puede **aprovechar** | Software sin parchear, contraseña débil |
| **Impacto** | **Daño** que produce la materialización de una amenaza | Pérdida de datos, multa, parada del servicio |
| **Probabilidad (frecuencia)** | Posibilidad de que la amenaza se materialice | |
| **Riesgo** | Estimación del daño posible: **Riesgo = Probabilidad × Impacto** | |
| **Salvaguarda (control, contramedida)** | Medida que **reduce el riesgo** | Parche, cortafuegos, copia de seguridad |
| **Riesgo residual** | El riesgo que **queda** tras aplicar las salvaguardas; debe ser **aceptado** por la dirección | |

**Tratamiento del riesgo:**

| Opción | Qué se hace | Ejemplo |
|---|---|---|
| **Mitigar (reducir)** | Aplicar salvaguardas | Instalar un antimalware |
| **Transferir (compartir)** | Pasar el riesgo a un tercero | Contratar un **seguro** o externalizar |
| **Evitar (eliminar)** | Dejar de realizar la actividad que causa el riesgo | Retirar un servicio inseguro |
| **Aceptar (asumir)** | Asumir el riesgo conscientemente (si es bajo o el control es demasiado caro) | |

### 1.3 Análisis de riesgos: MAGERIT y PILAR

**MAGERIT** (versión 3, 2012) es la **metodología de análisis y gestión de riesgos** de los sistemas de información elaborada por el antiguo **Consejo Superior de Administración Electrónica**. Se estructura en tres libros (**Método**, **Catálogo de elementos** y **Guía de técnicas**). La herramienta que la implementa es **PILAR** (del **CCN**), con versiones simplificadas como **µPILAR**.

```mermaid
flowchart LR
    A["1. Identificar y valorar<br/>los <b>activos</b><br/>(y sus dependencias)"] --> B["2. Identificar las<br/><b>amenazas</b><br/>(frecuencia y degradación)"] --> C["3. Calcular el<br/><b>impacto</b> y el <b>riesgo</b><br/>potencial"] --> D["4. Determinar las<br/><b>salvaguardas</b><br/>y su eficacia"] --> E["5. Estimar el impacto y el<br/>riesgo <b>residual</b>"]
```

**Categorías de amenazas de MAGERIT:** **[N] desastres naturales**, **[I] de origen industrial** (incendio, corte eléctrico), **[E] errores y fallos no intencionados**, **[A] ataques intencionados**.

### 1.4 Normas y marcos

| Norma | Contenido |
|---|---|
| **ISO/IEC 27001** (versión **2022**) | **Requisitos** de un **Sistema de Gestión de la Seguridad de la Información (SGSI)**. **Es certificable.** Ciclo de mejora continua **PDCA** (*Plan-Do-Check-Act*) y Anexo A con **93 controles** en **4 temas** (organizativos, de personas, físicos y tecnológicos) |
| **ISO/IEC 27002** (2022) | **Guía de buenas prácticas**: desarrolla los controles. **No es certificable** |
| ISO/IEC 27005 | Gestión de riesgos de seguridad de la información |
| ISO/IEC 27701 | Extensión para la **privacidad** |
| ISO 22301 | **Continuidad de negocio** |
| **ENS** (RD 311/2022) | **Obligatorio** para el sector público español: principios, requisitos mínimos, **categorización** de los sistemas (**BÁSICA, MEDIA, ALTA**) y **medidas** del Anexo II (marco organizativo **org**, operacional **op** y medidas de protección **mp**). Ver el tema 8 del Bloque I |
| **NIS2** (Directiva (UE) 2022/2555) | Ciberseguridad de **entidades esenciales e importantes** (incluidas Administraciones). En España se transpone mediante la **Ley de Coordinación y Gobernanza de la Ciberseguridad** (en tramitación; ⚠️ comprueba su estado) |
| **NIST CSF 2.0** (2024) | Marco de ciberseguridad con 6 funciones: **Gobernar, Identificar, Proteger, Detectar, Responder, Recuperar** |

## 2. Criptografía

### 2.1 Cifrado simétrico

**La misma clave** cifra y descifra. Es **rápido**, pero hay que **compartir la clave secreta** de forma segura (**problema de la distribución de claves**), y con *n* usuarios hacen falta **n(n−1)/2** claves.

| Algoritmo | Tipo | Clave | Estado |
|---|---|---|---|
| DES | Bloque de 64 bits | **56 bits** | **Inseguro** (roto por fuerza bruta en 1998) |
| 3DES | Bloque, DES tres veces | 112/168 bits | **Obsoleto** (retirado) |
| **AES** (Rijndael) | **Bloque de 128 bits** | **128, 192 o 256 bits** | **Estándar actual** (NIST, 2001) |
| **ChaCha20** | **Flujo** | 256 bits | Seguro; usado en TLS 1.3 y móviles |
| RC4 | Flujo | Variable | **Inseguro** (prohibido en TLS) |

**Modos de operación** del cifrado en bloque: **ECB** (inseguro: bloques iguales dan cifrados iguales), CBC, CTR y **GCM** (cifrado **autenticado**: confidencialidad + integridad; el recomendado).

### 2.2 Cifrado asimétrico (de clave pública)

Cada usuario tiene **un par de claves** matemáticamente relacionadas: una **pública** (que se difunde) y una **privada** (que solo conoce él). Lo que cifra una solo lo descifra la otra. Lo propusieron **Diffie y Hellman** en **1976**.

```mermaid
flowchart LR
    subgraph CONF["🔒 CONFIDENCIALIDAD (cifrar para Luis)"]
      A1["Ana cifra con la clave<br/><b>PÚBLICA de Luis</b>"] --> L1["Solo Luis puede descifrar<br/>con su clave <b>PRIVADA</b>"]
    end
    subgraph FIRMA["✍️ AUTENTICIDAD (firma de Ana)"]
      A2["Ana firma con su clave<br/><b>PRIVADA</b>"] --> L2["Cualquiera verifica con la<br/>clave <b>PÚBLICA de Ana</b>"]
    end
```

| Algoritmo | Basado en | Uso |
|---|---|---|
| **RSA** (Rivest, Shamir, Adleman, 1977) | Dificultad de **factorizar** números grandes | Cifrado y **firma**. Claves de **2048 bits** como mínimo actual (3072 recomendado) |
| **Diffie-Hellman** (DH, ECDH) | Logaritmo discreto | **Intercambio (acuerdo) de claves** |
| **ECC** (curvas elípticas): ECDSA, Ed25519 | Logaritmo discreto en curvas elípticas | Firma; **claves mucho más cortas** con la misma seguridad (256 bits ECC ≈ 3072 bits RSA) |
| DSA | Logaritmo discreto | Firma |

| | **Simétrica** | **Asimétrica** |
|---|---|---|
| Claves | **Una** compartida | **Par** pública/privada |
| Velocidad | **Muy rápida** | **Lenta** (100-1000 veces más) |
| Distribución de claves | **Difícil** | Fácil (la pública se publica) |
| Uso | Cifrar **grandes volúmenes** de datos | **Intercambiar claves** y **firmar** |

**Cifrado híbrido:** se usa **lo mejor de cada uno**. La **asimétrica** sirve para **intercambiar** una **clave de sesión simétrica**, y con esa clave **simétrica** (AES) se cifran los **datos**. Así funcionan **TLS**, S/MIME, PGP y las VPN.

### 2.3 Funciones hash

Una **función resumen (*hash*)** transforma un mensaje de cualquier tamaño en un **resumen de longitud fija**. Propiedades:

* **Unidireccional:** no se puede obtener el mensaje a partir del *hash*.
* **Determinista:** el mismo mensaje da siempre el mismo *hash*.
* **Efecto avalancha:** un cambio mínimo en el mensaje cambia completamente el *hash*.
* **Resistente a colisiones:** es inviable encontrar dos mensajes con el mismo *hash*.

| Algoritmo | Longitud | Estado |
|---|---|---|
| **MD5** | 128 bits | **Roto** (colisiones): no usar para seguridad |
| **SHA-1** | 160 bits | **Roto** (colisión práctica en 2017): retirado |
| **SHA-2** (SHA-224, **SHA-256**, SHA-384, SHA-512) | 224-512 bits | **Seguro, el estándar** |
| **SHA-3** (Keccak) | 224-512 bits | Seguro (estructura distinta) |

**Usos:** comprobar la **integridad** (comparar el *hash* de un fichero descargado), **firma electrónica** (se firma el *hash*), **almacenar contraseñas** y **HMAC** (*hash* con clave: integridad + autenticidad del mensaje).

> [!WARNING]
> **Las contraseñas no se cifran ni se guardan con un hash rápido**: se guardan con funciones **lentas** y con **sal** (*salt*, un valor aleatorio distinto por usuario, que impide las **tablas arcoíris**): **Argon2**, **bcrypt**, **scrypt** o PBKDF2.

### 2.4 Firma electrónica y PKI

```mermaid
sequenceDiagram
    participant A as Ana (firmante)
    participant B as Luis (verificador)
    Note over A: 1. Calcula el HASH del documento
    Note over A: 2. Cifra el hash con su clave PRIVADA → firma
    A->>B: Documento + firma + certificado de Ana
    Note over B: 3. Descifra la firma con la clave PÚBLICA de Ana → hash original
    Note over B: 4. Calcula el hash del documento recibido
    Note over B: 5. Si coinciden: ✅ integridad + autenticidad + no repudio
    Note over B: 6. Valida el certificado (CA de confianza, caducidad, revocación)
```

**La firma electrónica proporciona: autenticidad, integridad y no repudio. NO proporciona confidencialidad** (el documento firmado se puede leer; para que sea confidencial hay que **cifrarlo** además).

**PKI (Infraestructura de Clave Pública):** el conjunto de elementos que permiten **confiar** en que una clave pública pertenece a quien dice:

| Elemento | Función |
|---|---|
| **Certificado digital (X.509 v3)** | Documento electrónico **firmado por una CA** que **vincula una clave pública con una identidad**. Contiene: titular, clave pública, emisor, número de serie, **periodo de validez**, usos permitidos y la firma de la CA |
| **CA** (Autoridad de Certificación) | **Emite** y **firma** los certificados. Jerarquía: **CA raíz** (autofirmada) → CA subordinadas. Ejemplos en España: **FNMT-RCM** (Ceres), **Dirección General de la Policía** (DNIe), Camerfirma, ANF AC |
| **RA** (Autoridad de Registro) | **Comprueba la identidad** del solicitante antes de que la CA emita el certificado (por ejemplo, la oficina donde te identificas en persona) |
| **Revocación** | Invalidar un certificado antes de su caducidad (clave comprometida): **CRL** (lista de certificados revocados, que se descarga) u **OCSP** (consulta **en línea** del estado de un certificado concreto) |
| **TSA** (Autoridad de Sellado de Tiempo) | Certifica **la fecha y hora** en que existía un documento |
| **Prestadores cualificados** | Los incluidos en la **lista de confianza (TSL)** del Ministerio, conforme al **Reglamento eIDAS** (tema 6 del Bloque I) |

**Formatos de firma avanzada:** **XAdES** (XML), **CAdES** (binario/CMS), **PAdES** (PDF), **JAdES** (JSON); y formatos de contenedor **ASiC**. Ficheros de certificado: **.cer/.crt** (solo clave pública), **.p12/.pfx** (certificado **con clave privada**, protegido por contraseña), **.pem**.

### 2.5 Criptografía poscuántica

Los futuros **ordenadores cuánticos** podrían romper **RSA y ECC** (algoritmo de **Shor**) y debilitar la simétrica (algoritmo de **Grover**, que se compensa duplicando la longitud de clave: AES-256). El **NIST** publicó en **2024** los primeros estándares **poscuánticos**: **ML-KEM** (antes Kyber, intercambio de claves) y **ML-DSA** (antes Dilithium) y **SLH-DSA** (firma). La amenaza «**guarda ahora, descifra después**» hace aconsejable empezar ya la migración.

## 3. Amenazas

### 3.1 Software malicioso (malware)

| Tipo | Características |
|---|---|
| **Virus** | Se **adjunta a otro programa o fichero** y se propaga cuando este se ejecuta; **necesita la acción del usuario** |
| **Gusano** (*worm*) | Se **propaga solo por la red**, aprovechando vulnerabilidades, **sin intervención** del usuario (WannaCry, 2017) |
| **Troyano** | Se presenta como **software legítimo** pero contiene funciones ocultas maliciosas. **No se autorreplica** |
| **RAT** (troyano de acceso remoto) / **puerta trasera** (*backdoor*) | Control remoto oculto del equipo |
| **Ransomware** | **Cifra los datos** y exige un **rescate**. Hoy suele hacer **doble extorsión**: también **roba** los datos y amenaza con publicarlos |
| **Spyware** / **keylogger** | **Espía** la actividad / **registra las pulsaciones** del teclado |
| **Adware** | Publicidad no deseada |
| **Rootkit** | Se oculta en lo profundo del sistema (núcleo, firmware) para **esconder** su presencia y la de otro malware |
| **Bot / botnet** | Equipo infectado controlado remotamente (**zombi**); una **red de bots** se usa para **DDoS**, spam… |
| **Criptominero** (*cryptojacking*) | Usa los recursos del equipo para minar criptomonedas |
| **Malware sin fichero** (*fileless*) | Se ejecuta **en memoria** usando herramientas legítimas (PowerShell): difícil de detectar |
| **Bomba lógica** | Se activa cuando se cumple una condición (una fecha, un evento) |

**APT** (*Advanced Persistent Threat*, amenaza persistente avanzada): ataque **dirigido**, **sofisticado** y **prolongado** en el tiempo, normalmente patrocinado por un **Estado** o un grupo muy organizado, que busca **espionaje** o sabotaje y permanece **oculto** mucho tiempo.

### 3.2 Ingeniería social

| Técnica | Descripción |
|---|---|
| **Phishing** | Correo fraudulento que **suplanta** a una entidad para robar credenciales o instalar malware |
| **Spear phishing** | Phishing **dirigido** a una persona u organización concreta, muy personalizado |
| **Whaling** | Dirigido a **directivos** |
| **Smishing** / **vishing** | Por **SMS** / por **voz** (llamada telefónica) |
| **Fraude del CEO / BEC** | Suplantar a un directivo o proveedor para ordenar una **transferencia** urgente |
| **Pretexting** | Inventar una historia creíble (falso técnico del CAU) |
| **Baiting** | Dejar un **USB** infectado como «cebo» |
| **Tailgating / piggybacking** | **Colarse** detrás de alguien en una zona de acceso restringido |
| **Shoulder surfing** | Mirar por encima del hombro |
| **Dumpster diving** | Buscar información en la **basura** |

### 3.3 Ataques a la red y a los sistemas

| Ataque | Descripción |
|---|---|
| **DoS / DDoS** | **Denegación de servicio**: saturar un servicio para que deje de estar **disponible**. **Distribuida** si viene de muchos orígenes (botnet). Variantes: inundación SYN, amplificación (DNS, NTP) |
| **Hombre en el medio (MitM)** | El atacante se interpone en la comunicación para **leerla o modificarla** (por ejemplo, con **envenenamiento ARP** o una WiFi falsa) |
| **Spoofing** | **Suplantación** de IP, MAC, DNS, correo |
| **Envenenamiento de DNS** | Respuestas DNS falsas que llevan a webs maliciosas (defensa: **DNSSEC**) |
| **Escaneo de puertos** | **Reconocimiento**: averiguar qué servicios están abiertos (nmap) |
| **Fuerza bruta / diccionario / relleno de credenciales** | Adivinar contraseñas |
| **Explotación de vulnerabilidades** | Incluidas las de **día cero** (*zero-day*: aún sin parche) |
| **Escalada de privilegios** y **movimiento lateral** | Una vez dentro, conseguir más permisos y saltar a otros equipos |
| **Ataques web** | Inyección SQL, XSS, CSRF (tema 8 del Bloque III) |
| **Cadena de suministro** | Comprometer a un **proveedor** o una **biblioteca** para llegar a sus clientes (SolarWinds, 2020) |

**Cadena de ataque (*Cyber Kill Chain*, Lockheed Martin):** reconocimiento → armamento → entrega → explotación → instalación → mando y control (C2) → acciones sobre los objetivos. El marco **MITRE ATT&CK** cataloga las **tácticas y técnicas** reales de los atacantes.

## 4. Seguridad física y el CPD

### 4.1 El Centro de Proceso de Datos

Un **CPD** (centro de datos) es la instalación que alberga los **sistemas de información críticos** (servidores, almacenamiento, comunicaciones) con las condiciones de **seguridad, energía y climatización** necesarias.

**Ubicación:** evitar zonas inundables, sísmicas o cercanas a riesgos industriales; **no** en sótanos (inundación) ni en la última planta (tejado); lejos de zonas de paso; **sin señalización** exterior que lo identifique; preferiblemente sin ventanas exteriores.

### 4.2 Niveles Tier (Uptime Institute)

| Nivel | Nombre | Redundancia | Disponibilidad | Parada anual aprox. | Mantenimiento sin parar |
|---|---|---|---|---|---|
| **Tier I** | **Básico** | **Ninguna** (N): una sola ruta de energía y refrigeración | **99,671 %** | ≈ **28,8 h** | **No** |
| **Tier II** | **Componentes redundantes** | **N+1** en componentes (SAI, generadores), **una sola ruta** de distribución | **99,741 %** | ≈ **22 h** | No |
| **Tier III** | **Mantenimiento concurrente** | **N+1** y **varias rutas** de distribución (una activa) | **99,982 %** | ≈ **1,6 h** | **Sí**: cualquier componente se puede mantener **sin parar** |
| **Tier IV** | **Tolerante a fallos** | **2N** o **2(N+1)**: **todo duplicado**, rutas **activas simultáneas** | **99,995 %** | ≈ **26 min** | **Sí**, y **tolera un fallo** sin afectar al servicio |

> [!TIP]
> **N** = la capacidad **justa** necesaria. **N+1** = una unidad **de reserva**. **2N** = **todo duplicado**. La norma europea equivalente es la **EN 50600** (con **clases de disponibilidad** 1 a 4), y la americana **ANSI/TIA-942** (*Rated* 1 a 4).

### 4.3 Suministro eléctrico

| Elemento | Función |
|---|---|
| **Acometidas** | Idealmente **dos** acometidas de compañías o subestaciones distintas |
| **SAI / UPS** (Sistema de Alimentación Ininterrumpida) | **Baterías** que mantienen la alimentación **sin corte** durante un tiempo (minutos) y **filtran** las perturbaciones de la red (picos, caídas). Tipos: *offline* (*standby*), **interactivo** (*line-interactive*) y **online de doble conversión** (el mejor: la carga siempre se alimenta desde el inversor; **el habitual en CPD**) |
| **Grupo electrógeno** (generador diésel) | Suministro de **larga duración**. Tarda unos segundos en arrancar: **el SAI cubre ese hueco** |
| **PDU** (unidades de distribución en los armarios) | Reparten la energía; los servidores tienen **doble fuente** conectada a **dos PDU** de circuitos distintos |
| **Toma de tierra**, pararrayos, protección frente a sobretensiones | |

**Eficiencia energética: PUE** (*Power Usage Effectiveness*) = **energía total del CPD / energía de los equipos TI**. El ideal es **1,0**; un CPD eficiente está por debajo de **1,5**.

### 4.4 Climatización

* **Temperatura** recomendada (ASHRAE): entre **18 y 27 °C** en la entrada de los equipos; **humedad** relativa controlada (ni demasiado alta: condensación; ni demasiado baja: electricidad estática).
* **Pasillos fríos y calientes:** los armarios se colocan **frente a frente**, de modo que todos toman el aire frío del **pasillo frío** y expulsan el caliente al **pasillo caliente**; el **confinamiento** de uno de los pasillos evita que se mezclen.
* **Suelo técnico** elevado (por el que se impulsa el aire frío y van los cables) y **falso techo**.
* Equipos **CRAC/CRAH** redundantes; ***free cooling*** (aprovechar el aire exterior frío para ahorrar energía).

### 4.5 Protección contra incendios

| Elemento | Descripción |
|---|---|
| **Detección precoz** | Detectores de humo **por aspiración (VESDA)**, que detectan el humo antes de que haya llama |
| **Extinción por gas** | **Gases inertes** (argón, nitrógeno: **IG-55**, IG-541) o **agentes limpios** (**FM-200**/HFC-227ea, **Novec 1230**/FK-5-1-12): apagan el fuego **sin dañar los equipos** ni dejar residuos. El **halón** está **prohibido** (daña la capa de ozono). El CO₂ es peligroso para las personas en salas ocupadas |
| **Agua nebulizada** / rociadores de **preacción** | El agua solo entra en las tuberías tras una detección confirmada |
| **Extintores manuales** | De **CO₂** (adecuados para **fuegos eléctricos**: no conducen ni dejan residuos) |
| **Compartimentación** | Muros y puertas **cortafuegos** (resistencia al fuego, RF/EI) |
| **Pulsadores** de disparo y de **paro**, señalización, **formación** del personal | |

### 4.6 Control de acceso físico y otras medidas

* **Perímetros** de seguridad concéntricos; **control de acceso** con tarjeta, PIN o **biometría**; **doble autenticación** en las zonas críticas; **esclusas** (*mantraps*) que impiden el paso de más de una persona.
* **Registro** de todas las entradas y salidas; **acompañamiento** de las visitas; **videovigilancia** (CCTV).
* **Detección de agua** bajo el suelo técnico, de intrusión, de temperatura.
* **Cableado estructurado** ordenado y etiquetado.
* Medidas del ENS: **mp.if** (protección de las instalaciones e infraestructuras: áreas separadas con control de acceso, identificación de las personas, acondicionamiento, energía eléctrica, protección frente a incendios e inundaciones, registro de entrada y salida de equipamiento, **instalaciones alternativas**).

## 5. Seguridad lógica

### 5.1 Identificación, autenticación y autorización

* **Identificación:** decir **quién eres** (nombre de usuario).
* **Autenticación:** **demostrarlo**.
* **Autorización:** determinar **qué puedes hacer** una vez autenticado.

**Factores de autenticación:**

| Factor | Ejemplos |
|---|---|
| **Algo que sabes** (conocimiento) | Contraseña, PIN, respuesta secreta |
| **Algo que tienes** (posesión) | **Tarjeta criptográfica**, DNIe, **token**, móvil con app de códigos (**TOTP**), llave **FIDO2** |
| **Algo que eres** (inherencia) | **Biometría**: huella, cara, iris, voz |

> [!IMPORTANT]
> **Autenticación multifactor (MFA)** = combinar **factores de tipos distintos**. Una contraseña y un PIN son **dos elementos del mismo factor** (los dos «se saben»): **no** es MFA. Contraseña + código del móvil **sí** lo es. Los métodos **resistentes al phishing** son **FIDO2/WebAuthn** (llaves de seguridad, ***passkeys***) y los certificados en tarjeta.

**Errores biométricos:** **FAR** (tasa de **falsa aceptación**: se acepta a un impostor; la más grave para la seguridad) y **FRR** (tasa de **falso rechazo**: se rechaza al usuario legítimo). El punto en que se igualan es la **tasa de error igual (EER/CER)**: cuanto **menor**, mejor el sistema.

**Inicio de sesión único (SSO):** autenticarse una vez para acceder a varias aplicaciones (Kerberos, **SAML**, **OpenID Connect**). **Cl@ve** es el sistema de identificación de los ciudadanos ante la Administración.

### 5.2 Modelos de control de acceso

| Modelo | Quién decide los permisos | Ejemplo |
|---|---|---|
| **DAC** (discrecional) | El **propietario** del recurso | Permisos de ficheros en Windows y Linux |
| **MAC** (obligatorio) | **El sistema**, según **etiquetas** de clasificación (Secreto, Reservado, Confidencial, Difusión Limitada) y **habilitaciones** de los usuarios | Sistemas militares y de información clasificada; SELinux |
| **RBAC** (basado en roles) | Los permisos se asignan a **roles** (puestos), y los usuarios a roles | «Tramitador», «Jefe de servicio» |
| **ABAC** (basado en atributos) | **Reglas** sobre atributos del usuario, del recurso y del contexto (hora, ubicación) | «Solo en horario laboral desde la red corporativa» |

**Principios:** **mínimo privilegio**, **necesidad de conocer** (*need to know*), **segregación de funciones**, **denegación por defecto**. **PAM** (*Privileged Access Management*): gestión y **grabación** de las sesiones con cuentas privilegiadas.

**Política de contraseñas** (recomendaciones actuales, NIST SP 800-63B y CCN): **longitud** mínima elevada (las **frases de contraseña** son mejores), comprobar que no estén en listas de contraseñas **filtradas**, **bloqueo** tras varios intentos fallidos, **MFA**, y **no** obligar a cambiarlas periódicamente sin motivo (solo si hay sospecha de compromiso). Usar **gestores de contraseñas**.

### 5.3 Otras medidas técnicas

| Medida | Descripción |
|---|---|
| **Cortafuegos**, IDS/IPS, segmentación | Tema 9 |
| **Antimalware / EDR / XDR** | Protección y **detección y respuesta** en los equipos |
| **Gestión de parches y de vulnerabilidades** | Inventario, escaneo periódico, priorización (CVSS, explotación activa) |
| **Bastionado** | Guías **CCN-STIC** |
| **DLP** (*Data Loss Prevention*) | Detectar y bloquear la **fuga** de información sensible |
| **Cifrado** de discos, comunicaciones y copias | |
| **Registro y monitorización** (SIEM) | Detectar y reconstruir los incidentes |
| **Confianza cero (*Zero Trust*)** | «**Nunca confíes, verifica siempre**»: no se confía en nada por estar dentro de la red; cada acceso se **autentica y autoriza** según la identidad, el dispositivo y el contexto, con **microsegmentación** |

## 6. Gestión de incidentes de seguridad

### 6.1 Ciclo de gestión (NIST SP 800-61 / guía CCN-STIC-817)

```mermaid
flowchart LR
    P["1. <b>Preparación</b><br/>(equipo, herramientas,<br/>procedimientos)"] --> D["2. <b>Detección y análisis</b><br/>(alertas, clasificar,<br/>peligrosidad e impacto)"] --> C["3. <b>Contención,<br/>erradicación y<br/>recuperación</b>"] --> L["4. <b>Actividad<br/>posincidente</b><br/>(lecciones aprendidas,<br/>evidencias)"]
    L -. "mejora" .-> P
    C -. "nuevos indicios" .-> D
```

| Fase | Acciones |
|---|---|
| **Preparación** | Equipo de respuesta (**CSIRT/CERT**), procedimientos, contactos, herramientas, formación, ejercicios |
| **Detección y análisis** | Identificar el incidente, **clasificarlo** (tipo) y determinar su **peligrosidad** e **impacto** |
| **Contención** | **Limitar el daño**: aislar el equipo de la red (sin apagarlo, para no perder evidencias de la memoria), bloquear cuentas o IP |
| **Erradicación** | Eliminar la causa: el malware, las cuentas creadas por el atacante, la vulnerabilidad |
| **Recuperación** | Restaurar los sistemas **desde copias limpias**, vigilar |
| **Lecciones aprendidas** | Informe, mejoras, **conservación de evidencias** con **cadena de custodia** (análisis forense) |

### 6.2 Notificación y organismos

| Organismo | Ámbito |
|---|---|
| **CCN-CERT** (Centro Criptológico Nacional, adscrito al **CNI**) | CERT **gubernamental** nacional: **sector público** (AGE, CCAA, entidades locales) y empresas de interés estratégico. Gestiona la ciberseguridad del **ENS** |
| **INCIBE-CERT** (Instituto Nacional de Ciberseguridad, León) | **Ciudadanos y empresas** privadas, y operadores críticos privados (junto con la **Oficina de Coordinación de Ciberseguridad** del Ministerio del Interior). Teléfono de ayuda **017** |
| **ESPDEF-CERT** (Mando Conjunto del Ciberespacio, **MCCE**) | **Defensa** |
| **AEPD** | **Brechas de datos personales**: notificar en un plazo máximo de **72 horas** desde que se tiene conocimiento (**art. 33 del RGPD**) y comunicar a los afectados si hay alto riesgo (art. 34) |

**Herramientas del CCN-CERT:** **LUCÍA** (*Listado Unificado de Coordinación de Incidentes y Amenazas*: plataforma para **notificar y gestionar incidentes** del sector público), **PILAR** (análisis de riesgos), **INES** (**Informe Nacional del Estado de Seguridad** del ENS), **CLAUDIA/microCLAUDIA** (protección frente a ransomware y detección en los puestos), **CARMEN** (detección de amenazas persistentes en la red), **GLORIA** (SIEM), **REYES** (ciberinteligencia), **VANESA** (formación), **ANA** (gestión de vulnerabilidades), **ELENA** (simulación), **EMMA** (visibilidad de la red), **MARTA** (análisis de ficheros)…

**Peligrosidad de los incidentes (guía CCN-STIC-817):** **BAJO, MEDIO, ALTO, MUY ALTO y CRÍTICO**. Los de peligrosidad **ALTA, MUY ALTA o CRÍTICA** deben notificarse **obligatoriamente** al CCN-CERT (el ENS, art. 33, exige notificar los incidentes **significativos**).

> [!TIP]
> **Ante un ransomware:** **aislar** de la red los equipos afectados (desconectar el cable o la WiFi, **sin apagarlos**), **avisar** al equipo de seguridad, **no pagar** el rescate, notificar al **CCN-CERT** (sector público) y a la **AEPD** si hay datos personales afectados (72 horas), y **restaurar desde copias** limpias tras erradicar la amenaza.

### 6.3 Sistemas de gestión de incidencias (TI)

Además de los incidentes de seguridad, el CPD gestiona **incidencias** técnicas mediante un **CAU** (Centro de Atención a Usuarios, ***service desk***) y una **herramienta de *tickets*** (GLPI, Jira Service Management, ServiceNow, OTRS, Remedy):

* **Registro** de cada incidencia con un número.
* **Clasificación** y **priorización**: **Prioridad = Impacto × Urgencia**.
* **Escalado** funcional (**niveles de soporte**: **1.º** el CAU resuelve lo básico, **2.º** técnicos especializados, **3.º** expertos o el fabricante) y jerárquico.
* **Resolución**, **cierre** con la conformidad del usuario y **base de conocimiento**.
* Cumplimiento de los **ANS/SLA** (acuerdos de nivel de servicio): tiempos de **respuesta** y de **resolución**.

## 7. Control remoto de puestos de usuario

| Herramienta / protocolo | Puerto | Notas |
|---|---|---|
| **RDP** (*Remote Desktop Protocol*, Microsoft) | **TCP/UDP 3389** | Escritorio remoto de Windows. **Nunca expuesto directamente a Internet** (objetivo masivo de ataques): usar **VPN** o una **pasarela RD** (*RD Gateway*), **NLA** (autenticación a nivel de red) y MFA |
| **VNC** (protocolo RFB) | **TCP 5900** | Multiplataforma; históricamente **poco seguro** (debe tunelizarse por SSH o VPN) |
| **SSH** | **TCP 22** | Línea de comandos remota **cifrada** (Linux, equipos de red); reenvío de puertos (túneles) |
| **Asistencia remota** (Ayuda rápida de Windows, TeamViewer, AnyDesk, **herramientas corporativas**) | | Para el CAU |
| **Gestión de dispositivos** (MDM/UEM: Intune, SCCM) | | Despliegue de software, inventario, borrado remoto |

**Buenas prácticas del control remoto:**

* **Consentimiento** del usuario antes de tomar el control de su equipo (salvo en procedimientos autorizados) y **aviso visible** mientras dura la sesión.
* **Autenticación fuerte** y **cifrado** de la sesión.
* **Registro** (y, si procede, **grabación**) de las sesiones.
* Herramientas **corporativas y autorizadas** (las herramientas de acceso remoto no autorizadas son un vector habitual de los atacantes y del fraude del «falso técnico»).
* **Mínimo privilegio** de los técnicos y acceso solo cuando haga falta.
* Respetar la **intimidad** y la protección de datos: el art. 87 de la **LOPDGDD** reconoce el **derecho a la intimidad** en el uso de los dispositivos digitales en el ámbito laboral; la organización debe fijar **criterios de uso** y **informar** a los empleados.

## 8. Resumen para repasar

* **ENS: 5 dimensiones [C][I][D][A][T]**. Triángulo **CIA**. **No repudio** = firma + trazabilidad.
* **Riesgo = probabilidad × impacto.** Activo, amenaza, **vulnerabilidad**, salvaguarda, **riesgo residual** (lo acepta la dirección). Tratar: **mitigar, transferir, evitar, aceptar**. **MAGERIT v3** + **PILAR** (CCN). Amenazas N, I, E, A.
* **ISO 27001** (SGSI, **certificable**, PDCA, **93 controles** en 2022) / **27002** (guía, no certificable).
* **Simétrica** (una clave, rápida, **AES**; DES inseguro) · **asimétrica** (par de claves, lenta, **RSA**, ECC, Diffie-Hellman 1976) · **híbrida** (TLS). **Cifrar para alguien = su clave pública; firmar = tu clave privada.**
* **Hash:** unidireccional, de longitud fija; **MD5 y SHA-1 rotos**; **SHA-256**. Contraseñas: **Argon2/bcrypt + sal**. HMAC.
* **Firma = autenticidad + integridad + no repudio (NO confidencialidad).** PKI: **CA** (emite), **RA** (identifica), **CRL/OCSP** (revocación), TSA, X.509. **.p12/.pfx lleva la clave privada.**
* **Malware:** virus (necesita al usuario), **gusano** (se propaga solo), **troyano** (disfrazado, no se replica), **ransomware**, rootkit, botnet. **APT.** Phishing, spear phishing, **BEC**, *tailgating*.
* **Tier I** (99,671 %, sin redundancia) · **II** (99,741 %, N+1) · **III** (99,982 %, **mantenimiento concurrente**) · **IV** (99,995 %, **2N, tolerante a fallos**). EN 50600, TIA-942.
* **SAI online de doble conversión** + **grupo electrógeno**. **PUE** = total/TI (ideal 1). Pasillos frío/caliente, 18-27 °C. Extinción por **gas inerte o agente limpio** (halón prohibido), detección **VESDA**.
* **Factores: sabes, tienes, eres. MFA = factores distintos.** FIDO2/passkeys. **FAR** (impostor aceptado) / **FRR**. **DAC, MAC, RBAC, ABAC.** *Zero Trust.*
* **Incidentes:** preparación → detección y análisis → contención/erradicación/recuperación → lecciones aprendidas. **CCN-CERT** (sector público, **LUCÍA**), **INCIBE-CERT** (ciudadanos y empresas, **017**), **ESPDEF-CERT**. **Brecha de datos → AEPD en 72 h.** Peligrosidad alta o superior → notificación obligatoria. Prioridad = impacto × urgencia.
* **RDP 3389** (nunca expuesto a Internet: VPN/pasarela + NLA + MFA), **VNC 5900**, **SSH 22**. Consentimiento, registro, herramientas corporativas.

## 🧪 Test de autoevaluación

**1.** ¿Cuáles son las dimensiones de la seguridad que contempla el Esquema Nacional de Seguridad?
- a) Confidencialidad, integridad y disponibilidad
- b) Confidencialidad, integridad, disponibilidad, autenticidad y trazabilidad
- c) Seguridad física, lógica y organizativa
- d) Prevención, detección y respuesta

<details><summary>Solución</summary>

**Correcta: b)** El ENS valora cinco dimensiones: [C], [I], [D], [A] y [T].

</details>

**2.** Una debilidad de un sistema que puede ser aprovechada por una amenaza se denomina:
- a) Riesgo
- b) Impacto
- c) Vulnerabilidad
- d) Salvaguarda

<details><summary>Solución</summary>

**Correcta: c)** La vulnerabilidad es la debilidad. La amenaza es la causa potencial del daño y la salvaguarda, la medida que reduce el riesgo.

</details>

**3.** Contratar un seguro frente a ciberataques es una forma de:
- a) Mitigar el riesgo
- b) Transferir el riesgo
- c) Evitar el riesgo
- d) Aceptar el riesgo

<details><summary>Solución</summary>

**Correcta: b)** El seguro traslada a un tercero las consecuencias económicas del riesgo.

</details>

**4.** ¿Cuál es la metodología de análisis y gestión de riesgos de las Administraciones públicas españolas y qué herramienta la implementa?
- a) MAGERIT y PILAR
- b) Métrica v3 y GLPI
- c) ITIL y LUCÍA
- d) ISO 27002 y CLAUDIA

<details><summary>Solución</summary>

**Correcta: a)** MAGERIT es la metodología y PILAR, desarrollada por el CCN, la herramienta.

</details>

**5.** ¿Qué norma de la familia ISO 27000 es certificable?
- a) ISO/IEC 27002
- b) ISO/IEC 27001
- c) ISO/IEC 27005
- d) Ninguna

<details><summary>Solución</summary>

**Correcta: b)** La ISO 27001 establece los requisitos del SGSI y es certificable. La 27002 es una guía de controles.

</details>

**6.** Ana quiere enviar a Luis un mensaje que solo él pueda leer. ¿Con qué clave debe cifrarlo?
- a) Con la clave privada de Ana
- b) Con la clave pública de Ana
- c) Con la clave pública de Luis
- d) Con la clave privada de Luis

<details><summary>Solución</summary>

**Correcta: c)** Se cifra con la clave pública del destinatario, y solo su clave privada puede descifrarlo.

</details>

**7.** ¿Qué algoritmo es un cifrado simétrico considerado el estándar actual?
- a) RSA
- b) AES
- c) SHA-256
- d) Diffie-Hellman

<details><summary>Solución</summary>

**Correcta: b)** AES es simétrico. RSA es asimétrico, SHA-256 es una función hash y Diffie-Hellman un protocolo de acuerdo de claves.

</details>

**8.** En el cifrado híbrido que utiliza TLS:
- a) Todo el tráfico se cifra con RSA
- b) La criptografía asimétrica se usa para acordar una clave de sesión y los datos se cifran con criptografía simétrica
- c) Solo se usan funciones hash
- d) No se usa criptografía simétrica

<details><summary>Solución</summary>

**Correcta: b)** Se combina la facilidad de distribución de la asimétrica con la velocidad de la simétrica.

</details>

**9.** ¿Qué servicio de seguridad NO proporciona la firma electrónica?
- a) Integridad
- b) Autenticidad
- c) No repudio
- d) Confidencialidad

<details><summary>Solución</summary>

**Correcta: d)** La firma no oculta el contenido. Para la confidencialidad hay que cifrar.

</details>

**10.** ¿Qué función hash se considera segura en la actualidad?
- a) MD5
- b) SHA-1
- c) SHA-256
- d) CRC32

<details><summary>Solución</summary>

**Correcta: c)** MD5 y SHA-1 tienen colisiones prácticas y CRC32 no es una función criptográfica.

</details>

**11.** ¿Qué mecanismo permite consultar en línea si un certificado concreto ha sido revocado?
- a) CRL
- b) OCSP
- c) TSA
- d) RA

<details><summary>Solución</summary>

**Correcta: b)** OCSP responde en tiempo real sobre el estado de un certificado. La CRL es una lista que hay que descargar.

</details>

**12.** ¿Qué tipo de malware se propaga por la red de forma autónoma, sin intervención del usuario?
- a) Virus
- b) Troyano
- c) Gusano
- d) Adware

<details><summary>Solución</summary>

**Correcta: c)** El gusano se replica explotando vulnerabilidades. El virus necesita que el usuario ejecute el fichero infectado y el troyano no se replica.

</details>

**13.** ¿Qué nivel Tier de un CPD permite realizar el mantenimiento de cualquier componente sin interrumpir el servicio, pero no es tolerante a fallos?
- a) Tier I
- b) Tier II
- c) Tier III
- d) Tier IV

<details><summary>Solución</summary>

**Correcta: c)** Tier III es de mantenimiento concurrente. Tier IV es además tolerante a fallos.

</details>

**14.** ¿Qué disponibilidad corresponde a un CPD Tier IV?
- a) 99,671 %
- b) 99,741 %
- c) 99,982 %
- d) 99,995 %

<details><summary>Solución</summary>

**Correcta: d)** Tier I: 99,671 %; Tier II: 99,741 %; Tier III: 99,982 %; Tier IV: 99,995 %.

</details>

**15.** Un CPD consume 1.500 kW en total, de los cuales 1.000 kW corresponden a los equipos de TI. ¿Cuál es su PUE?
- a) 0,67
- b) 1,5
- c) 2,5
- d) 500

<details><summary>Solución</summary>

**Correcta: b)** PUE = energía total / energía TI = 1.500 / 1.000 = 1,5.

</details>

**16.** ¿Qué sistema de extinción es el más adecuado para la sala de servidores de un CPD?
- a) Rociadores de agua convencionales
- b) Extinción por gas inerte o agente limpio
- c) Halón
- d) Polvo químico seco

<details><summary>Solución</summary>

**Correcta: b)** Los gases inertes y los agentes limpios apagan el fuego sin dañar los equipos. El halón está prohibido.

</details>

**17.** Iniciar sesión con una contraseña y un PIN es un ejemplo de:
- a) Autenticación de doble factor
- b) Autenticación de un solo factor, porque ambos son «algo que se sabe»
- c) Autenticación biométrica
- d) Inicio de sesión único

<details><summary>Solución</summary>

**Correcta: b)** La MFA requiere factores de tipos distintos (saber, tener, ser).

</details>

**18.** En biometría, la tasa de falsa aceptación (FAR) mide:
- a) La proporción de usuarios legítimos rechazados
- b) La proporción de impostores aceptados por error
- c) El tiempo de respuesta del lector
- d) El número de huellas registradas

<details><summary>Solución</summary>

**Correcta: b)** La FAR mide los impostores aceptados (el error más grave para la seguridad). La FRR, los usuarios legítimos rechazados.

</details>

**19.** ¿Qué modelo de control de acceso asigna los permisos a puestos de trabajo y después asigna los usuarios a esos puestos?
- a) DAC
- b) MAC
- c) RBAC
- d) ABAC

<details><summary>Solución</summary>

**Correcta: c)** RBAC es el control de acceso basado en roles.

</details>

**20.** ¿Qué plataforma del CCN-CERT utilizan los organismos del sector público para notificar y gestionar los incidentes de seguridad?
- a) PILAR
- b) LUCÍA
- c) INES
- d) GLORIA

<details><summary>Solución</summary>

**Correcta: b)** LUCÍA es la plataforma de notificación y gestión de incidentes. PILAR analiza riesgos, INES informa del estado del ENS y GLORIA es un SIEM.

</details>

**21.** Si una brecha de seguridad afecta a datos personales, ¿en qué plazo máximo debe notificarse a la AEPD?
- a) 24 horas
- b) 72 horas
- c) 10 días hábiles
- d) 1 mes

<details><summary>Solución</summary>

**Correcta: b)** El artículo 33 del RGPD fija un plazo máximo de 72 horas desde que se tiene conocimiento de la brecha.

</details>

**22.** ¿Qué puerto utiliza por defecto el protocolo de escritorio remoto de Microsoft (RDP)?
- a) 22
- b) 3389
- c) 5900
- d) 443

<details><summary>Solución</summary>

**Correcta: b)** RDP usa el 3389. SSH usa el 22 y VNC el 5900. No debe exponerse directamente a Internet.

</details>
