# Tema 6. Inteligencia artificial, Business Intelligence, OLTP y OLAP

> **Programa oficial (resumen):** Fundamentos de la inteligencia artificial, tecnologías asociadas y áreas de aplicación. Uso responsable y riesgos. Inteligencia de negocio (Business Intelligence) y cuadros de mando. Sistemas OLTP y OLAP.

## Mapa del tema

```mermaid
mindmap
  root((Tema 6))
    IA
      Historia
      Débil y general
      Aprendizaje automático
        Supervisado
        No supervisado
        Por refuerzo
      Aprendizaje profundo
      IA generativa y LLM
      Métricas
      Riesgos y uso responsable
    BI
      ETL
      Data warehouse
      Data mart y data lake
      Modelo en estrella
      OLAP y cubos
      Cuadros de mando y KPI
      Minería de datos
      Big data
    OLTP frente a OLAP
```

## PARTE I · INTELIGENCIA ARTIFICIAL

## 1. Qué es la inteligencia artificial

La **inteligencia artificial (IA)** es la rama de la informática que crea sistemas capaces de realizar tareas que normalmente requieren **inteligencia humana**: razonar, aprender, reconocer patrones, entender el lenguaje, percibir el entorno o tomar decisiones.

> [!NOTE]
> Recuerda la definición legal del **Reglamento europeo de IA** (tema 7 del Bloque I): un sistema basado en una máquina, con distintos niveles de **autonomía**, que **infiere** a partir de la información que recibe cómo generar predicciones, contenidos, recomendaciones o decisiones.

### 1.1 Breve historia

```mermaid
timeline
    title Hitos de la IA
    1950 : Alan Turing propone el «test de Turing»
    1956 : Conferencia de Dartmouth (McCarthy acuña «inteligencia artificial»)
    1970s-80s : Sistemas expertos · Inviernos de la IA
    1997 : Deep Blue (IBM) vence a Kasparov al ajedrez
    2012 : Revolución del aprendizaje profundo (AlexNet)
    2016 : AlphaGo vence al campeón mundial de Go
    2017 : Arquitectura Transformer («Attention is all you need»)
    2022 : IA generativa de uso masivo (ChatGPT)
    2024 : Reglamento europeo de IA
```

### 1.2 Tipos de IA

| Clasificación | Tipos |
|---|---|
| Por su alcance | **IA débil o estrecha** (resuelve **una tarea concreta**: todas las actuales) · **IA general o fuerte** (AGI: inteligencia comparable a la humana en cualquier tarea; aún no existe) · Superinteligencia (hipotética) |
| Por su enfoque | **Simbólica** (reglas y lógica explícitas: **sistemas expertos**) · **Conexionista** (aprende de los datos: **redes neuronales**) · Híbrida |

**Sistema experto:** programa que imita el razonamiento de un experto humano en un dominio. Tiene una **base de conocimiento** (hechos y reglas «SI… ENTONCES…»), un **motor de inferencia** (encadenamiento hacia delante o hacia atrás) y una interfaz. Ejemplo histórico: MYCIN (diagnóstico médico, años 70).

## 2. Aprendizaje automático (*machine learning*)

El **aprendizaje automático** es la parte de la IA en la que los sistemas **aprenden de los datos**, en lugar de ser programados con reglas explícitas.

```mermaid
flowchart LR
    subgraph TRAD["Programación tradicional"]
      D1[Datos] --> P1[Programa con reglas]
      R1[Reglas escritas por personas] --> P1
      P1 --> S1[Resultados]
    end
    subgraph ML["Aprendizaje automático"]
      D2[Datos] --> P2[Entrenamiento]
      S2[Resultados conocidos] --> P2
      P2 --> R2["Modelo<br/>(reglas aprendidas)"]
    end
```

### 2.1 Tipos de aprendizaje

| Tipo | Datos | Tarea | Ejemplo en la Administración | Algoritmos |
|---|---|---|---|---|
| **Supervisado** | **Etiquetados** (sabemos la respuesta correcta) | **Clasificación** (categoría) o **regresión** (valor numérico) | Clasificar correos como spam / no spam; **predecir** el tiempo de resolución de un expediente | Regresión lineal y logística, **árboles de decisión**, **random forest**, SVM, k-NN, Naive Bayes, redes neuronales |
| **No supervisado** | **Sin etiquetar** | **Agrupamiento** (*clustering*), reducción de dimensionalidad, reglas de **asociación**, detección de anomalías | Agrupar a los ciudadanos por perfiles de uso de la sede; detectar accesos anómalos | **k-means**, clustering jerárquico, DBSCAN, **PCA**, Apriori |
| **Por refuerzo** | Un **agente** actúa en un **entorno** y recibe **recompensas** o castigos | Aprender una **estrategia** | Optimizar los semáforos de una ciudad, robots, juegos | Q-learning, redes profundas por refuerzo |
| **Semisupervisado / autosupervisado** | Pocos datos etiquetados y muchos sin etiquetar | | El **preentrenamiento de los LLM** es autosupervisado (predecir la siguiente palabra) | |

### 2.2 Cómo se entrena y evalúa un modelo

```mermaid
flowchart LR
    D[Datos] --> L["Limpieza y preparación<br/>(calidad, sesgos)"] --> S{Dividir}
    S --> TR["Entrenamiento<br/>~70 %"]
    S --> VA["Validación<br/>~15 %<br/>(ajustar hiperparámetros)"]
    S --> TE["Prueba (test)<br/>~15 %<br/>(evaluación final)"]
    TR --> M[Modelo]
    VA --> M
    M --> TE
```

| Problema | Qué ocurre | Síntoma | Solución |
|---|---|---|---|
| **Sobreajuste** (*overfitting*) | El modelo **memoriza** los datos de entrenamiento, incluido el ruido | Muy bien en entrenamiento, **mal con datos nuevos** | Más datos, regularización, modelos más simples, validación cruzada |
| **Subajuste** (*underfitting*) | El modelo es **demasiado simple** | Mal en entrenamiento y en prueba | Modelo más complejo, mejores variables |

### 2.3 Métricas de clasificación: la matriz de confusión

**Ejemplo.** Un modelo detecta posibles fraudes en 1.000 solicitudes de ayudas. Hay 50 fraudes reales.

| | **Predicho: fraude** | **Predicho: legítimo** |
|---|---|---|
| **Real: fraude (50)** | **VP = 40** (verdaderos positivos) | **FN = 10** (falsos negativos) |
| **Real: legítimo (950)** | **FP = 60** (falsos positivos) | **VN = 890** (verdaderos negativos) |

| Métrica | Fórmula | Pregunta que responde | Resultado |
|---|---|---|---|
| **Exactitud** (*accuracy*) | (VP + VN) / Total | ¿Qué porcentaje acierta en total? | (40 + 890) / 1.000 = **93 %** |
| **Precisión** (*precision*) | VP / (VP + FP) | De lo que marca como fraude, ¿cuánto lo es? | 40 / 100 = **40 %** |
| **Sensibilidad** (*recall*, exhaustividad) | VP / (VP + FN) | De los fraudes reales, ¿cuántos detecta? | 40 / 50 = **80 %** |
| **Especificidad** | VN / (VN + FP) | De los legítimos, ¿cuántos reconoce? | 890 / 950 ≈ **93,7 %** |
| **F1** | 2 · P · R / (P + R) | Media armónica de precisión y sensibilidad | 2 · 0,4 · 0,8 / 1,2 ≈ **0,53** |

> [!WARNING]
> **La exactitud engaña con clases desequilibradas.** Un modelo que dijera siempre «legítimo» tendría un 95 % de exactitud ¡sin detectar ni un fraude! Por eso se usan la precisión, la sensibilidad y F1.

## 3. Aprendizaje profundo (*deep learning*)

### 3.1 Redes neuronales artificiales

Una **neurona artificial** recibe entradas, las multiplica por unos **pesos**, las suma, añade un **sesgo** y aplica una **función de activación** (ReLU, sigmoide…).

```mermaid
flowchart LR
    x1((x₁)) -- w₁ --> S["Σ + b"]
    x2((x₂)) -- w₂ --> S
    x3((x₃)) -- w₃ --> S
    S --> F["f (activación)"] --> Y((y))
```

Una **red neuronal** apila **capas**: una de **entrada**, una o varias **ocultas** y una de **salida**. Es **profunda** cuando tiene **muchas capas ocultas**. Se entrena con el algoritmo de **retropropagación** (*backpropagation*) y **descenso del gradiente**, ajustando los pesos para reducir el error.

| Arquitectura | Especialidad | Ejemplos de uso |
|---|---|---|
| **Perceptrón multicapa (MLP)** | Datos tabulares | Predicciones generales |
| **Redes convolucionales (CNN)** | **Imágenes** | Reconocimiento facial, lectura de matrículas, diagnóstico por imagen |
| **Redes recurrentes (RNN, LSTM)** | **Secuencias** | Series temporales, voz (hoy desplazadas por los Transformers) |
| **Transformers** | Secuencias con **mecanismo de atención** | **Grandes modelos de lenguaje (LLM)**, traducción, visión |
| **GAN** (redes generativas antagónicas) | Generar datos: un **generador** compite con un **discriminador** | Imágenes sintéticas, *deepfakes* |
| **Modelos de difusión** | Generar imágenes eliminando ruido paso a paso | Generadores de imágenes a partir de texto |

### 3.2 IA generativa y grandes modelos de lenguaje

La **IA generativa** crea **contenido nuevo** (texto, imágenes, audio, vídeo, código) a partir de una instrucción.

| Concepto | Qué es |
|---|---|
| **LLM** (*Large Language Model*) | Modelo Transformer con miles de millones de parámetros, entrenado con enormes cantidades de texto para **predecir el siguiente *token*** |
| **Token** | Fragmento de texto (una palabra o parte de ella) con el que trabaja el modelo |
| **Prompt** | La instrucción o pregunta que se le da al modelo. La **ingeniería de *prompts*** consiste en redactarlas bien. |
| **Ventana de contexto** | Cantidad máxima de tokens que el modelo puede considerar a la vez |
| **Embedding** | Representación de un texto como un **vector numérico**: textos de significado parecido tienen vectores cercanos |
| **RAG** (*Retrieval-Augmented Generation*) | Antes de responder, el sistema **busca información en una base documental** (por ejemplo, la normativa de un ministerio) y se la da al modelo. Reduce las alucinaciones y permite citar fuentes. |
| **Ajuste fino** (*fine-tuning*) | Reentrenar un modelo general con datos específicos |
| **Alucinación** | Respuesta **falsa pero convincente** que se inventa el modelo |
| **Agente de IA** | Sistema que usa un modelo para **planificar y ejecutar acciones** con herramientas (buscar, consultar una BD, rellenar formularios) |
| **Modelos multimodales** | Procesan varios tipos de datos (texto, imagen, audio) |
| **Modelos fundacionales** | Modelos grandes de propósito general que se adaptan a muchas tareas |

> [!NOTE]
> España impulsa la familia de modelos **ALIA**, una infraestructura pública de modelos de lenguaje abiertos entrenados en **español y en las lenguas cooficiales**, desarrollada con el Barcelona Supercomputing Center.

## 4. Tecnologías asociadas y áreas de aplicación

| Tecnología | Qué hace | Ejemplo en la Administración |
|---|---|---|
| **Procesamiento del lenguaje natural (PLN)** | Entender y generar lenguaje humano | **Asistentes virtuales** en sedes, **clasificación automática** de escritos en el registro, resumen de documentos, análisis de sentimiento de quejas |
| **Visión por computador** | Interpretar imágenes y vídeo | Lectura de matrículas, verificación de identidad, digitalización inteligente |
| **Reconocimiento del habla** | Voz → texto (y texto → voz) | Transcripción de sesiones, atención telefónica, accesibilidad |
| **Traducción automática** | | Traducción de contenidos a lenguas cooficiales |
| **Robótica** | | Robots en almacenes y servicios |
| **RPA** (*Robotic Process Automation*) | **Robots de software** que imitan las acciones de una persona en aplicaciones (no siempre usan IA) | Automatizar tareas repetitivas de tramitación |
| **Análisis predictivo** | Predecir comportamientos | Detección de **fraude** fiscal o en subvenciones, previsión de demanda |
| **Sistemas de recomendación** | | Recomendar trámites relacionados |

**Infraestructura necesaria:** grandes volúmenes de **datos**, capacidad de cálculo (**GPU**, **TPU**, **NPU**, supercomputadores como el **MareNostrum 5**) y la **nube**.

## 5. Uso responsable y riesgos de la IA

### 5.1 Principales riesgos

| Riesgo | Descripción | Ejemplo |
|---|---|---|
| **Sesgos y discriminación** | El modelo aprende y **amplifica los sesgos** de los datos | Un sistema de selección de personal que penaliza a las mujeres porque se entrenó con datos históricos sesgados |
| **Opacidad («caja negra»)** | No se sabe **por qué** decide lo que decide | Denegar una ayuda sin poder explicar el motivo |
| **Alucinaciones** | Información falsa presentada como cierta | Citar una ley que no existe |
| **Privacidad** | Uso de datos personales para entrenar; filtración de datos introducidos en los *prompts* | Pegar datos de expedientes en un chatbot externo |
| **Seguridad** | **Inyección de *prompts*** (instrucciones maliciosas ocultas en el texto), **envenenamiento de datos** (*data poisoning*), **ejemplos adversarios** (pequeños cambios que engañan al modelo), robo del modelo | |
| **Desinformación y *deepfakes*** | Contenidos falsos hiperrealistas | Vídeos falsos de cargos públicos, suplantación de voz para fraudes |
| **Propiedad intelectual** | Entrenamiento con obras protegidas; autoría de lo generado | |
| **Impacto ambiental** | Gran consumo de **energía y agua** de los centros de datos | |
| **Empleo y dependencia** | Sustitución de tareas; pérdida de capacidades; dependencia de proveedores | |

### 5.2 Principios para una IA fiable

**Directrices éticas de la UE para una IA fiable (2019).** La IA debe ser **lícita**, **ética** y **robusta**, y cumplir **siete requisitos**:

1. **Acción y supervisión humanas.**
2. **Solidez técnica y seguridad.**
3. **Gestión de la privacidad y de los datos.**
4. **Transparencia** (trazabilidad y **explicabilidad**).
5. **Diversidad, no discriminación y equidad.**
6. **Bienestar social y ambiental.**
7. **Rendición de cuentas.**

Otros marcos: la **Recomendación de la UNESCO sobre la ética de la IA** (2021), los **Principios de la OCDE** sobre IA (2019, actualizados en 2024) y, con carácter obligatorio, el **Reglamento europeo de IA** (2024).

**Buenas prácticas en la Administración:**

* **Supervisión humana** de las decisiones que afectan a los ciudadanos (*human in the loop*).
* **Explicabilidad (XAI)** de las decisiones automatizadas y **transparencia** de los algoritmos. La **Ley 15/2022** (art. 23) obliga a las Administraciones a favorecer mecanismos para que los algoritmos de sus decisiones tengan en cuenta criterios de **minimización de sesgos, transparencia y rendición de cuentas**.
* **Evaluaciones de impacto** (en protección de datos y en derechos fundamentales).
* **No introducir datos personales ni información sensible** en herramientas de IA no autorizadas.
* **Revisar siempre** el contenido generado antes de usarlo.
* Formación del personal (**alfabetización en IA**, art. 4 del Reglamento de IA).

## PARTE II · BUSINESS INTELLIGENCE, OLTP Y OLAP

## 6. Qué es la inteligencia de negocio (BI)

La **inteligencia de negocio** (*Business Intelligence*, **BI**) es el conjunto de **procesos, tecnologías y herramientas** que transforman los **datos** en **información** y la información en **conocimiento** para **tomar mejores decisiones**.

```mermaid
flowchart LR
    F["<b>Fuentes</b><br/>BD operacionales (OLTP),<br/>hojas de cálculo, ficheros,<br/>APIs, datos externos"] --> E["<b>ETL</b><br/>Extracción<br/>Transformación<br/>Carga"]
    E --> DW[("<b>Almacén de datos</b><br/>(data warehouse)")]
    DW --> DM1[("Data mart<br/>RR. HH.")]
    DW --> DM2[("Data mart<br/>Económico")]
    DM1 --> O["<b>OLAP</b><br/>Cubos"]
    DM2 --> O
    O --> R["<b>Explotación</b><br/>Informes · Cuadros de mando ·<br/>Análisis ad hoc · Minería de datos"]
```

### 6.1 ETL: extracción, transformación y carga

| Fase | Qué se hace | Ejemplo |
|---|---|---|
| **Extracción** | Leer los datos de las fuentes | Sacar los expedientes de la BD de tramitación y las nóminas del sistema de RR. HH. |
| **Transformación** | **Limpiar**, homogeneizar, validar, deduplicar, calcular, agregar | Unificar «Mujer», «M» y «F» en un único código; convertir fechas; calcular la duración de cada expediente |
| **Carga** | Guardar los datos en el almacén | Carga inicial completa y después **cargas incrementales** periódicas (cada noche) |

> [!NOTE]
> En la nube es frecuente el enfoque **ELT**: se **carga** primero en bruto y se **transforma** después dentro del propio almacén, aprovechando su potencia de cálculo.

### 6.2 El almacén de datos (*data warehouse*)

**Bill Inmon** lo definió como una colección de datos:

| Característica | Significado |
|---|---|
| **Orientada a temas** | Organizada por **asuntos** (expedientes, personal, presupuesto), no por aplicaciones |
| **Integrada** | Datos de muchas fuentes, **homogeneizados** |
| **No volátil** | Los datos **no se modifican ni se borran**: solo se **cargan** y se **consultan** |
| **Variante en el tiempo** | Guarda la **historia** (cada dato asociado a un momento) |

| Concepto | Qué es |
|---|---|
| **Data mart** | Subconjunto del almacén dedicado a **un área o departamento** |
| **ODS** (*Operational Data Store*) | Almacén intermedio con datos operacionales integrados y **actuales** |
| **Data lake** (lago de datos) | Repositorio de datos **en bruto**, en su formato original (estructurados, semiestructurados y no estructurados). Esquema **al leer** (*schema-on-read*). |
| **Lakehouse** | Combina la flexibilidad del lago con la gestión del almacén |

**Enfoques de diseño:**

| | **Inmon** (*top-down*) | **Kimball** (*bottom-up*) |
|---|---|---|
| Orden | Primero el **almacén corporativo** normalizado y de él salen los data marts | Primero los **data marts** dimensionales, integrados mediante **dimensiones conformadas** (arquitectura en bus) |
| Ventaja | Visión integrada | Resultados más rápidos |

### 6.3 El modelo dimensional

* **Tabla de hechos:** contiene las **medidas** numéricas del proceso que se analiza (importe, número de expedientes, días de tramitación) y las **claves ajenas** a las dimensiones. Es la tabla grande.
* **Tablas de dimensiones:** el **contexto** para analizar los hechos («**por qué**» se mira): **tiempo**, **lugar**, **organismo**, **tipo de procedimiento**… Contienen atributos descriptivos y **jerarquías** (día → mes → trimestre → año).
* **Granularidad (grano):** el nivel de detalle de cada fila de hechos (por ejemplo, un expediente resuelto en un día).

**Esquema en estrella:**

```mermaid
erDiagram
    HECHOS_EXPEDIENTES {
        int id_tiempo FK
        int id_organismo FK
        int id_procedimiento FK
        int id_provincia FK
        int num_expedientes
        int dias_tramitacion
        decimal importe_concedido
    }
    DIM_TIEMPO ||--o{ HECHOS_EXPEDIENTES : ""
    DIM_ORGANISMO ||--o{ HECHOS_EXPEDIENTES : ""
    DIM_PROCEDIMIENTO ||--o{ HECHOS_EXPEDIENTES : ""
    DIM_PROVINCIA ||--o{ HECHOS_EXPEDIENTES : ""
    DIM_TIEMPO {
        int id_tiempo PK
        date fecha
        int mes
        int trimestre
        int anio
    }
    DIM_ORGANISMO {
        int id_organismo PK
        string nombre
        string ministerio
    }
    DIM_PROCEDIMIENTO {
        int id_procedimiento PK
        string codigo_SIA
        string tipo
    }
    DIM_PROVINCIA {
        int id_provincia PK
        string provincia
        string ccaa
    }
```

| Esquema | Descripción | Ventajas / inconvenientes |
|---|---|---|
| **Estrella** | Una tabla de hechos en el centro y dimensiones **desnormalizadas** alrededor | **Consultas más sencillas y rápidas**; algo de redundancia |
| **Copo de nieve** (*snowflake*) | Las dimensiones están **normalizadas** en varias tablas (provincia → CCAA) | Menos redundancia, pero más *joins* |
| **Constelación** (galaxia) | **Varias tablas de hechos** que comparten dimensiones | Modelos complejos |

**Dimensiones lentamente cambiantes (SCD):** ¿qué hacer cuando cambia un atributo de una dimensión (un organismo cambia de ministerio)?

* **Tipo 1:** se **sobrescribe** (se pierde la historia).
* **Tipo 2:** se **añade una nueva fila** con fechas de vigencia (se conserva toda la historia). **El más usado.**
* **Tipo 3:** se añade una **columna** con el valor anterior (historia limitada).

## 7. OLAP: el análisis multidimensional

**OLAP** (*On-Line Analytical Processing*) permite analizar los datos de forma **interactiva y multidimensional**, como si fueran un **cubo** (o hipercubo).

```mermaid
flowchart TB
    subgraph CUBO["Cubo OLAP de expedientes"]
      X["Eje 1: Tiempo<br/>(año → trimestre → mes)"]
      Y["Eje 2: Organismo"]
      Z["Eje 3: Provincia<br/>(CCAA → provincia)"]
      M["Celda: n.º de expedientes,<br/>días medios, importe"]
    end
```

### 7.1 Operaciones OLAP

| Operación | Qué hace | Ejemplo |
|---|---|---|
| **Roll-up** (*drill-up*, consolidar) | **Subir** en la jerarquía: **agregar** | De expedientes por **mes** a por **año** |
| **Drill-down** (desglosar) | **Bajar** en la jerarquía: **más detalle** | De **comunidad autónoma** a **provincia** |
| **Slice** (rebanar) | Fijar **un valor de una dimensión** → un subcubo de una dimensión menos | Solo el año **2026** |
| **Dice** (dado, trocear) | Seleccionar **rangos en varias dimensiones** | Años 2025–2026, **y** solo Madrid y Sevilla, **y** dos organismos |
| **Pivot** (rotar) | **Girar** el cubo: intercambiar filas y columnas | Poner los organismos en columnas y los meses en filas |
| **Drill-through** | Llegar desde el agregado hasta los **datos de detalle** de origen | Ver los expedientes concretos de una celda |
| **Drill-across** | Consultar **varias tablas de hechos** que comparten dimensiones | Comparar expedientes con el presupuesto |

> [!TIP]
> **Slice = una rebanada (1 valor fijo); dice = un dado (varios rangos).** **Roll-up = sube y agrega; drill-down = baja y detalla.**

### 7.2 Tipos de OLAP

| Tipo | Almacenamiento | Ventajas | Inconvenientes |
|---|---|---|---|
| **ROLAP** (relacional) | En un SGBD **relacional** (esquema en estrella) | Grandes volúmenes, datos actualizados | Consultas más lentas |
| **MOLAP** (multidimensional) | En **estructuras multidimensionales** propias, con agregados **precalculados** | **Muy rápido** | Más espacio, tiempo de procesamiento del cubo, menos escalable |
| **HOLAP** (híbrido) | Detalle en relacional y agregados en multidimensional | Equilibrio | |

## 8. OLTP frente a OLAP

| Característica | **OLTP** (*On-Line Transaction Processing*) | **OLAP** (*On-Line Analytical Processing*) |
|---|---|---|
| Objetivo | **Operar** el día a día: registrar transacciones | **Analizar** para tomar decisiones |
| Ejemplo | La aplicación de **tramitación** de expedientes; el registro electrónico; las nóminas | El **cuadro de mando** de la Subsecretaría sobre tiempos de tramitación |
| Usuarios | **Muchos** (tramitadores, ciudadanos) | **Pocos** (directivos, analistas) |
| Operaciones | **INSERT, UPDATE, DELETE** y consultas **cortas** sobre pocas filas | Consultas **complejas** de **solo lectura** sobre **millones de filas** |
| Datos | **Actuales**, detallados | **Históricos**, agregados, integrados |
| Diseño | **Normalizado** (3FN) para evitar redundancias | **Desnormalizado** (estrella) para consultar rápido |
| Prioridad | **Rapidez de las transacciones**, concurrencia, **ACID** | **Rapidez de las consultas** |
| Tamaño | Gigabytes | Terabytes |
| Actualización | Continua, en tiempo real | Periódica (cargas ETL) |

```mermaid
flowchart LR
    OLTP[("OLTP<br/>Tramitación<br/>(normalizada)")] -- "ETL nocturna" --> DW[("Almacén / OLAP<br/>(estrella, histórico)")]
    DW --> CM["📊 Cuadro de mando"]
```

> [!NOTE]
> Hoy existen también sistemas **HTAP** (*Hybrid Transactional/Analytical Processing*), que permiten hacer análisis sobre los datos operacionales en tiempo real.

## 9. Cuadros de mando

### 9.1 Indicadores (KPI)

Un **KPI** (*Key Performance Indicator*, **indicador clave de rendimiento**) es una medida **cuantificable** que refleja el grado de cumplimiento de un objetivo.

**Características de un buen indicador (criterios SMART):** e**S**pecífico, **M**edible, **A**lcanzable, **R**elevante y con un plazo (**T**emporal).

**Ejemplos en un organismo público:**

| KPI | Fórmula | Meta |
|---|---|---|
| Tiempo medio de resolución | Σ días de resolución / n.º de expedientes resueltos | < 60 días |
| % de expedientes resueltos en plazo | Resueltos en plazo / total resueltos × 100 | > 90 % |
| Tasa de tramitación electrónica | Solicitudes electrónicas / total × 100 | > 85 % |
| Disponibilidad de la sede | Tiempo disponible / tiempo total × 100 | ≥ 99,9 % |
| Incidencias resueltas en el primer contacto | Resueltas en el 1.er nivel / total × 100 | > 70 % |

### 9.2 Tipos de cuadros de mando

| Tipo | Para quién | Horizonte | Ejemplo |
|---|---|---|---|
| **Estratégico** | Alta dirección | Largo plazo | Cumplimiento del plan estratégico |
| **Táctico** (de gestión) | Mandos intermedios | Medio plazo | Evolución mensual por unidad |
| **Operativo** | Responsables de equipo | Tiempo real / diario | Colas de incidencias abiertas ahora |
| **Analítico** | Analistas | Variable | Exploración de causas |

**El Cuadro de Mando Integral** (*Balanced Scorecard*, **Kaplan y Norton**, 1992) equilibra los indicadores en **cuatro perspectivas**:

```mermaid
flowchart TB
    V(("Visión y<br/>estrategia")) --- F["💶 <b>Financiera</b><br/>(en el sector público:<br/>eficiencia del gasto)"]
    V --- C["👥 <b>Clientes</b><br/>(ciudadanos: satisfacción,<br/>tiempos de respuesta)"]
    V --- P["⚙️ <b>Procesos internos</b><br/>(calidad y eficacia<br/>de la tramitación)"]
    V --- A["🎓 <b>Aprendizaje y crecimiento</b><br/>(formación, sistemas,<br/>cultura)"]
```

### 9.3 Buenas prácticas de diseño de un cuadro de mando

* Pocos indicadores, **los que importan** (5–9 por pantalla).
* Lo más importante, **arriba a la izquierda**.
* Mostrar el valor **frente a la meta** y la **tendencia** (no solo el número).
* Elegir el gráfico adecuado: **líneas** para la evolución temporal, **barras** para comparar categorías, **tarjetas** para KPI sueltos. Evitar los gráficos de tarta con muchas porciones y los efectos 3D.
* **Semáforos** (verde, ámbar, rojo) con umbrales claros, sin depender **solo** del color (accesibilidad).
* Permitir el **desglose** (*drill-down*) y los filtros.
* Indicar la **fecha de actualización** de los datos.

**Herramientas de BI:** **Microsoft Power BI**, **Tableau**, **Qlik Sense**, Looker, Oracle Analytics, SAP BusinessObjects y, de código abierto, **Apache Superset**, **Metabase** y Pentaho.

## 10. Minería de datos y big data

### 10.1 Minería de datos

La **minería de datos** (*data mining*) descubre **patrones ocultos** en grandes volúmenes de datos (clasificación, agrupamiento, asociaciones, anomalías). Forma parte del proceso **KDD** (*Knowledge Discovery in Databases*).

**Metodología CRISP-DM** (la más usada), con **seis fases** cíclicas:

```mermaid
flowchart LR
    A["1. Comprensión<br/>del negocio"] --> B["2. Comprensión<br/>de los datos"] --> C["3. Preparación<br/>de los datos"] --> D["4. Modelado"] --> E["5. Evaluación"] --> F["6. Despliegue"]
    E -.-> A
    B -.-> A
    D -.-> C
```

**Ejemplo de reglas de asociación (análisis de la cesta):** «el 70 % de los ciudadanos que solicitan la ayuda X también solicitan la ayuda Y» → se puede ofrecer el segundo trámite de forma proactiva.

### 10.2 Big data

**Big data** son conjuntos de datos tan grandes o complejos que las herramientas tradicionales no pueden procesarlos. Se caracterizan por las **«V»**:

| V | Significado |
|---|---|
| **Volumen** | Cantidades enormes (terabytes, petabytes) |
| **Velocidad** | Se generan y deben procesarse muy rápido (en *streaming*) |
| **Variedad** | Estructurados, semiestructurados (JSON, XML) y no estructurados (texto, imágenes, vídeo) |
| **Veracidad** | Calidad y fiabilidad de los datos |
| **Valor** | Utilidad real para la organización |

**Tecnologías:** **Apache Hadoop** (almacenamiento distribuido **HDFS**, procesamiento **MapReduce** y gestor de recursos **YARN**), **Apache Spark** (procesamiento en memoria, mucho más rápido que MapReduce), **Apache Kafka** (flujos de eventos en tiempo real), y las bases NoSQL.

**Datos abiertos (*open data*):** las Administraciones publican sus datos en formatos **reutilizables** en **datos.gob.es** (Ley 37/2007 de reutilización de la información del sector público, modificada por la Ley 18/2015 y el Real Decreto-ley 24/2021). Los **conjuntos de datos de alto valor** (geoespaciales, de observación de la Tierra, meteorológicos, estadísticos, de sociedades y de movilidad) deben publicarse gratis y mediante API.

## 11. Resumen para repasar

* **IA débil** (tareas concretas, todas las actuales) frente a **general**. **Simbólica** (sistemas expertos) frente a **conexionista** (redes neuronales).
* **Supervisado** (etiquetado: clasificación y regresión) · **No supervisado** (*clustering*, k-means) · **Por refuerzo** (recompensas).
* **Sobreajuste** = memoriza. **Precisión** = VP/(VP+FP); **sensibilidad** = VP/(VP+FN); **F1** = media armónica.
* **CNN** (imágenes), **RNN/LSTM** (secuencias), **Transformers** (LLM), **GAN** y **difusión** (generación). **RAG** reduce las alucinaciones.
* Riesgos: **sesgos**, opacidad, **alucinaciones**, privacidad, inyección de *prompts*, *deepfakes*. **7 requisitos de la IA fiable** de la UE.
* **BI:** fuentes → **ETL** → **data warehouse** (temas, integrado, **no volátil**, **variante en el tiempo**) → data marts → OLAP → cuadros de mando.
* **Hechos** (medidas) y **dimensiones** (contexto). **Estrella** (desnormalizado) frente a **copo de nieve** (normalizado). **SCD tipo 2** = nueva fila.
* **Roll-up** (agregar), **drill-down** (detallar), **slice** (1 valor), **dice** (varios rangos), **pivot** (rotar). **ROLAP, MOLAP, HOLAP.**
* **OLTP** (operaciones, normalizado, muchos usuarios) frente a **OLAP** (análisis, histórico, desnormalizado).
* **KPI SMART.** **Cuadro de Mando Integral:** financiera, clientes, procesos internos, aprendizaje y crecimiento.
* **CRISP-DM** (6 fases). **Big data: volumen, velocidad, variedad, veracidad y valor.** Hadoop (HDFS, MapReduce, YARN), Spark.

## 🧪 Test de autoevaluación

**1.** ¿Qué tipo de aprendizaje automático utiliza datos etiquetados con la respuesta correcta?
- a) No supervisado
- b) Supervisado
- c) Por refuerzo
- d) Agrupamiento

<details><summary>Solución</summary>

**Correcta: b)** El aprendizaje supervisado aprende a partir de ejemplos etiquetados. El agrupamiento (clustering) es una tarea no supervisada.

</details>

**2.** El algoritmo k-means se utiliza para:
- a) Clasificación supervisada
- b) Agrupamiento (clustering) no supervisado
- c) Aprendizaje por refuerzo
- d) Generación de imágenes

<details><summary>Solución</summary>

**Correcta: b)** k-means agrupa los datos en k grupos sin necesidad de etiquetas.

</details>

**3.** Un modelo obtiene resultados excelentes con los datos de entrenamiento, pero muy malos con datos nuevos. Este problema se denomina:
- a) Subajuste (underfitting)
- b) Sobreajuste (overfitting)
- c) Alucinación
- d) Normalización

<details><summary>Solución</summary>

**Correcta: b)** El sobreajuste ocurre cuando el modelo memoriza los datos de entrenamiento (incluido el ruido) y no generaliza.

</details>

**4.** Un modelo de detección de fraude obtiene VP = 30, FP = 20, FN = 10 y VN = 940. ¿Cuál es su precisión?
- a) 60 %
- b) 75 %
- c) 97 %
- d) 30 %

<details><summary>Solución</summary>

**Correcta: a)** Precisión = VP / (VP + FP) = 30 / 50 = **60 %**. La sensibilidad sería 30 / 40 = 75 %.

</details>

**5.** ¿Qué arquitectura de red neuronal es la base de los grandes modelos de lenguaje actuales?
- a) Redes convolucionales (CNN)
- b) Perceptrón simple
- c) Transformer
- d) Mapas autoorganizados

<details><summary>Solución</summary>

**Correcta: c)** Los LLM se basan en la arquitectura Transformer y su mecanismo de atención (2017). Las CNN se usan sobre todo con imágenes.

</details>

**6.** ¿Qué técnica consiste en recuperar documentos relevantes de una base documental para dárselos al modelo de lenguaje antes de generar la respuesta?
- a) Fine-tuning
- b) RAG (Retrieval-Augmented Generation)
- c) Backpropagation
- d) Data poisoning

<details><summary>Solución</summary>

**Correcta: b)** RAG combina la búsqueda de información con la generación, lo que reduce las alucinaciones y permite citar las fuentes.

</details>

**7.** ¿Cuál de los siguientes NO es uno de los siete requisitos de las Directrices éticas de la UE para una IA fiable?
- a) Acción y supervisión humanas
- b) Transparencia
- c) Máxima automatización sin intervención humana
- d) Rendición de cuentas

<details><summary>Solución</summary>

**Correcta: c)** Las directrices exigen precisamente acción y supervisión humanas. Los otros requisitos son solidez técnica, privacidad, transparencia, no discriminación, bienestar social y ambiental, y rendición de cuentas.

</details>

**8.** ¿Cuál de las siguientes NO es una característica de un almacén de datos según Inmon?
- a) Orientado a temas
- b) Integrado
- c) Volátil
- d) Variante en el tiempo

<details><summary>Solución</summary>

**Correcta: c)** El almacén de datos es NO volátil: los datos se cargan y se consultan, pero no se modifican ni se borran.

</details>

**9.** ¿Qué significa la «T» de ETL?
- a) Transmisión
- b) Transformación
- c) Transacción
- d) Tabulación

<details><summary>Solución</summary>

**Correcta: b)** ETL significa Extracción, Transformación y Carga (Load).

</details>

**10.** En un modelo dimensional, ¿qué tabla contiene las medidas numéricas, como el importe o el número de expedientes?
- a) La tabla de dimensiones
- b) La tabla de hechos
- c) La tabla de jerarquías
- d) La tabla de metadatos

<details><summary>Solución</summary>

**Correcta: b)** La tabla de hechos contiene las medidas y las claves ajenas a las dimensiones. Las dimensiones aportan el contexto.

</details>

**11.** ¿Qué esquema dimensional normaliza las tablas de dimensiones en varias tablas relacionadas?
- a) Estrella
- b) Copo de nieve
- c) Constelación
- d) Plano

<details><summary>Solución</summary>

**Correcta: b)** En el copo de nieve las dimensiones se normalizan (por ejemplo, provincia → comunidad autónoma en tablas separadas).

</details>

**12.** En un cubo OLAP, pasar de ver los datos agregados por año a verlos por mes es una operación de:
- a) Roll-up
- b) Drill-down
- c) Slice
- d) Pivot

<details><summary>Solución</summary>

**Correcta: b)** Drill-down baja en la jerarquía hacia un mayor detalle. Roll-up es la operación contraria.

</details>

**13.** La operación OLAP que fija un único valor en una de las dimensiones del cubo (por ejemplo, solo el año 2026) se denomina:
- a) Dice
- b) Slice
- c) Drill-through
- d) Roll-up

<details><summary>Solución</summary>

**Correcta: b)** Slice corta una «rebanada» fijando un valor de una dimensión. Dice selecciona rangos en varias dimensiones.

</details>

**14.** ¿Qué tipo de OLAP almacena los datos en estructuras multidimensionales propias con agregados precalculados?
- a) ROLAP
- b) MOLAP
- c) HOLAP
- d) DOLAP

<details><summary>Solución</summary>

**Correcta: b)** MOLAP usa estructuras multidimensionales y es el más rápido en consultas. ROLAP usa un SGBD relacional y HOLAP combina ambos.

</details>

**15.** ¿Cuál de las siguientes características corresponde a un sistema OLTP?
- a) Datos históricos y agregados
- b) Consultas complejas de solo lectura sobre millones de filas
- c) Muchas transacciones cortas de inserción y actualización, con diseño normalizado
- d) Esquema en estrella desnormalizado

<details><summary>Solución</summary>

**Correcta: c)** OLTP se orienta a las operaciones diarias: transacciones cortas, muchos usuarios y diseño normalizado. Las demás opciones describen OLAP.

</details>

**16.** ¿Cuáles son las cuatro perspectivas del Cuadro de Mando Integral (Balanced Scorecard)?
- a) Financiera, clientes, procesos internos y aprendizaje y crecimiento
- b) Estratégica, táctica, operativa y analítica
- c) Volumen, velocidad, variedad y veracidad
- d) Extracción, transformación, carga y análisis

<details><summary>Solución</summary>

**Correcta: a)** Kaplan y Norton definieron las perspectivas financiera, de clientes, de procesos internos y de aprendizaje y crecimiento.

</details>

**17.** ¿Cuántas fases tiene la metodología de minería de datos CRISP-DM?
- a) 4
- b) 5
- c) 6
- d) 7

<details><summary>Solución</summary>

**Correcta: c)** Comprensión del negocio, comprensión de los datos, preparación, modelado, evaluación y despliegue.

</details>

**18.** En una dimensión lentamente cambiante de tipo 2:
- a) Se sobrescribe el valor antiguo
- b) Se añade una nueva fila con el nuevo valor y fechas de vigencia, conservando la historia
- c) Se añade una columna con el valor anterior
- d) Se borra la dimensión

<details><summary>Solución</summary>

**Correcta: b)** El tipo 2 conserva toda la historia añadiendo una fila nueva. El tipo 1 sobrescribe y el tipo 3 añade una columna.

</details>
