# Tema 6. Sociedad de la información, identidad y firma electrónica, DNI electrónico

> **Programa oficial (resumen):** La sociedad de la información. Régimen jurídico de la identidad y la firma electrónica. El DNI electrónico. La Agenda Digital para España.

## Mapa del tema

```mermaid
mindmap
  root((Tema 6))
    Sociedad de la información
      LSSI Ley 34/2002
      Brecha digital
      España Digital
      Década Digital UE
    Identidad y firma
      eIDAS 910/2014
      eIDAS2 2024/1183
      Ley 6/2020
      Firma simple, avanzada, cualificada
      Sellos y servicios de confianza
      Formatos CAdES XAdES PAdES
    DNIe
      Chip y certificados
      DNI 3.0 y 4.0 NFC
      MiDNI
```

## 1. La sociedad de la información

### 1.1 Concepto

La **sociedad de la información** es aquella en la que la **creación, distribución y uso de la información** son la principal actividad económica, social y cultural, gracias a las **Tecnologías de la Información y la Comunicación (TIC)**.

Problemas que hay que resolver:

* **Brecha digital:** diferencia entre quien puede acceder y usar las TIC y quien no. Tiene varias dimensiones: de **acceso** (no tener conexión o dispositivo), de **uso** (no tener competencias digitales) y de **calidad de uso**. Afecta especialmente a las personas mayores, al medio rural, a las personas con menos ingresos y a las personas con discapacidad.
* **e-Inclusión:** políticas para que nadie quede fuera (formación en competencias digitales, accesibilidad, conectividad rural).
* **Confianza y seguridad:** identidad digital, protección de datos, ciberseguridad.

**Organismos españoles relevantes:**

| Organismo | Función |
|---|---|
| **Ministerio para la Transformación Digital y de la Función Pública** | Política de digitalización, telecomunicaciones, IA y administración digital |
| **Secretaría General de Administración Digital (SGAD)** | Dirige la transformación digital de la AGE (servicios comunes como Cl@ve, @firma, Notific@…) |
| **Red.es** | Entidad pública empresarial que ejecuta programas de impulso de la economía digital |
| **ONTSI** | Observatorio Nacional de Tecnología y Sociedad: estudios e indicadores |
| **INCIBE** | Instituto Nacional de Ciberseguridad (ciudadanos y empresas; teléfono **017**) |
| **CCN-CERT** | Centro Criptológico Nacional: ciberseguridad del sector público |

### 1.2 La Ley 34/2002 de servicios de la sociedad de la información y de comercio electrónico (LSSI)

La **LSSI** regula los **servicios de la sociedad de la información**: los que se prestan normalmente **a título oneroso** (o con actividad económica), **a distancia**, **por vía electrónica** y **a petición individual** del destinatario (tiendas online, buscadores, alojamiento web, correo comercial…).

| Materia | Regla principal |
|---|---|
| **Información general** | El prestador debe mostrar de forma permanente, fácil, directa y gratuita: nombre o denominación social, domicilio, correo electrónico, datos registrales, NIF… |
| **Comunicaciones comerciales** (art. 21) | **Prohibido** el envío de publicidad por correo electrónico o medios equivalentes **sin solicitud o autorización expresa** previa. **Excepción:** si existe una **relación contractual previa** y se publicitan productos **similares** a los contratados. Siempre debe ofrecerse una forma sencilla y gratuita de **darse de baja**. |
| **Cookies** (art. 22.2) | Para instalar cookies **no necesarias** hay que obtener el **consentimiento informado** del usuario. No necesitan consentimiento las cookies **técnicas** imprescindibles para prestar el servicio solicitado. |
| **Responsabilidad de los intermediarios** | Los operadores de redes, los de *caching*, los de **alojamiento** y los buscadores no responden por los contenidos ajenos, **salvo** que tengan **conocimiento efectivo** de su ilicitud y no actúen con diligencia para retirarlos |
| **Contratación electrónica** | Los contratos electrónicos son **válidos** y producen todos sus efectos; el soporte electrónico equivale al escrito |
| **Supervisión** | Ministerio competente en telecomunicaciones; en publicidad no deseada y cookies, la **AEPD** |

> [!NOTE]
> La UE ha aprobado además el **Reglamento de Servicios Digitales (DSA, Reglamento 2022/2065)** y el **Reglamento de Mercados Digitales (DMA, Reglamento 2022/1925)**, que imponen obligaciones adicionales a las plataformas en línea y a los grandes «guardianes de acceso».

### 1.3 Agenda Digital: de 2013 a 2030

```mermaid
timeline
    title Estrategias digitales en España y la UE
    2013 : Agenda Digital para España
    2020 : España Digital 2025
    2021 : Plan de Digitalización de las AAPP 2021-2025 : Plan Nacional de Competencias Digitales
    2022 : España Digital 2026 (actualización)
    2022-2030 : Década Digital de la UE (Brújula Digital 2030)
```

**La Agenda Digital para España (2013)** fue la primera estrategia nacional, alineada con la Agenda Digital para Europa. Tenía seis objetivos: fomentar el despliegue de redes ultrarrápidas, desarrollar la economía digital, mejorar la administración electrónica, reforzar la confianza en el ámbito digital, impulsar la I+D+i en las TIC, y promover la inclusión y la alfabetización digital.

**España Digital 2026** se estructura en **ejes** como: conectividad digital, impulso del 5G, ciberseguridad, **digitalización de las Administraciones Públicas**, digitalización de las empresas, proyectos tractores sectoriales, España como polo audiovisual, **competencias digitales**, **economía del dato e inteligencia artificial** y **derechos digitales** (Carta de Derechos Digitales de 2021).

**La Década Digital de la UE (2030)** fija cuatro puntos cardinales: **competencias digitales** (80 % de adultos con competencias básicas y 20 millones de especialistas TIC), **infraestructuras** seguras y sostenibles (Gigabit y 5G para todos), **transformación digital de las empresas** y **digitalización de los servicios públicos** (100 % de los servicios públicos clave en línea y acceso de todos los ciudadanos a su historia clínica electrónica y a una **identidad digital**).

## 2. La identidad y la firma electrónica: marco jurídico

```mermaid
flowchart TB
    EU["<b>Reglamento (UE) 910/2014 (eIDAS)</b><br/>modificado por el Reglamento (UE) 2024/1183 (eIDAS2)<br/>Directamente aplicable en toda la UE"] --> ES["<b>Ley 6/2020</b>, de 11 de noviembre,<br/>reguladora de determinados aspectos de<br/>los servicios electrónicos de confianza<br/>(deroga la Ley 59/2003 de firma electrónica)"]
    ES --> L39["<b>Ley 39/2015</b> y <b>Ley 40/2015</b><br/>Identificación y firma ante<br/>y de las Administraciones"]
    L39 --> RD["<b>RD 203/2021</b><br/>Reglamento de actuación y funcionamiento<br/>del sector público por medios electrónicos"]
```

### 2.1 El Reglamento eIDAS

El **Reglamento (UE) n.º 910/2014**, conocido como **eIDAS** (*electronic IDentification, Authentication and trust Services*), regula dos cosas:

1. **La identificación electrónica:** el reconocimiento mutuo entre Estados de los sistemas nacionales de identificación (por ejemplo, un ciudadano alemán puede identificarse en una sede española con su eID alemán). Define tres **niveles de seguridad**: **bajo**, **sustancial** y **alto**.
2. **Los servicios de confianza.**

| Servicio de confianza (eIDAS) | Para qué sirve |
|---|---|
| **Firma electrónica** | Que una **persona física** manifieste su conformidad |
| **Sello electrónico** | Garantizar el **origen e integridad** de documentos de una **persona jurídica** (un organismo, una empresa) |
| **Sello de tiempo electrónico** | Probar que unos datos **existían en un momento concreto** |
| **Entrega electrónica certificada** | Probar el envío y la recepción de datos (como un burofax digital) |
| **Autenticación de sitios web** | Certificados que garantizan quién está detrás de un sitio web |
| *Novedades de eIDAS2:* **archivo electrónico**, **declaraciones electrónicas de atributos**, **libros mayores electrónicos** (*ledgers*) y gestión remota de dispositivos de firma | |

**eIDAS2 (Reglamento 2024/1183)** crea la **Cartera Europea de Identidad Digital** (*European Digital Identity Wallet*): una aplicación que cada Estado debe ofrecer a sus ciudadanos para identificarse y guardar y compartir atributos (título universitario, carné de conducir…) de forma segura y bajo su control.

### 2.2 Tipos de firma electrónica

```mermaid
flowchart LR
    S["<b>Firma electrónica simple</b><br/>Datos en formato electrónico<br/>que el firmante usa para firmar<br/><i>Ej: escribir tu nombre al final<br/>de un correo, un PIN</i>"] --> A["<b>Firma avanzada</b><br/>+ vinculada de forma única<br/>+ identifica al firmante<br/>+ bajo su control exclusivo<br/>+ detecta modificaciones"]
    A --> Q["<b>Firma cualificada</b><br/>+ certificado cualificado<br/>+ dispositivo cualificado de<br/>creación de firma (DCCF)<br/><b>= firma manuscrita</b>"]
    style Q fill:#16a34a,color:#fff
```

| Requisito | Simple | Avanzada | Cualificada |
|---|---|---|---|
| Datos electrónicos asociados a otros datos | ✅ | ✅ | ✅ |
| Vinculada al firmante **de manera única** | | ✅ | ✅ |
| Permite **identificar** al firmante | | ✅ | ✅ |
| Creada con datos que el firmante puede usar **bajo su control exclusivo** con alto nivel de confianza | | ✅ | ✅ |
| Vinculada a los datos de modo que **cualquier modificación posterior sea detectable** | | ✅ | ✅ |
| Basada en un **certificado cualificado** | | | ✅ |
| Creada con un **dispositivo cualificado de creación de firma** | | | ✅ |
| **Efecto jurídico equivalente a la firma manuscrita** | | | ✅ |

> [!IMPORTANT]
> * **No se puede negar efecto jurídico** a una firma electrónica por el mero hecho de ser electrónica o de no ser cualificada.
> * Solo la **firma cualificada** tiene **automáticamente** el mismo valor que la firma manuscrita.
> * Una firma cualificada expedida en un Estado de la UE se reconoce como cualificada en **todos los demás**.

### 2.3 Certificados electrónicos

Un **certificado electrónico** es una declaración electrónica que **vincula unos datos de validación de firma** (la **clave pública**) **con una persona** y confirma, al menos, su nombre o seudónimo. Lo emite un **prestador de servicios de confianza** (también llamado **Autoridad de Certificación, AC**).

**Contenido típico de un certificado (estándar X.509 v3):**

| Campo | Ejemplo |
|---|---|
| Versión | 3 |
| Número de serie | 4A:2F:9B:… |
| Algoritmo de firma | sha256WithRSAEncryption |
| **Emisor** (*Issuer*) | AC FNMT Usuarios |
| **Validez** (desde / hasta) | 01/03/2026 – 01/03/2030 |
| **Sujeto** (*Subject*) | CN = GARCIA LOPEZ ANA - 12345678Z |
| **Clave pública** del sujeto | RSA 2048 bits |
| Extensiones | Uso de la clave, políticas, punto de distribución de la CRL, OCSP |
| **Firma de la AC** | Firma digital del emisor sobre todo lo anterior |

**Datos clave de la Ley 6/2020:**

* Los **certificados cualificados** tienen una **vigencia máxima de 5 años**.
* La **identificación** de quien solicita un certificado cualificado exige su **presencia física** o métodos de identificación a distancia (como el vídeo) que aporten una seguridad equivalente.
* En los certificados de persona física debe figurar su **nombre y apellidos** y su **número de DNI, NIE o NIF** (o un seudónimo identificado como tal).
* Los prestadores de servicios cualificados deben constituir una **garantía** (seguro de responsabilidad civil de al menos **1.500.000 euros**).
* Los prestadores se publican en la **Lista de Confianza de Prestadores de Servicios Electrónicos de Confianza (TSL)**, que en España mantiene el ministerio competente en digitalización.

**¿Cómo se comprueba si un certificado sigue siendo válido?**

| Método | Cómo funciona |
|---|---|
| **CRL** (*Certificate Revocation List*) | La AC publica periódicamente una **lista de certificados revocados**. Hay que descargarla entera y buscar. |
| **OCSP** (*Online Certificate Status Protocol*) | Se pregunta **en tiempo real** a un servidor: «¿el certificado n.º X es válido?». Responde *good*, *revoked* o *unknown*. |

**Prestadores habituales en España:** la **FNMT-RCM** (Fábrica Nacional de Moneda y Timbre, CERES), la **Dirección General de la Policía** (DNIe), Camerfirma, ANF AC, Firmaprofesional, Izenpe (País Vasco), ACCV (Comunidad Valenciana)…

**Tipos de certificados que usa la Administración** (Ley 40/2015 y RD 203/2021):

| Certificado | Para |
|---|---|
| De **persona física** | Ciudadanos |
| De **representante** de persona jurídica | Administradores de empresas |
| De **empleado público** | Que el funcionario firme en nombre del órgano (identifica al empleado, su NIF y el órgano) |
| De **sede electrónica** | Identificar la sede y establecer comunicaciones seguras (HTTPS) |
| De **sello electrónico** de órgano | Actuación administrativa **automatizada** (por ejemplo, un justificante de registro) |

### 2.4 Cómo funciona una firma digital (técnicamente)

```mermaid
sequenceDiagram
    participant A as Ana (firmante)
    participant D as Documento
    participant B as Juan (verificador)
    A->>D: 1. Calcula el hash del documento (SHA-256)
    A->>A: 2. Cifra el hash con su CLAVE PRIVADA → firma
    A->>B: 3. Envía documento + firma + certificado
    B->>B: 4. Descifra la firma con la CLAVE PÚBLICA de Ana (del certificado) → hash original
    B->>B: 5. Calcula de nuevo el hash del documento recibido
    B->>B: 6. ¿Coinciden los dos hashes? → íntegro y auténtico
    B->>B: 7. Comprueba el certificado: confianza en la AC y estado (CRL/OCSP)
```

La firma digital garantiza:

* **Autenticidad:** sabemos quién firmó (solo Ana tiene su clave privada).
* **Integridad:** si alguien cambia una coma del documento, el hash no coincidirá.
* **No repudio:** Ana no puede negar haberlo firmado.

> [!WARNING]
> La firma digital **no garantiza la confidencialidad**: el documento viaja legible. Para la confidencialidad hay que **cifrar** (con la clave **pública del destinatario**). Lo verás en el Bloque IV, tema 5.

### 2.5 Formatos de firma electrónica

| Formato | Basado en | Uso típico |
|---|---|---|
| **CAdES** | CMS / PKCS#7 (binario) | Cualquier fichero; firma «separada» (*detached*) o «implícita» |
| **XAdES** | **XML** (XMLDSig) | Facturas electrónicas (Facturae), documentos XML |
| **PAdES** | **PDF** | Documentos PDF firmados que se ven con el lector |
| **ASiC** | Contenedor ZIP | Agrupar documentos y sus firmas |
| JAdES | JSON | Firmas en APIs y servicios web |

**Modalidades por la posición de la firma:**

* **Attached / implícita (enveloping):** la firma **contiene** al documento.
* **Enveloped:** la firma va **dentro** del documento (típico de XAdES y PAdES).
* **Detached / explícita:** la firma va en un **fichero separado**.

**Niveles de firma longeva** (para que sea verificable durante años): **B** (básica), **T** (con **sello de tiempo**), **LT** (con la información de validación: certificados y respuestas OCSP/CRL) y **LTA** (con sellos de tiempo de archivo periódicos). Por ejemplo, **XAdES-T** o **PAdES-LTA**.

**Herramientas de la Administración española:**

| Herramienta | Función |
|---|---|
| **AutoFirma** | Aplicación de escritorio para **firmar** documentos desde el navegador o localmente |
| **Cliente @firma móvil** | Firma desde el móvil |
| **Cl@ve Firma** | **Firma en la nube** con certificados centralizados custodiados por la Administración |
| **@firma** | **Plataforma de validación** de certificados y firmas de la AGE |
| **VALIDe** | Servicio web para **validar** firmas y certificados |
| **Port@firmas** | Circuitos de firma de documentos dentro de la Administración |
| **TS@** | Plataforma de **sellado de tiempo** de la AGE |

## 3. El DNI electrónico (DNIe)

### 3.1 Qué es

El **DNI electrónico** es el DNI que incorpora un **chip** con **certificados electrónicos**. Permite **acreditar electrónicamente la identidad** y **firmar** documentos con firma **cualificada**. Lo expide la **Dirección General de la Policía**, que actúa como **prestador de servicios de confianza**. Su regulación básica es el **RD 1553/2005**, de 23 de diciembre.

```mermaid
timeline
    title Evolución del DNI electrónico
    2006 : DNIe 1.0 (primer chip con certificados)
    2015 : DNI 3.0 (chip con interfaz NFC, sin contacto)
    2021 : DNI 4.0 (formato europeo, Reglamento UE 2019/1157)
    2024 : App MiDNI (DNI en el móvil)
```

### 3.2 Contenido del chip

| Elemento | Detalle |
|---|---|
| **Certificado de autenticación** | Para **identificarse** (por ejemplo, entrar en una sede electrónica). Garantiza la identidad, no el contenido de los datos. |
| **Certificado de firma** | Para **firmar** documentos con firma electrónica **cualificada** (no repudio) |
| Claves privadas | Se generan y quedan **dentro del chip**: nunca salen de él |
| Datos de filiación | Los mismos que están impresos en la tarjeta |
| Imagen digitalizada | Fotografía y firma manuscrita |
| Datos biométricos | Huellas dactilares (solo accesibles por las autoridades) |

**Cómo se usa:**

* Con un **lector de tarjetas** con contactos y el **PIN** (de 8 a 16 caracteres).
* Desde el DNI 3.0, también **sin contacto** (con un móvil con **NFC**). Para establecer el canal seguro se usa el **número CAN**, de **6 dígitos**, impreso en el anverso.
* El PIN puede cambiarse o desbloquearse en los **Puntos de Actualización del DNIe (PAD)** de las oficinas de expedición. Si se introduce mal **3 veces**, el PIN se **bloquea**.

### 3.3 Validez del DNI (como documento)

| Edad del titular | Validez |
|---|---|
| Menos de 5 años | 2 años |
| De 5 a 29 años | 5 años |
| De 30 a 69 años | 10 años |
| 70 años o más | Permanente |

> [!NOTE]
> Los **certificados** del chip tienen su propia **vigencia**, que puede ser **menor** que la del documento físico. Se renuevan en los Puntos de Actualización o en las oficinas.

### 3.4 MiDNI

Desde 2024 la **aplicación MiDNI** permite llevar el DNI en el **móvil** y acreditar la identidad presencialmente mediante un **código QR**, con tres niveles de datos según el caso (mínimo, edad o datos completos). Tiene la **misma validez** que el DNI físico en las situaciones previstas en su regulación.

## 4. Resumen para repasar

* **LSSI (Ley 34/2002):** spam prohibido sin consentimiento (salvo **relación contractual previa** y productos similares); **cookies** no técnicas con **consentimiento informado**.
* **eIDAS (Reglamento 910/2014)** + **eIDAS2 (2024/1183)**, que crea la **Cartera Europea de Identidad Digital**. En España, la **Ley 6/2020** (derogó la Ley 59/2003).
* Firma **simple → avanzada → cualificada** (certificado cualificado + dispositivo cualificado) = **firma manuscrita**.
* **Sello electrónico** = persona jurídica; **sello de tiempo** = prueba de existencia en un momento.
* Certificados cualificados: **máximo 5 años**. Validación: **CRL** (lista) u **OCSP** (en línea).
* Formatos: **CAdES** (binario), **XAdES** (XML), **PAdES** (PDF). Niveles B, T, LT, LTA.
* **DNIe:** certificados de **autenticación** y **firma**; DNI 3.0 con **NFC** y **CAN de 6 dígitos**; DNI 4.0 europeo; **MiDNI** en el móvil.

## 🧪 Test de autoevaluación

**1.** ¿Qué norma europea regula la identificación electrónica y los servicios de confianza?
- a) Reglamento (UE) 2016/679
- b) Reglamento (UE) 910/2014
- c) Directiva 1999/93/CE
- d) Reglamento (UE) 2022/2065

<details><summary>Solución</summary>

**Correcta: b)** Es el Reglamento eIDAS (910/2014), modificado por el Reglamento 2024/1183 (eIDAS2). El 2016/679 es el RGPD, la Directiva 1999/93/CE era la antigua directiva de firma y el 2022/2065 es la Ley de Servicios Digitales.

</details>

**2.** ¿Qué ley española regula actualmente los servicios electrónicos de confianza?
- a) Ley 59/2003
- b) Ley 34/2002
- c) Ley 6/2020
- d) Ley 11/2007

<details><summary>Solución</summary>

**Correcta: c)** La Ley 6/2020, de 11 de noviembre, derogó la Ley 59/2003 de firma electrónica. La Ley 34/2002 es la LSSI y la Ley 11/2007 era la antigua ley de acceso electrónico.

</details>

**3.** ¿Qué tipo de firma electrónica tiene un efecto jurídico equivalente al de la firma manuscrita?
- a) La firma electrónica simple
- b) La firma electrónica avanzada
- c) La firma electrónica cualificada
- d) Cualquier firma electrónica basada en un certificado

<details><summary>Solución</summary>

**Correcta: c)** Según el art. 25.2 de eIDAS, la firma cualificada tiene un efecto jurídico equivalente al de la firma manuscrita.

</details>

**4.** ¿Qué servicio de confianza permite garantizar el origen y la integridad de un documento emitido por una persona jurídica?
- a) La firma electrónica
- b) El sello electrónico
- c) El sello de tiempo
- d) La entrega electrónica certificada

<details><summary>Solución</summary>

**Correcta: b)** El sello electrónico es el equivalente de la firma para las personas jurídicas. La firma electrónica es de personas físicas y el sello de tiempo prueba la existencia de datos en un momento concreto.

</details>

**5.** ¿Cuál es la vigencia máxima de los certificados cualificados según la Ley 6/2020?
- a) 2 años
- b) 3 años
- c) 4 años
- d) 5 años

<details><summary>Solución</summary>

**Correcta: d)** El art. 4 de la Ley 6/2020 fija un periodo de vigencia máximo de 5 años.

</details>

**6.** ¿Qué protocolo permite consultar en tiempo real el estado de revocación de un certificado?
- a) CRL
- b) OCSP
- c) LDAP
- d) SCEP

<details><summary>Solución</summary>

**Correcta: b)** OCSP (Online Certificate Status Protocol) responde en línea si un certificado es válido, revocado o desconocido. La CRL es una lista que se descarga completa.

</details>

**7.** Un formato de firma electrónica basado en XML es:
- a) CAdES
- b) PAdES
- c) XAdES
- d) ASiC

<details><summary>Solución</summary>

**Correcta: c)** XAdES está basado en XML. CAdES se basa en CMS (binario), PAdES en PDF y ASiC es un contenedor ZIP.

</details>

**8.** ¿Qué número debe introducirse para usar el DNI 3.0 sin contacto (NFC) desde un móvil?
- a) El PIN de 4 dígitos
- b) El número CAN de 6 dígitos impreso en el documento
- c) El número de soporte
- d) El código PUK

<details><summary>Solución</summary>

**Correcta: b)** El CAN (Card Access Number) es un número de 6 dígitos impreso en el anverso que permite establecer el canal seguro por NFC. El PIN se pide después para usar las claves privadas.

</details>

**9.** ¿Qué certificados contiene el chip del DNI electrónico?
- a) Solo un certificado de firma
- b) Un certificado de autenticación y un certificado de firma
- c) Un certificado de sede electrónica y otro de sello
- d) Un certificado de empleado público

<details><summary>Solución</summary>

**Correcta: b)** El DNIe contiene un certificado de autenticación (para identificarse) y otro de firma (para firmar con firma cualificada).

</details>

**10.** Según la LSSI, una empresa puede enviar publicidad por correo electrónico sin consentimiento expreso previo si:
- a) Nunca, en ningún caso
- b) El destinatario es una persona jurídica
- c) Existe una relación contractual previa y la publicidad se refiere a productos o servicios similares a los contratados
- d) El correo incluye la palabra «publicidad» en el asunto

<details><summary>Solución</summary>

**Correcta: c)** Es la excepción del art. 21.2 LSSI. Además, debe ofrecerse siempre la posibilidad de oponerse de forma sencilla y gratuita.

</details>

**11.** La firma digital, por sí sola, NO garantiza:
- a) La integridad del documento
- b) La autenticidad del firmante
- c) El no repudio
- d) La confidencialidad del documento

<details><summary>Solución</summary>

**Correcta: d)** La firma garantiza autenticidad, integridad y no repudio. Para la confidencialidad hay que cifrar el documento.

</details>

**12.** ¿Qué novedad principal introduce el Reglamento (UE) 2024/1183 (eIDAS2)?
- a) La firma electrónica avanzada
- b) La Cartera Europea de Identidad Digital
- c) La obligación de usar el DNIe
- d) El sello de tiempo

<details><summary>Solución</summary>

**Correcta: b)** eIDAS2 crea la Cartera Europea de Identidad Digital (EUDI Wallet), que cada Estado miembro debe ofrecer a sus ciudadanos.

</details>

**13.** ¿Qué herramienta de la AGE permite validar firmas y certificados electrónicos a través de una web?
- a) AutoFirma
- b) VALIDe
- c) Port@firmas
- d) Cl@ve PIN

<details><summary>Solución</summary>

**Correcta: b)** VALIDe es el servicio web de validación. AutoFirma sirve para firmar, Port@firmas gestiona circuitos de firma y Cl@ve PIN es un sistema de identificación.

</details>

**14.** En una firma longeva, ¿qué añade el nivel «T» (por ejemplo, XAdES-T)?
- a) Un cifrado del documento
- b) Un sello de tiempo
- c) El certificado raíz de la AC
- d) Una segunda firma del firmante

<details><summary>Solución</summary>

**Correcta: b)** El nivel T añade un sello de tiempo que prueba el momento en que existía la firma.

</details>
