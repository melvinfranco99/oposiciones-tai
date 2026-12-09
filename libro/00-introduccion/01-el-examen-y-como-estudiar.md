# El examen TAI y cómo preparártelo

> [!NOTE]
> Este libro sigue el **programa del turno libre** de la convocatoria publicada en el BOE de 26 de noviembre de 2026 (**BOE-A-2026-24839, Anexo V**), con **34 temas** en cuatro bloques. Las convocatorias cambian: antes del examen comprueba siempre en el BOE las bases de la tuya (plazas, fechas y programa).

## 1. ¿Qué es el TAI?

**TAI** son las siglas del **Cuerpo de Técnicos Auxiliares de Informática de la Administración del Estado**. Es un cuerpo del **subgrupo C1**, al que se accede con el título de **Bachiller o Técnico** (FP de grado medio) o equivalente.

Un TAI trabaja en los departamentos de informática de los ministerios y organismos públicos. Algunas de sus tareas habituales:

* Dar soporte a los usuarios (*helpdesk*) y gestionar incidencias.
* Administrar sistemas operativos, redes, bases de datos y copias de seguridad.
* Desarrollar y mantener aplicaciones.
* Velar por la seguridad de los sistemas, cumpliendo el Esquema Nacional de Seguridad.

```mermaid
flowchart LR
    A[Bachillerato / FP grado medio] --> B[Oposición TAI<br/>Subgrupo C1]
    B --> C[Funcionario de carrera]
    C --> D[Promoción interna a GSI<br/>Subgrupo A2]
    D --> E[Promoción interna a TIC<br/>Subgrupo A1]
```

La carrera informática en la Administración General del Estado tiene tres escalones:

| Cuerpo | Siglas | Subgrupo | Titulación exigida |
|---|---|---|---|
| Técnicos Auxiliares de Informática | **TAI** | C1 | Bachiller o Técnico |
| Gestión de Sistemas e Informática | **GSI** | A2 | Grado universitario |
| Sistemas y Tecnologías de la Información | **TIC** | A1 | Grado universitario (examen de mayor nivel) |

## 2. Datos de la convocatoria de 2026

| Concepto | Dato |
|---|---|
| Plazas turno libre | **1.103** (183 reservadas para personas con discapacidad ≥ 33 %) |
| Plazas promoción interna | 310 (convocatoria aparte) |
| Plazo de solicitud | 20 días hábiles desde el día siguiente a la publicación en el BOE |
| Presentación | Solo electrónica, en el Punto de Acceso General (modelo 790) |
| Tasa | 15,57 € (con exenciones y reducciones previstas en las bases) |

## 3. Cómo es el examen (turno libre)

Hay un **ejercicio único** con **dos partes**. Las dos son **obligatorias y eliminatorias** y se hacen **el mismo día, en una sola sesión de 120 minutos**.

```mermaid
flowchart TB
    subgraph EJ[Ejercicio único · 120 minutos]
      direction LR
      P1["<b>Primera parte</b><br/>Cuestionario<br/>80 preguntas + 5 de reserva<br/>Todo el programa<br/>0–50 puntos (mínimo 25)"]
      P2["<b>Segunda parte</b><br/>Supuesto práctico<br/>Eliges 1 de 2<br/>20 preguntas + 5 de reserva<br/>0–50 puntos (mínimo 25)"]
    end
    P2 --> S1["Supuesto A:<br/>Bloque II + Bloque III<br/>(desarrollo)"]
    P2 --> S2["Supuesto B:<br/>Bloque II + Bloque IV<br/>(sistemas)"]
```

| | Primera parte | Segunda parte |
|---|---|---|
| Tipo | Cuestionario tipo test | Supuesto práctico tipo test |
| Preguntas | Máximo **80** (+5 de reserva) | **20** (+5 de reserva) |
| Materia | Todo el programa (bloques I a IV) | Eliges **uno de dos**: II+III o II+IV |
| Puntuación | 0 a 50 | 0 a 50 |
| Mínimo para aprobar | 25 puntos | 25 puntos |
| Penalización | Cada error resta **1/3** de un acierto | Igual |
| En blanco | No penaliza | No penaliza |

> [!CAUTION]
> En la segunda parte **solo debes contestar uno de los dos supuestos**. Si contestas los dos, o no marcas cuál has elegido, esa parte **no se corrige**.

La nota final es la suma de las dos partes (máximo **100**). En caso de empate gana quien tenga más nota directa en la segunda parte, después quien tenga más aciertos en la segunda, después más aciertos en la primera, y así sucesivamente.

### 3.1 La penalización explicada con números

Cada pregunta tiene 4 opciones y una sola correcta. La **puntuación directa** es:

$$\text{Directa} = \text{Aciertos} - \frac{\text{Errores}}{3}$$

**Ejemplo.** En la primera parte contestas 70 preguntas: 55 bien y 15 mal (y 10 en blanco).

| Paso | Cálculo | Resultado |
|---|---|---|
| Aciertos | 55 | 55 |
| Penalización | 15 ÷ 3 | −5 |
| Nota directa | 55 − 5 | **50** sobre 80 |
| Escalada a 50 puntos (aprox.) | 50 × 50 ÷ 80 | **31,25** |

> [!NOTE]
> El tribunal fija cómo se pasa la nota directa a la escala de 0 a 50, y la nota directa mínima no puede ser inferior al 30 % del máximo. Lo importante es la idea: **cada error anula un tercio de acierto**.

### 3.2 ¿Arriesgo o dejo en blanco?

Si contestas totalmente al azar entre 4 opciones, en promedio ganas $\frac{1}{4}\cdot 1 - \frac{3}{4}\cdot\frac{1}{3} = 0$. **Arriesgar a ciegas no suma ni resta, de media.** Pero si puedes **descartar una opción**, la cosa cambia:

| Opciones que descartas con seguridad | Probabilidad de acertar | Ganancia esperada por pregunta |
|---|---|---|
| 0 (eliges entre 4) | 25 % | 0,00 |
| 1 (eliges entre 3) | 33 % | **+0,11** |
| 2 (eliges entre 2) | 50 % | **+0,33** |

```mermaid
xychart-beta
    title "Ganancia esperada al arriesgar (puntos por pregunta)"
    x-axis ["Entre 4", "Entre 3", "Entre 2"]
    y-axis "Ganancia" 0 --> 0.4
    bar [0, 0.11, 0.33]
```

> [!TIP]
> **Regla práctica:** si puedes descartar al menos una opción con seguridad, **contesta**. Si no tienes ni idea, déjala en blanco y no pierdas tiempo.

### 3.3 Gestión del tiempo

Tienes 120 minutos para 100 preguntas (80 + 20), unos **72 segundos por pregunta**. El supuesto exige leer un enunciado largo, así que conviene repartir el tiempo así:

```mermaid
pie title Reparto recomendado de los 120 minutos
    "Primera parte (80 preguntas)" : 70
    "Leer el supuesto y elegir" : 10
    "Responder el supuesto (20)" : 30
    "Repaso y pasar a la hoja" : 10
```

**Técnica de las tres vueltas:**

1. **Primera vuelta:** contesta solo lo que sabes seguro. No te pares.
2. **Segunda vuelta:** vuelve a las que dudabas entre dos opciones.
3. **Tercera vuelta:** decide qué arriesgar aplicando la tabla anterior.

## 4. El programa de un vistazo

| Bloque | Temas | Qué entra | Peso aproximado en el test |
|---|---|---|---|
| **I. Organización del Estado y Administración electrónica** | 9 | Constitución, Cortes, Gobierno, TREBEP, igualdad, protección de datos, ENS, administración electrónica | Alto (≈ 20–25 %) |
| **II. Tecnología básica** | 6 | Arquitectura, periféricos, estructuras de datos, sistemas operativos, SGBD, IA | Medio, y entra **en los dos supuestos** |
| **III. Desarrollo de sistemas** | 9 | Modelado de datos, programación, SQL, POO, UML, Java/.NET, web, accesibilidad, metodologías | Alto |
| **IV. Sistemas y comunicaciones** | 10 | Administración de SO y BD, backup, cloud, redes, seguridad, TCP/IP, Internet, VPN | Alto |

```mermaid
mindmap
  root((TAI))
    Bloque I
      Constitución
      Cortes, TC, Defensor
      Gobierno
      TREBEP y transparencia
      Igualdad
      Firma electrónica
      Protección de datos e IA
      ENS y ENI
      Sedes y Cl@ve
    Bloque II
      Arquitectura
      Periféricos
      Estructuras de datos
      Sistemas operativos
      SGBD
      IA y BI
    Bloque III
      Modelo E/R
      Programación
      SQL
      POO y UML
      Java y .NET
      Arquitecturas web
      HTML y XML
      Accesibilidad
      Metodologías y Git
    Bloque IV
      Administración SO
      BD, backup, virtualización
      Correo, contenedores, cloud
      Redes LAN
      Seguridad
      Comunicaciones
      OSI y TCP/IP
      HTTP y TLS
      VPN y perímetro
      Redes locales
```

> [!IMPORTANT]
> El **Bloque II entra en los dos supuestos prácticos**. Domínalo bien: es la base de todo lo demás.

## 5. Cómo usar este libro

Cada tema sigue la misma estructura:

1. **Mapa del tema:** un esquema para ver el conjunto antes de entrar en detalle.
2. **Explicación de cero a experto:** de lo más básico a lo más avanzado, con ejemplos, tablas y diagramas.
3. **Cajas destacadas:**
   * 💡 **Consejo** (*TIP*): trucos y reglas mnemotécnicas.
   * ⚠️ **Atención** (*WARNING*): trampas típicas de examen.
   * ❗ **Importante**: lo que más se pregunta.
4. **Resumen para repasar:** lo esencial en una página.
5. **Test de autoevaluación:** preguntas del estilo del examen, con la solución razonada.

En la **web del proyecto** tienes además:

* El libro completo, con buscador.
* **Tests** por tema y por bloque, y **simulacros** de examen reales (80 + 20 preguntas, 120 minutos y penalización de 1/3).
* **Videolecciones** animadas y narradas.
* **Laboratorios** interactivos: subredes IP, SQL, terminal Linux, binario y hexadecimal, algoritmos, criptografía, planificación de procesos, Git…
* **Flashcards** de leyes, siglas y conceptos, con repetición espaciada.

## 6. Método de estudio recomendado

```mermaid
flowchart LR
    L[1. Leer el tema<br/>entendiendo] --> E[2. Esquema propio<br/>y resumen]
    E --> T[3. Test del tema]
    T --> F{¿≥ 80 %<br/>de aciertos?}
    F -- No --> R[Repasa los fallos<br/>y vuelve al texto]
    R --> T
    F -- Sí --> S[4. Repaso espaciado<br/>1 día · 7 días · 30 días]
    S --> X[5. Simulacros<br/>semanales]
```

**Técnicas con eficacia demostrada:**

* **Recuperación activa:** hacer tests y explicar en voz alta funciona mucho mejor que releer.
* **Repetición espaciada:** repasa cada tema al día siguiente, a la semana y al mes. Las flashcards de la web lo programan por ti.
* **Intercalado:** mezcla temas en la misma sesión (por ejemplo, 30 minutos de leyes y 30 de redes).
* **Práctica real:** haz los laboratorios. Calcular subredes o escribir SQL solo se aprende practicando.
* **Analizar los errores:** apunta cada fallo en un cuaderno de errores y repásalo cada semana.

> [!TIP]
> Las leyes se aprenden mejor con **números ancla**. Por ejemplo: «la Constitución tiene **169** artículos», «el Congreso tiene entre **300 y 400** diputados», «el mandato del Defensor del Pueblo dura **5** años». En el Anexo A tienes todos los números juntos.

## 7. Errores típicos del opositor

| Error | Solución |
|---|---|
| Estudiar solo leyendo y subrayando | Haz tests desde la primera semana |
| Dejar el Bloque I para el final | Intercálalo desde el principio: son puntos «seguros» |
| No practicar supuestos | Haz un supuesto cada semana a partir del segundo mes |
| Contestar todo al azar | Aplica la regla de descartar al menos una opción |
| No cronometrarse | Haz los simulacros con el tiempo real (120 minutos) |
| Memorizar sin entender (redes, SQL) | Usa los laboratorios hasta que te salga solo |

## 🧪 Test de autoevaluación

**1.** ¿A qué subgrupo de clasificación pertenece el Cuerpo de Técnicos Auxiliares de Informática de la Administración del Estado?
- a) A1
- b) A2
- c) C1
- d) C2

<details><summary>Solución</summary>

**Correcta: c)** El TAI es un cuerpo del subgrupo C1. GSI es A2 y TIC es A1.

</details>

**2.** En el ejercicio único del TAI (turno libre), ¿cuánto resta cada respuesta incorrecta?
- a) Nada
- b) Un cuarto del valor de un acierto
- c) Un tercio del valor de un acierto
- d) La mitad del valor de un acierto

<details><summary>Solución</summary>

**Correcta: c)** Cada error resta 1/3 de un acierto. Las preguntas en blanco no penalizan. (En promoción interna la penalización es de 1/4).

</details>

**3.** Un aspirante contesta 60 preguntas: 48 bien y 12 mal. ¿Cuál es su puntuación directa?
- a) 36
- b) 44
- c) 45
- d) 48

<details><summary>Solución</summary>

**Correcta: b)** 48 − 12/3 = 48 − 4 = **44**.

</details>

**4.** En la segunda parte del ejercicio, ¿qué ocurre si el aspirante responde a los dos supuestos?
- a) Se corrige el que tenga mejor nota
- b) Se corrige el primero
- c) Se hace la media de ambos
- d) La segunda parte no se corrige

<details><summary>Solución</summary>

**Correcta: d)** Hay que contestar solo uno de los dos supuestos. Si se contestan los dos, o no se marca ninguno, la segunda parte no se corrige.

</details>

**5.** ¿Qué bloque del programa forma parte de los dos supuestos prácticos?
- a) Bloque I
- b) Bloque II
- c) Bloque III
- d) Bloque IV

<details><summary>Solución</summary>

**Correcta: b)** Un supuesto combina los bloques II y III y el otro los bloques II y IV. El bloque II (Tecnología básica) está en los dos.

</details>

**6.** Si puedes descartar con seguridad dos de las cuatro opciones y respondes al azar entre las otras dos, ¿cuál es la ganancia esperada por pregunta?
- a) 0
- b) +0,11
- c) +0,33
- d) +0,50

<details><summary>Solución</summary>

**Correcta: c)** ½·1 − ½·⅓ = 0,5 − 0,1667 = **+0,33** puntos.

</details>

**7.** ¿Cuánto dura en total el ejercicio único del turno libre?
- a) 90 minutos
- b) 100 minutos
- c) 120 minutos
- d) 150 minutos

<details><summary>Solución</summary>

**Correcta: c)** Las dos partes se hacen en una sola sesión de 120 minutos. (En promoción interna son 90 minutos).

</details>

**8.** ¿Cuál es la nota mínima que hay que obtener en cada parte del ejercicio?
- a) 20 puntos sobre 50
- b) 25 puntos sobre 50
- c) 30 puntos sobre 50
- d) 50 puntos sobre 100 en total, sin mínimo por parte

<details><summary>Solución</summary>

**Correcta: b)** Cada parte se califica de 0 a 50 y hay que sacar al menos 25 en cada una. Las dos partes son eliminatorias.

</details>
