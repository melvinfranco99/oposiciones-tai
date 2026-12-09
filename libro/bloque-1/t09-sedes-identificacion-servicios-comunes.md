# Tema 9. Sedes electrónicas, identificación y servicios comunes

> **Programa oficial (resumen):** Instrumentos para el acceso electrónico a las Administraciones Públicas: sedes electrónicas, canales y puntos de acceso, identificación y autenticación. Infraestructuras y servicios comunes.

## Mapa del tema

```mermaid
flowchart TB
    C((Ciudadano)) --> CAN["<b>Canales</b><br/>Presencial · Internet · Teléfono 060 · Móvil"]
    CAN --> PAG["<b>Punto de Acceso General</b><br/>administracion.gob.es<br/>+ Carpeta Ciudadana"]
    PAG --> SE["<b>Sedes electrónicas</b><br/>sede.xxx.gob.es"]
    C --> ID["<b>Identificación y firma</b><br/>Cl@ve · Certificados · DNIe · eIDAS"]
    SE --> SC["<b>Servicios comunes</b><br/>Red SARA · SIR · Notific@/DEHú · PID/SVD ·<br/>@firma · FACe · Inside · Archive · DIR3 · SIA…"]
```

## 1. Canales y puntos de acceso

### 1.1 Canales de atención

| Canal | Ejemplos |
|---|---|
| **Presencial** | Oficinas de Asistencia en Materia de Registros (OAMR), oficinas de atención ciudadana |
| **Electrónico** | Portales, sedes electrónicas, Punto de Acceso General, aplicaciones móviles |
| **Telefónico** | Teléfono de información administrativa **060** |
| **Correo postal** | Oficinas de Correos (registro) |

### 1.2 El Punto de Acceso General electrónico (PAGe)

El **PAGe** de la AGE es el portal **administracion.gob.es**. Según el RD 203/2021:

* Facilita el acceso a los **servicios, trámites e información** de los órganos y organismos de la AGE.
* Contiene la **sede electrónica asociada del PAGe** y la **Carpeta Ciudadana**.

**La Carpeta Ciudadana** es el área personal del ciudadano en el PAGe. Desde ella puede:

* Consultar el **estado de sus expedientes**.
* Ver sus **notificaciones** (conectada con la DEHú).
* Consultar sus **registros** presentados (en cualquier Administración).
* Acceder a sus **datos** en poder de las Administraciones (datos de identidad, residencia, títulos, vehículos, prestaciones, vida laboral…).
* Gestionar sus **apoderamientos**.

Existe también la **app «Mi Carpeta Ciudadana»** para el móvil.

### 1.3 Las sedes electrónicas

**Sede electrónica (art. 38 Ley 40/2015):** dirección electrónica disponible para los ciudadanos cuya **titularidad** corresponde a una Administración Pública o a uno o varios organismos, en el ejercicio de sus competencias.

```mermaid
flowchart LR
    P["<b>Portal</b> (art. 39)<br/>www.ministerio.gob.es<br/>Información general"] -. enlaza a .-> S["<b>Sede electrónica</b> (art. 38)<br/>sede.ministerio.gob.es<br/>Trámites con validez jurídica"]
    S --> SS["<b>Sede asociada</b><br/>de un organismo dependiente"]
```

**Características:**

* Se **crea** mediante **resolución** del titular del órgano superior (en la AGE), que se publica en el **BOE**. La resolución identifica la dirección electrónica, el titular, los órganos responsables de la gestión y los servicios.
* El titular **responde de la integridad, veracidad y actualización** de la información y los servicios.
* Debe usar **comunicaciones seguras** (**HTTPS**) y un **certificado cualificado de autenticación de sitio web** (certificado de sede).
* Debe cumplir los principios de **transparencia, publicidad, responsabilidad, calidad, seguridad, disponibilidad, accesibilidad, neutralidad e interoperabilidad**.
* En la AGE, las direcciones de sedes y subsedes siguen el patrón **sede.[órgano].gob.es**.

**Contenido mínimo de una sede (RD 203/2021):**

| Contenido |
|---|
| Identificación de la sede, del titular y de los órganos responsables |
| Normativa de creación y de la sede |
| **Fecha y hora oficial** y **calendario de días inhábiles** |
| Relación de **servicios y procedimientos** disponibles |
| **Sistemas de identificación y firma** admitidos |
| Acceso al **registro electrónico** y a la relación de **documentos normalizados** |
| Acceso a las **notificaciones** y al estado de tramitación de los expedientes |
| Servicio de **verificación de documentos con CSV** |
| **Carta de servicios** e indicación de los medios para formular quejas y sugerencias |
| **Política de privacidad** e información sobre protección de datos |
| Declaración de **accesibilidad** |
| Mapa de la sede y ayuda |

## 2. Identificación y firma de los interesados

### 2.1 Identificar ≠ firmar

| | Identificación (art. 9 Ley 39/2015) | Firma (art. 10 Ley 39/2015) |
|---|---|---|
| Qué acredita | **Quién eres** | Que **estás de acuerdo** con el contenido (voluntad, consentimiento) |
| Cuándo se exige | Para acceder a un trámite o consultar datos | **Solo** para: formular solicitudes, presentar declaraciones responsables o comunicaciones, interponer recursos, desistir de acciones y renunciar a derechos |
| Sistemas | Certificados, DNIe, **Cl@ve**, sistemas con clave concertada… | Firma con certificado, DNIe, **Cl@ve Firma** y otros sistemas admitidos |

> [!NOTE]
> La regla general es que basta con **identificarse**. La **firma** solo se exige en los casos del art. 11.2 de la Ley 39/2015. Además, cuando así lo disponga la normativa, se puede **acreditar la voluntad** con el propio sistema de identificación.

**Sistemas admitidos (arts. 9 y 10 Ley 39/2015):**

1. Sistemas basados en **certificados electrónicos cualificados de firma** (persona física, representante…).
2. Sistemas basados en **certificados cualificados de sello electrónico** (para personas jurídicas).
3. **Sistemas de clave concertada** y cualquier otro sistema que las Administraciones consideren válido, con el registro previo del usuario. (Requieren autorización previa del ministerio competente en el ámbito estatal.)

### 2.2 Cl@ve: la plataforma común de identificación

**Cl@ve** es el sistema de la AGE para la identificación y firma electrónica de los ciudadanos mediante **claves concertadas** (usuario y contraseña), como alternativa a los certificados. Lo regula la Orden PRE/1838/2014 y su gestión corresponde a la AGE (con la AEAT, la Seguridad Social y la Policía).

| Modalidad | Cómo funciona | Uso típico |
|---|---|---|
| **Cl@ve Móvil** (antes Cl@ve PIN) | Clave de un solo uso: se confirma desde la **app Cl@ve** en el móvil (o un PIN que llega por SMS). Validez limitada. | Accesos esporádicos |
| **Cl@ve permanente** | **Usuario (DNI/NIE) + contraseña** permanente, reforzada con un código **OTP** por SMS (o la app) para trámites que lo exigen | Accesos frecuentes |
| **Cl@ve Firma** | **Firma en la nube**: certificados de firma **centralizados**, custodiados por la Administración (DGP). Se activa con Cl@ve permanente. | Firmar sin tener certificado instalado |
| Certificados y DNIe | Cl@ve también los admite como pasarela | |
| **eIDAS** | Identificación con medios de **otros países de la UE** | Ciudadanos europeos |

**Cómo registrarse en Cl@ve (niveles de registro):**

| Nivel | Cómo | Qué permite |
|---|---|---|
| **Básico** | Por Internet, con datos del DNI y una carta de invitación (CSV) o con datos verificados | Trámites con nivel de seguridad bajo |
| **Avanzado** | Presencialmente en una oficina, por **videollamada** o por Internet con **certificado o DNIe** | Todos los trámites, incluido **Cl@ve Firma** |

```mermaid
sequenceDiagram
    participant U as Ciudadano
    participant S as Sede electrónica
    participant C as Pasarela Cl@ve
    participant P as Proveedor de identidad (AEAT, DGP, Seg. Social…)
    U->>S: Quiere hacer un trámite
    S->>C: Redirige a Cl@ve (nivel de seguridad requerido)
    C->>U: Elige método: Cl@ve Móvil, permanente, certificado, eIDAS…
    U->>P: Se autentica
    P->>C: Aserción de identidad (SAML)
    C->>S: Identidad verificada
    S->>U: Acceso concedido
```

> [!TIP]
> Cl@ve funciona como una **federación de identidades**: la sede no gestiona las contraseñas; delega la autenticación en Cl@ve, que responde con una **aserción** firmada (protocolo **SAML 2.0**). Es un ejemplo de **Single Sign-On** (SSO).

### 2.3 Representación y habilitación

| Registro | Para qué |
|---|---|
| **Registro Electrónico de Apoderamientos (REA)** | Inscribir los **poderes** que un ciudadano o empresa otorga a otra persona para que actúe en su nombre ante la Administración. Pueden ser **generales**, para una **Administración concreta** o para **trámites específicos**. Vigencia máxima: **5 años**. |
| **Registro de Funcionarios Habilitados (Habilit@)** | Funcionarios habilitados para **identificar y firmar en nombre de un ciudadano** que no tiene medios electrónicos (con su consentimiento expreso) y para expedir **copias auténticas** |

## 3. Infraestructuras y servicios comunes

La AGE (a través de la **Secretaría General de Administración Digital**, SGAD) ofrece servicios comunes que cualquier Administración puede reutilizar. Así no hay que reinventar la rueda en cada organismo.

### 3.1 Red SARA

**SARA** = **Sistemas de Aplicaciones y Redes para las Administraciones**. Es una **red privada** (una **intranet**) que **interconecta** a la AGE, las **Comunidades Autónomas**, las **Entidades Locales** y otros organismos, y que conecta con la red de las instituciones europeas (**TESTA-ng**, hoy *sTESTA*).

```mermaid
flowchart TB
    EU["🇪🇺 Red sTESTA<br/>(instituciones de la UE)"] --- SARA
    subgraph SARA["Red SARA (red privada de las Administraciones)"]
      AGE["Ministerios y<br/>organismos de la AGE"]
      CCAA["17 CCAA +<br/>Ceuta y Melilla"]
      EELL["Entidades locales<br/>(a través de su CCAA<br/>o Diputación)"]
      CPD["Centros de datos<br/>de servicios comunes"]
    end
```

Ventajas: comunicaciones **seguras** (cifradas), **alta disponibilidad**, calidad de servicio y acceso a todos los servicios comunes. Los requisitos de conexión los fija una **NTI** específica.

### 3.2 Catálogo de servicios comunes

| Servicio | Función |
|---|---|
| **@firma** | Plataforma de **validación de certificados y firmas** electrónicas |
| **Cl@ve** | Identificación y firma con claves concertadas y certificados |
| **AutoFirma** / **VALIDe** / **Port@firmas** / **TS@** | Firma en el equipo, validación web, circuitos de firma y sellado de tiempo |
| **SIR** (**Sistema de Interconexión de Registros**) | **Intercambio electrónico de asientos registrales** entre todas las Administraciones (formato **SICRES**). Elimina el traslado de papel entre registros. |
| **ORVE** (Oficina de Registro Virtual) | Aplicación en la nube para que las oficinas de registro (sobre todo de entidades locales) **digitalicen** y envíen por SIR |
| **GEISER** | Gestión integrada de servicios de registro (solución completa en la nube) |
| **REC** (Registro Electrónico Común) | Registro electrónico general de la AGE, para escritos sin trámite específico |
| **Notific@** | Plataforma de **gestión de notificaciones** de la AGE |
| **DEHú** (**Dirección Electrónica Habilitada única**) | **Buzón único** de notificaciones del ciudadano, donde puede consultar las de todas las Administraciones adheridas |
| **PID** / **SVD** (Plataforma de Intermediación de Datos / Servicio de Verificación de Datos) | Permite a una Administración **consultar datos** que ya tiene otra (identidad, residencia, títulos, estar al corriente con Hacienda y la Seguridad Social…), para **no pedir documentos al ciudadano** (derecho del art. 28 de la Ley 39/2015) |
| **FACe** | **Punto General de Entrada de Facturas Electrónicas** de la AGE (formato **Facturae**). Los proveedores presentan aquí sus facturas. |
| **Inside** | Gestión de **documentos y expedientes electrónicos** conforme al ENI |
| **Archive** | **Archivo electrónico** de documentos y expedientes a largo plazo |
| **DIR3** (Directorio Común de unidades orgánicas y oficinas) | **Inventario** de las unidades y oficinas de todas las Administraciones, con un **código único** para cada una |
| **SIA** (Sistema de Información Administrativa) | **Catálogo** de los **procedimientos y servicios** de las Administraciones, con un código único por procedimiento |
| **Acceda** | Plataforma para crear **sedes y tramitar** procedimientos, pensada para organismos pequeños |
| **Pasarela de pagos** | Pago telemático de **tasas** (con la AEAT y entidades colaboradoras) |
| **Cloud SARA** / servicios en la nube | Alojamiento de servicios en los CPD de la SGAD |
| **CTT** (Centro de Transferencia de Tecnología) | **Directorio de aplicaciones** reutilizables de las Administraciones (art. 158 Ley 40/2015) |
| **PAe** (Portal de Administración Electrónica) | Portal informativo sobre administración electrónica: normativa, observatorio (**OBSAE**), CTT… |
| **datos.gob.es** | Catálogo de **datos abiertos** del sector público |

> [!IMPORTANT]
> **Derecho a no aportar documentos (art. 28 Ley 39/2015):** el ciudadano **no está obligado** a aportar documentos que ya estén en poder de cualquier Administración ni que hayan sido elaborados por ellas. La Administración los consulta por la **PID**, y se presume que el interesado lo autoriza salvo que **se oponga** expresamente. Este es el principio europeo **«solo una vez»** (*once only*).

```mermaid
flowchart LR
    subgraph ANTES["❌ Antes"]
      C1((Ciudadano)) -- "va a buscar un certificado" --> A1[Ayuntamiento]
      C1 -- "lo entrega en papel" --> M1[Ministerio]
    end
    subgraph AHORA["✅ Ahora (PID / SVD)"]
      C2((Ciudadano)) -- "solo hace la solicitud" --> M2[Ministerio]
      M2 -- "consulta por la PID" --> A2["Ayuntamiento<br/>(padrón)"]
    end
```

### 3.3 Ejemplo completo: un trámite de principio a fin

Ana solicita una ayuda del Ministerio:

1. Entra en el **PAGe** o en la **sede electrónica** del Ministerio (HTTPS + certificado de sede).
2. Se identifica con **Cl@ve Móvil** (pasarela Cl@ve).
3. Rellena el formulario. El sistema consulta su **identidad** y su **residencia** a través de la **PID**: no tiene que aportar el DNI ni el certificado de empadronamiento.
4. Firma la solicitud con **Cl@ve Firma** (certificado en la nube), y la valida **@firma**.
5. El **registro electrónico** emite un **recibo** con número, fecha y hora.
6. La solicitud se tramita en un **expediente electrónico** (Inside) y la firma el responsable con **Port@firmas**.
7. La resolución se notifica por **Notific@**; Ana la recibe en la **DEHú** y en su **Carpeta Ciudadana**, y recibe un aviso por correo electrónico.
8. El expediente cerrado se conserva en **Archive**.

## 4. Resumen para repasar

* **PAGe = administracion.gob.es** + **Carpeta Ciudadana** (expedientes, notificaciones, registros y datos).
* **Sede electrónica:** se crea por **resolución publicada en el BOE**; HTTPS y **certificado de sede**; el titular responde de la integridad, veracidad y actualización.
* **Identificarse ≠ firmar.** La firma solo se exige para solicitudes, declaraciones responsables, recursos, desistimientos y renuncias.
* **Cl@ve:** Cl@ve Móvil (antes PIN), Cl@ve permanente (+OTP), **Cl@ve Firma** (certificados en la nube); registro **básico** o **avanzado**.
* **REA:** apoderamientos (máximo **5 años**). **Habilit@:** funcionarios habilitados.
* **Red SARA** = intranet de las Administraciones, conectada con la red europea **sTESTA**.
* **SIR** (intercambio de registros, formato SICRES) · **Notific@ + DEHú** (notificaciones) · **PID/SVD** (consulta de datos, «solo una vez») · **FACe** (facturas) · **DIR3** (unidades) · **SIA** (procedimientos) · **Inside / Archive** (expediente y archivo) · **CTT** (aplicaciones reutilizables).

## 🧪 Test de autoevaluación

**1.** ¿Cuál es la dirección del Punto de Acceso General electrónico de la AGE?
- a) www.060.es
- b) administracion.gob.es
- c) sede.gob.es
- d) www.boe.es

<details><summary>Solución</summary>

**Correcta: b)** El PAGe de la AGE es administracion.gob.es, que contiene además la Carpeta Ciudadana.

</details>

**2.** ¿Cómo se crea una sede electrónica en el ámbito de la AGE?
- a) Por ley
- b) Por real decreto
- c) Por resolución del titular del órgano superior, publicada en el BOE
- d) Basta con contratar un dominio .gob.es

<details><summary>Solución</summary>

**Correcta: c)** Según el RD 203/2021, las sedes y sedes asociadas de la AGE se crean mediante resolución del titular del órgano superior correspondiente, que se publica en el BOE.

</details>

**3.** ¿Cuál de las siguientes modalidades de Cl@ve permite firmar documentos con certificados centralizados custodiados por la Administración?
- a) Cl@ve Móvil
- b) Cl@ve permanente
- c) Cl@ve Firma
- d) Cl@ve PIN

<details><summary>Solución</summary>

**Correcta: c)** Cl@ve Firma es la firma en la nube. Cl@ve Móvil (antes Cl@ve PIN) y Cl@ve permanente son sistemas de identificación.

</details>

**4.** ¿Qué servicio común permite el intercambio electrónico de asientos registrales entre Administraciones?
- a) DIR3
- b) SIR
- c) FACe
- d) SIA

<details><summary>Solución</summary>

**Correcta: b)** El Sistema de Interconexión de Registros (SIR) intercambia los asientos registrales en formato SICRES. DIR3 es el directorio de unidades, FACe el punto de entrada de facturas y SIA el catálogo de procedimientos.

</details>

**5.** ¿Qué plataforma permite a una Administración consultar los datos de un ciudadano que obran en poder de otra Administración?
- a) La Plataforma de Intermediación de Datos (PID)
- b) Notific@
- c) Port@firmas
- d) Archive

<details><summary>Solución</summary>

**Correcta: a)** La PID (y su Servicio de Verificación de Datos) hace efectivo el derecho a no aportar documentos que ya tenga la Administración.

</details>

**6.** ¿Qué es la Red SARA?
- a) Una red social para empleados públicos
- b) Una red privada que interconecta a las Administraciones Públicas españolas y a las instituciones europeas
- c) El sistema de registro electrónico de la AGE
- d) Un servicio de nube pública para ciudadanos

<details><summary>Solución</summary>

**Correcta: b)** SARA (Sistemas de Aplicaciones y Redes para las Administraciones) es una intranet que conecta a la AGE, las CCAA y las Entidades Locales, y enlaza con la red europea sTESTA.

</details>

**7.** Según la Ley 39/2015, la firma del interesado solo es obligatoria para:
- a) Consultar el estado de un expediente
- b) Formular solicitudes, presentar declaraciones responsables o comunicaciones, interponer recursos, desistir y renunciar
- c) Acceder a la Carpeta Ciudadana
- d) Cualquier trámite electrónico

<details><summary>Solución</summary>

**Correcta: b)** El art. 11.2 de la Ley 39/2015 limita la exigencia de firma a esos supuestos. Para el resto basta con identificarse.

</details>

**8.** ¿Qué es la DEHú?
- a) El directorio de unidades orgánicas
- b) La Dirección Electrónica Habilitada única, buzón donde el ciudadano consulta sus notificaciones
- c) El registro de apoderamientos
- d) La plataforma de facturas

<details><summary>Solución</summary>

**Correcta: b)** La DEHú es el buzón único de notificaciones electrónicas de las Administraciones adheridas.

</details>

**9.** ¿Qué directorio asigna un código único a cada unidad orgánica y oficina de las Administraciones Públicas?
- a) SIA
- b) DIR3
- c) CTT
- d) REA

<details><summary>Solución</summary>

**Correcta: b)** DIR3 es el Directorio Común de unidades orgánicas y oficinas. El SIA es el catálogo de procedimientos.

</details>

**10.** ¿Cuál es el periodo máximo de vigencia de un poder inscrito en el Registro Electrónico de Apoderamientos?
- a) 1 año
- b) 3 años
- c) 5 años
- d) Indefinido

<details><summary>Solución</summary>

**Correcta: c)** Los poderes inscritos tienen una validez máxima de 5 años, aunque pueden revocarse o prorrogarse antes.

</details>

**11.** ¿Qué protocolo utiliza la pasarela Cl@ve para transmitir las aserciones de identidad entre el proveedor de identidad y la sede?
- a) LDAP
- b) Kerberos
- c) SAML 2.0
- d) RADIUS

<details><summary>Solución</summary>

**Correcta: c)** Cl@ve se basa en SAML 2.0 para la federación de identidades.

</details>

**12.** ¿Qué servicio común es el Punto General de Entrada de Facturas Electrónicas de la AGE?
- a) FACe
- b) Facturae
- c) GEISER
- d) ORVE

<details><summary>Solución</summary>

**Correcta: a)** FACe es el punto de entrada. Facturae es el formato XML de la factura electrónica.

</details>

**13.** ¿Qué registro inscribe a los funcionarios que pueden identificar y firmar electrónicamente en nombre de un ciudadano que no dispone de medios electrónicos?
- a) Registro Electrónico de Apoderamientos
- b) Registro de Funcionarios Habilitados
- c) Registro Central de Personal
- d) Registro Electrónico Común

<details><summary>Solución</summary>

**Correcta: b)** Es el Registro de Funcionarios Habilitados (Habilit@).

</details>

**14.** El Centro de Transferencia de Tecnología (CTT) es:
- a) Un centro de formación de funcionarios TIC
- b) Un directorio de aplicaciones de las Administraciones para su libre reutilización
- c) Un CPD de la AGE
- d) Una empresa pública de telecomunicaciones

<details><summary>Solución</summary>

**Correcta: b)** El CTT es el directorio de aplicaciones reutilizables previsto en el art. 158 de la Ley 40/2015.

</details>
