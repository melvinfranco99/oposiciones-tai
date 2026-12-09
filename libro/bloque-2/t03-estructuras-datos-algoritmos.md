# Tema 3. Estructuras de datos, ficheros, algoritmos y formatos

> **Programa oficial (resumen):** Tipos abstractos y estructuras de datos. Organizaciones de ficheros. Algoritmos: tipos, ordenación y búsqueda. Formatos de información y ficheros.

## Mapa del tema

```mermaid
mindmap
  root((Tema 3))
    Estructuras
      TAD
      Arrays y registros
      Listas enlazadas
      Pilas LIFO
      Colas FIFO
      Árboles BST AVL B+
      Montículos
      Grafos
      Tablas hash
    Algoritmos
      Complejidad O
      Tipos de algoritmos
      Ordenación
      Búsqueda
    Ficheros
      Secuencial
      Indexada
      Directa hash
    Formatos
      Documentos ODF PDF/A
      Imagen
      Audio y vídeo
      Compresión
```

## 1. Tipos de datos y tipos abstractos de datos

* **Tipo de dato:** conjunto de valores y operaciones posibles. Ejemplo: `int` (enteros con +, −, ×…).
* **Datos simples o primitivos:** entero, real, carácter, lógico (booleano).
* **Datos estructurados:** se componen de otros: arrays, registros, cadenas, listas, árboles…
* **Tipo Abstracto de Datos (TAD):** define **qué operaciones** se pueden hacer y **qué hacen**, ocultando **cómo** se implementan (**encapsulación**).

**Ejemplo:** el TAD **Pila** se define por sus operaciones `apilar`, `desapilar`, `cima` y `estaVacía`. Da igual si por dentro se implementa con un array o con una lista enlazada.

| | Estructuras **estáticas** | Estructuras **dinámicas** |
|---|---|---|
| Tamaño | **Fijo**, se decide al compilar o crear | **Variable** en tiempo de ejecución |
| Memoria | Contigua | Dispersa, enlazada con **punteros** |
| Ejemplos | Array, registro | Lista enlazada, árbol, grafo |
| Acceso | Directo por índice: **O(1)** | Normalmente secuencial |

| | Estructuras **lineales** | Estructuras **no lineales** |
|---|---|---|
| Relación | Cada elemento tiene **un anterior y un siguiente** | Un elemento puede relacionarse con **varios** |
| Ejemplos | Array, lista, pila, cola | Árbol, grafo |

## 2. Arrays (vectores y matrices) y registros

### 2.1 Arrays

Un **array** es una colección de elementos **del mismo tipo**, almacenados en **posiciones contiguas** y accesibles mediante un **índice**.

```
Índice:  [0] [1] [2] [3] [4]
Valor:    7   2   9   4   5
```

* **Vector** = array de una dimensión. **Matriz** = array de dos dimensiones.
* Acceso a cualquier posición en **tiempo constante O(1)**.
* Insertar o borrar en medio es **costoso O(n)** (hay que desplazar elementos).

**Dirección de un elemento en memoria.** Si el array empieza en la dirección **B** y cada elemento ocupa **t** bytes: dir(A[i]) = B + i × t.

**Matrices: almacenamiento por filas (*row-major*, C, Java, Python) o por columnas (*column-major*, Fortran, MATLAB).** Para una matriz de F filas y C columnas, por filas: dir(M[i][j]) = B + (i × C + j) × t.

**Ejemplo.** Matriz de 4 × 5 enteros de 4 bytes que empieza en 1000, por filas. M[2][3] → 1000 + (2 × 5 + 3) × 4 = 1000 + 52 = **1052**.

### 2.2 Registros (estructuras)

Un **registro** agrupa elementos de **distinto tipo** (campos) bajo un mismo nombre.

```c
struct Empleado {
    char nif[10];
    char nombre[50];
    int  nivel;
    double sueldo;
};
```

## 3. Listas enlazadas

Una **lista enlazada** es una secuencia de **nodos**, cada uno con un **dato** y un **puntero** al siguiente.

```mermaid
flowchart LR
    H((cabeza)) --> A["12 | •"] --> B["7 | •"] --> C["30 | •"] --> N((null))
```

| Tipo | Característica |
|---|---|
| **Simple** | Cada nodo apunta al **siguiente** |
| **Doblemente enlazada** | Cada nodo apunta al **siguiente y al anterior**: se puede recorrer en ambos sentidos |
| **Circular** | El último nodo apunta al **primero** |

| Operación | Array | Lista enlazada |
|---|---|---|
| Acceder al elemento i | **O(1)** | O(n) |
| Insertar al principio | O(n) | **O(1)** |
| Insertar en medio (teniendo el nodo anterior) | O(n) | **O(1)** |
| Memoria extra | No | Sí (punteros) |

## 4. Pilas (LIFO)

Una **pila** (*stack*) es una estructura **LIFO** (*Last In, First Out*): **el último en entrar es el primero en salir**. Como una pila de platos.

```mermaid
flowchart TB
    subgraph Pila
      direction TB
      T["30 ← cima (el último en entrar)"]
      M["7"]
      B["12 (el primero en entrar)"]
    end
    PUSH["push(30)"] -.-> T
    T -.-> POP["pop() devuelve 30"]
```

**Operaciones:** `push` (apilar), `pop` (desapilar), `peek`/`top` (consultar la cima) y `isEmpty`. Todas en **O(1)**.

**Usos:**

* La **pila de llamadas** de los programas (cada función llamada se apila; al terminar, se desapila). Una recursión infinita produce un **desbordamiento de pila** (*stack overflow*).
* **Deshacer** (Ctrl+Z) en los editores.
* Botón **«Atrás»** del navegador.
* Comprobar el **equilibrio de paréntesis**.
* **Evaluar expresiones en notación postfija** (polaca inversa).

**Ejemplo: evaluar «3 4 + 2 ×» (postfija) con una pila.**

| Símbolo leído | Acción | Pila |
|---|---|---|
| 3 | push | [3] |
| 4 | push | [3, 4] |
| + | pop 4, pop 3, push 3+4 | [7] |
| 2 | push | [7, 2] |
| × | pop 2, pop 7, push 7×2 | [**14**] |

**Notaciones de expresiones:** **infija** `(3 + 4) × 2`, **prefija** o polaca `× + 3 4 2`, **postfija** o polaca inversa `3 4 + 2 ×`.

## 5. Colas (FIFO)

Una **cola** (*queue*) es una estructura **FIFO** (*First In, First Out*): **el primero en entrar es el primero en salir**. Como la cola del supermercado.

```mermaid
flowchart LR
    IN["encolar(D)<br/>(por el final)"] --> D
    subgraph Cola
      direction LR
      D["D"] --- C["C"] --- B["B"] --- A["A"]
    end
    A --> OUT["desencolar() → A<br/>(por el frente)"]
```

| Variante | Característica | Uso |
|---|---|---|
| **Cola simple** | FIFO | Cola de impresión |
| **Cola circular** | Array donde el final enlaza con el principio (aprovecha el espacio) | Búferes de teclado, de red |
| **Cola de prioridad** | Sale primero el de **mayor prioridad** (se implementa con un **montículo**) | Planificación de procesos, urgencias |
| **Bicola (*deque*)** | Se puede insertar y extraer **por ambos extremos** | |

## 6. Árboles

### 6.1 Terminología

```mermaid
flowchart TB
    A((A)) --> B((B))
    A --> C((C))
    B --> D((D))
    B --> E((E))
    C --> F((F))
    E --> G((G))
```

| Término | Significado | En el ejemplo |
|---|---|---|
| **Raíz** | Nodo sin padre | A |
| **Hoja** | Nodo sin hijos | D, G, F |
| **Nodo interno** | Tiene al menos un hijo | A, B, C, E |
| **Padre / hijo / hermano** | Relaciones directas | B es padre de D y E; D y E son hermanos |
| **Grado de un nodo** | Número de hijos | grado(B) = 2 |
| **Nivel / profundidad** | Distancia a la raíz (la raíz tiene nivel 0) | G está en el nivel 3 |
| **Altura del árbol** | Nivel máximo | 3 |

### 6.2 Árbol binario y sus recorridos

En un **árbol binario** cada nodo tiene **como máximo 2 hijos** (izquierdo y derecho).

* Un árbol binario de altura h tiene como máximo **2^(h+1) − 1** nodos.
* El nivel i tiene como máximo **2^i** nodos.

**Recorridos en profundidad** (el nombre indica cuándo se visita la **raíz**):

| Recorrido | Orden | Truco |
|---|---|---|
| **Preorden** | **Raíz** → izquierdo → derecho | La raíz va **antes** |
| **Inorden** (simétrico) | Izquierdo → **raíz** → derecho | La raíz va **en medio**. En un BST, **da los elementos ordenados**. |
| **Postorden** | Izquierdo → derecho → **raíz** | La raíz va **después** |
| **Por niveles** (en anchura) | Nivel 0, nivel 1, nivel 2… | Se implementa con una **cola** |

**Ejemplo con este árbol binario:**

```mermaid
flowchart TB
    R((50)) --> L((30))
    R --> RR((70))
    L --> LL((20))
    L --> LR((40))
    RR --> RL((60))
    RR --> RRR((80))
```

| Recorrido | Resultado |
|---|---|
| Preorden | 50, 30, 20, 40, 70, 60, 80 |
| Inorden | 20, 30, 40, 50, 60, 70, 80 ← ¡ordenado! |
| Postorden | 20, 40, 30, 60, 80, 70, 50 |
| Por niveles | 50, 30, 70, 20, 40, 60, 80 |

### 6.3 Árbol binario de búsqueda (BST) y árboles equilibrados

En un **BST**, para cada nodo: todos los del subárbol **izquierdo son menores** y todos los del **derecho son mayores**. El árbol anterior es un BST.

* Buscar, insertar y borrar: **O(log n)** si el árbol está **equilibrado**, pero **O(n)** en el peor caso (si insertas datos ya ordenados, el árbol degenera en una lista).

| Árbol | Característica | Uso |
|---|---|---|
| **AVL** | BST **autoequilibrado**: en cada nodo, la diferencia de alturas entre los subárboles (**factor de equilibrio**) es **−1, 0 o +1**. Si se rompe, se hacen **rotaciones**. | Búsquedas en memoria |
| **Rojo-negro** | BST autoequilibrado menos estricto que el AVL | `TreeMap` de Java, `std::map` de C++ |
| **Árbol B** | Árbol **multicamino** equilibrado: cada nodo tiene muchas claves e hijos. Todas las hojas están al mismo nivel. | **Índices de bases de datos** y sistemas de ficheros |
| **Árbol B+** | Como el B, pero **los datos están solo en las hojas**, que además están **enlazadas** entre sí (permite recorrer rangos) | **Índices de los SGBD** (MySQL InnoDB, Oracle, PostgreSQL), NTFS |
| **Montículo (*heap*)** | Árbol binario **completo** donde cada padre es **mayor** (máx-heap) o **menor** (mín-heap) que sus hijos. Se guarda en un array. | **Colas de prioridad**, heapsort |
| **Trie** (árbol de prefijos) | Cada nivel es un carácter | Autocompletado, diccionarios |

> [!TIP]
> **¿Por qué los SGBD usan árboles B+ y no BST?** Porque cada nodo ocupa **un bloque de disco** y tiene cientos de claves: el árbol es muy **ancho y poco profundo**, y se encuentra cualquier registro entre millones con **3 o 4 lecturas de disco**.

## 7. Grafos

Un **grafo** G = (V, A) es un conjunto de **vértices** (nodos) unidos por **aristas** (arcos).

| Tipo | Significado | Ejemplo |
|---|---|---|
| **No dirigido** | Las aristas no tienen sentido | Amistad en una red social |
| **Dirigido** (dígrafo) | Las aristas tienen sentido | Enlaces entre páginas web |
| **Ponderado** | Las aristas tienen un **peso** (coste, distancia) | Mapa de carreteras con km |
| **Conexo** | Hay un camino entre cualquier par de vértices | |
| **Acíclico** | Sin ciclos. Un **árbol** es un grafo conexo y acíclico. Un **DAG** es un grafo dirigido acíclico. | Dependencias de tareas |

**Representaciones:**

```mermaid
flowchart LR
    A((A)) --- B((B))
    A --- C((C))
    B --- C
    C --- D((D))
```

| Matriz de adyacencia | | A | B | C | D |
|---|---|---|---|---|---|
| | **A** | 0 | 1 | 1 | 0 |
| | **B** | 1 | 0 | 1 | 0 |
| | **C** | 1 | 1 | 0 | 1 |
| | **D** | 0 | 0 | 1 | 0 |

**Lista de adyacencia:** A → [B, C] · B → [A, C] · C → [A, B, D] · D → [C].

| | Matriz de adyacencia | Lista de adyacencia |
|---|---|---|
| Memoria | O(V²) | O(V + A) |
| ¿Existe la arista u–v? | **O(1)** | O(grado) |
| Mejor para | Grafos **densos** | Grafos **dispersos** (los más comunes) |

**Algoritmos clásicos sobre grafos:**

| Algoritmo | Para qué | Estructura auxiliar |
|---|---|---|
| **BFS** (recorrido en anchura) | Recorrer por niveles; camino más corto **sin pesos** | **Cola** |
| **DFS** (recorrido en profundidad) | Recorrer en profundidad, detectar ciclos, ordenación topológica | **Pila** (o recursión) |
| **Dijkstra** | Camino más corto desde un origen, con **pesos no negativos** | Cola de prioridad |
| **Bellman-Ford** | Camino más corto admitiendo **pesos negativos** | |
| **Floyd-Warshall** | Caminos más cortos entre **todos los pares** | Matriz |
| **Prim** y **Kruskal** | **Árbol de expansión mínima** (conectar todos los nodos con el mínimo coste) | |

> [!NOTE]
> Los protocolos de enrutamiento usan estos algoritmos: **OSPF** usa **Dijkstra** (estado del enlace) y **RIP** usa **Bellman-Ford** (vector de distancias). Lo verás en el Bloque IV.

## 8. Tablas hash (dispersión)

Una **tabla hash** guarda pares **clave → valor**. Una **función hash** convierte la clave en una **posición** del array.

**Ejemplo:** tabla de 10 posiciones y h(clave) = clave **mod** 10.

| Clave | h(clave) | Posición |
|---|---|---|
| 23 | 23 mod 10 | 3 |
| 47 | 47 mod 10 | 7 |
| 33 | 33 mod 10 | **3 → ¡colisión con el 23!** |

**Resolución de colisiones:**

| Técnica | Cómo funciona |
|---|---|
| **Encadenamiento (*chaining*)** | Cada posición guarda una **lista** con todos los elementos que caen en ella |
| **Direccionamiento abierto: sondeo lineal** | Se busca la **siguiente posición libre** (3 ocupada → probar 4) |
| **Sondeo cuadrático** | Se prueba h+1², h+2², h+3²… |
| **Doble hash** | Se usa una segunda función hash para calcular el salto |

* **Factor de carga** α = n.º de elementos / tamaño de la tabla. Si crece mucho (por ejemplo, > 0,75), se **redimensiona** la tabla (*rehashing*).
* Búsqueda, inserción y borrado: **O(1) de media** y **O(n) en el peor caso**.
* Ejemplos: `HashMap` en Java, `dict` en Python, objetos en JavaScript.

## 9. Algoritmos

### 9.1 Concepto y características

Un **algoritmo** es una **secuencia finita y ordenada de instrucciones** no ambiguas que resuelve un problema. Características:

* **Finito:** termina en un número finito de pasos.
* **Definido / preciso:** cada paso es inequívoco; con la misma entrada da la misma salida.
* **Entrada:** cero o más datos de entrada.
* **Salida:** al menos un resultado.
* **Efectivo:** cada paso se puede realizar con los recursos disponibles.

### 9.2 Complejidad algorítmica (notación O grande)

La **notación O** describe cómo crece el tiempo (o la memoria) de un algoritmo **en el peor caso** cuando crece el tamaño de la entrada **n**.

| Complejidad | Nombre | Ejemplo | n = 1.000 |
|---|---|---|---|
| **O(1)** | Constante | Acceso a un array por índice, hash | 1 |
| **O(log n)** | Logarítmica | **Búsqueda binaria**, árbol equilibrado | ~10 |
| **O(n)** | Lineal | **Búsqueda secuencial**, recorrer una lista | 1.000 |
| **O(n log n)** | Cuasilineal | **Mergesort, heapsort, quicksort (medio)** | ~10.000 |
| **O(n²)** | Cuadrática | **Burbuja, selección, inserción**, dos bucles anidados | 1.000.000 |
| **O(n³)** | Cúbica | Multiplicación ingenua de matrices, Floyd-Warshall | 10⁹ |
| **O(2ⁿ)** | Exponencial | Subconjuntos, fuerza bruta | Inabordable |
| **O(n!)** | Factorial | Permutaciones (viajante por fuerza bruta) | Inabordable |

```mermaid
xychart-beta
    title "Número de operaciones según n"
    x-axis "n" [1, 2, 4, 8, 16, 32]
    y-axis "Operaciones" 0 --> 1100
    line [1, 2, 4, 8, 16, 32]
    line [0, 2, 8, 24, 64, 160]
    line [1, 4, 16, 64, 256, 1024]
```

*Líneas: O(n) (abajo), O(n log n) (en medio) y O(n²) (arriba).*

> [!TIP]
> **Regla rápida:** un bucle → O(n). Dos bucles anidados → O(n²). Partir el problema por la mitad en cada paso → O(log n). Partir por la mitad y recorrer cada parte → O(n log n).

**Otras notaciones:** **Ω (omega)** para la cota inferior (mejor caso) y **Θ (theta)** para la cota ajustada.

### 9.3 Tipos (estrategias) de algoritmos

| Estrategia | Idea | Ejemplos |
|---|---|---|
| **Fuerza bruta** | Probar todas las posibilidades | Buscar una contraseña probando todas |
| **Iterativo** | Repetir con bucles | Recorrer un array |
| **Recursivo** | La función **se llama a sí misma** con un problema más pequeño, hasta un **caso base** | Factorial, Fibonacci, recorridos de árboles |
| **Divide y vencerás** | Dividir en subproblemas, resolverlos y **combinar** | **Mergesort, quicksort, búsqueda binaria** |
| **Voraz (*greedy*)** | Elegir en cada paso **la mejor opción local**, sin volver atrás | Dijkstra, Prim, Kruskal, dar el cambio con monedas |
| **Programación dinámica** | Guardar los resultados de los subproblemas para **no recalcularlos** (*memoización*) | Fibonacci eficiente, mochila, Floyd-Warshall |
| **Vuelta atrás (*backtracking*)** | Construir la solución paso a paso y **retroceder** si no lleva a una solución | N reinas, sudoku, laberintos |
| **Ramificación y poda** | Como *backtracking*, descartando ramas que no pueden mejorar la mejor solución | Optimización |
| **Probabilísticos / heurísticos** | Usan el azar o reglas aproximadas | Monte Carlo, algoritmos genéticos |

## 10. Algoritmos de ordenación

### 10.1 Comparativa

| Algoritmo | Mejor caso | Caso medio | Peor caso | Memoria extra | **Estable** | Idea |
|---|---|---|---|---|---|---|
| **Burbuja** | O(n)* | O(n²) | O(n²) | O(1) | **Sí** | Intercambiar pares adyacentes desordenados; el mayor «sube» al final |
| **Selección** | O(n²) | O(n²) | O(n²) | O(1) | No | Buscar el mínimo y ponerlo al principio |
| **Inserción** | **O(n)** | O(n²) | O(n²) | O(1) | **Sí** | Insertar cada elemento en su sitio entre los ya ordenados (como las cartas). **Muy buena con datos casi ordenados.** |
| **Shell** | O(n log n) | ~O(n^1,3) | O(n²) | O(1) | No | Inserción con saltos decrecientes |
| **Mergesort** (mezcla) | O(n log n) | O(n log n) | **O(n log n)** | **O(n)** | **Sí** | Divide y vencerás: dividir, ordenar las mitades y **mezclar** |
| **Quicksort** (rápida) | O(n log n) | **O(n log n)** | **O(n²)** | O(log n) | No | Elegir un **pivote** y **particionar**: menores a un lado y mayores al otro |
| **Heapsort** (montículo) | O(n log n) | O(n log n) | O(n log n) | O(1) | No | Construir un montículo y extraer el máximo |
| **Counting / Radix** | O(n + k) | O(n + k) | O(n + k) | O(n + k) | Sí | No compara: cuenta o reparte por dígitos (solo para enteros en rangos acotados) |

*\*La burbuja es O(n) en el mejor caso si se detiene cuando no hay intercambios.*

* **Estable:** mantiene el orden relativo de los elementos con la misma clave. Ejemplo: si ordenas empleados por departamento con un algoritmo estable, los del mismo departamento conservan su orden previo (por ejemplo, alfabético).
* **In situ (*in-place*):** no necesita memoria extra significativa.

> [!IMPORTANT]
> **Lo más preguntado:**
> * El **quicksort** es el más rápido **en la práctica**, pero su **peor caso es O(n²)** (con un mal pivote sobre datos ya ordenados).
> * El **mergesort** es **O(n log n) siempre** y **estable**, pero necesita **memoria extra O(n)**.
> * El **límite teórico** de cualquier ordenación **por comparación** es **O(n log n)**.

### 10.2 Ejemplo: burbuja paso a paso

Ordenar [5, 1, 4, 2, 8]:

| Pasada | Comparaciones e intercambios | Resultado |
|---|---|---|
| 1 | (5,1)↔ (5,4)↔ (5,2)↔ (5,8) | [1, 4, 2, 5, **8**] |
| 2 | (1,4) (4,2)↔ (4,5) | [1, 2, 4, **5, 8**] |
| 3 | (1,2) (2,4) → sin intercambios | [**1, 2, 4, 5, 8**] → termina |

### 10.3 Ejemplo: quicksort

```mermaid
flowchart TB
    A["[7, 2, 9, 4, 3, 8]<br/>pivote = 7"] --> B["Menores: [2, 4, 3]"]
    A --> P((7))
    A --> C["Mayores: [9, 8]"]
    B --> B1["pivote 2 → [] 2 [4, 3]"] --> B2["[3, 4]"]
    C --> C1["pivote 9 → [8] 9 []"]
    B2 --> R["Resultado: [2, 3, 4, 7, 8, 9]"]
    C1 --> R
```

### 10.4 Ejemplo: mergesort

```mermaid
flowchart TB
    A["[38, 27, 43, 3]"] --> B["[38, 27]"]
    A --> C["[43, 3]"]
    B --> B1["[38]"]
    B --> B2["[27]"]
    C --> C1["[43]"]
    C --> C2["[3]"]
    B1 --> M1["mezclar → [27, 38]"]
    B2 --> M1
    C1 --> M2["mezclar → [3, 43]"]
    C2 --> M2
    M1 --> F["mezclar → [3, 27, 38, 43]"]
    M2 --> F
```

## 11. Algoritmos de búsqueda

| Búsqueda | Requisito | Complejidad | Idea |
|---|---|---|---|
| **Secuencial (lineal)** | Ninguno | **O(n)** | Recorrer uno a uno |
| **Binaria (dicotómica)** | **Datos ordenados** y acceso directo | **O(log n)** | Comparar con el elemento central y descartar la mitad |
| **Hash** | Tabla hash | **O(1)** de media | Calcular la posición |
| **En árbol de búsqueda** | BST equilibrado | O(log n) | Bajar a izquierda o derecha |
| **Interpolación** | Ordenados y uniformemente distribuidos | O(log log n) de media | Estimar la posición (como buscar en una guía telefónica) |

**Ejemplo de búsqueda binaria.** Buscar **40** en [3, 8, 12, 19, 25, 31, 40, 47, 52] (índices 0 a 8):

| Paso | Rango | Centro | Valor central | Decisión |
|---|---|---|---|---|
| 1 | 0–8 | 4 | 25 | 40 > 25 → mitad derecha |
| 2 | 5–8 | 6 | **40** | **¡Encontrado!** |

Solo **2 comparaciones**, frente a las 7 de la búsqueda secuencial.

> [!TIP]
> **¿Cuántas comparaciones necesita como máximo la búsqueda binaria?** ⌈log₂(n + 1)⌉. Para **1.000** elementos, **10**; para **1.000.000**, **20**; para **1.000 millones**, **30**.

## 12. Organización de ficheros

### 12.1 Conceptos

* **Registro lógico:** la unidad de información para el programa (los datos de un empleado).
* **Registro físico (bloque):** la unidad de transferencia entre el disco y la memoria.
* **Factor de bloqueo:** número de registros lógicos que caben en un registro físico. Ejemplo: bloques de 4.096 bytes y registros de 200 bytes → factor de bloqueo = ⌊4.096 / 200⌋ = **20**.
* **Campo clave:** el que identifica de forma única cada registro.

### 12.2 Tipos de organización

| Organización | Cómo se colocan los registros | Acceso | Ventajas | Inconvenientes |
|---|---|---|---|---|
| **Secuencial** | Uno tras otro, en el orden de escritura (o por clave) | **Secuencial**: para leer el n-ésimo hay que leer los anteriores | Sencilla, aprovecha el espacio, ideal para procesos por lotes | Lenta para consultas individuales; insertar en medio obliga a reescribir |
| **Directa / aleatoria (relativa)** | La posición se calcula a partir de la clave (número de registro o **función hash**) | **Directo** | Acceso muy rápido a un registro | Colisiones, huecos, no permite recorrer en orden de clave |
| **Secuencial indexada** (ISAM) | Zona de datos **ordenada** + **índice** (clave → dirección) + zona de **desbordamiento** | **Secuencial y directo** | Combina lo mejor de ambos | Reorganizaciones periódicas, espacio del índice |
| **Indexada** | Uno o varios **índices** (normalmente árboles B+) sobre los datos | Directo por cualquier índice | Flexible: varios índices, sin reorganizar | Mantener los índices cuesta en las escrituras |

**Tipos de ficheros por su uso:** **maestros** (información permanente: el fichero de empleados), **de movimientos** (cambios que actualizan el maestro: altas, bajas y modificaciones del día), **históricos** (datos pasados), **de trabajo** o temporales, **de índices** y **de copia de seguridad**.

## 13. Formatos de información y ficheros

### 13.1 Documentos ofimáticos

| Formato | Extensiones | Estándar | Notas |
|---|---|---|---|
| **ODF** (*OpenDocument Format*) | .odt (texto), .ods (hoja de cálculo), .odp (presentación), .odg | **ISO/IEC 26300** | Formato abierto (LibreOffice). **Incluido en el catálogo de estándares de la NTI.** |
| **OOXML** (*Office Open XML*) | .docx, .xlsx, .pptx | **ISO/IEC 29500** | Microsoft Office. Es un ZIP con XML dentro. |
| **PDF** | .pdf | **ISO 32000** | Documentos con apariencia fija |
| **PDF/A** | .pdf | **ISO 19005** | **Archivo a largo plazo**: incrusta las fuentes y prohíbe el contenido dinámico, el cifrado y las referencias externas. **El formato preferente para conservar documentos electrónicos en la Administración.** |
| RTF | .rtf | Microsoft | Texto enriquecido, intercambio |
| TXT | .txt | — | Texto plano (atención a la codificación: UTF-8) |
| **CSV** | .csv | RFC 4180 | Datos tabulares en texto separados por comas (o punto y coma) |

### 13.2 Imágenes

**Mapa de bits (*raster*)** frente a **vectorial**:

| | Mapa de bits | Vectorial |
|---|---|---|
| Qué guarda | Una cuadrícula de **píxeles** | **Formas geométricas** (líneas, curvas, polígonos) |
| Al ampliar | **Se pixela** | **No pierde calidad** |
| Ideal para | Fotografías | Logotipos, iconos, planos, diagramas |
| Formatos | BMP, GIF, PNG, JPEG, TIFF, WebP, AVIF | **SVG**, EPS, AI, PDF, DXF |

| Formato | Compresión | Colores | Transparencia | Animación | Uso |
|---|---|---|---|---|---|
| **BMP** | Sin compresión | Hasta 24/32 bits | — | No | Windows, obsoleto |
| **GIF** | **Sin pérdida (LZW)** | **256 colores (8 bits)** | Sí (1 color) | **Sí** | Animaciones sencillas |
| **PNG** | **Sin pérdida** (*Deflate*) | Hasta 48 bits | **Sí (canal alfa)** | APNG | Gráficos, capturas de pantalla, logos |
| **JPEG** | **Con pérdida** (DCT) | 24 bits | No | No | **Fotografías** |
| **TIFF** | Sin pérdida (o con) | Alta | Sí | Multipágina | Digitalización, imprenta |
| **WebP** | Con o sin pérdida | 24 bits | Sí | Sí | Web (más ligero que JPEG y PNG) |
| **AVIF** | Con o sin pérdida (basado en AV1) | Alta, HDR | Sí | Sí | Web moderna |
| **SVG** | — (**vectorial**, XML) | — | Sí | Sí (con CSS/SMIL) | Iconos, diagramas, web |

### 13.3 Audio y vídeo

**Audio:**

| Formato | Compresión | Notas |
|---|---|---|
| **WAV** | Sin compresión (PCM) | Calidad CD: 44,1 kHz, 16 bits, estéreo ≈ 1.411 kbit/s |
| **FLAC** | **Sin pérdida** | Calidad CD con ~50–60 % del tamaño |
| **MP3** | **Con pérdida** (modelo psicoacústico) | El más extendido |
| **AAC** | Con pérdida | Mejor que MP3 a igual tasa; Apple, YouTube |
| **Ogg Vorbis** / **Opus** | Con pérdida | Libres; Opus es ideal para voz y tiempo real |

**Vídeo:** hay que distinguir el **contenedor** (el fichero que agrupa vídeo, audio y subtítulos) del **códec** (el algoritmo de compresión).

| Contenedores | Códecs de vídeo |
|---|---|
| **MP4**, **MKV** (Matroska), **WebM**, AVI, MOV | **H.264/AVC**, **H.265/HEVC**, VP8, **VP9**, **AV1** |

### 13.4 Compresión

| | **Sin pérdida** (*lossless*) | **Con pérdida** (*lossy*) |
|---|---|---|
| ¿Se recupera el original exacto? | **Sí** | No (se descarta información poco perceptible) |
| Ratio de compresión | Menor | **Mucho mayor** |
| Algoritmos | **Huffman**, **RLE**, **LZ77/LZ78/LZW**, Deflate | **DCT** (JPEG), modelos psicoacústicos (MP3) |
| Formatos | **ZIP**, gzip, 7z, RAR, PNG, GIF, FLAC | JPEG, MP3, AAC, H.264 |
| Uso | **Texto, programas, bases de datos** (no puede perderse nada) | Multimedia |

**Ejemplo de RLE (*Run-Length Encoding*):** «AAAAABBBCCCCCCCC» → «5A3B8C». Funciona bien con muchas repeticiones.

**Ejemplo de Huffman:** asigna **códigos más cortos** a los símbolos **más frecuentes**. En un texto en español, la «e» y la «a» tendrían códigos de pocos bits y la «w», de muchos.

**Archivadores y compresores:**

* **tar:** **agrupa** ficheros en uno solo, pero **no comprime**. Por eso se combina con gzip (`.tar.gz`, `.tgz`), bzip2 (`.tar.bz2`) o xz (`.tar.xz`).
* **ZIP:** agrupa y comprime cada fichero (normalmente con Deflate).
* **7z:** alta compresión (LZMA/LZMA2).

### 13.5 Formatos de intercambio de datos

| Formato | Ejemplo | Notas |
|---|---|---|
| **XML** | `<persona><nombre>Ana</nombre></persona>` | Etiquetas; validación con **DTD** o **XSD**. Facturae, firma XAdES. |
| **JSON** | `{"nombre": "Ana", "edad": 30}` | Ligero; el estándar de las **API REST** |
| **YAML** | `nombre: Ana` | Legible por personas; ficheros de configuración (Kubernetes, Docker Compose) |
| **CSV** | `Ana;30` | Tablas |

## 14. Resumen para repasar

* **TAD:** qué hace, no cómo. Estáticas (array, O(1) por índice) frente a dinámicas (listas, punteros).
* **Pila = LIFO** (llamadas, deshacer, postfija). **Cola = FIFO** (impresión, BFS). **Cola de prioridad = montículo.**
* Recorridos: **pre** (raíz primero), **in** (raíz en medio; ordena un BST), **post** (raíz al final), por niveles (cola).
* **AVL:** factor de equilibrio −1, 0, +1. **Árbol B+:** índices de los SGBD.
* **Grafos:** matriz (densos) o lista de adyacencia (dispersos). **BFS = cola; DFS = pila.** Dijkstra (pesos ≥ 0).
* **Hash:** O(1) medio; colisiones por encadenamiento o direccionamiento abierto.
* **Ordenación:** burbuja, selección e inserción O(n²); **mergesort** O(n log n) siempre, estable, memoria O(n); **quicksort** O(n log n) medio y **O(n²) peor**; heapsort O(n log n) in situ.
* **Búsqueda binaria O(log n)**, requiere datos **ordenados**.
* **Ficheros:** secuencial, directa (hash), secuencial indexada, indexada. Factor de bloqueo = bloque / registro.
* **Formatos:** ODF (ISO 26300), OOXML (ISO 29500), **PDF/A (ISO 19005) para archivo**. GIF 256 colores; **PNG sin pérdida con alfa**; **JPEG con pérdida**; **SVG vectorial**. **tar no comprime.**

## 🧪 Test de autoevaluación

**1.** ¿Qué estructura de datos sigue la política LIFO?
- a) Cola
- b) Pila
- c) Lista doblemente enlazada
- d) Tabla hash

<details><summary>Solución</summary>

**Correcta: b)** La pila es LIFO (último en entrar, primero en salir). La cola es FIFO.

</details>

**2.** ¿Qué estructura auxiliar utiliza el recorrido en anchura (BFS) de un grafo?
- a) Una pila
- b) Una cola
- c) Un montículo
- d) Una tabla hash

<details><summary>Solución</summary>

**Correcta: b)** El recorrido en anchura usa una cola. El recorrido en profundidad (DFS) usa una pila o la recursión.

</details>

**3.** ¿Qué recorrido de un árbol binario de búsqueda devuelve los elementos ordenados de menor a mayor?
- a) Preorden
- b) Inorden
- c) Postorden
- d) Por niveles

<details><summary>Solución</summary>

**Correcta: b)** El recorrido inorden (izquierdo, raíz, derecho) visita los nodos de un BST en orden ascendente.

</details>

**4.** Dado el árbol con raíz 50, hijos 30 (izquierdo) y 70 (derecho), y nietos 20 y 40 (hijos de 30), ¿cuál es su recorrido en postorden?
- a) 50, 30, 20, 40, 70
- b) 20, 30, 40, 50, 70
- c) 20, 40, 30, 70, 50
- d) 50, 30, 70, 20, 40

<details><summary>Solución</summary>

**Correcta: c)** Postorden: subárbol izquierdo (20, 40, 30), subárbol derecho (70) y por último la raíz (50).

</details>

**5.** En un árbol AVL, ¿qué valores puede tomar el factor de equilibrio de un nodo?
- a) Solo 0
- b) −1, 0 o 1
- c) −2, −1, 0, 1 o 2
- d) Cualquier valor entero

<details><summary>Solución</summary>

**Correcta: b)** En un AVL la diferencia de alturas entre los subárboles de cualquier nodo es −1, 0 o +1. Si se rompe, se reequilibra con rotaciones.

</details>

**6.** ¿Qué estructura utilizan habitualmente los SGBD relacionales para implementar los índices?
- a) Listas enlazadas
- b) Árboles B+
- c) Pilas
- d) Grafos dirigidos

<details><summary>Solución</summary>

**Correcta: b)** Los árboles B+ son anchos y poco profundos, minimizan las lecturas de disco y permiten recorrer rangos porque sus hojas están enlazadas.

</details>

**7.** ¿Cuál es la complejidad en el peor caso del algoritmo quicksort?
- a) O(n)
- b) O(n log n)
- c) O(n²)
- d) O(2ⁿ)

<details><summary>Solución</summary>

**Correcta: c)** Quicksort es O(n log n) en el caso medio, pero O(n²) en el peor caso (por ejemplo, con un pivote mal elegido sobre datos ya ordenados).

</details>

**8.** ¿Cuál de los siguientes algoritmos de ordenación tiene complejidad O(n log n) en el peor caso y además es estable?
- a) Quicksort
- b) Heapsort
- c) Mergesort
- d) Selección

<details><summary>Solución</summary>

**Correcta: c)** Mergesort es O(n log n) en todos los casos y estable, aunque necesita memoria extra O(n). Heapsort también es O(n log n) en el peor caso, pero no es estable.

</details>

**9.** ¿Qué requisito es imprescindible para aplicar la búsqueda binaria?
- a) Que los datos estén en una lista enlazada
- b) Que los datos estén ordenados
- c) Que no haya elementos repetidos
- d) Que el número de elementos sea potencia de 2

<details><summary>Solución</summary>

**Correcta: b)** La búsqueda binaria necesita los datos ordenados y, para ser eficiente, acceso directo a cualquier posición.

</details>

**10.** ¿Cuántas comparaciones necesita como máximo una búsqueda binaria en un vector ordenado de 1.000 elementos?
- a) 10
- b) 100
- c) 500
- d) 1.000

<details><summary>Solución</summary>

**Correcta: a)** ⌈log₂(1.001)⌉ = 10, porque 2¹⁰ = 1.024.

</details>

**11.** En una tabla hash, ¿cómo se llama la técnica de resolución de colisiones que guarda en cada posición una lista con los elementos que caen en ella?
- a) Sondeo lineal
- b) Encadenamiento
- c) Doble hash
- d) Sondeo cuadrático

<details><summary>Solución</summary>

**Correcta: b)** Es el encadenamiento (chaining). Las demás opciones son técnicas de direccionamiento abierto.

</details>

**12.** ¿Qué estrategia algorítmica elige en cada paso la mejor opción local sin reconsiderar las decisiones anteriores?
- a) Programación dinámica
- b) Vuelta atrás (backtracking)
- c) Voraz (greedy)
- d) Divide y vencerás

<details><summary>Solución</summary>

**Correcta: c)** Los algoritmos voraces toman la decisión localmente óptima en cada paso. Dijkstra, Prim y Kruskal son ejemplos.

</details>

**13.** ¿Cuál es el resultado de evaluar la expresión postfija «5 3 2 × +»?
- a) 11
- b) 16
- c) 13
- d) 25

<details><summary>Solución</summary>

**Correcta: a)** Apilamos 5, 3 y 2. Con «×»: 3 × 2 = 6 → pila [5, 6]. Con «+»: 5 + 6 = **11**.

</details>

**14.** Un fichero tiene bloques de 2.048 bytes y registros lógicos de 150 bytes. ¿Cuál es su factor de bloqueo?
- a) 12
- b) 13
- c) 14
- d) 15

<details><summary>Solución</summary>

**Correcta: b)** ⌊2.048 / 150⌋ = ⌊13,65⌋ = **13** registros por bloque.

</details>

**15.** ¿Qué organización de ficheros permite tanto el acceso secuencial como el acceso directo mediante un índice y una zona de desbordamiento?
- a) Secuencial
- b) Directa
- c) Secuencial indexada
- d) Relativa

<details><summary>Solución</summary>

**Correcta: c)** La organización secuencial indexada (ISAM) combina una zona de datos ordenada, un índice y una zona de desbordamiento.

</details>

**16.** ¿Qué norma ISO corresponde al formato PDF/A para el archivo a largo plazo?
- a) ISO 26300
- b) ISO 29500
- c) ISO 32000
- d) ISO 19005

<details><summary>Solución</summary>

**Correcta: d)** PDF/A es ISO 19005. ISO 26300 es ODF, ISO 29500 es OOXML e ISO 32000 es PDF.

</details>

**17.** ¿Qué formato de imagen comprime sin pérdida y admite transparencia mediante canal alfa?
- a) JPEG
- b) GIF
- c) PNG
- d) BMP

<details><summary>Solución</summary>

**Correcta: c)** PNG comprime sin pérdida y tiene canal alfa. JPEG es con pérdida y sin transparencia; GIF solo admite transparencia de un color y 256 colores.

</details>

**18.** ¿Cuál de las siguientes afirmaciones sobre tar es correcta?
- a) Comprime los ficheros con el algoritmo LZW
- b) Agrupa varios ficheros en uno, pero no los comprime por sí mismo
- c) Es un formato de compresión con pérdida
- d) Solo funciona en Windows

<details><summary>Solución</summary>

**Correcta: b)** tar solo agrupa (archiva). Para comprimir se combina con gzip, bzip2 o xz (.tar.gz, .tar.bz2, .tar.xz).

</details>
