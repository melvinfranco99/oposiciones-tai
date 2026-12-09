# Tema 8. Procedimiento electrónico, ENS, ENI y guías CCN-STIC

> **Programa oficial (resumen):** Acceso electrónico de los ciudadanos a los servicios públicos. La gestión electrónica de los procedimientos: registros y notificaciones. El Esquema Nacional de Seguridad y el Esquema Nacional de Interoperabilidad. Normas técnicas de interoperabilidad. Guías CCN-STIC de la serie 800.

## Mapa del tema

```mermaid
mindmap
  root((Tema 8))
    Ley 39/2015
      Obligados electrónicos
      Registros
      Plazos
      Silencio
      Notificaciones
      Recursos
    Ley 40/2015
      Sede y portal
      Actuación automatizada
      CSV
      Reutilización
    RD 203/2021
    ENS RD 311/2022
      Principios
      Dimensiones CITAD
      Categorías
      Medidas org op mp
      Auditoría
    ENI RD 4/2010
      NTI
      Documento y expediente
    CCN-STIC 800
```

## 1. Las leyes de la Administración electrónica

```mermaid
flowchart LR
    A["<b>Ley 39/2015</b><br/>Procedimiento Administrativo Común<br/>(relación AAPP ↔ ciudadano)"] --- B["<b>Ley 40/2015</b><br/>Régimen Jurídico del Sector Público<br/>(funcionamiento interno y relaciones<br/>entre Administraciones)"]
    A --> C["<b>RD 203/2021</b><br/>Reglamento de actuación y funcionamiento<br/>del sector público por medios electrónicos"]
    B --> C
    B --> D["<b>RD 311/2022</b><br/>Esquema Nacional de Seguridad"]
    B --> E["<b>RD 4/2010</b><br/>Esquema Nacional de Interoperabilidad<br/>+ Normas Técnicas (NTI)"]
```

Las dos leyes de 2015 derogaron la Ley 30/1992 y la **Ley 11/2007** (de acceso electrónico de los ciudadanos a los servicios públicos). Con ellas, **la tramitación electrónica es la forma normal de actuar** de las Administraciones: el papel pasa a ser la excepción.

## 2. Ley 39/2015: el procedimiento electrónico

### 2.1 ¿Quién está obligado a relacionarse electrónicamente? (art. 14)

| Personas físicas | Obligados (art. 14.2) |
|---|---|
| **Pueden elegir** el medio (electrónico o no) y cambiarlo en cualquier momento, salvo que estén obligadas | 1. **Personas jurídicas** (empresas, asociaciones…) |
| | 2. **Entidades sin personalidad jurídica** (comunidades de bienes, herencias yacentes…) |
| | 3. **Profesionales con colegiación obligatoria**, en los trámites del ejercicio de su actividad (abogados, arquitectos, notarios…) |
| | 4. Quienes **representen** a un obligado |
| | 5. **Los empleados de las Administraciones**, en los trámites que hagan **por razón de su condición de empleado público** |

> [!TIP]
> **Ejemplo:** tú, como opositor, puedes elegir presentar tu solicitud en papel o por Internet (aunque la convocatoria del TAI exige expresamente la vía electrónica, porque los reglamentos pueden ampliar la obligación a colectivos con capacidad técnica). Cuando ya seas funcionario TAI, tus trámites como empleado público serán **obligatoriamente electrónicos**.

### 2.2 Registros (art. 16)

* Cada Administración tiene un **Registro Electrónico General** (en la AGE, el **REC**), plenamente **interoperable** con los demás.
* Los documentos pueden presentarse:
  1. En el **registro electrónico** de la Administración a la que se dirigen o de cualquier otra Administración.
  2. En las **oficinas de Correos**.
  3. En las **representaciones diplomáticas** u oficinas consulares de España en el extranjero.
  4. En las **Oficinas de Asistencia en Materia de Registros (OAMR)**.
  5. En cualquier otro lugar que establezcan las normas.
* Las OAMR **digitalizan** los documentos en papel y los devuelven al interesado (salvo excepciones).
* **El registro electrónico funciona las 24 horas de los 365 días del año.** Lo que se presenta en un **día inhábil** se entiende presentado a la **primera hora del primer día hábil siguiente**.
* El registro emite automáticamente un **recibo** con número, fecha y hora de presentación.

### 2.3 Cómputo de plazos (art. 30)

| Plazo expresado en | Cómo se cuenta |
|---|---|
| **Horas** | Son **hábiles** todas las horas de un día hábil. Se cuentan de hora en hora y de minuto en minuto. No pueden superar 24 horas (si no, se expresan en días). |
| **Días** | Se entienden **hábiles**: se excluyen los **sábados, domingos y festivos**. Si un plazo es de días naturales, lo dice expresamente. |
| **Meses o años** | **De fecha a fecha**, desde el día siguiente a la notificación o publicación. Si en el mes de vencimiento no hay día equivalente, el plazo termina el **último día del mes**. |
| Último día inhábil | Se prorroga al **primer día hábil siguiente** |

**Ejemplo:** te notifican una resolución el **martes 10 de marzo** y tienes **10 días** para alegar. El primer día es el miércoles 11. Contando solo de lunes a viernes no festivos, el plazo termina el **martes 24 de marzo**.

```mermaid
gantt
    title Plazo de 10 días hábiles (notificación el martes 10 de marzo)
    dateFormat  YYYY-MM-DD
    axisFormat  %d
    excludes    weekends
    section Plazo
    Notificación         :milestone, 2026-03-10, 0d
    10 días hábiles      :a1, 2026-03-11, 10d
```

**Plazos que hay que saber de memoria:**

| Trámite | Plazo |
|---|---|
| **Subsanar** una solicitud | **10 días** (ampliable 5 días más, salvo en procesos selectivos o de concurrencia competitiva) |
| Trámite de **audiencia** | Entre **10 y 15 días** |
| **Información pública** | Mínimo **20 días** |
| Plazo máximo para resolver **si la norma no dice nada** | **3 meses** |
| Plazo máximo que puede fijar una norma (salvo ley o Derecho UE) | **6 meses** |
| Notificar una resolución desde que se dicta | **10 días** |
| **Ampliación de plazos** | Como máximo la **mitad** del plazo inicial |
| **Tramitación de urgencia** | Los plazos se reducen a la **mitad** (salvo los de presentación de solicitudes y recursos) |

### 2.4 El silencio administrativo

La Administración tiene la **obligación de resolver** siempre. Pero, si no lo hace en plazo, la ley fija qué ocurre:

```mermaid
flowchart TB
    P{"¿Cómo se inició<br/>el procedimiento?"} -- "A solicitud del interesado" --> S["Regla general:<br/><b>silencio ESTIMATORIO</b> (positivo)"]
    S --> X["Excepciones → <b>desestimatorio</b>:<br/>• derecho de petición (art. 29 CE)<br/>• transferir facultades sobre el dominio<br/>  público o el servicio público<br/>• actividades que dañen el medio ambiente<br/>• responsabilidad patrimonial<br/>• impugnación de actos (recursos)<br/>• revisión de oficio a solicitud<br/>• cuando lo diga una ley o el Derecho UE"]
    P -- "De oficio" --> O1["Si podía dar derechos o ventajas:<br/><b>desestimatorio</b>"]
    P -- "De oficio" --> O2["Si era sancionador o de intervención:<br/><b>caducidad</b>"]
```

> [!WARNING]
> **Caso especial:** en un **recurso de alzada** interpuesto contra una desestimación **por silencio**, si la Administración vuelve a no resolver, el silencio es **estimatorio**.

### 2.5 Notificaciones electrónicas (arts. 40–46)

* Se practican **preferentemente por medios electrónicos** y, en todo caso, cuando el interesado está obligado.
* Se practican mediante **comparecencia en la sede electrónica** de la Administración, mediante la **Dirección Electrónica Habilitada única (DEHú)**, o por ambos sistemas.
* La notificación se entiende **practicada** en el momento en que se **accede a su contenido**.
* Se entiende **rechazada** cuando han transcurrido **10 días naturales** desde su puesta a disposición sin que se acceda a su contenido. Con ello se da por **cumplida la obligación de notificar** y el procedimiento sigue adelante.
* La Administración envía un **aviso** al correo electrónico o al móvil que haya indicado el interesado, pero ese aviso **no es la notificación** (si falla, la notificación sigue siendo válida).
* Cuando el interesado es desconocido o no se puede practicar, se publica un **anuncio en el BOE** (Tablón Edictal Único).

### 2.6 Las fases del procedimiento y los recursos

```mermaid
flowchart LR
    I["1. Iniciación<br/>(de oficio o a solicitud)"] --> O["2. Ordenación<br/>(impulso de oficio,<br/>orden de incoación)"]
    O --> IN["3. Instrucción<br/>(alegaciones, prueba,<br/>informes, audiencia)"]
    IN --> F["4. Finalización<br/>(resolución, desistimiento,<br/>renuncia, caducidad,<br/>imposibilidad material)"]
    F --> E["5. Ejecución"]
```

| Recurso | Contra qué | Plazo para interponerlo | Plazo para resolver | Silencio |
|---|---|---|---|---|
| **Alzada** | Actos que **no ponen fin** a la vía administrativa | **1 mes** (acto expreso) | **3 meses** | Desestimatorio (salvo el caso especial anterior) |
| **Potestativo de reposición** | Actos que **ponen fin** a la vía administrativa (alternativa al contencioso) | **1 mes** | **1 mes** | Desestimatorio |
| **Extraordinario de revisión** | Actos firmes, por causas tasadas (error de hecho, documentos nuevos…) | **4 años** o **3 meses** según la causa | **3 meses** | Desestimatorio |

> [!NOTE]
> Si el acto **no es expreso** (silencio), la alzada y la reposición pueden interponerse **en cualquier momento** a partir del día siguiente a aquel en que se produzcan los efectos del silencio.

## 3. Ley 40/2015: el funcionamiento electrónico del sector público

| Artículo | Contenido |
|---|---|
| **38. Sede electrónica** | Dirección electrónica, disponible para los ciudadanos a través de redes de telecomunicaciones, cuya **titularidad** corresponde a una Administración. El titular **responde de la integridad, veracidad y actualización** de la información y los servicios. Usa **comunicaciones seguras** y un **certificado de sede**. |
| **39. Portal de internet** | Punto de acceso electrónico cuya titularidad corresponde a una Administración y que permite acceder a la **información publicada** y, en su caso, a la sede |
| **40. Identificación de las Administraciones** | Mediante **certificados** de sede o de **sello electrónico** |
| **41. Actuación administrativa automatizada** | Cualquier acto realizado **íntegramente por medios electrónicos**, en el que **no ha intervenido de forma directa un empleado público**. Debe establecerse previamente el **órgano competente** para definir las especificaciones, programar, mantener, supervisar y controlar la calidad, y **auditar** el sistema y su código fuente. |
| **42. Firma de la actuación automatizada** | **Sello electrónico** de la Administración u órgano, o **Código Seguro de Verificación (CSV)** vinculado a la Administración, que permite comprobar la integridad del documento **accediendo a la sede electrónica** |
| **43. Firma del personal** | Firma electrónica del titular del órgano o del empleado público (**certificado de empleado público**) |
| **44. Intercambio de datos en entornos cerrados** | Los documentos electrónicos transmitidos en **entornos cerrados** de comunicación se consideran válidos a efectos de autenticación e identificación |
| **46. Archivo electrónico** | Todos los documentos de las actuaciones administrativas se almacenan **por medios electrónicos** |
| **155. Transmisiones de datos** | Cada Administración facilita el acceso de las demás a los datos de los interesados que tenga, con las garantías de protección de datos |
| **156. ENI y ENS** | Definición de ambos esquemas |
| **157. Reutilización de sistemas y aplicaciones** | Las Administraciones pondrán a disposición de las demás las **aplicaciones de su propiedad** y podrán declararlas como **de fuentes abiertas**. Deben consultar el **Directorio general de aplicaciones** antes de adquirir o desarrollar una nueva. |
| **158. Transferencia de tecnología** | Directorios de aplicaciones para su libre reutilización: el **Centro de Transferencia de Tecnología (CTT)** en la AGE |

> [!TIP]
> **El CSV** es ese código que aparece al pie de muchos documentos de la Administración, del tipo «*Puede comprobar la autenticidad de este documento en https://sede.xxx.gob.es con el código CSV: GEN-1a2b-3c4d…*».

**RD 203/2021, Reglamento de actuación y funcionamiento del sector público por medios electrónicos:** desarrolla las dos leyes. Regula, entre otras cosas, el **Punto de Acceso General electrónico (PAGe)**, la **Carpeta Ciudadana**, las sedes y subsedes, el **Registro Electrónico de Apoderamientos**, el **Registro de Funcionarios Habilitados**, la **DEHú**, el archivo electrónico único, el expediente electrónico, las **copias auténticas** y la **actuación administrativa automatizada**.

## 4. El Esquema Nacional de Seguridad (ENS)

### 4.1 Qué es

El **ENS** está regulado por el **Real Decreto 311/2022, de 3 de mayo** (que derogó el RD 3/2010). Su finalidad es crear las **condiciones de confianza** en el uso de los medios electrónicos mediante **medidas para garantizar la seguridad** de los sistemas, los datos, las comunicaciones y los servicios electrónicos.

**Ámbito:** todo el **sector público** y también los **proveedores privados** que prestan servicios o soluciones a las entidades públicas (por ejemplo, una empresa que aloja en la nube una aplicación de un ministerio debe cumplir el ENS).

### 4.2 Principios básicos (art. 5)

1. **Seguridad como proceso integral.**
2. **Gestión de la seguridad basada en los riesgos.**
3. **Prevención, detección, respuesta y conservación.**
4. Existencia de **líneas de defensa**.
5. **Vigilancia continua**.
6. **Reevaluación periódica**.
7. **Diferenciación de responsabilidades**.

### 4.3 Las dimensiones de la seguridad

| Dimensión | Sigla | Pregunta que responde |
|---|---|---|
| **Confidencialidad** | **C** | ¿Solo acceden quienes están autorizados? |
| **Integridad** | **I** | ¿Los datos son correctos y no han sido alterados? |
| **Trazabilidad** | **T** | ¿Sabemos quién hizo qué y cuándo? |
| **Autenticidad** | **A** | ¿Es quien dice ser? ¿El dato viene de donde dice? |
| **Disponibilidad** | **D** | ¿El servicio está accesible cuando se necesita? |

> [!TIP]
> **«CITAD»** (o «**D**-**I**-**C**-**A**-**T**», «Dicat»). La tríada clásica de la seguridad es **CID** (o **CIA** en inglés): Confidencialidad, Integridad y Disponibilidad. El ENS añade **Trazabilidad** y **Autenticidad**.

### 4.4 Categorización de los sistemas

1. Se valora el impacto que tendría un incidente en **cada dimensión**, con los niveles **BAJO, MEDIO o ALTO** (según el perjuicio: limitado, grave o muy grave).
2. La **categoría del sistema** es la del **nivel más alto** de cualquiera de sus dimensiones.

| Si alguna dimensión es… | La categoría del sistema es… |
|---|---|
| Como máximo BAJO en todas | **BÁSICA** |
| Al menos una MEDIO (y ninguna ALTO) | **MEDIA** |
| Al menos una ALTO | **ALTA** |

**Ejemplo:** el sistema de nóminas de un ministerio tiene C = MEDIO, I = ALTO, T = MEDIO, A = MEDIO y D = BAJO. Su categoría es **ALTA**, porque la integridad es ALTA.

```mermaid
flowchart LR
    V["Valorar C, I, T, A, D<br/>(BAJO / MEDIO / ALTO)"] --> M["Tomar el máximo"]
    M --> CAT{"Categoría"}
    CAT --> B[BÁSICA]
    CAT --> ME[MEDIA]
    CAT --> AL[ALTA]
    CAT --> MED["Aplicar las medidas del Anexo II<br/>que corresponden a esa categoría<br/>→ Declaración de aplicabilidad"]
```

### 4.5 Las medidas de seguridad (Anexo II)

| Grupo | Prefijo | Ejemplos |
|---|---|---|
| **Marco organizativo** | **org** | Política de seguridad (org.1), normativa de seguridad (org.2), procedimientos de seguridad (org.3), proceso de autorización (org.4) |
| **Marco operacional** | **op** | Planificación (análisis de riesgos, arquitectura), **control de acceso** (identificación, autenticación, privilegios), explotación (inventario, configuración, mantenimiento, gestión de incidentes, registro de actividad), servicios externos, servicios en la nube, continuidad del servicio, monitorización |
| **Medidas de protección** | **mp** | Instalaciones e infraestructuras, gestión del personal (formación, concienciación), protección de los equipos (puesto despejado, bloqueo), comunicaciones (perímetro, cifrado), soportes de información, aplicaciones informáticas, **información** (datos personales, firma, sellos de tiempo, copias de seguridad), **servicios** (correo, web, DoS) |

### 4.6 Roles y organización

| Rol | Función |
|---|---|
| **Responsable de la información** | Determina los **requisitos de seguridad de la información** (valora las dimensiones de los datos) |
| **Responsable del servicio** | Determina los **requisitos de seguridad de los servicios** |
| **Responsable de la seguridad** | Determina las **decisiones** para satisfacer esos requisitos; supervisa la implantación |
| **Responsable del sistema** | Desarrolla, opera y mantiene el sistema durante su ciclo de vida |

> [!IMPORTANT]
> **Principio de diferenciación de responsabilidades:** el **responsable de la seguridad** debe ser **distinto** del **responsable del sistema**. El primero decide y vigila; el segundo opera. No pueden ser la misma persona, para evitar que alguien se controle a sí mismo.

**Política de seguridad:** cada organismo debe tener una política de seguridad aprobada por su **órgano superior**, que fije los objetivos, el marco normativo, los roles y la estructura (normalmente un **Comité de Seguridad de la Información**).

### 4.7 Conformidad y auditoría

| Categoría | Cómo se demuestra la conformidad | Auditoría |
|---|---|---|
| **BÁSICA** | **Autoevaluación** → **Declaración de Conformidad** | Autoevaluación (o auditoría si se prefiere) |
| **MEDIA** o **ALTA** | **Auditoría formal** → **Certificación de Conformidad** | **Auditoría ordinaria al menos cada 2 años**, y **extraordinaria** cuando hay cambios sustanciales |

**Otras piezas del ENS:**

* **Perfiles de cumplimiento específicos:** conjuntos de medidas adaptados a colectivos concretos (por ejemplo, para entidades locales o universidades).
* **Informe del estado de la seguridad:** las entidades reportan anualmente su estado mediante la herramienta **INES** del CCN.
* **Respuesta a incidentes:** los incidentes significativos se notifican al **CCN-CERT** (sector público). El CCN-CERT es la **capacidad de respuesta** a incidentes de seguridad de la información del **Centro Criptológico Nacional**, adscrito al **Centro Nacional de Inteligencia (CNI)**.

**Herramientas del CCN:** **PILAR** (análisis y gestión de riesgos, según la metodología **MAGERIT**), **INES** (informe del estado de la seguridad), **LUCÍA** (gestión de incidentes), **CLAUDIA** y **microCLAUDIA** (protección contra *ransomware* en el puesto), **CARMEN** (detección de amenazas persistentes avanzadas), **ANA** (automatización de la normalización y auditoría), **CLARA** (auditoría de configuración del ENS en equipos) y **ROCÍO** (inspección de configuraciones de red).

> [!NOTE]
> **MAGERIT** es la **Metodología de Análisis y Gestión de Riesgos de los Sistemas de Información**, elaborada por el antiguo Consejo Superior de Administración Electrónica. Su versión 3 tiene tres libros: Método, Catálogo de Elementos y Guía de Técnicas.

## 5. Las guías CCN-STIC de la serie 800

Las guías **CCN-STIC** son documentos del Centro Criptológico Nacional sobre la seguridad de las TIC. La **serie 800** se dedica al **Esquema Nacional de Seguridad**.

| Guía | Contenido |
|---|---|
| **CCN-STIC 800** | **Glosario** de términos y abreviaturas del ENS |
| **CCN-STIC 801** | **Responsabilidades y funciones** en el ENS |
| **CCN-STIC 802** | **Auditoría** del ENS |
| **CCN-STIC 803** | **Valoración** de los sistemas (categorización) |
| **CCN-STIC 804** | **Medidas de implantación** del ENS (guía para aplicar el Anexo II) |
| **CCN-STIC 805** | **Política de seguridad** de la información |
| **CCN-STIC 806** | **Plan de adecuación** al ENS |
| **CCN-STIC 807** | **Criptología** de empleo en el ENS (algoritmos permitidos) |
| **CCN-STIC 808** | **Verificación del cumplimiento** de las medidas |
| **CCN-STIC 809** | **Declaración y certificación de conformidad** con el ENS |
| **CCN-STIC 817** | **Gestión de ciberincidentes** (clasificación, peligrosidad y notificación) |
| **CCN-STIC 823** | Utilización de servicios en la **nube** |
| **CCN-STIC 824** | **Informe del estado de seguridad** |
| **CCN-STIC 825** | Relación entre el ENS y las certificaciones **ISO/IEC 27001** |

> [!TIP]
> Las otras series de guías CCN-STIC: **400** (guías generales), **500** (entornos Windows), **600** (otros entornos) y **900** (informes técnicos). El catálogo completo está en el portal del CCN-CERT.

## 6. El Esquema Nacional de Interoperabilidad (ENI)

### 6.1 Qué es

El **ENI** está regulado por el **Real Decreto 4/2010, de 8 de enero**. Comprende los **criterios y recomendaciones** de seguridad, normalización y conservación de la información, de los formatos y de las aplicaciones que deben tener en cuenta las Administraciones para que sus sistemas **puedan entenderse entre sí** y con los ciudadanos.

**Interoperabilidad:** capacidad de los sistemas de información y de los procedimientos a los que dan soporte de **compartir datos** y posibilitar el **intercambio de información y conocimiento** entre ellos.

### 6.2 Las dimensiones de la interoperabilidad

| Dimensión | Pregunta | Ejemplo |
|---|---|---|
| **Organizativa** | ¿Están de acuerdo las organizaciones en los procesos y responsabilidades? | Convenio entre dos ministerios para intercambiar datos |
| **Semántica** | ¿Significa lo mismo un dato para los dos sistemas? | Que «fecha de nacimiento» tenga el mismo formato y significado (modelos de datos comunes) |
| **Técnica** | ¿Pueden conectarse técnicamente? | Servicios web, formatos (XML, JSON), protocolos, Red SARA |
| **En el tiempo** | ¿Se podrá acceder a la información dentro de 30 años? | Formatos longevos (PDF/A), conservación del documento electrónico |

### 6.3 Las Normas Técnicas de Interoperabilidad (NTI)

| NTI | Para qué |
|---|---|
| **Catálogo de estándares** | Lista de estándares y formatos admitidos (PDF/A, ODF, XML, JPEG, PNG…) |
| **Documento electrónico** | Componentes y metadatos mínimos del documento |
| **Digitalización de documentos** | Requisitos para escanear papel (resolución mínima de **200 ppp**, formatos, metadatos) |
| **Expediente electrónico** | Estructura del expediente y su índice |
| **Política de firma y sello electrónicos y de certificados de la Administración** | Formatos de firma admitidos y su validación |
| **Protocolos de intermediación de datos** | Cómo consultar datos a otras Administraciones (en lugar de pedírselos al ciudadano) |
| **Relación de modelos de datos** | Modelos de datos comunes para el intercambio |
| **Política de gestión de documentos electrónicos** | Cómo gestionar los documentos durante todo su ciclo de vida |
| **Requisitos de conexión a la Red SARA** | Cómo conectarse a la red de las Administraciones |
| **Procedimientos de copiado auténtico y conversión** | Cómo hacer **copias auténticas** entre papel y electrónico |
| **Modelo de datos para el intercambio de asientos registrales (SICRES)** | El formato del intercambio entre registros (SIR) |
| **Reutilización de recursos de información** | Datos abiertos (*open data*) |

### 6.4 Documento y expediente electrónico

```mermaid
flowchart LR
    subgraph DOC["📄 Documento electrónico"]
      C1["Contenido<br/>(el fichero)"]
      F1["Firma<br/>electrónica"]
      M1["Metadatos mínimos<br/>obligatorios"]
    end
    subgraph EXP["🗂️ Expediente electrónico"]
      D1[Documento 1]
      D2[Documento 2]
      D3[Documento N]
      IDX["Índice electrónico<br/>(firmado)"]
      M2["Metadatos del<br/>expediente"]
    end
    DOC --> EXP
```

**Metadatos mínimos obligatorios del documento electrónico:** versión de la NTI, **identificador** único, **órgano**, **fecha de captura**, **origen** (ciudadano o Administración), **estado de elaboración** (original, copia…), **nombre del formato**, **tipo documental** (resolución, acuerdo, solicitud, factura…), **tipo de firma** (CSV, XAdES, CAdES, PAdES…) y la referencia al documento origen en las copias.

**El índice electrónico** del expediente, **firmado** por la Administración, garantiza la **integridad** del expediente y permite su **recuperación** siempre que sea preciso. Incluye las huellas digitales (*hash*) de los documentos.

## 7. Resumen para repasar

* **Ley 39/2015** (procedimiento) + **Ley 40/2015** (régimen jurídico) + **RD 203/2021** (reglamento electrónico).
* **Obligados electrónicos:** personas jurídicas, entidades sin personalidad, profesionales colegiados, representantes y **empleados públicos**.
* **Registro electrónico 24 × 365**; lo presentado en un día inhábil cuenta a la primera hora del siguiente hábil.
* Plazos en días = **hábiles** (sin sábados, domingos ni festivos). Resolver: **3 meses** si nada se dice, máximo **6**.
* **Silencio:** estimatorio en general a solicitud del interesado; desestimatorio en las excepciones.
* **Notificación electrónica rechazada** tras **10 días naturales** sin acceder.
* Alzada **1 mes** (resolver en 3), reposición **1 mes** (resolver en 1).
* **ENS RD 311/2022:** dimensiones **C-I-T-A-D**; categorías **BÁSICA, MEDIA, ALTA**; medidas **org, op y mp**; auditoría cada **2 años** en MEDIA y ALTA; **responsable de seguridad ≠ responsable del sistema**.
* **ENI RD 4/2010:** interoperabilidad organizativa, semántica, técnica y en el tiempo; **NTI**; documento = contenido + firma + metadatos; expediente con **índice firmado**.
* **CCN-STIC 800**: glosario; **801** responsabilidades; **802** auditoría; **803** valoración; **804** implantación; **805** política; **817** ciberincidentes.

## 🧪 Test de autoevaluación

**1.** Según el art. 14 de la Ley 39/2015, ¿cuál de los siguientes sujetos NO está obligado a relacionarse electrónicamente con las Administraciones?
- a) Una sociedad limitada
- b) Un abogado en el ejercicio de su profesión
- c) Una persona física que solicita una beca
- d) Un empleado público en los trámites por razón de su condición

<details><summary>Solución</summary>

**Correcta: c)** Las personas físicas pueden elegir el medio, salvo que una norma las obligue. Los demás están en la lista del art. 14.2.

</details>

**2.** Un documento presentado en el registro electrónico un domingo a las 18:00 se entiende presentado:
- a) El domingo a las 18:00
- b) El lunes a las 00:00 (primera hora del primer día hábil siguiente)
- c) El lunes a las 9:00
- d) No puede presentarse en domingo

<details><summary>Solución</summary>

**Correcta: b)** El registro funciona 24 horas todos los días, pero lo presentado en un día inhábil se entiende hecho a la primera hora del primer día hábil siguiente (art. 31.2.b Ley 39/2015).

</details>

**3.** ¿Cuándo se entiende rechazada una notificación electrónica?
- a) Cuando han transcurrido 5 días hábiles sin acceder a su contenido
- b) Cuando han transcurrido 10 días naturales desde su puesta a disposición sin acceder a su contenido
- c) Cuando han transcurrido 15 días hábiles sin acceder a su contenido
- d) Nunca: hay que intentarla en papel

<details><summary>Solución</summary>

**Correcta: b)** El art. 43.2 de la Ley 39/2015 establece el plazo de 10 días naturales.

</details>

**4.** Si una norma reguladora no fija el plazo máximo para resolver un procedimiento, este será de:
- a) 1 mes
- b) 3 meses
- c) 6 meses
- d) 1 año

<details><summary>Solución</summary>

**Correcta: b)** Según el art. 21.3 de la Ley 39/2015, si las normas no fijan plazo, este es de tres meses.

</details>

**5.** ¿Cuál es el plazo para interponer un recurso de alzada contra un acto expreso?
- a) 10 días
- b) 15 días
- c) 1 mes
- d) 2 meses

<details><summary>Solución</summary>

**Correcta: c)** El recurso de alzada se interpone en el plazo de un mes si el acto es expreso. La Administración tiene tres meses para resolverlo.

</details>

**6.** Según el ENS, ¿cuáles son las dimensiones de la seguridad?
- a) Confidencialidad, integridad y disponibilidad
- b) Confidencialidad, integridad, trazabilidad, autenticidad y disponibilidad
- c) Autenticación, autorización y auditoría
- d) Prevención, detección, respuesta y conservación

<details><summary>Solución</summary>

**Correcta: b)** El ENS trabaja con cinco dimensiones: C, I, T, A y D. La opción d) recoge uno de sus principios básicos.

</details>

**7.** Un sistema tiene estas valoraciones: C = BAJO, I = MEDIO, T = BAJO, A = MEDIO, D = BAJO. ¿Cuál es su categoría según el ENS?
- a) BÁSICA
- b) MEDIA
- c) ALTA
- d) No es categorizable

<details><summary>Solución</summary>

**Correcta: b)** La categoría es la del nivel más alto de cualquier dimensión. El máximo es MEDIO, así que la categoría es MEDIA.

</details>

**8.** ¿Con qué periodicidad mínima deben someterse a una auditoría ordinaria los sistemas de categoría MEDIA o ALTA?
- a) Cada año
- b) Cada 2 años
- c) Cada 3 años
- d) Cada 5 años

<details><summary>Solución</summary>

**Correcta: b)** El ENS exige una auditoría regular ordinaria al menos cada dos años para los sistemas de categoría MEDIA o ALTA.

</details>

**9.** ¿Qué real decreto regula actualmente el Esquema Nacional de Seguridad?
- a) RD 3/2010
- b) RD 4/2010
- c) RD 311/2022
- d) RD 203/2021

<details><summary>Solución</summary>

**Correcta: c)** El RD 311/2022 derogó el RD 3/2010. El RD 4/2010 regula el ENI y el RD 203/2021 es el reglamento de actuación electrónica.

</details>

**10.** Según el ENS, ¿qué roles NO pueden recaer en la misma persona?
- a) Responsable de la información y responsable del servicio
- b) Responsable de la seguridad y responsable del sistema
- c) Responsable del servicio y responsable del sistema
- d) Ninguno: todos pueden coincidir

<details><summary>Solución</summary>

**Correcta: b)** Por el principio de diferenciación de responsabilidades, el responsable de la seguridad debe ser distinto del responsable del sistema.

</details>

**11.** ¿Qué guía CCN-STIC trata la gestión de ciberincidentes?
- a) CCN-STIC 801
- b) CCN-STIC 804
- c) CCN-STIC 808
- d) CCN-STIC 817

<details><summary>Solución</summary>

**Correcta: d)** La CCN-STIC 817 trata la gestión de ciberincidentes. La 801 trata las responsabilidades, la 804 las medidas de implantación y la 808 la verificación del cumplimiento.

</details>

**12.** ¿Qué dimensión de la interoperabilidad se ocupa de que la información intercambiada sea interpretable de forma automática y tenga el mismo significado para todos?
- a) Organizativa
- b) Semántica
- c) Técnica
- d) En el tiempo

<details><summary>Solución</summary>

**Correcta: b)** La interoperabilidad semántica asegura que los datos tengan el mismo significado (modelos de datos comunes).

</details>

**13.** ¿Qué elemento garantiza la integridad del expediente electrónico y permite su recuperación?
- a) El CSV de cada documento
- b) El índice electrónico firmado
- c) La carátula del expediente
- d) El número de registro de entrada

<details><summary>Solución</summary>

**Correcta: b)** El índice electrónico, firmado por la Administración, recoge todos los documentos del expediente (con sus huellas) y garantiza su integridad.

</details>

**14.** En la actuación administrativa automatizada, la Administración puede usar como sistema de firma:
- a) Únicamente la firma manuscrita digitalizada del titular del órgano
- b) El sello electrónico o un código seguro de verificación (CSV)
- c) La firma del ciudadano interesado
- d) No necesita ningún sistema de firma

<details><summary>Solución</summary>

**Correcta: b)** Según el art. 42 de la Ley 40/2015, se puede usar el sello electrónico de la Administración, órgano u organismo, o un CSV que permita comprobar la integridad del documento en la sede electrónica.

</details>

**15.** ¿Qué metodología de análisis de riesgos implementa la herramienta PILAR del CCN?
- a) OCTAVE
- b) MAGERIT
- c) CRAMM
- d) COBIT

<details><summary>Solución</summary>

**Correcta: b)** PILAR implementa MAGERIT, la metodología española de análisis y gestión de riesgos de los sistemas de información.

</details>

**16.** El plazo para subsanar una solicitud que no reúne los requisitos es, con carácter general, de:
- a) 5 días
- b) 10 días
- c) 15 días
- d) 1 mes

<details><summary>Solución</summary>

**Correcta: b)** El art. 68 de la Ley 39/2015 da 10 días para subsanar, ampliables hasta 5 días más salvo en procedimientos selectivos o de concurrencia competitiva.

</details>
