# Supuesto 2 (Bloques II + III). Portal web de cita previa

> **Cómo usar este supuesto:** cronométrate (unos **45-50 minutos** para las 20 preguntas, que es lo que te quedará tras la primera parte del examen). Las preguntas 21 a 25 son de reserva. Anota en qué preguntas has dudado y repasa el tema correspondiente.

## Enunciado

Un organismo autónomo con **52 oficinas** de atención al público quiere sustituir su sistema telefónico de cita previa por un **portal web de cita previa**, accesible desde el móvil y el ordenador. Se prevén **picos de 5.000 usuarios simultáneos** los días en que se abren nuevas agendas.

**Funcionamiento previsto**

1. El ciudadano elige **provincia → oficina → trámite → día → hora** entre los huecos libres. No necesita certificado: se identifica con su **NIF/NIE** y un **código enviado por SMS** al móvil.
2. Al confirmar, recibe un **correo** con un **código QR** y un enlace para **anular** la cita.
3. En la oficina, un **gestor de colas** llama a los ciudadanos por orden de llegada dentro de cada franja.
4. Los responsables de las oficinas disponen de un **panel** con estadísticas (citas por día, ausencias, tiempo medio de atención).

**Arquitectura propuesta**

* **Frontend:** aplicación de página única (SPA) en **HTML5, CSS3 y JavaScript/TypeScript**, con **diseño adaptable** (*responsive*).
* **Backend:** **microservicios** (agendas, citas, notificaciones, estadísticas) expuestos mediante una **pasarela de API** (*API gateway*), con intercambio de datos en **JSON**.
* **Datos:** base de datos relacional para las citas; **caché en memoria** (Redis) para los huecos disponibles.
* **Infraestructura:** contenedores (**Docker**) orquestados con **Kubernetes** en la nube del sector público, detrás de un **balanceador de carga**.
* **Calidad:** pruebas unitarias, de integración, de **carga** y de **accesibilidad**; repositorio **Git** con ramas de funcionalidad (*feature branches*) y *pull requests* revisadas.

**Problemas detectados en la versión piloto**

* (P1) Dos ciudadanos consiguieron **la misma cita** a la vez.
* (P2) La búsqueda de huecos tarda mucho: la tabla `CITA (id, oficina_id, fecha, hora, nif, estado)` tiene **12 millones** de filas y se consulta siempre por `oficina_id` y `fecha`.
* (P3) Un auditor comprobó que, cambiando el número de la URL `/citas/1043` por `/citas/1044`, se veía la cita de **otra persona**.
* (P4) En el panel, los nombres con tildes aparecían como «JosÃ©».

## Preguntas

**1.** Para el problema P2, ¿qué medida mejorará más el tiempo de la búsqueda de huecos?
- a) Crear un índice compuesto sobre `(oficina_id, fecha)`
- b) Eliminar la clave primaria
- c) Añadir más columnas a la tabla
- d) Pasar la tabla a un fichero CSV

<details><summary>Solución</summary>

**Correcta: a)** Un índice sobre las columnas por las que se filtra siempre evita recorrer los 12 millones de filas.

</details>

**2.** El problema P1 (dos ciudadanos con la misma cita) es un problema de:
- a) Accesibilidad
- b) Concurrencia: condición de carrera
- c) Usabilidad
- d) Codificación de caracteres

<details><summary>Solución</summary>

**Correcta: b)** Dos transacciones leen el hueco como libre al mismo tiempo y ambas lo reservan.

</details>

**3.** ¿Cuál es la solución más robusta en la base de datos para el problema P1?
- a) Pedir a los ciudadanos que no reserven a la vez
- b) Una restricción `UNIQUE (oficina_id, fecha, hora)` para las citas activas, o un bloqueo de la fila del hueco dentro de la transacción (`SELECT … FOR UPDATE`)
- c) Aumentar la memoria del servidor
- d) Borrar la caché cada minuto

<details><summary>Solución</summary>

**Correcta: b)** La base de datos debe impedir el duplicado: con una restricción de unicidad, el segundo INSERT falla. Con el bloqueo, las reservas del mismo hueco se serializan.

</details>

**4.** El problema P3 corresponde a una de las vulnerabilidades del OWASP Top 10. ¿Cuál?
- a) Inyección
- b) Control de acceso roto (referencia directa insegura a objetos, IDOR)
- c) Componentes vulnerables
- d) Fallos criptográficos

<details><summary>Solución</summary>

**Correcta: b)** La aplicación no comprueba que la cita pertenezca al usuario. Es el control de acceso roto, la primera categoría del OWASP Top 10.

</details>

**5.** ¿Cómo debe corregirse el problema P3?
- a) Ocultando el número en la URL
- b) Comprobando en el servidor, en cada petición, que la cita pertenece al usuario autenticado
- c) Usando HTTP en lugar de HTTPS
- d) Validando el formato del número con JavaScript en el navegador

<details><summary>Solución</summary>

**Correcta: b)** La autorización se comprueba siempre en el servidor. Usar identificadores no predecibles ayuda, pero no sustituye a la comprobación, y la validación en el cliente se puede saltar.

</details>

**6.** El problema P4 («JosÃ©» en lugar de «José») se debe a:
- a) Un fallo del disco duro
- b) Un texto codificado en UTF-8 que se interpreta como ISO-8859-1 (Latin-1)
- c) Un error de la consulta SQL
- d) Un virus

<details><summary>Solución</summary>

**Correcta: b)** En UTF-8 la «é» ocupa dos bytes (C3 A9). Si se leen como Latin-1, aparecen dos caracteres: «Ã©». Hay que usar UTF-8 de forma coherente en la base de datos, la conexión y las cabeceras HTTP (`charset=utf-8`).

</details>

**7.** ¿Cuántos bytes ocupa la letra «é» codificada en UTF-8?
- a) 1
- b) 2
- c) 3
- d) 4

<details><summary>Solución</summary>

**Correcta: b)** Los caracteres ASCII ocupan 1 byte. Las letras latinas acentuadas ocupan 2 bytes, y UTF-8 puede llegar a 4.

</details>

**8.** El gestor de colas atiende a los ciudadanos **por orden de llegada**. ¿Qué estructura de datos lo modela?
- a) Pila (LIFO)
- b) Cola (FIFO)
- c) Árbol binario
- d) Grafo

<details><summary>Solución</summary>

**Correcta: b)** El primero que llega es el primero en ser atendido: una cola FIFO.

</details>

**9.** Si el gestor de colas diese prioridad a las personas mayores o con discapacidad, ¿qué estructura sería la más adecuada?
- a) Pila
- b) Cola de prioridad (por ejemplo, implementada con un montículo o *heap*)
- c) Lista enlazada sin ordenar
- d) Tabla hash

<details><summary>Solución</summary>

**Correcta: b)** La cola de prioridad extrae siempre el elemento de mayor prioridad, y el montículo lo hace en O(log n).

</details>

**10.** El microservicio de agendas tiene los huecos de un día **ordenados por hora** en un vector. ¿Qué algoritmo localiza una hora concreta con complejidad O(log n)?
- a) Búsqueda secuencial
- b) Búsqueda binaria
- c) Ordenación por burbuja
- d) Recorrido en profundidad

<details><summary>Solución</summary>

**Correcta: b)** La búsqueda binaria divide el intervalo por la mitad en cada paso, pero exige que los datos estén ordenados.

</details>

**11.** ¿Qué ventaja aporta la caché en memoria (Redis) para los huecos disponibles en los picos de 5.000 usuarios?
- a) Garantiza la persistencia de las citas confirmadas
- b) Reduce la carga de la base de datos y el tiempo de respuesta de las consultas frecuentes
- c) Sustituye a la base de datos relacional
- d) Cifra los datos

<details><summary>Solución</summary>

**Correcta: b)** La memoria es mucho más rápida que el disco. Las citas confirmadas deben seguir guardándose en la base de datos.

</details>

**12.** ¿Qué función tiene la pasarela de API (*API gateway*) en la arquitectura de microservicios?
- a) Almacenar las citas
- b) Ser el punto de entrada único: encamina las peticiones a cada microservicio y centraliza la autenticación, la limitación de peticiones y el registro
- c) Compilar el código
- d) Sustituir al balanceador de la base de datos

<details><summary>Solución</summary>

**Correcta: b)** Oculta la estructura interna de los microservicios y aplica políticas comunes.

</details>

**13.** Una ventaja característica de los microservicios frente a una aplicación monolítica es:
- a) Son siempre más sencillos de depurar
- b) Cada servicio puede desplegarse y escalarse de forma independiente
- c) No necesitan red
- d) Comparten obligatoriamente la misma base de datos

<details><summary>Solución</summary>

**Correcta: b)** Por ejemplo, se puede escalar solo el servicio de citas en los picos. A cambio, aumenta la complejidad operativa y de comunicaciones.

</details>

**14.** ¿Qué elemento de Kubernetes permite aumentar automáticamente el número de réplicas del servicio de citas cuando sube el uso de CPU?
- a) ConfigMap
- b) HorizontalPodAutoscaler
- c) Namespace
- d) PersistentVolume

<details><summary>Solución</summary>

**Correcta: b)** El HPA ajusta el número de pods según métricas como el uso de CPU.

</details>

**15.** ¿Qué diferencia principal hay entre un contenedor y una máquina virtual?
- a) El contenedor incluye su propio sistema operativo completo
- b) Los contenedores comparten el núcleo del sistema operativo anfitrión, por lo que son más ligeros y arrancan más rápido
- c) Las máquinas virtuales no necesitan hipervisor
- d) No hay diferencia

<details><summary>Solución</summary>

**Correcta: b)** La máquina virtual virtualiza el hardware y ejecuta un sistema operativo completo. El contenedor aísla procesos sobre el mismo núcleo.

</details>

**16.** ¿Qué técnica CSS permite que el portal adapte su diseño al ancho de la pantalla del móvil o del ordenador?
- a) Las media queries (`@media (max-width: …)`)
- b) Las tablas para maquetar
- c) La etiqueta `<font>`
- d) Las imágenes con texto

<details><summary>Solución</summary>

**Correcta: a)** Las media queries, junto con Flexbox o Grid y unidades relativas, son la base del diseño adaptable.

</details>

**17.** El correo de confirmación incluye un enlace para **anular** la cita. Para evitar que alguien anule citas ajenas cambiando el enlace, este debe contener:
- a) El NIF del ciudadano en claro
- b) Un token aleatorio, largo y no predecible, asociado a esa cita y con caducidad
- c) El número de la cita en orden correlativo
- d) La contraseña del ciudadano

<details><summary>Solución</summary>

**Correcta: b)** Un identificador predecible permitiría manipularlo (como en el problema P3), y nunca deben enviarse datos personales ni contraseñas en las URL.

</details>

**18.** En el frontend, el nombre del ciudadano se muestra con `elemento.innerHTML = nombre`. ¿Qué riesgo supone?
- a) Ninguno
- b) Secuencia de comandos en sitios cruzados (XSS) si el nombre contiene código HTML o JavaScript
- c) Inyección SQL
- d) Denegación de servicio en la base de datos

<details><summary>Solución</summary>

**Correcta: b)** Hay que usar `textContent` o escapar la salida. Una cabecera CSP añade otra capa de defensa.

</details>

**19.** ¿Qué tipo de prueba verifica que el portal soporta los 5.000 usuarios simultáneos previstos?
- a) Prueba unitaria
- b) Prueba de carga (rendimiento)
- c) Prueba de regresión
- d) Prueba de usabilidad

<details><summary>Solución</summary>

**Correcta: b)** La prueba de carga simula el volumen esperado. La prueba de estrés lo supera para encontrar el punto de rotura.

</details>

**20.** Un desarrollador termina una funcionalidad en su rama `feature/anulacion`. Según el flujo descrito en el enunciado, ¿qué debe hacer para incorporarla a la rama principal?
- a) Hacer `git push --force` sobre `main`
- b) Abrir una pull request para que se revise y, si se aprueba y pasan las pruebas, fusionarla
- c) Copiar los ficheros a mano en el servidor
- d) Borrar la rama principal

<details><summary>Solución</summary>

**Correcta: b)** La pull request permite la revisión de código y la ejecución de la integración continua antes de fusionar.

</details>

**21.** (Reserva) Al confirmar la cita, el microservicio de citas debe pedir al de notificaciones que envíe el correo sin esperar a que se envíe. ¿Qué mecanismo es el más adecuado?
- a) Una llamada síncrona bloqueante
- b) Una cola de mensajes (comunicación asíncrona)
- c) Un fichero compartido
- d) Una consulta directa a la base de datos del otro servicio

<details><summary>Solución</summary>

**Correcta: b)** Una cola de mensajes (RabbitMQ, Kafka) desacopla los servicios: si el de notificaciones está caído, el mensaje espera en la cola.

</details>

**22.** (Reserva) ¿Qué formato de intercambio de datos usan los microservicios según el enunciado?
- a) XML con SOAP
- b) JSON
- c) CSV
- d) Binario propietario

<details><summary>Solución</summary>

**Correcta: b)** JSON (JavaScript Object Notation), el formato habitual de las API REST.

</details>

**23.** (Reserva) ¿Qué atributo debe tener la cookie de sesión para que no pueda leerse desde JavaScript, lo que mitiga el robo de la sesión mediante XSS?
- a) Secure
- b) HttpOnly
- c) Path
- d) Domain

<details><summary>Solución</summary>

**Correcta: b)** HttpOnly impide el acceso desde `document.cookie`. Secure hace que solo se envíe por HTTPS.

</details>

**24.** (Reserva) Para identificar al ciudadano se usa el NIF más un código enviado por SMS. ¿Qué factores de autenticación se combinan?
- a) Algo que sabe y algo que es
- b) Algo que conoce o declara (el NIF) y algo que tiene (el móvil)
- c) Dos factores de tipo «algo que es»
- d) Ninguno

<details><summary>Solución</summary>

**Correcta: b)** El código SMS demuestra que posee el móvil registrado. El NIF es más un identificador que un secreto, por lo que el factor fuerte es la posesión del móvil.

</details>

**25.** (Reserva) El panel de estadísticas calcula el tiempo medio de atención de cada oficina. ¿Qué consulta SQL es correcta?
- a) `SELECT oficina_id, AVG(minutos) FROM ATENCION GROUP BY oficina_id;`
- b) `SELECT oficina_id, AVG(minutos) FROM ATENCION;`
- c) `SELECT AVG(oficina_id) FROM ATENCION GROUP BY minutos;`
- d) `SELECT oficina_id, SUM(minutos) FROM ATENCION ORDER BY oficina_id;`

<details><summary>Solución</summary>

**Correcta: a)** Hay que agrupar por oficina y calcular la media. La opción b) mezcla una columna no agregada sin GROUP BY.

</details>

## Claves para resolverlo

* **Rendimiento de BD:** filtras siempre por unas columnas → **índice** sobre ellas (compuesto, en el orden del filtro).
* **Concurrencia:** dos reservas iguales → **restricción UNIQUE** o **bloqueo** (`SELECT … FOR UPDATE`) dentro de una **transacción**.
* **Seguridad web:** IDOR → **control de acceso en el servidor**; `innerHTML` → **XSS** (usa `textContent`); cookies **HttpOnly** y **Secure**; tokens **aleatorios** en los enlaces.
* **Codificación:** «Ã©» = **UTF-8 leído como Latin-1**.
* **Estructuras de datos:** orden de llegada = **cola FIFO**; prioridad = **montículo**; buscar en datos ordenados = **búsqueda binaria O(log n)**.
* **Arquitectura:** microservicios (despliegue y escalado independientes), **API gateway**, **colas de mensajes** para lo asíncrono, **HPA** en Kubernetes, **caché** para lecturas frecuentes.
