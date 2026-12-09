# Anexo 4. Plan de estudio y estrategia para el examen

> **Para qué sirve:** organizar el estudio de los 34 temas desde cero hasta el día del examen, y llegar con una **estrategia clara** para el test y el supuesto práctico.

## 1. Recordatorio: cómo es el examen

| Parte | Contenido | Preguntas | Puntuación |
|---|---|---|---|
| **Primera parte** | Cuestionario sobre **todo el temario** (bloques I a IV) | **80** + 5 de reserva | 0 a 50 puntos; mínimo **25** |
| **Segunda parte** | **Un supuesto práctico a elegir entre dos**: uno de los bloques II + III (desarrollo) y otro de los bloques II + IV (sistemas y comunicaciones) | **20** + 5 de reserva | 0 a 50 puntos; mínimo **25** |
| **Total** | Ejercicio único de **120 minutos** | | Cada error resta **1/3** de un acierto |

> [!IMPORTANT]
> **Las dos partes se hacen en el mismo ejercicio de 120 minutos.** Tú decides cómo repartir el tiempo. Una referencia razonable: **65-70 minutos** para las 80 preguntas del test y **45-50 minutos** para el supuesto, dejando **5 minutos** para revisar la hoja de respuestas.

### 1.1 Las matemáticas de la penalización

Cada respuesta incorrecta resta **un tercio** de lo que suma un acierto. Las preguntas en blanco no suman ni restan.

| Situación ante una pregunta | Valor esperado de responder al azar | ¿Responder? |
|---|---|---|
| No tienes ni idea (4 opciones) | 1/4 × 1 − 3/4 × 1/3 = **0** | Da igual: **en blanco** para no arriesgar |
| Puedes descartar **una** opción | 1/3 × 1 − 2/3 × 1/3 = **+0,11** | **Sí**, ligeramente favorable |
| Puedes descartar **dos** opciones | 1/2 × 1 − 1/2 × 1/3 = **+0,33** | **Sí, claramente** |

**Conclusión:** responde siempre que puedas **descartar al menos una opción** con seguridad. Deja en blanco solo cuando no sepas absolutamente nada.

**Puntuación neta de una parte (sobre 50):** con A aciertos y E errores en las 80 preguntas, la nota es (A − E/3) × 50 / 80. Por ejemplo, 50 aciertos y 15 errores dan (50 − 5) × 50/80 = **28,1 puntos**: aprobado. Para llegar al mínimo de 25 puntos necesitas una **puntuación neta de 40** (el equivalente a 40 aciertos «limpios»).

> [!NOTE]
> El aprobado (25 puntos en cada parte) no garantiza una plaza: el número de plazas es limitado y el tribunal puede fijar notas de corte superiores. Apunta a **más de 35 puntos** en cada parte para tener margen.

## 2. Plan de 6 meses (unas 2 horas diarias)

```mermaid
flowchart LR
    B2["<b>Semanas 1-4</b><br/>Bloque II<br/>tecnología básica"] --> B3["<b>Semanas 5-10</b><br/>Bloque III<br/>desarrollo"]
    B3 --> B4["<b>Semanas 11-16</b><br/>Bloque IV<br/>sistemas y redes"]
    B4 --> B1["<b>Semanas 17-20</b><br/>Bloque I<br/>Derecho y Administración"]
    B1 --> R["<b>Semanas 21-24</b><br/>Segunda vuelta<br/>+ tests mezclados"]
    R --> S["<b>Semanas 25-26</b><br/>Supuestos y<br/>simulacros"]
```

| Semanas | Qué estudiar | Práctica |
|---|---|---|
| **1-4** | **Bloque II** (6 temas): informática básica y representación de datos, periféricos, estructuras de datos y algoritmos, sistemas operativos, SGBD, IA y BI. Es la **base** de los dos supuestos | Test de cada tema al terminarlo. Laboratorios de **conversión binaria** y **bases de datos** |
| **5-10** | **Bloque III** (9 temas): modelado y normalización, programación, **SQL**, POO, Jakarta EE y .NET, arquitecturas, web, accesibilidad y seguridad, metodologías | Laboratorio de **SQL** todos los días un rato. Test de cada tema |
| **11-16** | **Bloque IV** (10 temas): administración de sistemas, almacenamiento y copias, correo y nube, LAN, seguridad, comunicaciones, **TCP/IP y subredes**, Internet, seguridad de redes, redes locales | Laboratorios de **subnetting**, **terminal**, **RAID** y **OSI**. Test de cada tema |
| **17-20** | **Bloque I** (9 temas): Constitución, Cortes, Gobierno, empleo público, igualdad, sociedad de la información, protección de datos, administración electrónica, sedes y servicios comunes | **Tarjetas de memoria** de la chuleta de leyes todos los días |
| **21-24** | **Segunda vuelta** de los cuatro bloques, centrada en los **resúmenes** de cada tema y en las preguntas que fallaste | Tests mezclados de 40 preguntas, cronometrados |
| **25-26** | **Supuestos y simulacros** | Los 4 supuestos del libro y **un simulacro completo por semana**, como mínimo, en condiciones reales (120 minutos) |

> [!TIP]
> **¿Por qué el Bloque I al final?** Porque es el más **memorístico**: si lo estudias al principio, lo olvidarás antes del examen. Los bloques técnicos se basan en **comprensión** y duran más en la memoria. Aun así, dedica **10 minutos diarios** desde el principio a las tarjetas de leyes.

### 2.1 Si tienes menos tiempo (3 meses)

| Semanas | Contenido |
|---|---|
| 1-2 | Bloque II completo |
| 3-5 | Bloque III, priorizando **SQL**, normalización, POO, seguridad web y metodologías |
| 6-8 | Bloque IV, priorizando **subredes**, OSI/TCP-IP, seguridad, RAID y copias |
| 9-10 | Bloque I, con la **chuleta de leyes** |
| 11-12 | Supuestos y simulacros diarios |

## 3. Cómo estudiar cada tema

1. **Lectura comprensiva** del tema, mirando bien los **diagramas** y las **tablas** (son lo que más se recuerda).
2. **Videolección** del tema en la web, si la hay, para fijar las ideas.
3. **Laboratorio** asociado (SQL, subredes, terminal, Git, RAID, criptografía, OSI…).
4. **Resumen para repasar** del final del tema.
5. **Test de autoevaluación** del tema, sin mirar las soluciones.
6. **Analiza cada fallo**: vuelve a la sección del tema y entiende por qué la respuesta correcta lo es. Apunta los fallos en una lista personal.
7. **Repaso espaciado**: vuelve al test del tema **al día siguiente**, **a la semana** y **al mes**. La web guarda tu progreso.

## 4. Estrategia el día del examen

### 4.1 Primera parte (test de 80 preguntas)

* **Tres pasadas:**
  1. **Primera pasada rápida:** responde solo las que **sabes seguro**. No te pares.
  2. **Segunda pasada:** las que puedes resolver **descartando opciones** o pensando un poco.
  3. **Tercera pasada:** decide qué hacer con las dudosas según la tabla de la penalización.
* Lee **todas** las opciones antes de responder: a menudo hay una «casi correcta» y otra **más completa**.
* Cuidado con las **negaciones** («¿cuál **NO** es…?», «señale la **incorrecta**»): subráyalas.
* Las opciones «todas las anteriores» o «ninguna de las anteriores» exigen comprobar **cada** opción.

### 4.2 Segunda parte (supuesto práctico)

* **Lee los dos enunciados por encima** (2-3 minutos) y elige el que mejor domines. No cambies de opinión después: pierdes tiempo.
* **Lee el enunciado elegido con atención**, subrayando **cifras**, **tecnologías**, **requisitos legales** y **problemas** descritos.
* Muchas preguntas se resuelven con un **cálculo sencillo** con datos del enunciado (subredes, RAID, PUE, plazos): **haz las cuentas en el papel**.
* Las **5 preguntas de reserva** solo puntúan si se anula alguna de las 20 primeras, pero **contéstalas** igualmente si te da tiempo.

### 4.3 La hoja de respuestas

* Pasa las respuestas a la hoja **por bloques de 20 preguntas**, no todas al final: así no te quedas sin tiempo.
* Comprueba que el número de la pregunta coincide con el de la casilla.
* Sigue al pie de la letra las instrucciones del tribunal sobre cómo marcar y corregir.

## 5. Lista de comprobación de los temas que más caen

| Bloque | Imprescindible |
|---|---|
| **I** | Estructura de la Constitución, mayorías (reforma, investidura, moción de censura), TC y Defensor del Pueblo; Ley 39/2015 (plazos, recursos, obligados a relacionarse electrónicamente); RGPD (principios, derechos, 72 horas, DPD); ENS (categorías, dimensiones, auditoría); servicios comunes (Cl@ve, @firma, PID, SIR, Notific@); TREBEP (clases de personal, grupos); igualdad |
| **II** | Conversiones entre sistemas de numeración, complemento a dos, IEEE 754; jerarquía de memoria; planificación de procesos y gestión de memoria; estructuras de datos y complejidad; modelo relacional; NoSQL; aprendizaje automático y BI |
| **III** | Normalización; SQL (JOIN, GROUP BY y HAVING, subconsultas); POO y patrones; UML; REST frente a SOAP; HTML, CSS y JavaScript; OWASP Top 10; WCAG y RD 1112/2018; Scrum, Métrica v3, tipos de pruebas, Git |
| **IV** | **Subredes**; modelo OSI y TCP/IP; puertos; TCP frente a UDP; DNS, DHCP, HTTP y TLS; VLAN y STP; WiFi; RAID; copias (completa, incremental, diferencial; RPO y RTO); virtualización y contenedores; cortafuegos, IDS/IPS, VPN; criptografía y PKI; comandos de Linux y Windows |

## 6. Recursos oficiales que debes consultar

* **Convocatoria oficial** en el BOE (BOE-A-2026-24839) y las **bases comunes** de los procesos selectivos de la AGE.
* Web del **Instituto Nacional de Administración Pública (INAP)**, con los exámenes de convocatorias anteriores y sus plantillas de respuestas: **la mejor práctica posible**.
* En el **BOE**, los textos consolidados de las leyes (Constitución, leyes 39 y 40/2015, LOPDGDD, TREBEP…). Lee siempre la **versión consolidada**.
* **Portal de Administración Electrónica (PAe)** del Gobierno de España: servicios comunes, ENS y ENI.
* En el **CCN-CERT**, las guías CCN-STIC e informes de ciberamenazas.

> [!CAUTION]
> Comprueba siempre en el BOE cualquier modificación legislativa posterior a la redacción de este libro: las leyes cambian, y el tribunal pregunta por la normativa **vigente en la fecha de publicación de la convocatoria**.
