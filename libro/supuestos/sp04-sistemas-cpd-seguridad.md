# Supuesto 4 (Bloques II + IV). CPD, copias de seguridad e incidente de seguridad

> **Cómo usar este supuesto:** combina preguntas de **infraestructura** (CPD, almacenamiento, virtualización, copias) con **gestión de un incidente** (ENS, CCN-CERT, RGPD). Fíjate en las **cifras** del enunciado: muchas preguntas son cálculos sencillos con ellas. Las preguntas 21 a 25 son de reserva.

## Enunciado

Un **organismo público** con sede en Madrid gestiona la **historia laboral** de **2 millones de personas**. Su sistema de información principal está categorizado en el **ENS** como de **categoría ALTA**. Dispone de un **CPD principal** en su sede y de un **CPD de respaldo** a 300 km.

**Infraestructura del CPD principal**

* **3 servidores físicos** con un **hipervisor de tipo 1** que alojan **60 máquinas virtuales** (Windows Server y Linux).
* Una cabina de almacenamiento conectada por **Fibre Channel** (red **SAN**) y un **NAS** para los ficheros de los usuarios.
* Base de datos **Oracle** de **8 TB** con la historia laboral.
* **Sistema de alimentación ininterrumpida (SAI)** con una autonomía de **15 minutos** y un **grupo electrógeno**.
* Consumo total del CPD: **200 kW**, de los cuales **125 kW** corresponden a los equipos de TI.

**Política de copias**

* Copia **completa** de la base de datos los **domingos** y copias **incrementales** de lunes a sábado, a las **02:00**.
* Las copias se guardan en una cabina de copias en el **mismo CPD** y se replican cada noche al CPD de respaldo.
* Requisitos del negocio: no perder más de **1 hora** de datos y recuperar el servicio en menos de **4 horas**.

**El incidente**

Un **jueves a las 10:30**, varios usuarios informan de que no pueden abrir sus ficheros, que tienen la extensión `.locked`, y aparece una nota que exige un pago en criptomonedas. El análisis posterior revela que todo empezó con un **correo con un adjunto malicioso** abierto por un empleado el martes, que el atacante **robó credenciales de un administrador** y que, antes de cifrar, **extrajo** una copia de parte de la base de datos.

## Preguntas

**1.** ¿Qué tipo de código dañino ha sufrido el organismo?
- a) Adware
- b) Ransomware (secuestro de datos), con doble extorsión por la extracción previa de datos
- c) Spyware únicamente
- d) Un gusano sin carga útil

<details><summary>Solución</summary>

**Correcta: b)** Cifra los ficheros y pide un rescate. Al haber robado datos antes, además amenaza con publicarlos (doble extorsión).

</details>

**2.** ¿Qué técnica utilizó el atacante para el acceso inicial?
- a) Inyección SQL
- b) Phishing (correo con un adjunto malicioso)
- c) Ataque de fuerza bruta contra el SAI
- d) Denegación de servicio

<details><summary>Solución</summary>

**Correcta: b)** Ingeniería social por correo electrónico.

</details>

**3.** ¿Cuál debe ser la primera actuación técnica al detectar el incidente?
- a) Pagar el rescate
- b) Contener: aislar de la red los equipos y servidores afectados para que el cifrado no se propague, conservando las evidencias
- c) Formatear todos los equipos inmediatamente
- d) Esperar a que termine el cifrado

<details><summary>Solución</summary>

**Correcta: b)** La contención limita el daño. Apagar o formatear de inmediato puede destruir evidencias (por ejemplo, de la memoria), y las autoridades desaconsejan pagar.

</details>

**4.** ¿A qué organismo debe notificar el incidente el organismo público, por tratarse de un sistema del ámbito del ENS?
- a) Al INCIBE-CERT
- b) Al CCN-CERT (por ejemplo, mediante la herramienta LUCÍA)
- c) A la Policía Local únicamente
- d) A ninguno

<details><summary>Solución</summary>

**Correcta: b)** El CCN-CERT es el CERT de referencia para el sector público. INCIBE-CERT atiende a ciudadanos y empresas.

</details>

**5.** Como se han extraído datos personales, ¿en qué plazo máximo hay que notificar la brecha a la AEPD según el RGPD?
- a) 24 horas
- b) 72 horas desde que se tenga constancia de ella
- c) 1 semana
- d) 1 mes

<details><summary>Solución</summary>

**Correcta: b)** El art. 33 del RGPD fija 72 horas, salvo que sea improbable un riesgo para los derechos de las personas.

</details>

**6.** Además de a la AEPD, ¿a quién habrá que comunicar la brecha si entraña un **alto riesgo** para los derechos de las personas afectadas?
- a) A nadie más
- b) A los propios interesados, sin dilación indebida
- c) Solo al Defensor del Pueblo
- d) A los medios de comunicación

<details><summary>Solución</summary>

**Correcta: b)** Así lo exige el art. 34 del RGPD.

</details>

**7.** Según la política de copias, ¿qué copias habría que restaurar para recuperar la base de datos al estado del miércoles a las 02:00?
- a) Solo la incremental del miércoles
- b) La completa del domingo y las incrementales del lunes, el martes y el miércoles, en orden
- c) La completa del domingo y solo la incremental del miércoles
- d) Todas las copias del mes

<details><summary>Solución</summary>

**Correcta: b)** Cada incremental contiene solo los cambios desde la copia anterior (de cualquier tipo), así que hacen falta la completa y todas las incrementales siguientes. Con copias diferenciales bastaría la completa y la última diferencial.

</details>

**8.** El negocio no admite perder más de 1 hora de datos. ¿Cómo se llama este requisito y se cumple con la política actual?
- a) RTO; sí se cumple
- b) RPO; no se cumple, porque con una copia diaria se pueden perder hasta 24 horas
- c) MTBF; sí se cumple
- d) SLA; no aplica

<details><summary>Solución</summary>

**Correcta: b)** El RPO es la pérdida de datos máxima admisible. Para 1 hora se necesitan copias de los registros de transacciones (redo/archive logs) cada pocos minutos o replicación de la base de datos.

</details>

**9.** El requisito de recuperar el servicio en menos de 4 horas es el:
- a) RPO
- b) RTO
- c) MTTR
- d) PUE

<details><summary>Solución</summary>

**Correcta: b)** El RTO (Recovery Time Objective) es el tiempo máximo para recuperar el servicio.

</details>

**10.** El atacante, con credenciales de administrador, podría haber borrado o cifrado también las copias de la cabina del CPD. ¿Qué medida protege mejor las copias frente al ransomware?
- a) Guardarlas en la misma red con la misma contraseña de administrador
- b) Copias inmutables o desconectadas (*air gap*), con credenciales separadas y MFA
- c) Hacer menos copias
- d) Comprimirlas

<details><summary>Solución</summary>

**Correcta: b)** Es la regla 3-2-1-1-0: al menos una copia inmutable u offline, y verificación de que se puede restaurar.

</details>

**11.** Calcula el PUE del CPD principal con los datos del enunciado.
- a) 0,625
- b) 1,6
- c) 2,0
- d) 75

<details><summary>Solución</summary>

**Correcta: b)** PUE = energía total del CPD / energía de los equipos de TI = 200 / 125 = 1,6. El valor ideal es 1.

</details>

**12.** ¿Para qué sirve el SAI con 15 minutos de autonomía si ya hay un grupo electrógeno?
- a) Para sustituir al grupo electrógeno
- b) Para mantener la alimentación sin cortes durante los segundos que tarda en arrancar el grupo, y para filtrar las perturbaciones de la red
- c) Para refrigerar el CPD
- d) No sirve para nada

<details><summary>Solución</summary>

**Correcta: b)** El grupo tarda en arrancar y estabilizarse, y el SAI cubre ese hueco sin interrupción.

</details>

**13.** ¿Qué es un hipervisor de tipo 1?
- a) Uno que se ejecuta como una aplicación sobre un sistema operativo anfitrión
- b) Uno que se ejecuta directamente sobre el hardware (*bare metal*)
- c) Un tipo de contenedor
- d) Un emulador de consolas

<details><summary>Solución</summary>

**Correcta: b)** Ejemplos: VMware ESXi, Hyper-V o KVM. Los de tipo 2 (VirtualBox, VMware Workstation) se ejecutan sobre un sistema operativo.

</details>

**14.** ¿Qué tecnología permite mover una máquina virtual en ejecución de un servidor físico a otro sin interrumpir el servicio?
- a) Instantánea (snapshot)
- b) Migración en caliente (vMotion, Live Migration)
- c) Clonación
- d) P2V

<details><summary>Solución</summary>

**Correcta: b)** La migración en caliente necesita un almacenamiento compartido (como la SAN) o una migración simultánea del almacenamiento.

</details>

**15.** ¿Qué diferencia hay entre la SAN y el NAS del organismo?
- a) Ninguna
- b) La SAN ofrece almacenamiento por bloques (los servidores ven discos) por una red dedicada como Fibre Channel; el NAS ofrece ficheros por la red IP con NFS o SMB
- c) El NAS es siempre más rápido
- d) La SAN solo sirve para copias en cinta

<details><summary>Solución</summary>

**Correcta: b)** SAN = bloques; NAS = ficheros compartidos.

</details>

**16.** ¿Es una instantánea (*snapshot*) de una máquina virtual una copia de seguridad suficiente?
- a) Sí, sustituye a las copias
- b) No: depende del disco original y está en el mismo almacenamiento, así que si este se pierde o se cifra, se pierde también
- c) Sí, si se hace cada hora
- d) Solo para las máquinas Linux

<details><summary>Solución</summary>

**Correcta: b)** Una instantánea es útil para volver atrás antes de un cambio, pero no es una copia independiente.

</details>

**17.** Para un sistema de categoría ALTA en el ENS, ¿qué medida exige la autenticación de los administradores con acceso remoto?
- a) Solo usuario y contraseña
- b) Autenticación multifactor (doble factor)
- c) Ninguna
- d) Una contraseña de 6 caracteres

<details><summary>Solución</summary>

**Correcta: b)** Con MFA, las credenciales robadas del administrador no habrían bastado por sí solas.

</details>

**18.** El atacante usó las credenciales del administrador para moverse de un servidor a otro. ¿Qué medidas lo habrían dificultado?
- a) Segmentar la red y aplicar el mínimo privilegio, con cuentas de administración separadas de las de uso diario
- b) Usar la misma contraseña en todos los servidores
- c) Dar permisos de administrador a todos los usuarios
- d) Desactivar los registros

<details><summary>Solución</summary>

**Correcta: a)** La segmentación y el mínimo privilegio limitan el movimiento lateral. Los registros, además, permiten detectarlo.

</details>

**19.** ¿Qué herramienta permite correlacionar los registros de los servidores, los cortafuegos y el correo para detectar ataques como este antes del cifrado?
- a) Un SIEM
- b) Un SAI
- c) Un compilador
- d) Un hipervisor

<details><summary>Solución</summary>

**Correcta: a)** El SIEM centraliza y correlaciona los eventos. En el ámbito del CCN existe, por ejemplo, la herramienta GLORIA.

</details>

**20.** ¿En qué fase del ciclo de vida de la gestión de incidentes se analiza qué falló y se proponen mejoras para que no se repita?
- a) Preparación
- b) Detección y análisis
- c) Contención, erradicación y recuperación
- d) Actividad posterior al incidente (lecciones aprendidas)

<details><summary>Solución</summary>

**Correcta: d)** Según NIST SP 800-61, tras el incidente se analiza lo ocurrido para mejorar la preparación.

</details>

**21.** (Reserva) El CPD de respaldo está a 300 km. ¿Qué tipo de replicación es la más realista a esa distancia para la base de datos?
- a) Síncrona, sin ningún impacto en el rendimiento
- b) Asíncrona, aceptando un pequeño desfase (RPO de segundos o minutos)
- c) No se puede replicar
- d) Por correo electrónico

<details><summary>Solución</summary>

**Correcta: b)** A grandes distancias, la latencia hace que la replicación síncrona penalice cada escritura. Por eso se usa la asíncrona.

</details>

**22.** (Reserva) ¿Qué documento define cómo se mantendrán o recuperarán los servicios críticos del organismo ante un desastre (como la pérdida del CPD principal)?
- a) El plan de continuidad de negocio, con su plan de recuperación ante desastres
- b) El manual de usuario
- c) El inventario de licencias
- d) El plan de formación

<details><summary>Solución</summary>

**Correcta: a)** El ENS exige continuidad del servicio en categoría ALTA.

</details>

**23.** (Reserva) El ransomware cifra los ficheros con criptografía. Si usa cifrado simétrico AES-256 y la clave se cifra a su vez con la clave pública RSA del atacante, ¿de qué tipo de cifrado se trata?
- a) Cifrado híbrido
- b) Cifrado solo asimétrico
- c) Codificación Base64
- d) Hash

<details><summary>Solución</summary>

**Correcta: a)** Combina la rapidez del cifrado simétrico con la gestión de claves del asimétrico, como hace TLS.

</details>

**24.** (Reserva) Una vez erradicado el código dañino, ¿cuál es la forma más segura de recuperar los servidores afectados?
- a) Seguir usándolos tal cual tras borrar la nota del rescate
- b) Reinstalarlos desde una imagen limpia y restaurar los datos desde copias verificadas anteriores a la intrusión, cambiando todas las credenciales
- c) Restaurar la copia más reciente sin comprobar nada
- d) Pagar y esperar la clave

<details><summary>Solución</summary>

**Correcta: b)** La intrusión empezó el martes, así que las copias posteriores pueden contener al atacante (por ejemplo, puertas traseras). Hay que cambiar todas las credenciales, porque se robaron.

</details>

**25.** (Reserva) ¿Qué clasificación de un CPD según el Uptime Institute exige componentes redundantes y caminos de distribución que permitan el mantenimiento sin parada (mantenimiento concurrente)?
- a) Tier I
- b) Tier II
- c) Tier III
- d) No existe tal clasificación

<details><summary>Solución</summary>

**Correcta: c)** Tier III ofrece una disponibilidad de alrededor del 99,982 %. Tier IV es tolerante a fallos (99,995 %).

</details>

## Claves para resolverlo

* **Incidente:** identifica la **fase** (preparación, detección, **contención**, erradicación, recuperación, **lecciones aprendidas**). **Contener primero** y conservar las evidencias. **No pagar.**
* **Notificaciones:** sector público → **CCN-CERT (LUCÍA)**; datos personales → **AEPD en 72 h** y a los **interesados si el riesgo es alto**.
* **Copias:** completa + **todas** las incrementales / completa + **última** diferencial. **RPO** (datos) frente a **RTO** (tiempo). **3-2-1-1-0**, copias **inmutables**.
* **CPD:** **PUE = total / TI**; SAI para el hueco hasta el grupo electrógeno; **Tier III = mantenimiento concurrente**.
* **Virtualización:** tipo 1 (*bare metal*) / tipo 2; migración en caliente; **la instantánea no es una copia de seguridad**. **SAN = bloques; NAS = ficheros.**
* **Prevención:** **MFA**, **mínimo privilegio**, **segmentación**, **SIEM**, formación frente al **phishing**.
