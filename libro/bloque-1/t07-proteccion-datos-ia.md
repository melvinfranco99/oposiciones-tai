# Tema 7. Protección de datos, derechos digitales y Reglamento europeo de IA

> **Programa oficial (resumen):** Protección de datos personales: principios, derechos de los interesados y obligaciones. Los derechos digitales. El Reglamento europeo de Inteligencia Artificial y su adaptación en España.

## Mapa del tema

```mermaid
mindmap
  root((Tema 7))
    RGPD 2016/679
      Conceptos
      7 principios
      Bases de licitud
      Derechos
      Responsable y encargado
      DPD
      Brechas en 72 h
      EIPD
      Sanciones
    LOPDGDD 3/2018
      Menores 14 años
      AEPD
      Derechos digitales Título X
    Reglamento IA 2024/1689
      Enfoque de riesgo
      Prohibidas
      Alto riesgo
      Transparencia
      Calendario
      AESIA
```

## 1. El marco normativo

```mermaid
flowchart TB
    CE["<b>Art. 18.4 CE</b><br/>La ley limitará el uso de la informática<br/>→ derecho fundamental a la protección de datos"] --> RGPD["<b>Reglamento (UE) 2016/679 (RGPD)</b><br/>Directamente aplicable desde el 25-5-2018"]
    RGPD --> LO["<b>LO 3/2018 (LOPDGDD)</b><br/>Protección de Datos Personales<br/>y garantía de los derechos digitales<br/>Adapta y completa el RGPD"]
    RGPD -.-> D["Directiva (UE) 2016/680<br/>Datos en el ámbito policial y penal<br/>→ LO 7/2021"]
```

| Norma | Datos clave |
|---|---|
| **RGPD** | Reglamento (UE) **2016/679**, de 27 de abril de 2016. Entró en vigor el 25-5-2016 y es **aplicable desde el 25 de mayo de 2018**. Derogó la Directiva 95/46/CE. |
| **LOPDGDD** | **Ley Orgánica 3/2018, de 5 de diciembre**, de Protección de Datos Personales y garantía de los derechos digitales. Derogó la LO 15/1999 (LOPD). |

> [!NOTE]
> Como el RGPD es un **reglamento europeo**, se aplica **directamente**. La LOPDGDD no lo «traspone»: lo **adapta y completa** en lo que el RGPD deja a los Estados (edad de los menores, régimen sancionador interno, derechos digitales…).

## 2. Conceptos básicos (art. 4 RGPD)

| Concepto | Definición | Ejemplo |
|---|---|---|
| **Dato personal** | Toda información sobre una persona física **identificada o identificable** | Nombre, DNI, correo, IP, matrícula, voz, foto, geolocalización |
| **Tratamiento** | Cualquier operación sobre datos personales: recogida, registro, organización, conservación, consulta, uso, comunicación, supresión… | Guardar los datos de los solicitantes de una ayuda en una BD |
| **Responsable del tratamiento** | Quien **decide los fines y medios** del tratamiento | El Ministerio que gestiona las ayudas |
| **Encargado del tratamiento** | Quien trata datos **por cuenta del responsable** | La empresa contratada que mantiene la aplicación en la nube |
| **Interesado** | La persona física cuyos datos se tratan | El ciudadano solicitante |
| **Consentimiento** | Manifestación de voluntad **libre, específica, informada e inequívoca**, mediante una declaración o una **clara acción afirmativa** | Marcar una casilla que no viene premarcada |
| **Seudonimización** | Tratar los datos de modo que **ya no puedan atribuirse a un interesado sin información adicional**, que se guarda por separado | Sustituir el DNI por un código; la tabla de correspondencias está aparte |
| **Anonimización** | Eliminar la posibilidad de identificar de forma **irreversible** | Estadísticas agregadas |
| **Violación de seguridad (brecha)** | Destrucción, pérdida, alteración, comunicación o acceso **no autorizados** a datos personales | Robo de un portátil sin cifrar, ransomware, envío de un correo con destinatarios a la vista |
| **Elaboración de perfiles** | Tratamiento automatizado para evaluar aspectos personales (rendimiento, salud, preferencias…) | Puntuación de crédito |

> [!WARNING]
> * Los datos **seudonimizados siguen siendo datos personales** (se pueden reidentificar). Los **anonimizados no** (el RGPD no se aplica a ellos).
> * El RGPD protege a las **personas físicas vivas**. No se aplica a personas jurídicas (los datos de una empresa) ni, en general, a personas fallecidas (aunque la LOPDGDD regula el acceso de sus herederos).

## 3. Los principios del tratamiento (art. 5 RGPD)

```mermaid
flowchart LR
    P1["1. Licitud, lealtad<br/>y transparencia"] --- P2["2. Limitación<br/>de la finalidad"] --- P3["3. Minimización<br/>de datos"] --- P4["4. Exactitud"]
    P4 --- P5["5. Limitación del plazo<br/>de conservación"] --- P6["6. Integridad y<br/>confidencialidad"] --- P7["7. Responsabilidad<br/>proactiva"]
```

| Principio | Qué significa | Ejemplo práctico |
|---|---|---|
| **Licitud, lealtad y transparencia** | Tratar con una base legal, sin engaños, informando | Informar en el formulario de quién trata los datos y para qué |
| **Limitación de la finalidad** | Fines **determinados, explícitos y legítimos**; no tratarlos después para fines incompatibles | Los datos del registro de entrada no se usan para enviar publicidad |
| **Minimización** | Datos **adecuados, pertinentes y limitados a lo necesario** | Para una cita previa no pidas el estado civil |
| **Exactitud** | Datos exactos y actualizados | Permitir corregir la dirección |
| **Limitación del plazo de conservación** | Solo el tiempo necesario | Borrar las grabaciones de videovigilancia en 1 mes |
| **Integridad y confidencialidad** | Seguridad adecuada: protección frente al acceso no autorizado, la pérdida o la destrucción | Cifrado, control de accesos, copias de seguridad |
| **Responsabilidad proactiva** (*accountability*) | El responsable debe **cumplir y ser capaz de demostrarlo** | Registro de actividades, EIPD, políticas documentadas |

> [!TIP]
> **Mnemotecnia: «LiFiMi-ExCo-InRe»**: **Li**citud, **Fi**nalidad, **Mi**nimización, **Ex**actitud, **Co**nservación, **In**tegridad y **Re**sponsabilidad proactiva.

## 4. Bases de licitud (art. 6 RGPD)

Para tratar datos personales hace falta **al menos una** de estas seis bases:

| Base | Ejemplo |
|---|---|
| a) **Consentimiento** del interesado | Suscribirse a un boletín informativo |
| b) Ejecución de un **contrato** | Datos de envío de una compra |
| c) Cumplimiento de una **obligación legal** | Comunicar las nóminas a Hacienda |
| d) Proteger **intereses vitales** | Datos médicos de una persona inconsciente en urgencias |
| e) Cumplimiento de una misión de **interés público** o ejercicio de **poderes públicos** | **La base típica de la Administración**: gestionar una beca o un expediente |
| f) **Interés legítimo** del responsable o de un tercero | Videovigilancia de seguridad en una empresa. **No pueden usarlo las autoridades públicas** en el ejercicio de sus funciones. |

**Consentimiento de los menores (art. 7 LOPDGDD):** en España, los mayores de **14 años** pueden consentir por sí mismos; para los menores de 14 hace falta el consentimiento de los titulares de la patria potestad o tutela.

**Categorías especiales de datos (art. 9 RGPD):** su tratamiento está **prohibido**, salvo excepciones (consentimiento explícito, obligaciones laborales, interés público esencial, salud…):

* Origen **étnico o racial**.
* **Opiniones políticas**.
* **Convicciones religiosas o filosóficas**.
* **Afiliación sindical**.
* Datos **genéticos**.
* Datos **biométricos** dirigidos a identificar de manera unívoca a una persona.
* Datos relativos a la **salud**.
* Datos sobre la **vida sexual o la orientación sexual**.

> [!NOTE]
> Los datos de **condenas e infracciones penales** (art. 10 RGPD) no son categoría especial, pero tienen un régimen específico: solo pueden tratarse bajo la supervisión de las autoridades públicas o cuando lo autorice la ley.

## 5. Los derechos de los interesados

```mermaid
flowchart TB
    I[Interesado] --> INF["Información<br/>(arts. 13–14)"]
    I --> AC["Acceso<br/>(art. 15)"]
    I --> RE["Rectificación<br/>(art. 16)"]
    I --> SU["Supresión /<br/>«olvido» (art. 17)"]
    I --> LI["Limitación del<br/>tratamiento (art. 18)"]
    I --> PO["Portabilidad<br/>(art. 20)"]
    I --> OP["Oposición<br/>(art. 21)"]
    I --> DA["No ser objeto de decisiones<br/>automatizadas (art. 22)"]
```

| Derecho | Qué permite | Ejemplo |
|---|---|---|
| **Acceso** | Saber si se tratan tus datos, obtener **copia** y conocer los fines, destinatarios, plazo de conservación y origen | «¿Qué datos míos tiene el Ministerio?» |
| **Rectificación** | Corregir datos inexactos o completar los incompletos | Cambiar una dirección errónea |
| **Supresión («derecho al olvido»)** | Borrar los datos cuando ya no son necesarios, se retira el consentimiento, el tratamiento es ilícito… | Darte de baja y que borren tu perfil |
| **Limitación del tratamiento** | **«Congelar»** los datos: se conservan pero no se usan, mientras se resuelve una reclamación | Mientras se comprueba si un dato es exacto |
| **Portabilidad** | Recibir tus datos en un **formato estructurado, de uso común y lectura mecánica** y transmitirlos a otro responsable. Solo si el tratamiento se basa en el **consentimiento o un contrato** y es **automatizado**. | Llevarte tu historial de una compañía eléctrica a otra |
| **Oposición** | Oponerse a un tratamiento basado en el interés público o legítimo, y **siempre** a la mercadotecnia directa | Dejar de recibir publicidad |
| **Decisiones individuales automatizadas** | No ser objeto de una decisión basada **únicamente** en un tratamiento automatizado (incluidos perfiles) con efectos jurídicos o que te afecte significativamente | Que un algoritmo deniegue un préstamo sin intervención humana |

**Ejercicio de los derechos:**

* Plazo de respuesta: **1 mes** desde la recepción, **prorrogable 2 meses más** si es complejo (informando al interesado en el primer mes).
* Es **gratuito** (salvo solicitudes manifiestamente infundadas o excesivas, en cuyo caso puede cobrarse un canon razonable o negarse a actuar).
* Si el responsable no atiende la solicitud, el interesado puede reclamar ante la **autoridad de control** (la AEPD).

> [!TIP]
> Se suelen agrupar como **«derechos ARSULIPO»**: **A**cceso, **R**ectificación, **SU**presión, **LI**mitación, **PO**rtabilidad y Oposición (la antigua LOPD hablaba de los derechos **ARCO**: Acceso, Rectificación, Cancelación y Oposición).

## 6. Obligaciones del responsable y del encargado

| Obligación | Artículo | Detalle |
|---|---|---|
| **Protección de datos desde el diseño y por defecto** | 25 RGPD | Pensar en la privacidad **desde la concepción** del sistema (*privacy by design*) y que por defecto solo se traten los datos necesarios (*privacy by default*) |
| **Contrato de encargo** | 28 RGPD | La relación con el encargado debe regularse en un **contrato** o acto jurídico que fije objeto, duración, naturaleza, finalidad, tipo de datos y obligaciones. El encargado solo trata los datos **siguiendo instrucciones documentadas** del responsable. La **subcontratación** necesita autorización previa del responsable. |
| **Registro de actividades de tratamiento (RAT)** | 30 RGPD | Documento con cada tratamiento: responsable, fines, categorías de interesados y de datos, destinatarios, transferencias, plazos de supresión y medidas de seguridad. Las **Administraciones** deben hacerlo **público** por medios electrónicos (art. 31 LOPDGDD). |
| **Seguridad del tratamiento** | 32 RGPD | Medidas técnicas y organizativas apropiadas al riesgo: **seudonimización y cifrado**, confidencialidad, integridad, disponibilidad y resiliencia, capacidad de **restaurar** los datos, y verificación periódica. En el sector público, las medidas del **Esquema Nacional de Seguridad** (DA 1ª LOPDGDD). |
| **Notificación de brechas a la autoridad** | 33 RGPD | **Sin dilación indebida** y, si es posible, en un máximo de **72 horas** desde que se tenga constancia, **salvo** que sea improbable que constituya un riesgo para los derechos de las personas |
| **Comunicación de brechas a los interesados** | 34 RGPD | Sin dilación indebida cuando sea probable que entrañe un **alto riesgo** para sus derechos |
| **Evaluación de impacto (EIPD/DPIA)** | 35 RGPD | Obligatoria si el tratamiento entraña un **alto riesgo**: elaboración de perfiles con efectos jurídicos, tratamiento **a gran escala** de categorías especiales u **observación sistemática a gran escala** de zonas públicas |
| **Consulta previa** | 36 RGPD | Si la EIPD muestra un alto riesgo que el responsable no puede mitigar, debe consultar a la autoridad antes de tratar |
| **Delegado de Protección de Datos (DPD/DPO)** | 37–39 RGPD y 34 LOPDGDD | Ver el apartado siguiente |

```mermaid
flowchart LR
    B["🔥 Brecha detectada"] --> E{"¿Es probable un riesgo<br/>para los derechos?"}
    E -- No --> D["Documentar internamente<br/>(siempre)"]
    E -- Sí --> A["Notificar a la AEPD<br/>en ≤ 72 horas"]
    A --> H{"¿Alto riesgo?"}
    H -- Sí --> I["Comunicar también a los<br/>interesados sin dilación"]
    H -- No --> D
    I --> D
```

### 6.1 El Delegado de Protección de Datos (DPD)

**Es obligatorio** designar un DPD cuando:

1. El tratamiento lo lleva a cabo una **autoridad u organismo público** (excepto los tribunales en su función judicial). **Todas las Administraciones lo necesitan.**
2. Las actividades principales consisten en la **observación habitual y sistemática de interesados a gran escala**.
3. Las actividades principales consisten en el tratamiento **a gran escala de categorías especiales** de datos o de datos penales.

La **LOPDGDD (art. 34)** añade una lista de entidades obligadas: colegios profesionales, centros educativos, entidades bancarias, aseguradoras, operadores de telecomunicaciones, centros sanitarios, empresas de seguridad privada, operadores de juego en línea, etc.

**Características del DPD:**

* Puede ser **interno** (un empleado) o **externo** (un contrato de servicios), persona física o jurídica.
* Se designa según sus **cualidades profesionales**, en particular su conocimiento del Derecho y la práctica de la protección de datos.
* Actúa con **independencia**: no recibe instrucciones sobre el desempeño de sus funciones, y **no puede ser destituido ni sancionado por desempeñarlas**.
* Funciones: **informar y asesorar**, **supervisar** el cumplimiento, asesorar sobre la EIPD, **cooperar** con la autoridad de control y ser su **punto de contacto**.
* El responsable debe **comunicar** su designación a la AEPD en **10 días**.

## 7. Transferencias internacionales

Enviar datos personales **fuera del Espacio Económico Europeo** solo es posible si:

1. Existe una **decisión de adecuación** de la Comisión Europea (el país ofrece un nivel de protección equivalente). Ejemplos: Suiza, Reino Unido, Japón, Canadá (comercial) y **EE. UU.**, para las empresas adheridas al **Marco de Privacidad de Datos UE-EE. UU.** (2023).
2. Se aportan **garantías adecuadas**: **cláusulas contractuales tipo** aprobadas por la Comisión, **normas corporativas vinculantes** (*BCR*) dentro de un grupo de empresas, códigos de conducta o certificaciones.
3. Se da una **excepción** para situaciones específicas (consentimiento explícito, contrato, interés público…).

## 8. Autoridades de control y sanciones

| Autoridad | Ámbito |
|---|---|
| **AEPD** (Agencia Española de Protección de Datos) | Autoridad **independiente** de ámbito estatal. Su Presidencia tiene un mandato de **5 años**. |
| Autoridades autonómicas | Cataluña (APDCAT), País Vasco (AVPD) y Andalucía (Consejo de Transparencia y Protección de Datos), para sus Administraciones |
| **Comité Europeo de Protección de Datos (CEPD / EDPB)** | Coordina a las autoridades de la UE y emite directrices |
| **Supervisor Europeo de Protección de Datos (SEPD / EDPS)** | Supervisa a las **instituciones de la UE** |

**Multas del RGPD (art. 83):**

| Infracción | Multa máxima |
|---|---|
| Obligaciones del responsable y encargado (seguridad, registro, DPD…) | **10 millones de €** o el **2 %** del volumen de negocio anual mundial (la cuantía mayor) |
| **Principios**, bases de licitud, **derechos** de los interesados, transferencias internacionales | **20 millones de €** o el **4 %** del volumen de negocio anual mundial (la cuantía mayor) |

**Prescripción de las infracciones en la LOPDGDD:** muy graves **3 años**, graves **2 años** y leves **1 año**.

> [!IMPORTANT]
> **Administraciones Públicas (art. 77 LOPDGDD):** cuando una Administración comete una infracción, la AEPD **no le impone una multa**. Dicta una **resolución declarando la infracción** y estableciendo las **medidas** para corregirla, y puede proponer **actuaciones disciplinarias** contra los responsables. La resolución se comunica al **Defensor del Pueblo** y se publica.

## 9. Otras previsiones de la LOPDGDD

| Materia | Regla |
|---|---|
| **Datos de personas fallecidas** (art. 3) | Los familiares y herederos pueden solicitar el acceso, rectificación o supresión, salvo que el fallecido lo hubiera prohibido |
| **Videovigilancia** (art. 22) | Las imágenes se **suprimen en el plazo máximo de 1 mes**, salvo que deban conservarse para acreditar hechos graves. Hay que poner un **cartel informativo** visible. |
| **Sistemas de exclusión publicitaria** (art. 23) | Listas como la **Lista Robinson**, que deben consultarse antes de hacer campañas |
| **Sistemas de denuncias internas** (art. 24) | Los datos del denunciante se conservan el tiempo imprescindible; como norma general, se suprimen a los **3 meses** |
| **Deber de confidencialidad** (art. 5) | Afecta a responsables, encargados y a todas las personas que intervengan, y **se mantiene aun después** de terminar la relación |

## 10. Los derechos digitales (Título X LOPDGDD, arts. 79–97)

| Derecho | Art. |
|---|---|
| **Neutralidad de Internet** | 80 |
| **Acceso universal** a Internet | 81 |
| **Seguridad digital** | 82 |
| **Educación digital** | 83 |
| Protección de los **menores en Internet** | 84 |
| **Rectificación** en Internet | 85 |
| **Actualización** de informaciones en medios de comunicación digitales | 86 |
| **Intimidad y uso de dispositivos digitales en el ámbito laboral** | 87 |
| **Desconexión digital en el ámbito laboral** | 88 |
| Intimidad frente al uso de **videovigilancia y grabación de sonidos** en el trabajo | 89 |
| Intimidad ante la **geolocalización** en el trabajo | 90 |
| Derechos digitales en la **negociación colectiva** | 91 |
| Protección de **datos de los menores** en Internet | 92 |
| **Derecho al olvido en búsquedas** de Internet | 93 |
| **Derecho al olvido en redes sociales** y servicios equivalentes | 94 |
| **Portabilidad** en servicios de redes sociales | 95 |
| **Testamento digital** (acceso a contenidos de personas fallecidas) | 96 |
| Políticas de impulso de los derechos digitales | 97 |

**Ejemplo de desconexión digital:** el empleado público tiene derecho a no responder correos ni mensajes de trabajo fuera de su horario, y la Administración debe elaborar una **política interna** que lo garantice.

> [!NOTE]
> La **Carta de Derechos Digitales** (2021) es un documento **sin valor normativo** que recoge principios para orientar futuras leyes, entre ellos derechos ante la inteligencia artificial y las neurotecnologías.

## 11. El Reglamento europeo de Inteligencia Artificial

### 11.1 Datos generales

El **Reglamento (UE) 2024/1689**, de 13 de junio de 2024, por el que se establecen normas armonizadas en materia de inteligencia artificial (**«Reglamento de IA»** o ***AI Act***), es la **primera ley integral de IA del mundo**. Se publicó en el DOUE el 12 de julio de 2024 y **entró en vigor el 1 de agosto de 2024**.

**Sistema de IA:** un sistema basado en una máquina, diseñado para funcionar con distintos niveles de **autonomía**, que puede mostrar capacidad de adaptación tras su despliegue y que, para objetivos explícitos o implícitos, **infiere** de la información de entrada que recibe cómo generar resultados (predicciones, contenidos, recomendaciones o decisiones) que pueden influir en entornos físicos o virtuales.

**Actores principales:** el **proveedor** (quien desarrolla el sistema y lo comercializa con su nombre), el **responsable del despliegue** (quien lo usa bajo su autoridad; por ejemplo, un ministerio que usa un sistema de IA), el importador y el distribuidor.

### 11.2 Enfoque basado en el riesgo

```mermaid
flowchart TB
    R1["⛔ <b>RIESGO INACEPTABLE</b><br/>Prácticas prohibidas"] --> R2["🔴 <b>ALTO RIESGO</b><br/>Requisitos estrictos y evaluación de la conformidad"]
    R2 --> R3["🟡 <b>RIESGO LIMITADO</b><br/>Obligaciones de transparencia"]
    R3 --> R4["🟢 <b>RIESGO MÍNIMO</b><br/>Sin obligaciones (códigos voluntarios)"]
    style R1 fill:#7f1d1d,color:#fff
    style R2 fill:#dc2626,color:#fff
    style R3 fill:#facc15,color:#000
    style R4 fill:#16a34a,color:#fff
```

| Nivel | Ejemplos | Consecuencia |
|---|---|---|
| **Inaceptable** (art. 5) | Manipulación **subliminal** o técnicas engañosas; explotar **vulnerabilidades** (edad, discapacidad); **puntuación social**; predecir delitos basándose **solo en perfiles**; crear bases de datos de reconocimiento facial mediante ***scraping*** masivo; **reconocimiento de emociones** en el **trabajo** y en la **educación**; categorización biométrica para deducir raza, opiniones políticas, orientación sexual…; **identificación biométrica remota en tiempo real** en espacios públicos por las fuerzas del orden (salvo excepciones tasadas) | **Prohibidas** |
| **Alto riesgo** (art. 6 y Anexos I y III) | Componentes de seguridad de productos regulados (Anexo I); y los usos del Anexo III: biometría, **infraestructuras críticas**, **educación** (admisión, evaluación), **empleo** (selección de personal), **acceso a servicios públicos y privados esenciales** (prestaciones sociales, crédito, emergencias), fuerzas del orden, **migración** y fronteras, **administración de justicia** y procesos democráticos | Sistema de **gestión de riesgos**, **calidad de los datos**, **documentación técnica**, **registros** (logs), **transparencia**, **supervisión humana**, **precisión, solidez y ciberseguridad**, **evaluación de la conformidad**, **marcado CE** y registro en la **base de datos de la UE** |
| **Limitado** (art. 50) | **Chatbots**, contenido generado por IA, ***deepfakes*** | **Transparencia**: informar de que se interactúa con una IA y **marcar** los contenidos sintéticos |
| **Mínimo** | Filtros de spam, IA en videojuegos | Sin obligaciones específicas |

> [!IMPORTANT]
> **Para la Administración:** los organismos públicos que despliegan sistemas de alto riesgo deben realizar una **evaluación de impacto relativa a los derechos fundamentales** antes de usarlos, y garantizar la **supervisión humana**.

**Modelos de IA de uso general** (*GPAI*, como los grandes modelos de lenguaje): sus proveedores deben elaborar **documentación técnica**, tener una **política de respeto de los derechos de autor** y publicar un **resumen de los contenidos usados para el entrenamiento**. Los modelos con **riesgo sistémico** (por ejemplo, los entrenados con más de **10²⁵ FLOP**) tienen obligaciones adicionales: evaluaciones, pruebas adversarias, notificación de incidentes graves y ciberseguridad.

**Alfabetización en IA (art. 4):** proveedores y responsables del despliegue deben asegurar que su personal tenga un nivel suficiente de **conocimientos sobre IA**.

### 11.3 Calendario de aplicación

```mermaid
timeline
    title Aplicación escalonada del Reglamento de IA
    1 ago 2024 : Entrada en vigor
    2 feb 2025 : Prácticas prohibidas : Alfabetización en IA
    2 ago 2025 : Modelos de uso general (GPAI) : Gobernanza y sanciones
    2 ago 2026 : Aplicación general (alto riesgo del Anexo III, transparencia)
    2 ago 2027 : Alto riesgo en productos regulados (Anexo I)
```

> [!NOTE]
> La Comisión Europea propuso a finales de 2025 (paquete «Ómnibus digital») retrasar parte de las obligaciones de alto riesgo. Comprueba el estado de esa reforma antes del examen.

### 11.4 Sanciones del Reglamento de IA

| Infracción | Multa máxima |
|---|---|
| Prácticas **prohibidas** | **35 millones de €** o el **7 %** del volumen de negocio mundial |
| Otras obligaciones (alto riesgo, transparencia…) | **15 millones de €** o el **3 %** |
| Información incorrecta a las autoridades | **7,5 millones de €** o el **1 %** |

### 11.5 Gobernanza y adaptación en España

| Órgano | Función |
|---|---|
| **Oficina Europea de IA** (*AI Office*) | En la Comisión Europea; supervisa los modelos de uso general |
| **Comité Europeo de IA** | Representantes de los Estados; coordinación |
| **AESIA** (Agencia Española de Supervisión de la Inteligencia Artificial) | **Primera agencia de supervisión de IA de la UE**. Sede en **A Coruña**. Su Estatuto se aprobó por el **RD 729/2023**. Autoridad de vigilancia del mercado. |
| **Entorno controlado de pruebas** (*sandbox*) | El **RD 817/2023** creó en España el primer *sandbox* de IA para probar sistemas de alto riesgo antes de que se aplicara el Reglamento |

**Adaptación normativa:** el Gobierno aprobó en 2025 el **anteproyecto de ley para el buen uso y la gobernanza de la inteligencia artificial**, que adapta el régimen sancionador del Reglamento y designa las autoridades de vigilancia (AESIA con carácter general, la AEPD para los sistemas biométricos y de fuerzas del orden, el Banco de España, la CNMV…). España cuenta también con la **Estrategia de Inteligencia Artificial 2024**.

## 12. Resumen para repasar

* **RGPD 2016/679** (aplicable desde el **25-5-2018**) + **LOPDGDD 3/2018**.
* **7 principios:** licitud, finalidad, minimización, exactitud, conservación, integridad y **responsabilidad proactiva**.
* **6 bases de licitud.** La Administración usa la **misión de interés público** (no el interés legítimo).
* **Menores:** consienten desde los **14 años**.
* **Derechos:** acceso, rectificación, supresión, limitación, portabilidad, oposición y no ser objeto de decisiones automatizadas. Respuesta en **1 mes + 2**.
* **Brechas:** a la AEPD en **72 h**; a los interesados si hay **alto riesgo**.
* **DPD obligatorio** en todas las **Administraciones**. **EIPD** si hay alto riesgo.
* **Multas:** 10 M€/2 % o 20 M€/4 %. Las **Administraciones** no reciben multas.
* **Derechos digitales:** desconexión digital (88), olvido en buscadores (93) y redes sociales (94), testamento digital (96).
* **Reglamento de IA 2024/1689:** riesgo inaceptable, alto, limitado y mínimo; multas hasta **35 M€ / 7 %**; **AESIA** en A Coruña.

## 🧪 Test de autoevaluación

**1.** ¿Desde qué fecha es aplicable el Reglamento General de Protección de Datos?
- a) 25 de mayo de 2016
- b) 25 de mayo de 2018
- c) 6 de diciembre de 2018
- d) 1 de enero de 2019

<details><summary>Solución</summary>

**Correcta: b)** El RGPD entró en vigor el 25 de mayo de 2016, pero es aplicable desde el 25 de mayo de 2018.

</details>

**2.** ¿Cuál de los siguientes NO es un principio del art. 5 del RGPD?
- a) Minimización de datos
- b) Limitación del plazo de conservación
- c) Responsabilidad proactiva
- d) Gratuidad del tratamiento

<details><summary>Solución</summary>

**Correcta: d)** Los principios son: licitud, lealtad y transparencia; limitación de la finalidad; minimización; exactitud; limitación del plazo de conservación; integridad y confidencialidad; y responsabilidad proactiva.

</details>

**3.** ¿A partir de qué edad puede un menor prestar por sí mismo su consentimiento para el tratamiento de sus datos en España?
- a) 13 años
- b) 14 años
- c) 16 años
- d) 18 años

<details><summary>Solución</summary>

**Correcta: b)** El art. 7 LOPDGDD fija la edad en 14 años. El RGPD permite a los Estados fijarla entre 13 y 16 años.

</details>

**4.** ¿En qué plazo máximo debe notificarse una violación de la seguridad de los datos a la autoridad de control, cuando sea probable que constituya un riesgo?
- a) 24 horas
- b) 48 horas
- c) 72 horas
- d) 1 mes

<details><summary>Solución</summary>

**Correcta: c)** El art. 33 RGPD exige notificarla sin dilación indebida y, a ser posible, en un máximo de 72 horas desde que se tenga constancia de ella.

</details>

**5.** Un ciudadano quiere recibir sus datos en un formato estructurado y de lectura mecánica para llevarlos a otro proveedor. ¿Qué derecho ejerce?
- a) Acceso
- b) Portabilidad
- c) Limitación del tratamiento
- d) Oposición

<details><summary>Solución</summary>

**Correcta: b)** Es el derecho a la portabilidad (art. 20 RGPD), que se aplica cuando el tratamiento se basa en el consentimiento o en un contrato y se realiza por medios automatizados.

</details>

**6.** ¿En qué plazo general debe el responsable responder a una solicitud de ejercicio de derechos?
- a) 10 días
- b) 15 días
- c) 1 mes, prorrogable 2 meses más
- d) 3 meses

<details><summary>Solución</summary>

**Correcta: c)** El art. 12.3 RGPD fija un mes, prorrogable dos meses más en función de la complejidad y el número de solicitudes.

</details>

**7.** ¿Cuál de las siguientes entidades está siempre obligada a designar un Delegado de Protección de Datos?
- a) Una pequeña tienda online
- b) Un Ministerio
- c) Un autónomo que gestiona su agenda de clientes
- d) Una comunidad de propietarios

<details><summary>Solución</summary>

**Correcta: b)** Las autoridades y organismos públicos están siempre obligados a designar un DPD (art. 37.1.a RGPD).

</details>

**8.** Los datos relativos a la afiliación sindical son:
- a) Datos de carácter público
- b) Una categoría especial de datos del art. 9 RGPD
- c) Datos penales
- d) Datos no personales

<details><summary>Solución</summary>

**Correcta: b)** La afiliación sindical es una categoría especial de datos, junto con el origen étnico, las opiniones políticas, las convicciones religiosas, los datos genéticos, biométricos, de salud y de vida u orientación sexual.

</details>

**9.** ¿Qué consecuencia tiene, según la LOPDGDD, que una Administración Pública cometa una infracción en materia de protección de datos?
- a) Multa de hasta 20 millones de euros
- b) Multa del 4 % de su presupuesto
- c) Resolución que declara la infracción y establece medidas correctoras, sin multa
- d) Ninguna

<details><summary>Solución</summary>

**Correcta: c)** El art. 77 LOPDGDD prevé que la autoridad dicte una resolución declarando la infracción, con medidas y, en su caso, propuesta de actuaciones disciplinarias, pero sin imponer multa.

</details>

**10.** ¿En qué plazo máximo deben suprimirse, con carácter general, las imágenes de videovigilancia?
- a) 1 semana
- b) 15 días
- c) 1 mes
- d) 3 meses

<details><summary>Solución</summary>

**Correcta: c)** El art. 22.3 LOPDGDD establece la supresión en el plazo máximo de un mes desde su captación, salvo que deban conservarse para acreditar actos que atenten contra la integridad de personas, bienes o instalaciones.

</details>

**11.** ¿Qué artículo de la LOPDGDD reconoce el derecho a la desconexión digital en el ámbito laboral?
- a) Art. 80
- b) Art. 88
- c) Art. 93
- d) Art. 96

<details><summary>Solución</summary>

**Correcta: b)** El art. 88 regula la desconexión digital. El 80 es la neutralidad de Internet, el 93 el derecho al olvido en búsquedas y el 96 el testamento digital.

</details>

**12.** Según el Reglamento europeo de IA, un sistema de puntuación social de los ciudadanos es un sistema de:
- a) Riesgo mínimo
- b) Riesgo limitado
- c) Alto riesgo
- d) Riesgo inaceptable (práctica prohibida)

<details><summary>Solución</summary>

**Correcta: d)** La puntuación social está entre las prácticas prohibidas del art. 5 del Reglamento de IA.

</details>

**13.** Un chatbot de atención al ciudadano debe, según el Reglamento de IA:
- a) Obtener el marcado CE
- b) Informar a las personas de que están interactuando con un sistema de IA
- c) Estar prohibido en la Administración
- d) Ser aprobado previamente por el Consejo de Ministros

<details><summary>Solución</summary>

**Correcta: b)** Los chatbots son sistemas de riesgo limitado sujetos a obligaciones de transparencia (art. 50): hay que informar de que se interactúa con una IA.

</details>

**14.** ¿Dónde tiene su sede la Agencia Española de Supervisión de la Inteligencia Artificial (AESIA)?
- a) Madrid
- b) Barcelona
- c) A Coruña
- d) Valencia

<details><summary>Solución</summary>

**Correcta: c)** La AESIA tiene su sede en A Coruña. Su Estatuto se aprobó por el RD 729/2023.

</details>

**15.** ¿Cuál es la multa máxima por usar una práctica de IA prohibida?
- a) 10 millones de euros o el 2 % del volumen de negocio
- b) 20 millones de euros o el 4 % del volumen de negocio
- c) 35 millones de euros o el 7 % del volumen de negocio
- d) 50 millones de euros o el 10 % del volumen de negocio

<details><summary>Solución</summary>

**Correcta: c)** Las prácticas prohibidas se sancionan con hasta 35 millones de euros o el 7 % del volumen de negocio mundial anual, la cantidad mayor.

</details>

**16.** Los datos seudonimizados:
- a) No son datos personales
- b) Siguen siendo datos personales, porque pueden atribuirse a una persona con información adicional
- c) Son datos anónimos
- d) Solo pueden tratarse con consentimiento

<details><summary>Solución</summary>

**Correcta: b)** La seudonimización reduce riesgos, pero los datos siguen siendo personales. Solo los datos verdaderamente anonimizados quedan fuera del RGPD.

</details>
