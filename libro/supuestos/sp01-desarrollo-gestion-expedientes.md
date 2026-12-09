# Supuesto 1 (Bloques II + III). Aplicación de gestión de expedientes

> **Cómo usar este supuesto:** en el examen real elegirás **uno de dos supuestos** y tendrás que responder **20 preguntas** (más **5 de reserva**) dentro de los mismos 120 minutos del ejercicio. Lee el enunciado completo **una vez**, subraya los datos (cifras, tecnologías, requisitos legales) y vuelve a él en cada pregunta: la respuesta casi siempre está **apoyada en un dato del texto**. Las preguntas 21 a 25 son las de reserva.

## Enunciado

La **Subdirección General de Ayudas** de un ministerio tramita cada año unas **60.000 solicitudes de subvenciones** para la rehabilitación energética de viviendas. Hoy la tramitación se hace con hojas de cálculo compartidas y correo electrónico, lo que provoca pérdidas de documentos, duplicidades y retrasos. La Subdirección General de Tecnologías de la Información (SGTI) ha decidido desarrollar una **aplicación de gestión de expedientes** con las siguientes características:

**Requisitos funcionales**

1. Los ciudadanos presentarán la solicitud en la **sede electrónica**, identificándose con **Cl@ve** o **certificado electrónico**, y firmarán la solicitud electrónicamente. La aplicación debe dar un **justificante de registro** con número, fecha y hora.
2. Los tramitadores revisarán la documentación, podrán **requerir subsanaciones** (el interesado dispone de **10 días** para subsanar) y emitirán una **propuesta de resolución**. Las notificaciones se harán **electrónicamente** a través del servicio común de la AGE.
3. La aplicación consultará automáticamente a otras Administraciones si el solicitante está **al corriente con la AEAT y la Seguridad Social**, sin pedirle certificados.
4. Cada expediente pasa por los estados: *Presentado → En revisión → Pendiente de subsanación → Propuesto → Resuelto (concedido / denegado) → Archivado*.

**Modelo de datos (simplificado)**

* `SOLICITANTE (nif, nombre, apellidos, email, telefono, municipio, provincia)`
* `EXPEDIENTE (num_expediente, nif_solicitante, fecha_presentacion, estado, importe_solicitado, importe_concedido, tramitador_id)`
* `DOCUMENTO (id_doc, num_expediente, tipo, hash_sha256, fecha_alta)`
* `TRAMITADOR (tramitador_id, nombre, unidad)`
* Se detecta que en la tabla `SOLICITANTE` el municipio determina la provincia.

**Requisitos técnicos**

* Arquitectura en **tres capas**: interfaz web (SPA), **API REST** en **Java (Jakarta EE / Spring Boot)** y base de datos relacional **PostgreSQL**.
* Los documentos (PDF, imágenes) se guardarán en un **almacén de objetos**; en la base de datos solo se guarda su **resumen SHA-256**.
* La web cumplirá el **RD 1112/2018** de accesibilidad (**WCAG 2.1 nivel AA**, norma **UNE-EN 301 549**).
* El desarrollo se hará con **Scrum** en *sprints* de **2 semanas**, con **Git**, **integración continua** y pruebas automatizadas. El sistema se clasifica en el **ENS** como de **categoría MEDIA**.
* Se tratarán datos personales (identificativos, económicos), por lo que se aplicará el **RGPD** y la **LOPDGDD**.

## Preguntas

**1.** Según el enunciado, en la tabla `SOLICITANTE` el municipio determina la provincia, y la clave es `nif`. ¿Qué forma normal incumple la tabla?
- a) Primera forma normal
- b) Segunda forma normal
- c) Tercera forma normal
- d) Ninguna, está en FNBC

<details><summary>Solución</summary>

**Correcta: c)** Existe una dependencia transitiva: nif → municipio → provincia. Un atributo no clave (provincia) depende de otro no clave (municipio), lo que incumple la 3FN. La 2FN se cumple porque la clave es simple.

</details>

**2.** Para normalizar `SOLICITANTE` a 3FN, ¿qué se debe hacer?
- a) Eliminar la columna `nif`
- b) Crear una tabla `MUNICIPIO(municipio, provincia)` y dejar en `SOLICITANTE` solo `municipio` como clave ajena
- c) Unir `SOLICITANTE` y `EXPEDIENTE`
- d) Añadir un índice sobre `provincia`

<details><summary>Solución</summary>

**Correcta: b)** La dependencia transitiva se elimina descomponiendo: la provincia pasa a una tabla propia dependiente del municipio.

</details>

**3.** ¿Qué relación existe entre `SOLICITANTE` y `EXPEDIENTE` según el modelo?
- a) 1:1
- b) 1:N (un solicitante puede tener varios expedientes)
- c) N:M sin tabla intermedia
- d) No están relacionadas

<details><summary>Solución</summary>

**Correcta: b)** `EXPEDIENTE` tiene la clave ajena `nif_solicitante`, de modo que cada expediente pertenece a un solicitante y un solicitante puede presentar varios.

</details>

**4.** ¿Qué consulta SQL obtiene el número de expedientes en cada estado, mostrando solo los estados con más de 1.000 expedientes?
- a) `SELECT estado, COUNT(*) FROM EXPEDIENTE WHERE COUNT(*) > 1000 GROUP BY estado;`
- b) `SELECT estado, COUNT(*) FROM EXPEDIENTE GROUP BY estado HAVING COUNT(*) > 1000;`
- c) `SELECT estado, COUNT(*) FROM EXPEDIENTE HAVING estado > 1000;`
- d) `SELECT DISTINCT estado FROM EXPEDIENTE WHERE estado > 1000;`

<details><summary>Solución</summary>

**Correcta: b)** Las condiciones sobre funciones de agregado van en HAVING, después de GROUP BY. WHERE no admite funciones de agregado.

</details>

**5.** Se quiere listar todos los tramitadores con el número de expedientes que tienen asignados, **incluidos los que no tienen ninguno**. ¿Qué tipo de combinación hay que usar?
- a) `TRAMITADOR INNER JOIN EXPEDIENTE`
- b) `TRAMITADOR LEFT JOIN EXPEDIENTE`
- c) `TRAMITADOR CROSS JOIN EXPEDIENTE`
- d) `EXPEDIENTE LEFT JOIN TRAMITADOR`

<details><summary>Solución</summary>

**Correcta: b)** LEFT JOIN conserva todas las filas de la tabla de la izquierda (TRAMITADOR), aunque no tengan expedientes. En ese caso hay que contar con `COUNT(e.num_expediente)` para que cuente 0.

</details>

**6.** Para que el importe concedido nunca supere el solicitado, ¿qué restricción es la más adecuada en la base de datos?
- a) `PRIMARY KEY (importe_concedido)`
- b) `CHECK (importe_concedido <= importe_solicitado)`
- c) `UNIQUE (importe_solicitado)`
- d) `FOREIGN KEY (importe_concedido)`

<details><summary>Solución</summary>

**Correcta: b)** Una restricción CHECK valida una condición sobre los valores de cada fila.

</details>

**7.** Al resolver un expediente hay que actualizar su estado e insertar un registro en el historial de cambios. Si falla la inserción, el estado no debe cambiar. ¿Qué propiedad de las transacciones lo garantiza?
- a) Atomicidad
- b) Consistencia
- c) Aislamiento
- d) Durabilidad

<details><summary>Solución</summary>

**Correcta: a)** La atomicidad asegura que la transacción se ejecuta entera o no se ejecuta (todo o nada): si algo falla, se hace ROLLBACK.

</details>

**8.** El enunciado indica que en la base de datos se guarda el resumen SHA-256 de cada documento. ¿Para qué sirve principalmente?
- a) Para cifrar el documento
- b) Para comprobar la integridad del documento (que no ha sido modificado)
- c) Para comprimir el documento
- d) Para identificar al firmante

<details><summary>Solución</summary>

**Correcta: b)** Una función hash detecta cualquier modificación del documento, pero ni cifra ni identifica al firmante (eso lo hace la firma electrónica).

</details>

**9.** ¿Cuántos bits tiene el resumen que produce SHA-256?
- a) 128
- b) 160
- c) 256
- d) 512

<details><summary>Solución</summary>

**Correcta: c)** 256 bits, es decir, 64 caracteres hexadecimales. SHA-1 produce 160 y MD5, 128.

</details>

**10.** La API REST debe permitir **consultar** un expediente concreto. ¿Qué petición es la más adecuada siguiendo los principios REST?
- a) `POST /api/consultarExpediente?num=2026-00123`
- b) `GET /api/expedientes/2026-00123`
- c) `DELETE /api/expedientes/2026-00123`
- d) `GET /api/expedientes/consultar/borrar`

<details><summary>Solución</summary>

**Correcta: b)** En REST se identifica el recurso con un sustantivo en la URI y la acción con el método HTTP: GET para consultar.

</details>

**11.** Un tramitador intenta acceder a un expediente que no le corresponde. Está autenticado, pero no tiene permiso. ¿Qué código HTTP debe devolver la API?
- a) 400
- b) 401
- c) 403
- d) 404

<details><summary>Solución</summary>

**Correcta: c)** 403 Forbidden: autenticado pero sin autorización. El 401 indica que no está autenticado.

</details>

**12.** La API crea correctamente un nuevo expediente a partir de una solicitud. ¿Qué código de estado es el más adecuado?
- a) 200 OK
- b) 201 Created
- c) 204 No Content
- d) 302 Found

<details><summary>Solución</summary>

**Correcta: b)** 201 Created, normalmente con la cabecera Location apuntando al nuevo recurso.

</details>

**13.** Se detecta que el buscador de expedientes construye la consulta concatenando el texto que escribe el usuario: `"... WHERE nif = '" + nif + "'"`. ¿Qué vulnerabilidad existe y cómo se corrige?
- a) XSS; se corrige con HTTPS
- b) Inyección SQL; se corrige con consultas parametrizadas (PreparedStatement)
- c) CSRF; se corrige con un CAPTCHA
- d) Desbordamiento de búfer; se corrige con más memoria

<details><summary>Solución</summary>

**Correcta: b)** Concatenar la entrada del usuario permite la inyección SQL. Las consultas parametrizadas separan el código SQL de los datos.

</details>

**14.** Los estados del expediente (*Presentado, En revisión…*) y las transiciones entre ellos, ¿con qué diagrama UML se representan mejor?
- a) Diagrama de clases
- b) Diagrama de máquina de estados
- c) Diagrama de despliegue
- d) Diagrama de casos de uso

<details><summary>Solución</summary>

**Correcta: b)** El diagrama de máquina de estados describe los estados de un objeto y los eventos que provocan las transiciones.

</details>

**15.** «El ciudadano presenta una solicitud» y «el tramitador requiere subsanación» son funcionalidades vistas desde los actores. ¿Qué diagrama UML las recoge?
- a) Diagrama de casos de uso
- b) Diagrama de secuencia
- c) Diagrama de componentes
- d) Diagrama de objetos

<details><summary>Solución</summary>

**Correcta: a)** Los casos de uso representan las funcionalidades del sistema y los actores que interactúan con ellas.

</details>

**16.** Según la Ley 39/2015, ¿de qué plazo dispone el interesado para subsanar su solicitud tras el requerimiento?
- a) 5 días hábiles
- b) 10 días hábiles
- c) 15 días hábiles
- d) 1 mes

<details><summary>Solución</summary>

**Correcta: b)** El art. 68 da 10 días (hábiles), con la advertencia de que, si no subsana, se le tendrá por desistido.

</details>

**17.** ¿Qué servicio común de la AGE se utilizará para consultar si el solicitante está al corriente con la AEAT y la Seguridad Social sin pedirle certificados?
- a) Notific@
- b) Plataforma de Intermediación de Datos (PID)
- c) @firma
- d) DIR3

<details><summary>Solución</summary>

**Correcta: b)** La PID permite consultar datos que obran en poder de otras Administraciones. Así se cumple el derecho del art. 28 de la Ley 39/2015 a no aportar documentos que ya tiene la Administración.

</details>

**18.** ¿Qué plataforma se integra para validar los certificados y las firmas electrónicas de los ciudadanos?
- a) Cl@ve
- b) @firma
- c) Notific@
- d) SIR

<details><summary>Solución</summary>

**Correcta: b)** @firma es la plataforma de validación de certificados y firmas de la AGE. Cl@ve es el sistema de identificación.

</details>

**19.** ¿Qué nivel de conformidad de las WCAG 2.1 exige el RD 1112/2018 para la sede electrónica?
- a) A
- b) AA
- c) AAA
- d) Ninguno, es voluntario

<details><summary>Solución</summary>

**Correcta: b)** Se exige el nivel AA, a través de la norma UNE-EN 301 549.

</details>

**20.** En la sede, un botón solo muestra un icono de una papelera sin texto. Para que sea accesible a los lectores de pantalla, ¿qué hay que hacer?
- a) Hacerlo más grande
- b) Darle un nombre accesible, por ejemplo con `aria-label="Eliminar documento"`
- c) Cambiarle el color
- d) Añadir `tabindex="-1"`

<details><summary>Solución</summary>

**Correcta: b)** Todo control debe tener un nombre accesible. `tabindex="-1"` lo sacaría del orden de tabulación, lo que empeora la accesibilidad.

</details>

**21.** (Reserva) En Scrum, ¿quién es responsable de ordenar el Product Backlog de la aplicación?
- a) El Scrum Master
- b) El Product Owner
- c) El equipo de desarrollo
- d) El jefe de la SGTI

<details><summary>Solución</summary>

**Correcta: b)** El Product Owner maximiza el valor del producto y gestiona y ordena el Product Backlog.

</details>

**22.** (Reserva) ¿Qué evento de Scrum se celebra al final de cada sprint para mostrar el incremento a los interesados (la Subdirección de Ayudas)?
- a) Daily Scrum
- b) Sprint Review
- c) Sprint Retrospective
- d) Sprint Planning

<details><summary>Solución</summary>

**Correcta: b)** En la Sprint Review se inspecciona el incremento con los interesados. La retrospectiva sirve para mejorar el proceso del equipo.

</details>

**23.** (Reserva) En la integración continua, cada vez que un desarrollador sube código a Git:
- a) Se despliega directamente en producción sin pruebas
- b) Se compila automáticamente y se ejecutan las pruebas automatizadas
- c) Se borra la rama principal
- d) Se envía el código por correo al Product Owner

<details><summary>Solución</summary>

**Correcta: b)** La integración continua integra los cambios con frecuencia y los verifica automáticamente con compilación y pruebas.

</details>

**24.** (Reserva) Antes de poner en producción el tratamiento de los datos de 60.000 solicitantes, el ministerio debe evaluar si es probable un alto riesgo para sus derechos. Si lo es, ¿qué tiene que hacer según el RGPD?
- a) Nada, las Administraciones están exentas
- b) Una evaluación de impacto relativa a la protección de datos (EIPD)
- c) Pedir el consentimiento expreso de cada solicitante
- d) Nombrar un nuevo responsable del tratamiento

<details><summary>Solución</summary>

**Correcta: b)** El art. 35 del RGPD exige una EIPD cuando el tratamiento entrañe probablemente un alto riesgo. La base jurídica es el ejercicio de poderes públicos o una obligación legal, no el consentimiento.

</details>

**25.** (Reserva) El sistema es de categoría MEDIA en el ENS. ¿Qué tiene que obtener para acreditar el cumplimiento?
- a) Una autoevaluación
- b) Una certificación de conformidad tras una auditoría
- c) Nada
- d) Una licencia del CCN para cada usuario

<details><summary>Solución</summary>

**Correcta: b)** Los sistemas de categoría MEDIA y ALTA requieren una auditoría y una certificación de conformidad. Los de categoría BÁSICA pueden hacer una autoevaluación y emitir una declaración de conformidad.

</details>

## Claves para resolverlo

* **Bases de datos:** detecta las **dependencias** que da el enunciado (municipio → provincia) para las preguntas de normalización. Recuerda **HAVING** frente a WHERE y **LEFT JOIN** para «incluidos los que no tienen».
* **API REST:** sustantivos en las URI, verbos HTTP para las acciones, códigos **201/401/403/404**.
* **Seguridad:** consultas **parametrizadas** frente a la inyección SQL; **hash** para la integridad.
* **Administración electrónica:** **Cl@ve** (identificación), **@firma** (validación), **PID** (datos de otras Administraciones), **Notific@** (notificaciones), **10 días** para subsanar.
* **Accesibilidad:** RD 1112/2018 → **WCAG 2.1 AA** (UNE-EN 301 549).
* **ENS:** BÁSICA → autoevaluación; **MEDIA/ALTA → auditoría y certificación**.
