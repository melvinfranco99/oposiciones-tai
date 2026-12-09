# Tema 3. Correo electrónico, mensajería, contenedores y computación en la nube

> **Programa oficial (resumen):** Correo electrónico: arquitectura, protocolos y servicios. Mensajería y colaboración. Contenedores y orquestación. Microservicios. Computación en la nube: modelos de servicio y de despliegue.

## Mapa del tema

```mermaid
mindmap
  root((Tema 3))
    Correo
      MUA MTA MDA
      SMTP POP3 IMAP
      DNS MX
      SPF DKIM DMARC
      S/MIME y PGP
    Colaboración
      Mensajería instantánea
      Videoconferencia
      Ofimática en la nube
    Contenedores
      Docker
      Imágenes y registros
      Kubernetes
    Microservicios
    Nube
      IaaS PaaS SaaS
      Pública privada híbrida
      Responsabilidad compartida
      Nube SARA y ENS
```

## 1. El correo electrónico

### 1.1 Componentes

```mermaid
flowchart LR
    A["👤 Ana<br/>ana@ejemplo.gob.es"] -- "1. SMTP<br/>(envío, 587)" --> MSA["<b>MSA/MTA</b><br/>servidor de salida<br/>de ejemplo.gob.es"]
    MSA -- "2. Consulta DNS:<br/>registro <b>MX</b> de<br/>otro.es" --> DNS[("DNS")]
    MSA -- "3. SMTP<br/>(entre servidores, 25)" --> MTA["<b>MTA</b><br/>servidor de<br/>otro.es"]
    MTA -- "4. Entrega local" --> MDA["<b>MDA</b> →<br/>buzón de Luis"]
    MDA -- "5. IMAP (993) o<br/>POP3 (995)" --> L["👤 Luis<br/>luis@otro.es"]
```

| Componente | Función | Ejemplos |
|---|---|---|
| **MUA** (*Mail User Agent*) | **Cliente de correo** del usuario: redacta, envía y lee | Outlook, Thunderbird, clientes web (Gmail, OWA, Roundcube) |
| **MSA** (*Mail Submission Agent*) | Recibe el correo **del usuario autenticado** para enviarlo | Normalmente integrado en el MTA (puerto **587**) |
| **MTA** (*Mail Transfer Agent*) | **Transfiere** el correo **entre servidores** mediante SMTP | **Postfix**, Sendmail, Exim, **Microsoft Exchange** |
| **MDA** (*Mail Delivery Agent*) | **Entrega** el mensaje en el **buzón** del destinatario | Dovecot (LDA), Procmail |
| **Servidor de buzones** (acceso) | Permite al MUA leer el buzón (IMAP/POP3) | **Dovecot**, Exchange, Zimbra |

### 1.2 Protocolos

| Protocolo | Función | Puertos |
|---|---|---|
| **SMTP** (*Simple Mail Transfer Protocol*, RFC 5321) | **ENVIAR** correo: del cliente al servidor y **entre servidores** | **25** (entre servidores), **587** (envío de usuarios con autenticación y **STARTTLS**), **465** (SMTP sobre TLS implícito, **SMTPS**) |
| **POP3** (*Post Office Protocol v3*) | **DESCARGAR** el correo al cliente; por defecto lo **borra del servidor** | **110**, **995** (POP3S con TLS) |
| **IMAP** (*Internet Message Access Protocol*, v4) | **ACCEDER** al correo **dejándolo en el servidor**; **sincroniza** carpetas y estados (leído, marcado) entre **varios dispositivos** | **143**, **993** (IMAPS con TLS) |

| | **POP3** | **IMAP** |
|---|---|---|
| Dónde quedan los mensajes | Se **descargan** al dispositivo (normalmente se borran del servidor) | **Permanecen en el servidor** |
| Varios dispositivos | **Mal** (cada uno descarga lo suyo) | **Bien** (todos ven lo mismo) |
| Carpetas en el servidor | No | **Sí** |
| Trabajo sin conexión | Sí (todo está en local) | Con caché local |
| Espacio en el servidor | Poco | Más |

> [!TIP]
> **Regla:** **SMTP envía; POP3 e IMAP reciben (leen).** IMAP es el habitual hoy porque todos usamos varios dispositivos.

**Otros protocolos y formatos:**

* **MIME** (*Multipurpose Internet Mail Extensions*): permite enviar **adjuntos**, texto con **acentos** (UTF-8), HTML e imágenes, codificando el contenido binario en **Base64**. Define los **tipos MIME** (`text/html`, `application/pdf`, `image/png`).
* **Microsoft Exchange** usa además **MAPI** (sobre HTTP) y **ActiveSync** (móviles); **EWS** y **Microsoft Graph** (API).
* **Webmail:** acceso por **HTTPS** desde el navegador.

**Comandos SMTP básicos:** `HELO`/**`EHLO`** (saludo), `AUTH`, **`MAIL FROM:`** (remitente del sobre), **`RCPT TO:`** (destinatario), **`DATA`** (contenido, terminado con una línea con solo `.`), `QUIT`, `STARTTLS`. Códigos de respuesta: **2xx** (correcto: 250 OK), **3xx** (continuar: 354 empieza los datos), **4xx** (error **temporal**: se reintenta), **5xx** (error **permanente**: 550 buzón inexistente).

> [!NOTE]
> **Cabecera frente a sobre:** el remitente que ve el usuario (`From:` en la **cabecera** del mensaje) puede ser distinto del remitente del **sobre** SMTP (`MAIL FROM`). Esa diferencia es la que aprovecha la **suplantación** (*spoofing*), y por eso existen SPF, DKIM y DMARC.

### 1.3 DNS y correo

* **Registro MX** (*Mail eXchanger*): indica **qué servidores reciben el correo** de un dominio, con una **prioridad** (el número **menor** tiene **mayor preferencia**).

```text
ejemplo.gob.es.   IN MX 10 correo1.ejemplo.gob.es.   ← preferido
ejemplo.gob.es.   IN MX 20 correo2.ejemplo.gob.es.   ← respaldo
```

* **Registro PTR** (DNS inverso): muchos servidores rechazan el correo de IP sin resolución inversa coherente.

### 1.4 Seguridad del correo

| Mecanismo | Qué hace | Dónde se publica |
|---|---|---|
| **SPF** (*Sender Policy Framework*) | Indica **qué servidores (IP) están autorizados a enviar** correo en nombre del dominio | Registro **TXT** en el DNS: `v=spf1 ip4:203.0.113.0/24 include:_spf.proveedor.es -all` (`-all`: rechazar el resto; `~all`: marcar como sospechoso) |
| **DKIM** (*DomainKeys Identified Mail*) | El servidor emisor **firma** digitalmente las cabeceras y el cuerpo del mensaje; el receptor verifica la firma con la **clave pública** publicada en el DNS. Garantiza la **integridad** y el **origen** | Registro **TXT** en `selector._domainkey.ejemplo.gob.es` |
| **DMARC** | **Política** que indica qué hacer con los mensajes que **no superan SPF ni DKIM** (y no están **alineados** con el dominio del `From:`): **`p=none`** (solo vigilar), **`p=quarantine`** (cuarentena/correo no deseado) o **`p=reject`** (rechazar). Además pide **informes** | Registro **TXT** en `_dmarc.ejemplo.gob.es` |
| **STARTTLS** / **MTA-STS** / **DANE** | **Cifrado** del transporte entre servidores; MTA-STS y DANE obligan a usarlo y evitan ataques de degradación | |
| **S/MIME** | **Firma y cifrado de extremo a extremo** con **certificados X.509** (emitidos por una autoridad de certificación) | En el cliente |
| **PGP / OpenPGP (GPG)** | Firma y cifrado de extremo a extremo con un modelo de **red de confianza** (*web of trust*), sin autoridad central | En el cliente |
| **Pasarelas antispam y antimalware** | Filtrado de **spam**, **phishing**, adjuntos maliciosos (*sandboxing*), listas negras (DNSBL), reputación | Perímetro |

```mermaid
flowchart LR
    M["Mensaje recibido<br/>From: ana@ejemplo.gob.es"] --> SPF{"¿IP autorizada<br/>por el SPF<br/>de ejemplo.gob.es?"}
    M --> DK{"¿Firma DKIM<br/>válida?"}
    SPF --> DM{"<b>DMARC</b>: ¿alguno pasa<br/>Y está alineado<br/>con el From?"}
    DK --> DM
    DM -- "Sí" --> OK["✅ Entregar"]
    DM -- "No" --> P["Aplicar la política:<br/>none / quarantine / reject"]
```

> [!IMPORTANT]
> **TLS protege el correo «por el camino» entre servidores** (en tránsito), pero el mensaje queda **en claro en cada servidor**. Para que **solo el destinatario** pueda leerlo hace falta **cifrado de extremo a extremo**: **S/MIME** o **PGP**.

**Amenazas del correo:** **phishing** (suplantación para robar credenciales), **spear phishing** (dirigido a una persona concreta), **BEC/fraude del CEO** (suplantar a un directivo para ordenar pagos), **malware en adjuntos** (macros de Office, ficheros comprimidos), **spam**.

### 1.5 El correo en la Administración

* **Servicio Unificado de Correo** de la AGE y los **servicios comunes** de la SGAD.
* **Listas de distribución**, buzones compartidos y **archivo** del correo (con requisitos de conservación).
* La **notificación electrónica oficial** **no** se hace por correo electrónico, sino mediante la **DEHú** y la sede electrónica; el correo solo sirve como **aviso** (tema 9 del Bloque I).

## 2. Mensajería y herramientas de colaboración

| Herramienta | Ejemplos | Notas |
|---|---|---|
| **Mensajería instantánea y chat de equipo** | Microsoft **Teams**, Slack, **Mattermost**, **Rocket.Chat**, Element (**Matrix**) | Protocolos abiertos: **XMPP** (antes Jabber), **Matrix** |
| **Videoconferencia** | Teams, Zoom, Webex, **Jitsi** (libre) | Tecnologías **WebRTC** (en el navegador), **SIP** y **H.323** (salas) |
| **Ofimática colaborativa en la nube** | **Microsoft 365**, **Google Workspace**, **LibreOffice Online/Collabora**, OnlyOffice | Edición simultánea de documentos |
| **Gestión documental y ficheros compartidos** | **SharePoint**, **Nextcloud**, Alfresco | Versiones, permisos, flujos de trabajo |
| **Intranet y portales del empleado** | | |

> [!NOTE]
> Al elegir herramientas de colaboración en la nube, la Administración debe comprobar que cumplen el **ENS** (con la **certificación** de la categoría adecuada) y el **RGPD** (dónde se tratan los datos, **transferencias internacionales**). El CCN publica el **catálogo CPSTIC** de productos y servicios cualificados.

## 3. Contenedores

### 3.1 Contenedores frente a máquinas virtuales

Un **contenedor** empaqueta una **aplicación con todas sus dependencias** (bibliotecas, configuración) para que se ejecute **igual en cualquier entorno**. Los contenedores **comparten el núcleo del sistema operativo anfitrión** y se aíslan con mecanismos del núcleo Linux: **espacios de nombres (*namespaces*)** (qué ve el proceso: procesos, red, ficheros, usuarios) y **cgroups** (cuántos recursos puede usar: CPU, memoria).

```mermaid
flowchart TB
    subgraph VM["Máquinas virtuales"]
      direction TB
      VA["App A"] --> GA["SO invitado<br/>completo"]
      VB["App B"] --> GB["SO invitado<br/>completo"]
      GA --> HV["Hipervisor"]
      GB --> HV
      HV --> HW1["Hardware"]
    end
    subgraph CT["Contenedores"]
      direction TB
      CA["App A<br/>+ bibliotecas"] --> CE["Motor de contenedores<br/>(Docker, containerd)"]
      CB["App B<br/>+ bibliotecas"] --> CE
      CE --> OS["SO anfitrión<br/>(un único núcleo compartido)"]
      OS --> HW2["Hardware"]
    end
```

| | **Máquina virtual** | **Contenedor** |
|---|---|---|
| Qué virtualiza | El **hardware** | El **sistema operativo** |
| Incluye | Un **SO invitado completo** | Solo la **aplicación y sus dependencias** |
| Tamaño | **GB** | **MB** |
| Arranque | **Minutos** | **Segundos o menos** |
| Densidad | Decenas por servidor | **Cientos** por servidor |
| Aislamiento | **Fuerte** (hipervisor) | **Más débil** (comparten núcleo) |
| SO distintos | **Sí** (Windows y Linux en el mismo host) | **No** (deben usar el núcleo del anfitrión: contenedores Linux sobre Linux) |
| Ideal para | Aislar sistemas completos, aplicaciones heredadas | **Microservicios**, **CI/CD**, aplicaciones *cloud native* |

### 3.2 Docker

**Docker** (2013) popularizó los contenedores. El estándar abierto de imágenes y entornos de ejecución lo define la **OCI** (*Open Container Initiative*).

| Concepto | Descripción |
|---|---|
| **Imagen** | **Plantilla de solo lectura**, formada por **capas**, con todo lo necesario para ejecutar la aplicación |
| **Contenedor** | **Instancia en ejecución** de una imagen (con una capa de escritura propia y efímera) |
| **Dockerfile** | **Fichero de texto** con las instrucciones para **construir** una imagen |
| **Registro** (*registry*) | **Almacén de imágenes**: **Docker Hub** (público), Harbor, GitLab Container Registry, registros privados |
| **Volumen** | **Almacenamiento persistente** fuera del contenedor (los datos del contenedor se pierden al borrarlo) |
| **Red** | Redes virtuales para comunicar contenedores (*bridge*, *host*, *overlay*) |
| **Docker Compose** | Definir y arrancar **aplicaciones de varios contenedores** con un fichero **YAML** (`compose.yaml`) |

```dockerfile
# Dockerfile de una API Java
FROM eclipse-temurin:21-jre            # imagen base
WORKDIR /app
COPY target/citas.jar app.jar          # añade el artefacto
EXPOSE 8080                            # documenta el puerto
USER 1001                              # no ejecutar como root
ENTRYPOINT ["java", "-jar", "app.jar"]
```

```bash
docker build -t citas:1.0 .                         # construir la imagen
docker run -d --name citas -p 8080:8080 citas:1.0   # ejecutar (puerto host:contenedor)
docker ps                                           # contenedores en ejecución
docker logs -f citas                                # registros
docker exec -it citas sh                            # abrir una shell dentro
docker stop citas && docker rm citas
docker images · docker pull nginx:1.27 · docker push registro.ejemplo.gob.es/citas:1.0
```

```yaml
# compose.yaml: aplicación + base de datos
services:
  web:
    image: citas:1.0
    ports: ["8080:8080"]
    environment:
      DB_URL: jdbc:postgresql://db:5432/citas
    depends_on: [db]
  db:
    image: postgres:17
    environment:
      POSTGRES_PASSWORD_FILE: /run/secrets/db_pass
    volumes: [datos:/var/lib/postgresql/data]
volumes:
  datos:
```

**Alternativas a Docker:** **Podman** (Red Hat, **sin demonio** y sin root), **containerd** y **CRI-O** (entornos de ejecución usados por Kubernetes), LXC/LXD (contenedores de sistema).

**Seguridad de los contenedores:** imágenes base **mínimas y oficiales**, **escanear las imágenes** en busca de vulnerabilidades (Trivy, Clair), **no ejecutar como root**, no meter **secretos** en las imágenes, firmar las imágenes, limitar recursos, mantenerlas **actualizadas**. Guía **CCN-STIC** sobre contenedores.

### 3.3 Orquestación: Kubernetes

Con cientos de contenedores en muchos servidores hace falta un **orquestador** que los despliegue, escale, reinicie y comunique automáticamente. El estándar de facto es **Kubernetes (K8s)**, creado por **Google** (2014) y donado a la **CNCF** (*Cloud Native Computing Foundation*).

```mermaid
flowchart TB
    subgraph CP["<b>Plano de control</b> (control plane)"]
      API["kube-apiserver<br/>(punto de entrada)"]
      ET[("etcd<br/>(estado del clúster)")]
      SCH["kube-scheduler<br/>(elige el nodo)"]
      CM["controller-manager<br/>(estado deseado)"]
    end
    subgraph N1["<b>Nodo de trabajo</b> 1"]
      K1["kubelet"]
      P1["Pod"] & P2["Pod"]
    end
    subgraph N2["<b>Nodo de trabajo</b> 2"]
      K2["kubelet"]
      P3["Pod"]
    end
    U["kubectl"] --> API
    API --> ET
    API --> SCH
    API --> CM
    API --> K1
    API --> K2
```

| Objeto / componente | Descripción |
|---|---|
| **Clúster** | Conjunto de **nodos** gestionados por un **plano de control** |
| **Nodo** | Máquina (física o virtual) que ejecuta los contenedores. Tiene el agente **kubelet** y **kube-proxy** |
| **Pod** | **Unidad mínima** de despliegue: **uno o varios contenedores** que comparten red (IP) y almacenamiento |
| **Deployment** | Declara **cuántas réplicas** de un pod se quieren y gestiona las **actualizaciones progresivas** (*rolling updates*) y la vuelta atrás |
| **ReplicaSet** | Mantiene el número de réplicas indicado |
| **Service** | Da una **dirección estable** y **balancea** el tráfico entre los pods (que son efímeros y cambian de IP) |
| **Ingress** / Gateway API | Expone servicios HTTP/HTTPS **al exterior** (por nombre o ruta, con TLS) |
| **Namespace** | División **lógica** del clúster (por equipos o entornos) |
| **ConfigMap** / **Secret** | Configuración / datos **sensibles** (contraseñas, claves) |
| **PersistentVolume (PV)** / **PersistentVolumeClaim (PVC)** | **Almacenamiento persistente** |
| **StatefulSet** | Para aplicaciones **con estado** (bases de datos) con identidad estable |
| **DaemonSet** | Un pod en **cada nodo** (agentes de registro o monitorización) |
| **HorizontalPodAutoscaler** | **Escalado automático** según la CPU u otras métricas |
| **etcd** | Base de datos **clave-valor** distribuida que guarda **todo el estado** del clúster |
| **kubectl** | Herramienta de **línea de comandos** |
| **Helm** | **Gestor de paquetes** de Kubernetes (*charts*) |

**Kubernetes es declarativo:** se describe en **YAML** el **estado deseado** y los controladores trabajan continuamente para que el estado real **coincida** con él (**autorreparación**: si un pod muere, se crea otro).

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: citas
spec:
  replicas: 3                          # quiero 3 copias
  selector:
    matchLabels: { app: citas }
  template:
    metadata:
      labels: { app: citas }
    spec:
      containers:
        - name: citas
          image: registro.ejemplo.gob.es/citas:1.0
          ports: [{ containerPort: 8080 }]
          resources:
            limits: { cpu: "500m", memory: "512Mi" }
```

**Distribuciones y servicios gestionados:** **Red Hat OpenShift**, Rancher, **AKS** (Azure), **EKS** (AWS), **GKE** (Google). Para entornos pequeños: K3s, MicroK8s.

## 4. Microservicios

Los **microservicios** (vistos en el tema 6 del Bloque III) son el estilo de arquitectura natural de los contenedores. Cada servicio:

* Es **pequeño** y se centra en una **capacidad de negocio**.
* Se **despliega y escala de forma independiente** (normalmente en su propio contenedor).
* Tiene **sus propios datos**.
* Se comunica por **API ligeras** (REST, gRPC) o **mensajería/eventos** (Kafka, RabbitMQ).

**Patrones asociados:** **API Gateway**, **descubrimiento de servicios**, ***circuit breaker*** (cortacircuitos), **configuración externalizada**, **Saga** (transacciones distribuidas con acciones compensatorias), **CQRS**, **malla de servicios** (***service mesh***: Istio, Linkerd), que gestiona el tráfico, el **mTLS** y la observabilidad entre servicios.

**Observabilidad** (los tres pilares): **métricas** (Prometheus + Grafana), **registros** (ELK/OpenSearch, Loki) y **trazas distribuidas** (OpenTelemetry, Jaeger).

**Los 12 factores (*The Twelve-Factor App*):** buenas prácticas para aplicaciones en la nube, por ejemplo: **configuración en el entorno** (no en el código), procesos **sin estado**, servicios de respaldo como recursos adjuntos, logs como flujos de eventos, paridad entre desarrollo y producción.

## 5. Computación en la nube

### 5.1 Definición (NIST)

Según el **NIST (SP 800-145)**, la computación en la nube es un modelo que permite el **acceso bajo demanda**, por red, a un **conjunto compartido de recursos configurables** (redes, servidores, almacenamiento, aplicaciones), que se aprovisionan y liberan **rápidamente** con un **mínimo esfuerzo** de gestión.

**5 características esenciales:**

| Característica | Significado |
|---|---|
| **Autoservicio bajo demanda** | El usuario aprovisiona recursos **él mismo**, sin intervención del proveedor |
| **Amplio acceso por red** | Desde cualquier dispositivo, con mecanismos estándar |
| **Agrupación de recursos** (*resource pooling*) | Recursos compartidos entre muchos clientes (**multiinquilino**, *multi-tenant*) |
| **Elasticidad rápida** | **Escalar** hacia arriba y hacia abajo **rápidamente**, incluso automáticamente |
| **Servicio medido** | Se **mide** y se **paga por uso** (pago por uso) |

### 5.2 Modelos de servicio

```mermaid
flowchart TB
    subgraph ONP["Local<br/>(on-premises)"]
      o1["Aplicaciones"]:::cli
      o2["Datos"]:::cli
      o3["Entorno de ejecución"]:::cli
      o4["Middleware"]:::cli
      o5["Sistema operativo"]:::cli
      o6["Virtualización"]:::cli
      o7["Servidores · Almacenamiento · Red"]:::cli
    end
    subgraph IAAS["IaaS"]
      i1["Aplicaciones"]:::cli
      i2["Datos"]:::cli
      i3["Entorno de ejecución"]:::cli
      i4["Middleware"]:::cli
      i5["Sistema operativo"]:::cli
      i6["Virtualización"]:::prov
      i7["Servidores · Almacenamiento · Red"]:::prov
    end
    subgraph PAAS["PaaS"]
      p1["Aplicaciones"]:::cli
      p2["Datos"]:::cli
      p3["Entorno de ejecución"]:::prov
      p4["Middleware"]:::prov
      p5["Sistema operativo"]:::prov
      p6["Virtualización"]:::prov
      p7["Servidores · Almacenamiento · Red"]:::prov
    end
    subgraph SAAS["SaaS"]
      s1["Aplicaciones"]:::prov
      s2["Datos (los del cliente)"]:::prov
      s3["Entorno de ejecución"]:::prov
      s4["Middleware"]:::prov
      s5["Sistema operativo"]:::prov
      s6["Virtualización"]:::prov
      s7["Servidores · Almacenamiento · Red"]:::prov
    end
    classDef cli fill:#dbeafe,stroke:#1d4ed8,color:#0b1b3a
    classDef prov fill:#fde68a,stroke:#b45309,color:#3a2200
```

*Azul: lo gestiona el **cliente**. Amarillo: lo gestiona el **proveedor**.*

| Modelo | Qué ofrece el proveedor | El cliente gestiona | Usuario típico | Ejemplos |
|---|---|---|---|---|
| **IaaS** (*Infraestructura como servicio*) | **Infraestructura**: máquinas virtuales, almacenamiento, redes | **Sistema operativo**, middleware, aplicaciones y datos | **Administradores de sistemas** | **AWS EC2**, **Azure Virtual Machines**, Google Compute Engine, S3 |
| **PaaS** (*Plataforma como servicio*) | **Plataforma** para desarrollar y desplegar: SO, entorno de ejecución, BD gestionadas | **Aplicaciones y datos** | **Desarrolladores** | **Azure App Service**, Google App Engine, Heroku, AWS Elastic Beanstalk, bases de datos gestionadas (RDS) |
| **SaaS** (*Software como servicio*) | **La aplicación completa**, lista para usar | Solo la **configuración** y sus **datos** (y los usuarios) | **Usuarios finales** | **Microsoft 365**, Google Workspace, Salesforce, Gmail |

**Otros «as a Service»:** **FaaS** (*Functions*, *serverless*: AWS Lambda, Azure Functions), **CaaS** (*Containers*: Kubernetes gestionado), **DBaaS**, **DaaS** (*Desktop*), **BaaS** (*Backup*), **DRaaS** (*Disaster Recovery*), **SECaaS**.

> [!TIP]
> **Regla para recordar:** **IaaS** = te alquilan el **hardware** (virtual); **PaaS** = te dan dónde **programar**; **SaaS** = te dan el **programa** hecho. Cuanto más «arriba» (SaaS), **menos controla** y **menos gestiona** el cliente.

### 5.3 Modelos de despliegue

| Modelo | Descripción | Ventajas | Inconvenientes |
|---|---|---|---|
| **Pública** | Infraestructura del **proveedor**, compartida entre **muchos clientes**, accesible por Internet | Sin inversión inicial, **elasticidad**, pago por uso | **Menos control**, dependencia del proveedor, cumplimiento normativo |
| **Privada** | Infraestructura **dedicada a una sola organización** (en sus instalaciones o en las de un proveedor) | **Control** y **seguridad**, cumplimiento | Inversión, menos elasticidad |
| **Comunitaria** | Compartida por **varias organizaciones con intereses comunes** (por ejemplo, Administraciones públicas) | Costes compartidos, requisitos comunes | |
| **Híbrida** | **Combinación** de dos o más (normalmente privada + pública) conectadas, con portabilidad de datos y aplicaciones | Flexibilidad: lo sensible en privado y los picos en la pública (***cloud bursting***) | Complejidad de integración |

**Multinube (*multicloud*):** usar **varios proveedores** de nube pública para evitar la **dependencia de un proveedor** (*vendor lock-in*).

### 5.4 Ventajas, riesgos y responsabilidad compartida

| Ventajas | Riesgos |
|---|---|
| **Paso de CAPEX a OPEX** (de inversión a gasto operativo) | **Dependencia del proveedor** (*lock-in*) y dificultades de salida (**portabilidad**) |
| **Elasticidad** y escalabilidad | **Ubicación de los datos** y **transferencias internacionales** (RGPD) |
| Rapidez de aprovisionamiento | **Seguridad** y confidencialidad (multiinquilino) |
| Alta disponibilidad geográfica | **Disponibilidad** dependiente de la conexión y del proveedor |
| Innovación (IA, análisis) | **Control de costes** (facturas imprevistas): disciplina **FinOps** |

**Modelo de responsabilidad compartida:** el proveedor es responsable de la seguridad **«DE» la nube** (infraestructura física, hipervisor) y el cliente de la seguridad **«EN» la nube** (sus datos, identidades, configuración). **Siempre** es responsabilidad del cliente: **sus datos**, la **gestión de identidades y accesos** y (en IaaS) la configuración de sus sistemas. Muchos incidentes se deben a **configuraciones erróneas** del cliente (por ejemplo, *buckets* S3 públicos).

### 5.5 La nube en la Administración española

* **ENS y nube:** los servicios en la nube que usa el sector público deben cumplir el **ENS** (RD 311/2022) en la categoría que corresponda; el CCN publica la guía **CCN-STIC-823** (seguridad en entornos *cloud*) y el catálogo **CPSTIC**. Se exige **certificación de conformidad con el ENS** del proveedor.
* **Nube SARA** y los **servicios en la nube de la SGAD** (por ejemplo, la **Nube SARA**, servicios de alojamiento para organismos, y servicios comunes como **GEISER**, @firma o Cl@ve en modo servicio).
* **Estrategia de nube para la AGE** y el impulso de la **consolidación de CPD** y de servicios compartidos (Ley 40/2015, declaración de servicios compartidos).
* **RGPD:** el proveedor actúa como **encargado del tratamiento** (contrato del art. 28); vigilar las **transferencias internacionales**.
* **Iniciativas europeas de soberanía del dato:** **Gaia-X**, el **Reglamento de Datos (Data Act, 2023)** que facilita el **cambio de proveedor** de nube.

## 6. Resumen para repasar

* **MUA** (cliente) → **MSA/MTA** (transfiere, SMTP) → **MDA** (entrega en buzón) → **IMAP/POP3**.
* **SMTP 25** (servidores) / **587** (envío con STARTTLS) / **465** (SMTPS). **POP3 110/995** (descarga). **IMAP 143/993** (deja en el servidor, varios dispositivos).
* **MX** (servidor de correo; **menor número = mayor prioridad**). **MIME** (adjuntos, Base64).
* **SPF** (IP autorizadas, TXT) · **DKIM** (firma del dominio, clave pública en DNS) · **DMARC** (política **none/quarantine/reject** + informes). **S/MIME** (X.509) y **PGP** = **extremo a extremo**; TLS = solo en tránsito.
* **Contenedores**: comparten el **núcleo**; **namespaces** (aislamiento) + **cgroups** (recursos). MB, segundos. **VM** = SO completo, más aislamiento.
* **Docker:** imagen (plantilla en capas) → contenedor (instancia); **Dockerfile**; registro; **volumen** (persistencia); **Compose** (YAML). OCI. Podman.
* **Kubernetes** (Google → CNCF): plano de control (**apiserver**, **etcd**, scheduler, controllers) + nodos (**kubelet**). **Pod** (unidad mínima), **Deployment** (réplicas), **Service** (IP estable y balanceo), **Ingress**, ConfigMap/Secret, PV/PVC. **Declarativo** y autorreparable. **Helm.**
* **NIST: 5 características** (autoservicio, acceso por red, agrupación, **elasticidad**, servicio medido).
* **IaaS** (infraestructura; cliente gestiona el **SO**) · **PaaS** (plataforma; cliente gestiona **app y datos**) · **SaaS** (aplicación). FaaS = *serverless*.
* **Pública, privada, comunitaria, híbrida**; multinube. **Responsabilidad compartida:** los **datos e identidades**, siempre del cliente. **ENS** (CCN-STIC-823, CPSTIC), RGPD (encargado), Nube SARA.

## 🧪 Test de autoevaluación

**1.** ¿Qué protocolo se utiliza para enviar correo electrónico entre servidores?
- a) POP3
- b) IMAP
- c) SMTP
- d) SNMP

<details><summary>Solución</summary>

**Correcta: c)** SMTP se usa para enviar y transferir el correo. POP3 e IMAP sirven para acceder al buzón.

</details>

**2.** ¿Qué puerto se usa habitualmente para que los usuarios envíen correo a su servidor con autenticación y STARTTLS?
- a) 25
- b) 110
- c) 587
- d) 993

<details><summary>Solución</summary>

**Correcta: c)** El puerto 587 (submission) es el de envío de los usuarios. El 25 se usa entre servidores, el 110 es POP3 y el 993 IMAPS.

</details>

**3.** Un usuario consulta su correo desde el móvil, el portátil y el ordenador de la oficina, y quiere ver las mismas carpetas y estados en todos. ¿Qué protocolo es el más adecuado?
- a) POP3
- b) IMAP
- c) SMTP
- d) FTP

<details><summary>Solución</summary>

**Correcta: b)** IMAP mantiene los mensajes en el servidor y sincroniza carpetas y estados entre dispositivos.

</details>

**4.** ¿Qué registro DNS indica qué servidores reciben el correo de un dominio?
- a) A
- b) CNAME
- c) MX
- d) PTR

<details><summary>Solución</summary>

**Correcta: c)** El registro MX (Mail eXchanger) indica los servidores de correo y su prioridad.

</details>

**5.** Un dominio tiene los registros `MX 10 correo1` y `MX 20 correo2`. ¿Qué servidor tiene preferencia?
- a) correo1, porque su número es menor
- b) correo2, porque su número es mayor
- c) Los dos por igual
- d) Ninguno, el MX no admite prioridades

<details><summary>Solución</summary>

**Correcta: a)** En los registros MX el número más bajo indica mayor preferencia.

</details>

**6.** ¿Qué mecanismo publica en el DNS la lista de servidores autorizados a enviar correo en nombre de un dominio?
- a) DKIM
- b) SPF
- c) DMARC
- d) S/MIME

<details><summary>Solución</summary>

**Correcta: b)** SPF (registro TXT) indica qué IP pueden enviar correo del dominio. DKIM firma los mensajes y DMARC establece la política.

</details>

**7.** ¿Qué indica una política DMARC `p=reject`?
- a) Que se acepten todos los mensajes
- b) Que se rechacen los mensajes que no superen la autenticación SPF/DKIM alineada con el dominio
- c) Que se cifren los mensajes
- d) Que se envíen los mensajes a cuarentena

<details><summary>Solución</summary>

**Correcta: b)** reject ordena rechazarlos. quarantine los envía a cuarentena o a correo no deseado, y none solo los vigila.

</details>

**8.** ¿Qué tecnología permite cifrar un correo de extremo a extremo, de forma que solo el destinatario pueda leerlo, usando certificados X.509?
- a) STARTTLS
- b) SPF
- c) S/MIME
- d) DMARC

<details><summary>Solución</summary>

**Correcta: c)** S/MIME firma y cifra el mensaje con certificados. STARTTLS solo cifra el transporte entre servidores.

</details>

**9.** ¿Cuál es la principal diferencia entre un contenedor y una máquina virtual?
- a) El contenedor incluye un sistema operativo invitado completo
- b) Los contenedores comparten el núcleo del sistema operativo anfitrión, por lo que son más ligeros y arrancan más rápido
- c) Las máquinas virtuales no necesitan hipervisor
- d) Los contenedores solo funcionan en Windows

<details><summary>Solución</summary>

**Correcta: b)** El contenedor virtualiza el sistema operativo y comparte su núcleo. La máquina virtual virtualiza el hardware e incluye un SO completo.

</details>

**10.** ¿Qué mecanismos del núcleo Linux usan los contenedores para aislar los procesos y limitar sus recursos?
- a) SUID y sticky bit
- b) Namespaces y cgroups
- c) RAID y LVM
- d) VT-x y AMD-V

<details><summary>Solución</summary>

**Correcta: b)** Los namespaces aíslan lo que ve el proceso y los cgroups limitan los recursos que consume.

</details>

**11.** En Docker, ¿qué fichero contiene las instrucciones para construir una imagen?
- a) compose.yaml
- b) Dockerfile
- c) Makefile
- d) manifest.json

<details><summary>Solución</summary>

**Correcta: b)** El Dockerfile describe la construcción de la imagen. Compose define aplicaciones de varios contenedores.

</details>

**12.** ¿Qué mecanismo de Docker permite que los datos persistan aunque se elimine el contenedor?
- a) Una capa de la imagen
- b) Un volumen
- c) Un registro
- d) Un puerto expuesto

<details><summary>Solución</summary>

**Correcta: b)** Los volúmenes guardan los datos fuera del ciclo de vida del contenedor.

</details>

**13.** En Kubernetes, ¿cuál es la unidad mínima de despliegue?
- a) El nodo
- b) El pod
- c) El servicio
- d) El namespace

<details><summary>Solución</summary>

**Correcta: b)** El pod agrupa uno o varios contenedores que comparten red y almacenamiento.

</details>

**14.** ¿Qué componente de Kubernetes almacena todo el estado del clúster?
- a) kubelet
- b) etcd
- c) kube-proxy
- d) Helm

<details><summary>Solución</summary>

**Correcta: b)** etcd es la base de datos clave-valor distribuida en la que se guarda el estado del clúster.

</details>

**15.** ¿Qué objeto de Kubernetes proporciona una dirección estable y balancea el tráfico entre los pods de una aplicación?
- a) Deployment
- b) Service
- c) ConfigMap
- d) PersistentVolume

<details><summary>Solución</summary>

**Correcta: b)** El Service ofrece un punto de acceso estable, ya que los pods son efímeros y cambian de IP.

</details>

**16.** En el modelo IaaS, ¿qué gestiona el cliente?
- a) Solo los datos
- b) El sistema operativo, el middleware, las aplicaciones y los datos
- c) Nada, todo lo gestiona el proveedor
- d) Solo el hardware físico

<details><summary>Solución</summary>

**Correcta: b)** En IaaS el proveedor ofrece la infraestructura virtualizada y el cliente gestiona desde el sistema operativo hacia arriba.

</details>

**17.** Microsoft 365 o Google Workspace son ejemplos de:
- a) IaaS
- b) PaaS
- c) SaaS
- d) Nube privada

<details><summary>Solución</summary>

**Correcta: c)** Son aplicaciones completas ofrecidas como servicio al usuario final.

</details>

**18.** ¿Cuál de las siguientes NO es una de las cinco características esenciales de la computación en la nube según el NIST?
- a) Autoservicio bajo demanda
- b) Elasticidad rápida
- c) Servicio medido
- d) Instalación obligatoria en las dependencias del cliente

<details><summary>Solución</summary>

**Correcta: d)** Las características son el autoservicio bajo demanda, el amplio acceso por red, la agrupación de recursos, la elasticidad rápida y el servicio medido.

</details>

**19.** Una organización mantiene sus sistemas sensibles en una nube privada y usa la nube pública para absorber los picos de demanda. ¿Qué modelo de despliegue utiliza?
- a) Pública
- b) Privada
- c) Comunitaria
- d) Híbrida

<details><summary>Solución</summary>

**Correcta: d)** La nube híbrida combina nube privada y pública; usar la pública para los picos se llama cloud bursting.

</details>

**20.** Según el modelo de responsabilidad compartida, ¿qué es siempre responsabilidad del cliente, sea cual sea el modelo de servicio?
- a) La seguridad física del CPD
- b) El hipervisor
- c) Sus datos y la gestión de las identidades y accesos
- d) La red física del proveedor

<details><summary>Solución</summary>

**Correcta: c)** El proveedor protege la infraestructura, pero el cliente siempre es responsable de sus datos y de quién accede a ellos.

</details>
