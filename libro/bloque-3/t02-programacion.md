# Tema 2. Lenguajes de programación y fundamentos

> **Programa oficial (resumen):** Lenguajes de programación. Representación de tipos de datos. Operadores. Instrucciones condicionales. Bucles y recursividad. Procedimientos, funciones y parámetros. Vectores y registros. Estructura de un programa.

## Mapa del tema

```mermaid
mindmap
  root((Programación))
    Lenguajes
      Niveles
      Compilados e interpretados
      Paradigmas
      Generaciones
      Fases de compilación
    Datos
      Tipos primitivos
      Tipado estático y dinámico
      Variables y constantes
      Ámbito
    Operadores
      Aritméticos
      Relacionales y lógicos
      Precedencia
    Control
      Secuencia
      Selección
      Iteración
      Recursividad
    Subprogramas
      Funciones y procedimientos
      Paso por valor y referencia
    Estructuras
      Vectores
      Registros
```

> [!TIP]
> En el supuesto práctico del Bloque III es muy frecuente que aparezca un **fragmento de código** y te pregunten **qué imprime** o **qué valor tiene una variable al final**. Practica la **traza** (seguir el programa línea a línea apuntando el valor de cada variable). Hay muchos ejercicios al final de este tema.

## 1. Los lenguajes de programación

### 1.1 Niveles

| Nivel | Descripción | Ejemplo |
|---|---|---|
| **Lenguaje máquina** | Instrucciones en **binario** que entiende directamente la CPU | `10110000 01100001` |
| **Ensamblador** (bajo nivel) | **Mnemotécnicos** que se traducen uno a uno a instrucciones máquina. Dependen de la arquitectura de la CPU. | `MOV AL, 61h` |
| **Alto nivel** | Cercanos al lenguaje humano e independientes de la máquina | `total = precio * cantidad` |

### 1.2 Generaciones

| Generación | Tipo | Ejemplos |
|---|---|---|
| **1GL** | Código máquina | Binario |
| **2GL** | Ensamblador | x86 Assembly |
| **3GL** | Alto nivel **procedimental** (dices **cómo** hacerlo) | **C, Java, Python, COBOL, Pascal, C#** |
| **4GL** | **Declarativos** orientados a un dominio (dices **qué** quieres) | **SQL**, generadores de informes, herramientas RAD |
| **5GL** | Basados en **restricciones** y **lógica** (IA) | **Prolog**, Mercury |

### 1.3 Compilados, interpretados e híbridos

```mermaid
flowchart LR
    subgraph COMP["Compilado (C, C++, Go, Rust)"]
      F1["Código fuente"] --> C1["Compilador"] --> O1["Código objeto"] --> L1["Enlazador"] --> E1["Ejecutable nativo<br/>(.exe)"]
    end
    subgraph INT["Interpretado (Python, JavaScript, PHP, Bash)"]
      F2["Código fuente"] --> I2["Intérprete<br/>(traduce y ejecuta<br/>línea a línea)"]
    end
    subgraph HIB["Híbrido (Java, C#)"]
      F3["Código fuente .java"] --> C3["javac"] --> B3["Bytecode .class"] --> V3["Máquina virtual (JVM)<br/>con compilador JIT"]
    end
```

| | **Compilado** | **Interpretado** | **Híbrido (bytecode + VM)** |
|---|---|---|---|
| Traducción | **Toda de una vez**, antes de ejecutar | **Durante la ejecución**, instrucción a instrucción | Compila a un **código intermedio** que ejecuta una **máquina virtual** |
| Velocidad de ejecución | **La más rápida** | Más lenta | Rápida gracias al **JIT** (*Just-In-Time*: compila a código nativo las partes más usadas) |
| Portabilidad | Hay que compilar para cada plataforma | Portable si hay intérprete | **«Escríbelo una vez, ejecútalo en cualquier parte»** |
| Detección de errores | Muchos al **compilar** | Al **ejecutar** | Al compilar y al ejecutar |
| Ejemplos | C, C++, Go, Rust, Fortran, COBOL | Python, JavaScript, PHP, Ruby, Bash | **Java (JVM)**, **C# (.NET CLR)**, Kotlin, Scala |

> [!NOTE]
> La frontera es difusa: Python compila internamente a *bytecode* (.pyc) y los motores de JavaScript (V8) usan compilación JIT. Pero en el examen se clasifican como en la tabla.

### 1.4 Paradigmas de programación

| Paradigma | Idea central | Lenguajes |
|---|---|---|
| **Imperativo** | Secuencia de **órdenes** que cambian el estado del programa | C, Pascal, COBOL, Fortran |
| **Estructurado / procedimental** | Imperativo organizado en **procedimientos** con estructuras de control (sin `goto`) | C, Pascal |
| **Orientado a objetos** | **Objetos** con estado y comportamiento; clases, herencia, polimorfismo | **Java, C#, C++, Python, Smalltalk** |
| **Funcional** | **Funciones matemáticas** sin efectos secundarios, inmutabilidad, funciones de orden superior | Haskell, Lisp, Erlang, F#, Scala, Clojure |
| **Lógico** | Hechos y reglas; el sistema **deduce** | **Prolog** |
| **Declarativo** | Se describe **qué** se quiere, no cómo | **SQL**, HTML, Prolog |
| **Dirigido por eventos** | El flujo lo marcan los **eventos** (clics, mensajes) | JavaScript en el navegador, interfaces gráficas |

> [!TIP]
> Muchos lenguajes modernos son **multiparadigma**: Python, JavaScript, C#, Java (desde la versión 8 con lambdas) o Kotlin combinan objetos y programación funcional.

### 1.5 Fases de la compilación

```mermaid
flowchart LR
    A["Código fuente"] --> B["1. Análisis <b>léxico</b><br/>(scanner):<br/>divide en <i>tokens</i>"] --> C["2. Análisis <b>sintáctico</b><br/>(parser):<br/>comprueba la gramática,<br/>árbol sintáctico"] --> D["3. Análisis <b>semántico</b>:<br/>tipos, declaraciones"] --> E["4. Código<br/>intermedio"] --> F["5. <b>Optimización</b>"] --> G["6. Generación de<br/>código objeto"]
    G --> H["Enlazador (linker):<br/>une bibliotecas → ejecutable"]
```

| Fase | Error típico que detecta |
|---|---|
| Léxico | Un símbolo no válido: `int 3x = 5;` (un identificador no puede empezar por número) |
| Sintáctico | Estructura incorrecta: falta un `;` o un paréntesis |
| Semántico | Tipos incompatibles: `int n = "hola";`; variable no declarada |

**Tipos de errores de un programa:** de **compilación** (sintaxis, tipos), de **ejecución** (división por cero, acceso fuera de un array, puntero nulo) y **lógicos** (el programa funciona, pero el resultado es incorrecto: los más difíciles de encontrar).

## 2. Representación de los tipos de datos

### 2.1 Tipos primitivos (ejemplo: Java)

| Tipo | Tamaño | Rango / valores | Ejemplo |
|---|---|---|---|
| `byte` | 8 bits | −128 a 127 | `byte b = 100;` |
| `short` | 16 bits | −32.768 a 32.767 | |
| **`int`** | **32 bits** | −2³¹ a 2³¹ − 1 (≈ ±2.147 millones) | `int edad = 30;` |
| `long` | 64 bits | −2⁶³ a 2⁶³ − 1 | `long dni = 12345678L;` |
| `float` | 32 bits | IEEE 754 simple (~7 dígitos) | `float f = 3.14f;` |
| **`double`** | **64 bits** | IEEE 754 doble (~15 dígitos) | `double pi = 3.14159;` |
| `char` | **16 bits** | Un carácter **Unicode** (UTF-16) | `char letra = 'A';` |
| **`boolean`** | — | `true` / `false` | `boolean activo = true;` |

**Tipos compuestos o de referencia:** cadenas (`String`), arrays, registros, clases, enumeraciones, listas…

> [!WARNING]
> **Nunca uses `float` ni `double` para importes de dinero**: 0,1 + 0,2 no da exactamente 0,3. Usa `BigDecimal` en Java, `decimal` en C# o `Decimal` en Python, y `DECIMAL` en SQL.

### 2.2 Tipado

| Clasificación | Opciones | Ejemplos |
|---|---|---|
| **¿Cuándo se comprueban los tipos?** | **Estático:** al compilar; hay que declarar el tipo (o lo infiere el compilador) | Java, C, C#, Go, Rust, TypeScript |
| | **Dinámico:** al ejecutar; una variable puede cambiar de tipo | Python, JavaScript, PHP, Ruby |
| **¿Se permiten conversiones implícitas entre tipos?** | **Fuerte:** pocas conversiones automáticas | Python (`"3" + 4` da **error**), Java |
| | **Débil:** muchas conversiones automáticas | JavaScript (`"3" + 4` = `"34"`), C, PHP |

**Conversión de tipos (*casting*):**

* **Implícita (ampliación):** de un tipo «pequeño» a uno «grande», sin pérdida: `int` → `long` → `double`.
* **Explícita (estrechamiento):** puede perder información: `int n = (int) 3.99;` → **3** (trunca, no redondea).

### 2.3 Variables, constantes y ámbito

* **Variable:** posición de memoria con **nombre**, **tipo** y **valor** que puede cambiar.
* **Constante:** valor que **no cambia**: `final double IVA = 0.21;` (Java), `const` (C, JavaScript).
* **Identificador:** nombre de una variable o función. Reglas habituales: empieza por letra o `_`, sin espacios, distingue mayúsculas de minúsculas (en Java, C y Python), no puede ser una palabra reservada.
* **Convenciones de nombres:** `camelCase` (variables y métodos en Java/JavaScript), `PascalCase` (clases), `snake_case` (Python), `MAYUSCULAS_CON_GUION` (constantes).

**Ámbito (*scope*) y tiempo de vida:**

| Tipo de variable | Ámbito | Vida |
|---|---|---|
| **Local** | Solo dentro del bloque o función donde se declara | Mientras se ejecuta el bloque (en la **pila**) |
| **Global** | Todo el programa | Todo el programa |
| **De instancia (atributo)** | El objeto | Mientras existe el objeto (en el ***heap***) |
| **Estática / de clase** | La clase | Todo el programa |

## 3. Operadores

| Tipo | Operadores | Ejemplo y resultado |
|---|---|---|
| **Aritméticos** | `+` `-` `*` `/` `%` (resto o módulo) | `17 % 5` → **2** |
| **Relacionales** | `==` `!=` `<` `>` `<=` `>=` | `5 != 3` → `true` |
| **Lógicos** | `&&` (Y), `\|\|` (O), `!` (NO). En Python: `and`, `or`, `not` | `true && false` → `false` |
| **Asignación** | `=` `+=` `-=` `*=` `/=` `%=` | `x += 3` equivale a `x = x + 3` |
| **Incremento / decremento** | `++` `--` (prefijo o sufijo) | Ver abajo |
| **Ternario (condicional)** | `condición ? valorSiCierto : valorSiFalso` | `edad >= 18 ? "adulto" : "menor"` |
| **A nivel de bits** | `&` `\|` `^` (XOR) `~` `<<` `>>` | `6 & 3` → **2** (110 & 011 = 010) |

### 3.1 Detalles que caen en el examen

**División entera.** En Java, C y C#, si los dos operandos son enteros, la división es **entera**:

| Expresión | Java / C | Python 3 |
|---|---|---|
| `7 / 2` | **3** | **3.5** |
| `7 // 2` | (no existe) | **3** |
| `7 % 2` | 1 | 1 |
| `7.0 / 2` | 3.5 | 3.5 |
| `-7 / 2` | **−3** (trunca hacia 0) | **−3.5** |
| `-7 // 2` | — | **−4** (redondea hacia −∞) |

**Incremento prefijo y sufijo:**

```java
int a = 5;
int b = a++;   // sufijo: primero usa a (5) y después incrementa → b = 5, a = 6
int c = ++a;   // prefijo: primero incrementa (7) y después usa → c = 7, a = 7
```

**Evaluación en cortocircuito:** en `A && B`, si A es falso, **B no se evalúa**; en `A || B`, si A es verdadero, **B no se evalúa**. Se usa para evitar errores:

```java
if (lista != null && lista.size() > 0) { ... }   // si lista es null, no llama a size()
```

**`==` frente a `equals()` en Java:** `==` compara **referencias** (si son el mismo objeto); `equals()` compara el **contenido**. Para comparar cadenas, usa siempre `equals()`.

### 3.2 Precedencia de operadores (de mayor a menor, simplificada)

| Prioridad | Operadores |
|---|---|
| 1 | `()` paréntesis, `[]`, `.` |
| 2 | `++` `--` `!` unarios, *casting* |
| 3 | `*` `/` `%` |
| 4 | `+` `-` |
| 5 | `<<` `>>` |
| 6 | `<` `<=` `>` `>=` |
| 7 | `==` `!=` |
| 8 | `&&` |
| 9 | `\|\|` |
| 10 | `?:` ternario |
| 11 | `=` `+=` `-=`… asignación |

**Ejemplo:** `2 + 3 * 4 > 10 && !false` → `2 + 12 > 10 && true` → `14 > 10 && true` → `true && true` → **`true`**.

## 4. Estructuras de control

**Teorema de la programación estructurada (Böhm y Jacopini, 1966):** **cualquier** algoritmo puede escribirse usando solo **tres estructuras**: **secuencia**, **selección** (condicional) e **iteración** (bucle). Por eso se evita el `goto`.

```mermaid
flowchart LR
    subgraph S["Secuencia"]
      s1[Acción 1] --> s2[Acción 2] --> s3[Acción 3]
    end
    subgraph SEL["Selección"]
      c{¿Condición?} -- Sí --> a1[Acción A]
      c -- No --> a2[Acción B]
    end
    subgraph IT["Iteración"]
      w{¿Condición?} -- Sí --> b1[Cuerpo] --> w
      w -- No --> fin[Fin]
    end
```

### 4.1 Instrucciones condicionales

```java
// if - else if - else
if (nota >= 9) {
    calificacion = "Sobresaliente";
} else if (nota >= 7) {
    calificacion = "Notable";
} else if (nota >= 5) {
    calificacion = "Aprobado";
} else {
    calificacion = "Suspenso";
}

// switch (selección múltiple)
switch (dia) {
    case 1:  nombre = "Lunes";  break;
    case 2:  nombre = "Martes"; break;
    default: nombre = "Otro";
}
```

> [!WARNING]
> **En `switch`, si olvidas el `break`, la ejecución «cae» (*fall-through*) al siguiente `case`.** Es una pregunta trampa típica: si `dia = 1` y no hay `break`, `nombre` acabará valiendo el del último caso ejecutado.

### 4.2 Bucles

| Bucle | Cuándo comprueba la condición | Se ejecuta como mínimo | Uso típico |
|---|---|---|---|
| **`while`** | **Antes** de cada iteración | **0 veces** | Repetir mientras se cumpla algo (número desconocido de veces) |
| **`do … while`** | **Después** de cada iteración | **1 vez** | Menús, validar una entrada |
| **`for`** | Antes (con inicialización, condición e incremento) | 0 veces | **Número conocido** de repeticiones |
| **`for-each`** | Recorre una colección | 0 veces | Recorrer arrays y listas |

```java
// while: suma de los números del 1 al 5
int i = 1, suma = 0;
while (i <= 5) {
    suma += i;
    i++;
}
// suma = 15

// do-while: se ejecuta al menos una vez
int x = 10;
do {
    System.out.println(x);   // imprime 10 aunque la condición sea falsa
    x++;
} while (x < 5);

// for
for (int k = 0; k < 3; k++) {
    System.out.println(k);   // 0, 1, 2
}

// for-each
int[] notas = {7, 9, 5};
for (int n : notas) {
    System.out.println(n);
}
```

```python
# En Python
for i in range(1, 10, 2):   # 1, 3, 5, 7, 9 (el final NO se incluye)
    print(i)

while condicion:
    ...
```

**Control de bucles:** `break` **sale** del bucle; `continue` **salta** a la siguiente iteración.

**Errores típicos:** el **bucle infinito** (la condición nunca se hace falsa) y el **error por uno** (*off-by-one*: `<=` en lugar de `<`, que recorre una posición de más).

### 4.3 Recursividad

Una función es **recursiva** cuando **se llama a sí misma**. Necesita:

1. **Caso base:** una condición en la que **no** se llama a sí misma (si no, la recursión es infinita y se produce un **desbordamiento de pila**, *stack overflow*).
2. **Caso recursivo:** se llama a sí misma con un problema **más pequeño** que se acerca al caso base.

```java
// Factorial: n! = n · (n−1)!   con 0! = 1
int factorial(int n) {
    if (n == 0) return 1;            // caso base
    return n * factorial(n - 1);     // caso recursivo
}
```

**Traza de `factorial(4)`:**

```mermaid
flowchart TB
    A["factorial(4) = 4 × factorial(3)"] --> B["factorial(3) = 3 × factorial(2)"]
    B --> C["factorial(2) = 2 × factorial(1)"]
    C --> D["factorial(1) = 1 × factorial(0)"]
    D --> E["factorial(0) = 1 ← caso base"]
    E -. "devuelve 1" .-> D
    D -. "devuelve 1" .-> C
    C -. "devuelve 2" .-> B
    B -. "devuelve 6" .-> A
    A -. "devuelve 24" .-> R(("24"))
```

| | Recursividad | Iteración |
|---|---|---|
| Código | Más **elegante** y cercano a la definición matemática | Más largo a veces |
| Memoria | Usa la **pila** (cada llamada ocupa un marco) | Constante |
| Rendimiento | Más lenta (sobrecoste de las llamadas) | Más rápida |
| Ideal para | Árboles, divide y vencerás, *backtracking* | Recorridos simples |

> [!NOTE]
> **Fibonacci recursivo ingenuo** (`fib(n) = fib(n−1) + fib(n−2)`) es **exponencial O(2ⁿ)** porque recalcula los mismos valores muchas veces. Con **memoización** (programación dinámica) o con un bucle es **O(n)**.

**Recursión directa** (la función se llama a sí misma) frente a **indirecta** (A llama a B y B llama a A). **Recursión de cola** (*tail recursion*): la llamada recursiva es lo último que hace la función, lo que permite optimizarla como un bucle.

## 5. Procedimientos, funciones y parámetros

* **Subprograma:** bloque de código con nombre que realiza una tarea y se puede **reutilizar**. Favorece la **modularidad** (divide y vencerás) y evita repetir código.
* **Función:** **devuelve un valor** (`return`). Ejemplo: `double area(double r)`.
* **Procedimiento:** **no devuelve** valor (en Java/C, `void`). Ejemplo: `void imprimirInforme()`.
* **Parámetros formales:** los de la **definición** (`int a, int b`). **Parámetros reales o argumentos:** los valores de la **llamada** (`sumar(3, 4)`).

### 5.1 Paso de parámetros

| Paso | Qué recibe la función | ¿Los cambios afectan al llamador? |
|---|---|---|
| **Por valor** | Una **copia** del valor | **No** |
| **Por referencia** | La **dirección** de la variable original | **Sí** |

```c
// En C
void porValor(int x)       { x = 100; }
void porReferencia(int *x) { *x = 100; }

int a = 5;
porValor(a);          // a sigue valiendo 5
porReferencia(&a);    // a pasa a valer 100
```

> [!IMPORTANT]
> **En Java todo se pasa por valor.** Con los objetos se pasa **por valor la referencia**: el método puede **modificar el estado del objeto** (cambiar sus atributos), pero si **reasigna** el parámetro a otro objeto, el original no cambia.

```java
void cambiar(int[] v) { v[0] = 99; }       // modifica el array original
void reasignar(int[] v) { v = new int[]{1}; } // NO afecta al original

int[] datos = {1, 2, 3};
cambiar(datos);    // datos = {99, 2, 3}
reasignar(datos);  // datos sigue siendo {99, 2, 3}
```

**Otros conceptos:**

* **Sobrecarga:** varias funciones con el **mismo nombre** y **distintos parámetros** (en número o tipo). Lo verás en el tema 4.
* **Parámetros por defecto** (Python, C++): `def saludar(nombre="Ana")`.
* **Número variable de argumentos:** `int sumar(int... nums)` (Java), `*args` (Python).
* **Efectos secundarios:** cuando una función modifica algo externo (una variable global, un fichero). En programación funcional se evitan (**funciones puras**).

## 6. Vectores y registros

### 6.1 Vectores (arrays)

```java
int[] notas = new int[5];          // 5 enteros inicializados a 0
int[] edades = {25, 31, 47};       // con valores iniciales
notas[0] = 8;                      // el primer índice es 0
int n = edades.length;             // 3

int[][] matriz = new int[3][4];    // 3 filas y 4 columnas
matriz[1][2] = 7;
```

> [!WARNING]
> **Los índices empiezan en 0** en C, Java, Python, JavaScript y C#. El último elemento de un array de tamaño **n** está en la posición **n − 1**. Acceder a `notas[5]` en un array de 5 elementos lanza `ArrayIndexOutOfBoundsException` en Java. (En Pascal, COBOL, Fortran, MATLAB o Lua se suele empezar en 1.)

**Ejemplo: buscar el máximo de un vector.**

```java
int[] v = {4, 9, 2, 7};
int max = v[0];
for (int i = 1; i < v.length; i++) {
    if (v[i] > max) max = v[i];
}
// max = 9
```

### 6.2 Registros

Agrupan datos **de distinto tipo**:

```c
struct Fecha { int dia; int mes; int anio; };
struct Expediente {
    char numero[20];
    struct Fecha fechaEntrada;
    double importe;
};
struct Expediente e;
e.fechaEntrada.anio = 2026;
```

En Java, los registros se modelan con **clases** o, desde Java 16, con **`record`**:

```java
public record Expediente(String numero, LocalDate fechaEntrada, BigDecimal importe) { }
```

En Python, con diccionarios, `dataclass` o `namedtuple`.

## 7. Estructura de un programa

```java
// 1. Paquete e importaciones
package es.ministerio.formacion;
import java.util.List;

// 2. Declaración de la clase
public class CalculadoraNotas {

    // 3. Constantes y atributos
    private static final double NOTA_APROBADO = 5.0;

    // 4. Métodos (subprogramas)
    public static double media(List<Double> notas) {
        double suma = 0;
        for (double n : notas) suma += n;
        return notas.isEmpty() ? 0 : suma / notas.size();
    }

    // 5. Punto de entrada del programa
    public static void main(String[] args) {
        double m = media(List.of(6.0, 8.0, 4.0));
        System.out.println(m >= NOTA_APROBADO ? "Aprobado" : "Suspenso");
    }
}
```

| Parte | Contenido |
|---|---|
| **Cabecera / importaciones** | Bibliotecas que se usan (`import`, `#include`, `using`) |
| **Declaraciones** | Constantes, tipos, variables globales |
| **Subprogramas** | Funciones y procedimientos |
| **Programa principal** | El **punto de entrada**: `main` en Java, C y C#; en Python, el código del módulo (`if __name__ == "__main__":`) |
| **Comentarios** | `//` y `/* */` (Java, C), `#` (Python), y de documentación `/** */` (**Javadoc**) |

### 7.1 Pseudocódigo y diagramas de flujo (ordinogramas)

Antes de programar, los algoritmos se pueden representar en **pseudocódigo** (lenguaje intermedio entre el natural y el de programación) o con **diagramas de flujo** (ordinogramas):

```
ALGORITMO EsPar
  VARIABLES n: ENTERO
INICIO
  LEER n
  SI n MOD 2 = 0 ENTONCES
     ESCRIBIR "Par"
  SINO
     ESCRIBIR "Impar"
  FIN SI
FIN
```

```mermaid
flowchart TB
    I([Inicio]) --> L[/Leer n/]
    L --> C{¿n MOD 2 = 0?}
    C -- Sí --> P[/Escribir «Par»/]
    C -- No --> IM[/Escribir «Impar»/]
    P --> F([Fin])
    IM --> F
```

| Símbolo del ordinograma | Significado |
|---|---|
| Óvalo (terminal) | Inicio o fin |
| **Rectángulo** | **Proceso** (cálculo, asignación) |
| **Rombo** | **Decisión** (condición) |
| **Paralelogramo** | **Entrada o salida** de datos |
| Flechas | Flujo de control |
| Rectángulo con barras laterales | Llamada a un subprograma |

## 8. Comparativa de lenguajes habituales

| Lenguaje | Año | Paradigma | Tipado | Ejecución | Uso típico |
|---|---|---|---|---|---|
| **COBOL** | 1959 | Imperativo | Estático | Compilado | **Sistemas de gestión heredados** (banca, Administración, *mainframe*) |
| **C** | 1972 | Imperativo, estructurado | Estático, débil | Compilado | Sistemas operativos, embebidos |
| **C++** | 1985 | Multiparadigma (OO) | Estático | Compilado | Alto rendimiento, juegos |
| **Python** | 1991 | Multiparadigma | **Dinámico, fuerte** | Interpretado | *Scripting*, ciencia de datos, **IA**, automatización |
| **Java** | 1995 | **OO** | Estático, fuerte | **Bytecode + JVM** | **Aplicaciones empresariales** (muy usado en la Administración), Android |
| **JavaScript** | 1995 | Multiparadigma, eventos | **Dinámico, débil** | Interpretado / JIT | **Web** (navegador y servidor con Node.js) |
| **PHP** | 1995 | Multiparadigma | Dinámico, débil | Interpretado | Web en el servidor |
| **C#** | 2000 | OO, multiparadigma | Estático, fuerte | **Bytecode (IL) + CLR** | Aplicaciones **.NET** |
| **Go** | 2009 | Imperativo, concurrente | Estático | Compilado | Servicios en la nube, contenedores (Docker, Kubernetes) |
| **Kotlin** | 2011 | OO y funcional | Estático | JVM | **Android**, servidor |
| **TypeScript** | 2012 | JavaScript con **tipos** | **Estático** | Se transpila a JavaScript | Web a gran escala |
| **Rust** | 2015 | Multiparadigma | Estático | Compilado | Sistemas con **seguridad de memoria** |

## 9. Resumen para repasar

* **1GL máquina, 2GL ensamblador, 3GL alto nivel (C, Java), 4GL declarativo (SQL), 5GL lógico (Prolog).**
* **Compilado** (C), **interpretado** (Python, JavaScript), **híbrido** (Java: bytecode + JVM + JIT; C#: IL + CLR).
* **Paradigmas:** imperativo, estructurado, OO, funcional, lógico, declarativo, eventos.
* **Compilación:** léxico → sintáctico → semántico → intermedio → optimización → objeto → enlazado.
* **Tipado estático** (Java) / **dinámico** (Python); **fuerte** (Python) / **débil** (JavaScript).
* **`7 / 2` = 3 en Java; 3.5 en Python.** `a++` usa y luego incrementa; `++a` incrementa y luego usa. **Cortocircuito** en `&&` y `||`.
* **Böhm-Jacopini:** secuencia, selección e iteración. **`while` ≥ 0 veces; `do-while` ≥ 1 vez.** Ojo al `break` del `switch`.
* **Recursividad:** **caso base** + caso recursivo; usa la **pila**.
* **Función** devuelve valor; **procedimiento** no. **Por valor** (copia) / **por referencia** (dirección). **Java: siempre por valor** (también la referencia).
* **Índices desde 0**; el último es **n − 1**.

## 🧪 Test de autoevaluación

**1.** ¿Qué valor tiene `resultado` al final de este fragmento en Java?

```java
int a = 7, b = 2;
double resultado = a / b;
```
- a) 3.5
- b) 3.0
- c) 4.0
- d) Error de compilación

<details><summary>Solución</summary>

**Correcta: b)** `a / b` es una división entre enteros, que da 3. Después se convierte a double: **3.0**. Para obtener 3.5 habría que escribir `(double) a / b`.

</details>

**2.** ¿Qué valores tienen x e y tras ejecutar este código?

```java
int x = 5;
int y = x++ + ++x;
```
- a) x = 6, y = 11
- b) x = 7, y = 12
- c) x = 7, y = 13
- d) x = 6, y = 12

<details><summary>Solución</summary>

**Correcta: b)** `x++` devuelve 5 y deja x en 6. Después `++x` pone x en 7 y devuelve 7. y = 5 + 7 = **12**, y x = **7**.

</details>

**3.** ¿Qué imprime este código Python?

```python
suma = 0
for i in range(1, 10, 2):
    suma += i
print(suma)
```
- a) 20
- b) 25
- c) 45
- d) 16

<details><summary>Solución</summary>

**Correcta: b)** range(1, 10, 2) genera 1, 3, 5, 7 y 9 (el 10 no se incluye). Su suma es **25**.

</details>

**4.** ¿Cuántas veces se ejecuta como mínimo el cuerpo de un bucle do-while?
- a) 0
- b) 1
- c) 2
- d) Depende de la condición

<details><summary>Solución</summary>

**Correcta: b)** El do-while comprueba la condición al final, así que el cuerpo se ejecuta al menos una vez. El while puede no ejecutarse nunca.

</details>

**5.** ¿Qué devuelve la llamada `f(1234)`?

```java
int f(int n) {
    if (n == 0) return 0;
    return n % 10 + f(n / 10);
}
```
- a) 4
- b) 10
- c) 1234
- d) 4321

<details><summary>Solución</summary>

**Correcta: b)** La función suma los dígitos: 4 + f(123) = 4 + 3 + f(12) = 4 + 3 + 2 + f(1) = 4 + 3 + 2 + 1 + f(0) = **10**.

</details>

**6.** ¿Qué ocurre si una función recursiva no tiene caso base?
- a) Devuelve 0
- b) Se ejecuta una sola vez
- c) Se produce una recursión infinita que acaba desbordando la pila (stack overflow)
- d) El compilador la convierte en un bucle

<details><summary>Solución</summary>

**Correcta: c)** Sin caso base, la función se llama indefinidamente hasta agotar la memoria de la pila.

</details>

**7.** ¿Qué valor tiene `nombre` tras ejecutar este código?

```java
int dia = 1;
String nombre = "";
switch (dia) {
    case 1: nombre = "Lunes";
    case 2: nombre = "Martes";
    case 3: nombre = "Miércoles"; break;
    default: nombre = "Otro";
}
```
- a) "Lunes"
- b) "Martes"
- c) "Miércoles"
- d) "Otro"

<details><summary>Solución</summary>

**Correcta: c)** Al no haber break en los casos 1 y 2, la ejecución cae hasta el caso 3, que asigna "Miércoles" y sale con el break.

</details>

**8.** Cuando un parámetro se pasa por valor:
- a) La función recibe la dirección de la variable original
- b) Los cambios dentro de la función afectan a la variable original
- c) La función recibe una copia y los cambios no afectan al original
- d) No se puede modificar dentro de la función

<details><summary>Solución</summary>

**Correcta: c)** En el paso por valor la función trabaja con una copia. En el paso por referencia recibe la dirección y los cambios afectan al original.

</details>

**9.** ¿Qué tipo de lenguaje es Java según su forma de ejecución?
- a) Puramente interpretado
- b) Compilado directamente a código máquina nativo
- c) Híbrido: se compila a bytecode que ejecuta la máquina virtual (JVM)
- d) Lenguaje de cuarta generación

<details><summary>Solución</summary>

**Correcta: c)** javac genera bytecode (.class) que ejecuta la JVM, normalmente con compilación JIT.

</details>

**10.** SQL es un lenguaje de:
- a) Primera generación
- b) Tercera generación
- c) Cuarta generación, declarativo
- d) Quinta generación, lógico

<details><summary>Solución</summary>

**Correcta: c)** SQL es un 4GL declarativo: se indica qué datos se quieren, no cómo obtenerlos.

</details>

**11.** ¿Qué fase de la compilación divide el código fuente en tokens?
- a) Análisis léxico
- b) Análisis sintáctico
- c) Análisis semántico
- d) Optimización

<details><summary>Solución</summary>

**Correcta: a)** El análisis léxico (scanner) agrupa los caracteres en tokens. El sintáctico comprueba la gramática y el semántico, los tipos.

</details>

**12.** En JavaScript, `"3" + 4` da como resultado `"34"`. Esto se debe a que JavaScript tiene un tipado:
- a) Estático y fuerte
- b) Dinámico y débil
- c) Estático y débil
- d) Dinámico y fuerte

<details><summary>Solución</summary>

**Correcta: b)** JavaScript es de tipado dinámico y débil: convierte implícitamente el número en cadena. En Python, que es fuerte, esa operación da error.

</details>

**13.** Según el teorema de Böhm-Jacopini, cualquier algoritmo puede expresarse con:
- a) Secuencia, selección e iteración
- b) Secuencia y goto
- c) Funciones y recursividad
- d) Clases y objetos

<details><summary>Solución</summary>

**Correcta: a)** Es el teorema de la programación estructurada: bastan la secuencia, la selección y la iteración.

</details>

**14.** En un array de Java declarado como `int[] v = new int[10];`, ¿cuál es el índice del último elemento?
- a) 10
- b) 9
- c) 11
- d) 1

<details><summary>Solución</summary>

**Correcta: b)** Los índices van de 0 a n − 1: de 0 a 9.

</details>

**15.** ¿Qué imprime este código Java?

```java
int i = 0;
while (i < 10) {
    i += 3;
}
System.out.println(i);
```
- a) 9
- b) 10
- c) 12
- d) 3

<details><summary>Solución</summary>

**Correcta: c)** i toma los valores 3, 6, 9 y 12. Cuando vale 12, la condición i < 10 es falsa y el bucle termina: imprime **12**.

</details>

**16.** ¿Cuál es el resultado de la expresión `10 % 4 + 2 * 3`?
- a) 8
- b) 12
- c) 18
- d) 2

<details><summary>Solución</summary>

**Correcta: a)** `%` y `*` tienen más prioridad que `+`: 10 % 4 = 2 y 2 × 3 = 6, luego 2 + 6 = **8**.

</details>

**17.** En la expresión `(x != 0) && (10 / x > 2)`, con x = 0:
- a) Se produce una división por cero
- b) El resultado es false sin evaluar la división, por la evaluación en cortocircuito
- c) El resultado es true
- d) Error de compilación

<details><summary>Solución</summary>

**Correcta: b)** Como `x != 0` es falso, el operador && no evalúa la segunda parte, así que no hay división por cero.

</details>

**18.** En un ordinograma, ¿qué símbolo representa una decisión?
- a) Rectángulo
- b) Rombo
- c) Paralelogramo
- d) Óvalo

<details><summary>Solución</summary>

**Correcta: b)** El rombo representa una decisión. El rectángulo es un proceso, el paralelogramo una entrada o salida y el óvalo el inicio o el fin.

</details>
