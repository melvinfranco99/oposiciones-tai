# Tema 1. Informática básica y arquitectura de ordenadores

> **Programa oficial (resumen):** Informática básica. Representación y comunicación de la información. Elementos constitutivos de un sistema de información. Características y funciones. Arquitectura de ordenadores. Componentes internos de los equipos microinformáticos.

## Mapa del tema

```mermaid
mindmap
  root((Informática básica))
    Información
      Bit y byte
      Unidades SI e IEC
      Sistemas de numeración
      Enteros con signo
      Coma flotante IEEE 754
      Códigos de caracteres
    Lógica digital
      Puertas lógicas
      Álgebra de Boole
    Sistema de información
      Elementos
      Comunicación
    Arquitectura
      Von Neumann y Harvard
      CPU
      Ciclo de instrucción
      RISC y CISC
      Rendimiento
    Componentes
      Memorias
      Caché
      Placa base
      Buses
      BIOS y UEFI
```

## 1. La información y su medida

### 1.1 El bit y el byte

Un ordenador solo entiende dos estados: **hay corriente / no hay corriente**, que representamos como **1 y 0**. Cada uno de esos dígitos es un **bit** (*binary digit*), la unidad mínima de información.

| Unidad | Equivale a | Ejemplo |
|---|---|---|
| **Bit** (b) | 0 o 1 | Un interruptor |
| **Nibble** (cuarteto) | 4 bits | Un dígito hexadecimal |
| **Byte** (B), octeto | **8 bits** | Un carácter ASCII |
| **Palabra** (*word*) | El número de bits que la CPU procesa de una vez | 32 o 64 bits en los procesadores actuales |

Con **n bits** se pueden representar **2ⁿ** combinaciones distintas:

| Bits | Combinaciones | Uso típico |
|---|---|---|
| 1 | 2 | Sí / No |
| 4 | 16 | Un dígito hexadecimal |
| 8 | 256 | Un byte, un color de 8 bits |
| 16 | 65.536 | Puertos TCP/UDP |
| 24 | 16.777.216 | Color RGB «color verdadero» (8 + 8 + 8) |
| 32 | 4.294.967.296 | Direcciones IPv4 |
| 64 | ≈ 1,8 × 10¹⁹ | Direcciones de memoria de 64 bits |
| 128 | ≈ 3,4 × 10³⁸ | Direcciones IPv6 |

### 1.2 Múltiplos: decimales (SI) frente a binarios (IEC)

Aquí hay una trampa de examen. Hay **dos sistemas** de prefijos:

| Sistema decimal (SI) | Valor | Sistema binario (IEC) | Valor |
|---|---|---|---|
| kilobyte (**kB**) | 10³ = 1.000 bytes | kibibyte (**KiB**) | 2¹⁰ = **1.024** bytes |
| megabyte (**MB**) | 10⁶ | mebibyte (**MiB**) | 2²⁰ = 1.048.576 |
| gigabyte (**GB**) | 10⁹ | gibibyte (**GiB**) | 2³⁰ |
| terabyte (**TB**) | 10¹² | tebibyte (**TiB**) | 2⁴⁰ |
| petabyte (**PB**) | 10¹⁵ | pebibyte (**PiB**) | 2⁵⁰ |
| exabyte (**EB**) | 10¹⁸ | exbibyte (**EiB**) | 2⁶⁰ |
| zettabyte (**ZB**) | 10²¹ | zebibyte (**ZiB**) | 2⁷⁰ |
| yottabyte (**YB**) | 10²⁴ | yobibyte (**YiB**) | 2⁸⁰ |

> [!TIP]
> **«Kilo, Mega, Giga, Tera, Peta, Exa, Zetta, Yotta»** → **«Ki Me Gi Te Pe Ex Ze Yo»**. Desde 2022 existen además el **ronna** (10²⁷) y el **quetta** (10³⁰).

**Ejemplo: ¿por qué mi disco de «1 TB» muestra 931 GB?** El fabricante usa el SI: 1 TB = 10¹² bytes. Windows divide entre 2³⁰ y lo llama «GB» (aunque son GiB): 10¹² / 1.073.741.824 ≈ **931,3 GiB**.

**Ejemplo: velocidad de descarga.** Las velocidades de red se dan en **bits por segundo**. Una fibra de **600 Mbps** descarga como máximo 600 / 8 = **75 MB/s**.

> [!WARNING]
> **b minúscula = bit; B mayúscula = byte.** 100 Mb/s (megabits) ≠ 100 MB/s (megabytes).

## 2. Sistemas de numeración

Todos los sistemas que usamos son **posicionales**: cada cifra vale su valor multiplicado por la **base elevada a su posición** (la posición 0 es la de la derecha).

| Sistema | Base | Dígitos | Ejemplo |
|---|---|---|---|
| **Binario** | 2 | 0, 1 | 1011₂ |
| **Octal** | 8 | 0 – 7 | 17₈ |
| **Decimal** | 10 | 0 – 9 | 245₁₀ |
| **Hexadecimal** | 16 | 0 – 9, A(10), B(11), C(12), D(13), E(14), F(15) | 2F₁₆ |

### 2.1 De cualquier base a decimal: suma de pesos

**Ejemplo 1.** 101101₂ → decimal

| Posición | 5 | 4 | 3 | 2 | 1 | 0 |
|---|---|---|---|---|---|---|
| Peso (2ⁿ) | 32 | 16 | 8 | 4 | 2 | 1 |
| Bit | 1 | 0 | 1 | 1 | 0 | 1 |
| Valor | 32 | 0 | 8 | 4 | 0 | 1 |

32 + 8 + 4 + 1 = **45₁₀**

**Ejemplo 2.** 2F₁₆ → decimal: 2 × 16 + 15 × 1 = **47₁₀**

**Ejemplo 3.** 375₈ → decimal: 3 × 64 + 7 × 8 + 5 × 1 = 192 + 56 + 5 = **253₁₀**

### 2.2 De decimal a otra base: divisiones sucesivas

Se divide entre la base y se leen los **restos de abajo arriba**.

**Ejemplo.** 156₁₀ → binario

| División | Cociente | Resto |
|---|---|---|
| 156 ÷ 2 | 78 | **0** |
| 78 ÷ 2 | 39 | **0** |
| 39 ÷ 2 | 19 | **1** |
| 19 ÷ 2 | 9 | **1** |
| 9 ÷ 2 | 4 | **1** |
| 4 ÷ 2 | 2 | **0** |
| 2 ÷ 2 | 1 | **0** |
| 1 ÷ 2 | 0 | **1** |

Leyendo de abajo arriba: **10011100₂**. Comprobación: 128 + 16 + 8 + 4 = 156 ✔️

**Método rápido de restar potencias:** 156 = 128 + 28 = 128 + 16 + 12 = 128 + 16 + 8 + 4 → bits 7, 4, 3 y 2 a 1 → 10011100.

### 2.3 El atajo: binario ↔ octal ↔ hexadecimal

Cada dígito **hexadecimal** son **4 bits**, y cada dígito **octal** son **3 bits**. Se agrupa **desde la derecha**.

| Hex | Binario | Hex | Binario |
|---|---|---|---|
| 0 | 0000 | 8 | 1000 |
| 1 | 0001 | 9 | 1001 |
| 2 | 0010 | A | 1010 |
| 3 | 0011 | B | 1011 |
| 4 | 0100 | C | 1100 |
| 5 | 0101 | D | 1101 |
| 6 | 0110 | E | 1110 |
| 7 | 0111 | F | 1111 |

**Ejemplo.** 10011100₂:

* Hexadecimal: **1001 1100** → **9C₁₆**
* Octal: **010 011 100** → **234₈**

**Ejemplo inverso.** 3A7₁₆ → 0011 1010 0111 → **1110100111₂**

> [!TIP]
> **Para pasar de octal a hexadecimal, pasa por binario.** 754₈ → 111 101 100 → 1 1110 1100 → **1EC₁₆**.

### 2.4 Aritmética binaria

**Suma:** 0+0=0, 0+1=1, 1+0=1, 1+1=**10** (0 y me llevo 1), 1+1+1=**11**.

```
   1 1 1         ← acarreos
   0 1 0 1 1     (11)
 + 0 0 1 1 1     ( 7)
 -----------
   1 0 0 1 0     (18)
```

**Desplazamientos:** desplazar a la izquierda **n posiciones** equivale a **multiplicar por 2ⁿ**; a la derecha, a **dividir entre 2ⁿ** (división entera). Ejemplo: 0101₂ (5) << 1 = 1010₂ (10).

## 3. Representación de números enteros con signo

| Método | Cómo se representa −5 en 8 bits | Rango con 8 bits | Problema |
|---|---|---|---|
| **Signo y magnitud** | 1 0000101 | −127 a +127 | Dos ceros (+0 y −0) |
| **Complemento a 1 (Ca1)** | Invertir todos los bits: 11111010 | −127 a +127 | Dos ceros |
| **Complemento a 2 (Ca2)** | Ca1 + 1: **11111011** | **−128 a +127** | Ninguno: es el que usan los ordenadores |
| **Exceso a 2ⁿ⁻¹** (sesgado) | −5 + 128 = 123 → 01111011 | −128 a +127 | Se usa en el exponente de la coma flotante |

**Rango en complemento a 2 con n bits:** de **−2ⁿ⁻¹** a **2ⁿ⁻¹ − 1**.

| n | Rango |
|---|---|
| 8 | −128 a 127 |
| 16 | −32.768 a 32.767 |
| 32 | −2.147.483.648 a 2.147.483.647 |

**Ejemplo paso a paso: −37 en Ca2 con 8 bits**

1. +37 en binario: **00100101**
2. Invertimos (Ca1): **11011010**
3. Sumamos 1: **11011011** → −37 = **DB₁₆**

**Truco rápido:** copia los bits desde la derecha **hasta el primer 1 incluido** y después invierte el resto. 00100101 → copio «1» → invierto el resto «1101101» → 11011011 ✔️

**¿Qué número es 11110110 en Ca2?** Empieza por 1, así que es negativo. Hacemos el Ca2: 00001010 = 10 → es **−10**.

> [!NOTE]
> El **desbordamiento (overflow)** ocurre cuando el resultado no cabe en los bits disponibles. En Ca2 se detecta cuando al sumar dos números del **mismo signo** el resultado tiene **signo distinto**. Ejemplo con 8 bits: 100 + 50 = 150 > 127 → overflow.

## 4. Números reales: coma flotante IEEE 754

Los números reales se guardan en **notación científica binaria**: **(−1)^S × 1,M × 2^(E − sesgo)**.

| Formato | Bits totales | Signo | Exponente | Mantisa | Sesgo | Precisión aprox. |
|---|---|---|---|---|---|---|
| **Simple precisión** (*float*) | **32** | 1 | **8** | **23** | **127** | ~7 dígitos decimales |
| **Doble precisión** (*double*) | **64** | 1 | **11** | **52** | **1023** | ~15-16 dígitos decimales |
| Media precisión (*half*, usada en IA) | 16 | 1 | 5 | 10 | 15 | ~3 dígitos |

**Ejemplo completo: −6,75 en simple precisión**

1. **Signo:** negativo → **S = 1**.
2. **Parte entera:** 6 = 110₂. **Parte fraccionaria:** 0,75 → 0,75 × 2 = **1**,5 → 0,5 × 2 = **1**,0 → 0,11₂. Por tanto, 6,75 = **110,11₂**.
3. **Normalizar:** 110,11 = **1,1011 × 2²**.
4. **Exponente:** 2 + 127 = 129 = **10000001**.
5. **Mantisa** (sin el 1 implícito): **1011**0000000000000000000.
6. Resultado: **1 10000001 10110000000000000000000** → agrupando en hexadecimal: 1100 0000 1101 1000 0000… = **C0D80000₁₆**.

**Valores especiales:**

| Exponente | Mantisa | Significado |
|---|---|---|
| Todo 0 | 0 | **±0** |
| Todo 0 | ≠ 0 | Números **desnormalizados** (muy pequeños) |
| Todo 1 | 0 | **±Infinito** |
| Todo 1 | ≠ 0 | **NaN** (*Not a Number*, por ejemplo 0/0) |

> [!WARNING]
> **0,1 no se puede representar exactamente en binario**, igual que 1/3 no se puede representar exactamente en decimal. Por eso en muchos lenguajes `0.1 + 0.2 == 0.3` es **falso**. Para dinero se usan tipos decimales exactos (`DECIMAL` en SQL, `BigDecimal` en Java).

## 5. Representación de caracteres

| Código | Bits | Caracteres | Notas |
|---|---|---|---|
| **ASCII** | **7** | **128** | Inglés básico. 'A' = 65 (41h), 'a' = 97 (61h), '0' = 48 (30h), espacio = 32 (20h) |
| **ASCII extendido** (ISO-8859-1 o Latin-1, Windows-1252) | 8 | 256 | Añade ñ, á, ç… Hay muchas variantes incompatibles. |
| **EBCDIC** | 8 | 256 | Grandes sistemas (*mainframes*) de IBM |
| **Unicode** | — | Más de 150.000 caracteres (espacio para 1.114.112 puntos de código) | Un número único (**punto de código**, U+XXXX) para cada carácter de todas las escrituras, incluidos los emojis |
| **UTF-8** | **8 a 32** (1 a 4 bytes) | Todo Unicode | **Compatible con ASCII**. Es la codificación dominante en la web. |
| **UTF-16** | 16 o 32 (2 o 4 bytes) | Todo Unicode | Usada internamente por Java, JavaScript y Windows |
| **UTF-32** | 32 (4 bytes fijos) | Todo Unicode | Ancho fijo, ocupa más |

**Ejemplo: ¿cuántos bytes ocupa «Año» en UTF-8?** «A» (1 byte, ASCII) + «ñ» (U+00F1: 2 bytes) + «o» (1 byte) = **4 bytes**.

> [!TIP]
> **Diferencia entre mayúscula y minúscula en ASCII:** 32 (el bit 5). 'A' = 0100 0001, 'a' = 0110 0001.

**Otros códigos:**

* **BCD** (*Binary Coded Decimal*): cada dígito decimal se codifica con 4 bits. 59 → **0101 1001**. Se usa en relojes y calculadoras.
* **Código Gray:** dos valores consecutivos solo difieren en **un bit**. Se usa en codificadores de posición.
* **Códigos de detección y corrección de errores:** **bit de paridad** (detecta un número impar de errores), **CRC** (detección en redes y discos), **código Hamming** (**corrige** errores de 1 bit; lo usa la memoria **ECC**).

**Ejemplo de paridad par:** el dato 1011001 tiene cuatro unos. Con paridad **par**, el bit de paridad es **0** (para que el total de unos siga siendo par).

## 6. Lógica digital y álgebra de Boole

Los circuitos del ordenador se construyen con **puertas lógicas**:

| Puerta | Expresión | Salida 1 cuando… | A=0,B=0 | A=0,B=1 | A=1,B=0 | A=1,B=1 |
|---|---|---|---|---|---|---|
| **AND** (Y) | A · B | **Ambas** entradas son 1 | 0 | 0 | 0 | 1 |
| **OR** (O) | A + B | **Alguna** entrada es 1 | 0 | 1 | 1 | 1 |
| **NOT** (NO) | Ā | La entrada es 0 | — | — | — | — |
| **NAND** | ¬(A · B) | **No** son las dos 1 | 1 | 1 | 1 | 0 |
| **NOR** | ¬(A + B) | **Ninguna** es 1 | 1 | 0 | 0 | 0 |
| **XOR** (O exclusiva) | A ⊕ B | Las entradas son **distintas** | 0 | 1 | 1 | 0 |
| **XNOR** | ¬(A ⊕ B) | Las entradas son **iguales** | 1 | 0 | 0 | 1 |

**Leyes del álgebra de Boole más preguntadas:**

| Ley | Expresión |
|---|---|
| Identidad | A + 0 = A · A · 1 = A |
| Nulo | A + 1 = 1 · A · 0 = 0 |
| Idempotencia | A + A = A · A · A = A |
| Complemento | A + Ā = 1 · A · Ā = 0 |
| Doble negación | ¬¬A = A |
| Absorción | A + A·B = A · A · (A + B) = A |
| **De Morgan** | **¬(A · B) = Ā + B̄** · **¬(A + B) = Ā · B̄** |

> [!IMPORTANT]
> Las puertas **NAND** y **NOR** son **universales**: con solo una de ellas se puede construir **cualquier** circuito lógico.

**Ejemplo de simplificación:** A·B + A·B̄ = A·(B + B̄) = A·1 = **A**.

**Un semisumador** suma dos bits: **Suma = A ⊕ B** y **Acarreo = A · B**. Encadenando sumadores completos se construye la **ALU**.

## 7. Elementos de un sistema de información y de la comunicación

### 7.1 Sistema de información

Un **sistema de información** es un conjunto de elementos organizados para **recoger, procesar, almacenar y distribuir información** que da soporte a las actividades de una organización.

| Elemento | Ejemplo en un ministerio |
|---|---|
| **Hardware** | Servidores, puestos de trabajo, red |
| **Software** | Sistema operativo, SGBD, aplicación de gestión de expedientes |
| **Datos** | Base de datos de expedientes |
| **Personas** (usuarios y técnicos) | Funcionarios tramitadores, administradores de sistemas |
| **Procedimientos** | Manuales de uso, políticas de seguridad, protocolos de copia |
| **Comunicaciones** | Red local, Red SARA, Internet |

**Funciones:** entrada (captura de datos), **procesamiento**, **almacenamiento**, salida (informes, consultas) y **control/retroalimentación**.

### 7.2 Elementos de la comunicación

```mermaid
flowchart LR
    E[Emisor] -- "codifica" --> T[Transmisor] --> C["Canal<br/>(medio)"] --> R[Receptor] -- "decodifica" --> D[Destinatario]
    RU["Ruido / interferencias"] -.-> C
```

| Elemento | Qué es |
|---|---|
| **Emisor** | Origen del mensaje |
| **Mensaje** | La información que se transmite |
| **Código** | Conjunto de reglas para representar el mensaje (ASCII, UTF-8, un protocolo…) |
| **Canal** | Medio físico por el que viaja (cable, fibra, aire) |
| **Receptor** | Destino del mensaje |
| **Ruido** | Perturbaciones que degradan la señal |
| **Protocolo** | Reglas que deben seguir emisor y receptor para entenderse |

## 8. Arquitectura de ordenadores

### 8.1 Von Neumann frente a Harvard

![Arquitectura de Von Neumann: CPU, memoria principal y entrada/salida conectadas por el bus del sistema](../img/von-neumann.svg)

| | **Von Neumann** | **Harvard** |
|---|---|---|
| Memoria | **Una sola memoria** para instrucciones y datos | **Memorias separadas** para instrucciones y para datos |
| Buses | Un único bus para ambos | Buses separados |
| Ventaja | Sencillez y flexibilidad | Puede leer una instrucción y un dato **a la vez** (más rápida) |
| Inconveniente | **Cuello de botella de Von Neumann**: la CPU espera a la memoria | Más compleja |
| Uso | Ordenadores de propósito general | Microcontroladores y DSP. Los PC actuales usan un modelo **Harvard modificado**: cachés L1 separadas de instrucciones y datos. |

### 8.2 La CPU (Unidad Central de Proceso)

| Componente | Función |
|---|---|
| **Unidad de Control (UC)** | **Busca** las instrucciones en memoria, las **decodifica** y genera las **señales de control** para ejecutarlas. Puede ser **cableada** (más rápida, típica de RISC) o **microprogramada** (más flexible, típica de CISC). |
| **Unidad Aritmético-Lógica (ALU)** | Realiza las operaciones **aritméticas** (suma, resta…) y **lógicas** (AND, OR, comparaciones) |
| **FPU** | Unidad de coma flotante |
| **Registros** | Memorias pequeñísimas y rapidísimas dentro de la CPU |
| **Reloj** | Marca el ritmo. Su frecuencia se mide en hercios: 3 GHz = 3.000 millones de ciclos por segundo. |

**Registros principales:**

| Registro | Nombre | Función |
|---|---|---|
| **PC** (o IP) | Contador de programa | Contiene la **dirección de la siguiente instrucción** a ejecutar |
| **IR** | Registro de instrucción | Contiene la **instrucción que se está ejecutando** |
| **MAR** | Registro de dirección de memoria | Contiene la **dirección** de memoria a la que se quiere acceder |
| **MDR** (o MBR) | Registro de datos de memoria | Contiene el **dato** leído o que se va a escribir |
| **AC** | Acumulador | Guarda resultados intermedios de la ALU |
| **SR** (*flags*) | Registro de estado | **Indicadores**: cero (Z), signo o negativo (N), acarreo (C), desbordamiento (V) |
| **SP** | Puntero de pila | Dirección de la cima de la pila |

### 8.3 Los buses

| Bus | Qué transporta | Dirección | Importancia |
|---|---|---|---|
| **De datos** | Los datos e instrucciones | **Bidireccional** | Su anchura determina cuántos bits se transfieren a la vez |
| **De direcciones** | Las direcciones de memoria | **Unidireccional** (CPU → memoria) | Su anchura determina la **memoria máxima direccionable** |
| **De control** | Señales de control (lectura, escritura, reloj, interrupciones) | Bidireccional | |

**Ejemplo de examen:** con un bus de direcciones de **32 bits** se pueden direccionar 2³² posiciones. Si cada posición es un byte, son **4 GiB**. Por eso los sistemas de 32 bits no podían usar más de 4 GB de RAM (sin técnicas como PAE).

| Bus de direcciones | Memoria direccionable (posiciones de 1 byte) |
|---|---|
| 16 bits | 64 KiB |
| 20 bits | 1 MiB |
| 24 bits | 16 MiB |
| 32 bits | **4 GiB** |
| 36 bits | 64 GiB |
| 48 bits (x86-64 actual) | 256 TiB |

### 8.4 El ciclo de instrucción

```mermaid
flowchart LR
    F["1. <b>Búsqueda</b> (fetch)<br/>MAR ← PC<br/>MDR ← Memoria[MAR]<br/>IR ← MDR<br/>PC ← PC + 1"] --> D["2. <b>Decodificación</b><br/>La UC interpreta<br/>el código de operación"]
    D --> O["3. <b>Búsqueda de operandos</b><br/>(si hacen falta)"]
    O --> E["4. <b>Ejecución</b><br/>La ALU opera"]
    E --> W["5. <b>Escritura</b><br/>del resultado"]
    W --> I{"¿Interrupción<br/>pendiente?"}
    I -- No --> F
    I -- Sí --> RSI["Atender la rutina<br/>de servicio (RSI)"] --> F
```

**Segmentación (pipeline):** como en una cadena de montaje, mientras una instrucción se ejecuta, la siguiente se decodifica y otra se busca. Con 5 etapas, idealmente se termina **una instrucción por ciclo**.

```mermaid
gantt
    title Pipeline de 4 etapas (B = búsqueda, D = decodificación, E = ejecución, W = escritura)
    dateFormat X
    axisFormat %s
    section Instr. 1
    B :0, 1
    D :1, 2
    E :2, 3
    W :3, 4
    section Instr. 2
    B :1, 2
    D :2, 3
    E :3, 4
    W :4, 5
    section Instr. 3
    B :2, 3
    D :3, 4
    E :4, 5
    W :5, 6
```

**Riesgos (*hazards*) del pipeline:** **estructurales** (dos instrucciones necesitan el mismo recurso), **de datos** (una instrucción necesita el resultado de otra que aún no ha terminado) y **de control** (saltos: no se sabe qué instrucción viene después). Se mitigan con **predicción de saltos**, **adelantamiento** de datos y **ejecución fuera de orden**.

**Otras técnicas de paralelismo:**

* **Superescalar:** varias unidades de ejecución que terminan varias instrucciones por ciclo.
* **Multinúcleo (*multicore*):** varios procesadores completos en un mismo chip.
* **Hyper-Threading / SMT:** un núcleo ejecuta **dos hilos** a la vez aprovechando recursos ociosos.
* **SIMD:** una instrucción opera sobre muchos datos (instrucciones AVX, GPU).
* **GPU:** miles de núcleos sencillos para cálculo masivamente paralelo (gráficos, IA).
* **NPU:** unidad de procesamiento neuronal, especializada en IA, presente en los portátiles y móviles recientes.

**Taxonomía de Flynn:**

| Tipo | Significado | Ejemplo |
|---|---|---|
| **SISD** | Una instrucción, un dato | Procesador clásico de un núcleo |
| **SIMD** | Una instrucción, múltiples datos | GPU, instrucciones vectoriales |
| **MISD** | Múltiples instrucciones, un dato | Raro (sistemas tolerantes a fallos) |
| **MIMD** | Múltiples instrucciones, múltiples datos | Multinúcleo, clústeres |

### 8.5 RISC frente a CISC

| | **CISC** (*Complex Instruction Set Computer*) | **RISC** (*Reduced Instruction Set Computer*) |
|---|---|---|
| Instrucciones | **Muchas**, complejas y de **longitud variable** | **Pocas**, simples y de **longitud fija** |
| Ciclos por instrucción | Varios | Idealmente **1** |
| Acceso a memoria | Muchas instrucciones operan con memoria | Solo **LOAD** y **STORE** acceden a memoria |
| Registros | Pocos | **Muchos** |
| Unidad de control | Microprogramada | Cableada |
| Ejemplos | **Intel x86, AMD64** | **ARM** (móviles, Apple M), **RISC-V**, MIPS, SPARC, PowerPC |

### 8.6 Medida del rendimiento

**Tiempo de CPU = N.º de instrucciones × CPI × Tiempo de ciclo = (N.º de instrucciones × CPI) / Frecuencia**

**Ejemplo.** Un programa ejecuta 2.000 millones de instrucciones con un CPI medio de 1,5 en una CPU a 3 GHz.
Tiempo = (2 × 10⁹ × 1,5) / (3 × 10⁹) = **1 segundo**.

| Métrica | Qué mide |
|---|---|
| **Frecuencia** (GHz) | Ciclos por segundo |
| **CPI** | Ciclos por instrucción (menos es mejor) |
| **IPC** | Instrucciones por ciclo (más es mejor) |
| **MIPS** | Millones de instrucciones por segundo |
| **FLOPS** | Operaciones en coma flotante por segundo (supercomputadores, IA) |
| **Benchmarks** | Pruebas estándar: SPEC, LINPACK (TOP500)… |

**Ley de Amdahl:** la mejora global está limitada por la parte que **no** se mejora.

$$S = \frac{1}{(1 - f) + \frac{f}{k}}$$

donde **f** es la fracción del tiempo que se mejora y **k** el factor de mejora.

**Ejemplo.** Aceleramos ×3 una parte que ocupa el 60 % del tiempo: S = 1 / (0,4 + 0,6/3) = 1 / 0,6 = **1,67 veces** más rápido. Aunque esa parte fuera infinitamente rápida, el máximo sería 1 / 0,4 = **2,5**.

**Ley de Moore:** el número de transistores de un chip se **duplica aproximadamente cada dos años** (Gordon Moore, 1965, revisada en 1975).

## 9. La memoria

### 9.1 La jerarquía de memoria

![Pirámide de la jerarquía de memoria: registros, caché, RAM, SSD, HDD y cinta](../img/jerarquia-memoria.svg)

La jerarquía funciona gracias al **principio de localidad**:

* **Localidad temporal:** si accedo a un dato, es probable que **vuelva a acceder pronto** (variables de un bucle).
* **Localidad espacial:** si accedo a una dirección, es probable que acceda a las **cercanas** (recorrer un vector).

### 9.2 Tipos de memoria

| Memoria | Volátil | Características | Uso |
|---|---|---|---|
| **SRAM** (estática) | Sí | Biestables (6 transistores por bit). **Muy rápida**, cara, no necesita refresco. | **Caché** |
| **DRAM** (dinámica) | Sí | Condensadores (1 transistor + 1 condensador por bit). Barata, más lenta, **necesita refresco** periódico. | **Memoria principal** |
| **SDRAM / DDR** | Sí | DRAM síncrona. **DDR** transfiere en los **dos flancos** del reloj. Generaciones: DDR3, **DDR4**, **DDR5** (con ECC en el chip y dos subcanales por módulo). | Memoria principal |
| **ROM** | No | Solo lectura, grabada en fábrica | Firmware antiguo |
| **PROM** | No | Programable **una sola vez** | |
| **EPROM** | No | Borrable con **luz ultravioleta** | |
| **EEPROM** | No | Borrable **eléctricamente**, byte a byte | Configuración |
| **Flash** | No | Tipo de EEPROM borrable **por bloques**. NOR (ejecución de código) o NAND (almacenamiento). | **Firmware UEFI**, SSD, pendrives, tarjetas SD |

> [!TIP]
> **Volátil = se borra al apagar.** RAM: volátil. ROM y Flash: no volátiles.

**Módulos de memoria:** **DIMM** (sobremesa), **SO-DIMM** (portátiles). **Doble canal (*dual channel*)** duplica el ancho de banda usando dos módulos en paralelo. La memoria **ECC** detecta y corrige errores (servidores).

### 9.3 La memoria caché

* Memoria SRAM pequeña y muy rápida entre la CPU y la RAM.
* Niveles: **L1** (dentro de cada núcleo, separada en instrucciones y datos; decenas de KB), **L2** (por núcleo; cientos de KB a pocos MB) y **L3** (compartida por todos los núcleos; varios MB).
* **Acierto (*hit*)**: el dato está en la caché. **Fallo (*miss*)**: hay que traerlo de la RAM.

**Tiempo medio de acceso = Tiempo de acierto + Tasa de fallos × Penalización por fallo**

**Ejemplo.** Caché de 1 ns, tasa de aciertos del 95 %, RAM de 80 ns: Tmedio = 1 + 0,05 × 80 = **5 ns** (en vez de 80 ns sin caché).

| Correspondencia | Cómo se coloca un bloque | Ventaja / inconveniente |
|---|---|---|
| **Directa** | Cada bloque de memoria solo puede ir a **una línea concreta** de la caché | Sencilla y rápida, pero muchos conflictos |
| **Totalmente asociativa** | Un bloque puede ir a **cualquier línea** | Pocos conflictos, pero la búsqueda es cara |
| **Asociativa por conjuntos** | Puede ir a **cualquier línea de un conjunto** concreto (p. ej., 8 vías) | El equilibrio: es la que se usa |

**Políticas de reemplazo:** **LRU** (la menos usada recientemente), **FIFO**, aleatoria, LFU.
**Políticas de escritura:** ***write-through*** (se escribe a la vez en la caché y en la RAM) y ***write-back*** (se escribe en la RAM solo cuando la línea se reemplaza; usa un **bit sucio**).

## 10. Componentes internos de un equipo microinformático

```mermaid
flowchart TB
    subgraph PB["Placa base"]
      CPU["Zócalo (socket)<br/>CPU"] --- RAM["Ranuras DIMM<br/>(DDR4 / DDR5)"]
      CPU --- PCIE["Ranuras PCIe x16<br/>(tarjeta gráfica)"]
      CPU --- M2["Ranura M.2 NVMe<br/>(SSD por PCIe)"]
      CPU --- CHIP["Chipset (PCH)"]
      CHIP --- SATA["Puertos SATA"]
      CHIP --- USB["USB, audio, red"]
      CHIP --- PCIE2["Ranuras PCIe x1/x4"]
      FW["Chip Flash<br/>BIOS / UEFI"] --- CHIP
      TPM["TPM 2.0"] --- CHIP
      BAT["Pila CMOS"]
    end
    PSU["Fuente de alimentación<br/>(ATX)"] --> PB
```

| Componente | Función y datos clave |
|---|---|
| **Placa base** | Conecta todos los componentes. Factores de forma: **ATX**, Micro-ATX, Mini-ITX. |
| **Zócalo (*socket*)** | Donde se inserta la CPU. Debe ser compatible (LGA de Intel, AM5 de AMD…). |
| **Chipset** | Gestiona las comunicaciones entre la CPU y los periféricos. Antes, **puente norte** (memoria y gráficos) y **puente sur** (E/S); hoy el puente norte está integrado en la CPU y queda el **PCH**. |
| **BIOS / UEFI** | *Firmware* que **inicializa el hardware** y **arranca el sistema operativo**. Realiza el **POST** (*Power-On Self Test*). |
| **CMOS y pila** | Pequeña memoria que guarda la configuración y la hora, alimentada por una pila (CR2032) |
| **TPM** | *Trusted Platform Module*: chip criptográfico que guarda claves (BitLocker, arranque medido). **Windows 11 exige TPM 2.0.** |
| **Ranuras de expansión** | **PCI Express (PCIe)**: enlaces serie punto a punto con *lanes* (x1, x4, x8, x16). Cada versión **duplica** el ancho de banda (PCIe 4.0 ≈ 2 GB/s por carril; 5.0 ≈ 4 GB/s). |
| **Fuente de alimentación** | Convierte la corriente alterna en continua (12 V, 5 V, 3,3 V). Certificación de eficiencia **80 PLUS**. |
| **Refrigeración** | Disipadores, ventiladores, refrigeración líquida |

### 10.1 BIOS frente a UEFI

| | **BIOS** (heredada) | **UEFI** |
|---|---|---|
| Tabla de particiones | **MBR** (máx. 4 particiones primarias, discos de hasta **2 TiB**) | **GPT** (hasta 128 particiones en Windows, discos de hasta **9,4 ZB**) |
| Modo del procesador | 16 bits | 32 o 64 bits |
| Interfaz | Texto | Gráfica, con ratón |
| **Arranque seguro (*Secure Boot*)** | No | **Sí**: solo arranca cargadores firmados |
| Arranque | Lee el primer sector (MBR) | Lee la partición del sistema EFI (**ESP**, FAT32) |

### 10.2 El proceso de arranque

```mermaid
flowchart LR
    A[Encendido] --> B["POST<br/>(autodiagnóstico)"] --> C["Firmware BIOS/UEFI<br/>busca el dispositivo<br/>de arranque"] --> D["Cargador de arranque<br/>(GRUB, Windows Boot Manager)"] --> E["Núcleo del SO<br/>(kernel)"] --> F["Servicios e<br/>inicio de sesión"]
```

## 11. Resumen para repasar

* **1 byte = 8 bits.** **KB = 1.000 B** (SI) y **KiB = 1.024 B** (IEC). Con n bits hay **2ⁿ** combinaciones.
* **Hex = 4 bits; octal = 3 bits.** A decimal: suma de pesos. Desde decimal: divisiones sucesivas.
* **Ca2** = invertir + 1. Rango con n bits: **−2ⁿ⁻¹ a 2ⁿ⁻¹−1** (8 bits: −128 a 127).
* **IEEE 754 simple:** 1 + **8** + **23** bits, sesgo **127**. **Doble:** 1 + **11** + **52**, sesgo **1023**.
* **ASCII 7 bits (128)**; **UTF-8** de 1 a 4 bytes y compatible con ASCII.
* **NAND y NOR son universales.** De Morgan: ¬(A·B) = Ā + B̄.
* **Von Neumann:** memoria única → cuello de botella. **Harvard:** memorias separadas.
* **PC** = siguiente instrucción; **IR** = instrucción actual; **MAR** = dirección; **MDR** = dato.
* **Bus de direcciones de n bits → 2ⁿ posiciones** (32 bits = 4 GiB).
* **RISC** (ARM): pocas instrucciones simples; **CISC** (x86): muchas y complejas.
* **SRAM = caché; DRAM = RAM (refresco); Flash = firmware y SSD.**
* **UEFI + GPT + Secure Boot** frente a **BIOS + MBR** (2 TiB, 4 primarias).

## 🧪 Test de autoevaluación

**1.** ¿Cuál es el equivalente decimal del número binario 11010110?
- a) 204
- b) 214
- c) 216
- d) 226

<details><summary>Solución</summary>

**Correcta: b)** 128 + 64 + 16 + 4 + 2 = **214**.

</details>

**2.** ¿Cuál es la representación hexadecimal del número binario 1011111000101?
- a) 17C5
- b) BE25
- c) 17E5
- d) 5F45

<details><summary>Solución</summary>

**Correcta: a)** Agrupando de 4 en 4 desde la derecha: 1 0111 1100 0101 → 1 7 C 5 → **17C5**.

</details>

**3.** ¿Cuántos bytes tiene un kibibyte (KiB)?
- a) 1.000
- b) 1.024
- c) 1.048.576
- d) 8.192

<details><summary>Solución</summary>

**Correcta: b)** 1 KiB = 2¹⁰ = 1.024 bytes. El kilobyte (kB) del sistema internacional son 1.000 bytes.

</details>

**4.** ¿Cuál es el rango de valores representables en complemento a 2 con 8 bits?
- a) 0 a 255
- b) −127 a 127
- c) −128 a 127
- d) −256 a 255

<details><summary>Solución</summary>

**Correcta: c)** Con n bits en Ca2 el rango es de −2ⁿ⁻¹ a 2ⁿ⁻¹ − 1: de −128 a 127.

</details>

**5.** ¿Cómo se representa −12 en complemento a 2 con 8 bits?
- a) 10001100
- b) 11110011
- c) 11110100
- d) 00001100

<details><summary>Solución</summary>

**Correcta: c)** 12 = 00001100 → invertimos: 11110011 → sumamos 1: **11110100**. La opción a) es signo y magnitud y la b) es complemento a 1.

</details>

**6.** En el formato IEEE 754 de simple precisión, ¿cuántos bits se dedican al exponente?
- a) 7
- b) 8
- c) 11
- d) 23

<details><summary>Solución</summary>

**Correcta: b)** Simple precisión: 1 bit de signo, 8 de exponente (sesgo 127) y 23 de mantisa. En doble precisión el exponente tiene 11 bits.

</details>

**7.** ¿Cuántos caracteres distintos puede representar el código ASCII estándar?
- a) 64
- b) 128
- c) 256
- d) 65.536

<details><summary>Solución</summary>

**Correcta: b)** ASCII usa 7 bits: 2⁷ = 128 caracteres. Las versiones extendidas de 8 bits llegan a 256.

</details>

**8.** ¿Qué afirmación sobre UTF-8 es correcta?
- a) Usa siempre 2 bytes por carácter
- b) Usa de 1 a 4 bytes por carácter y es compatible con ASCII
- c) Solo puede representar caracteres latinos
- d) Usa siempre 4 bytes por carácter

<details><summary>Solución</summary>

**Correcta: b)** UTF-8 es de longitud variable (1 a 4 bytes) y los 128 primeros caracteres coinciden con ASCII y ocupan 1 byte.

</details>

**9.** ¿Qué puertas lógicas se consideran universales?
- a) AND y OR
- b) XOR y XNOR
- c) NAND y NOR
- d) NOT y AND

<details><summary>Solución</summary>

**Correcta: c)** Con solo puertas NAND (o solo NOR) se puede implementar cualquier función lógica.

</details>

**10.** Según las leyes de De Morgan, ¬(A + B) es igual a:
- a) Ā + B̄
- b) Ā · B̄
- c) A · B
- d) ¬A + B

<details><summary>Solución</summary>

**Correcta: b)** La negación de una suma es el producto de las negaciones: ¬(A + B) = Ā · B̄.

</details>

**11.** ¿Qué registro de la CPU contiene la dirección de la siguiente instrucción a ejecutar?
- a) IR
- b) MAR
- c) PC
- d) MDR

<details><summary>Solución</summary>

**Correcta: c)** El contador de programa (PC) contiene la dirección de la siguiente instrucción. El IR contiene la instrucción en curso.

</details>

**12.** Un procesador tiene un bus de direcciones de 24 bits y cada posición de memoria almacena un byte. ¿Cuál es la memoria máxima direccionable?
- a) 1 MiB
- b) 4 MiB
- c) 16 MiB
- d) 4 GiB

<details><summary>Solución</summary>

**Correcta: c)** 2²⁴ = 16.777.216 bytes = 16 MiB.

</details>

**13.** ¿Cuál es la principal característica de la arquitectura Harvard?
- a) Usa una única memoria para datos e instrucciones
- b) Usa memorias y buses separados para instrucciones y datos
- c) No tiene unidad de control
- d) Solo puede ejecutar instrucciones RISC

<details><summary>Solución</summary>

**Correcta: b)** La arquitectura Harvard separa la memoria de instrucciones y la de datos, lo que permite acceder a ambas a la vez.

</details>

**14.** ¿Qué tipo de memoria se utiliza normalmente para implementar la caché del procesador?
- a) DRAM
- b) SRAM
- c) EEPROM
- d) Flash NAND

<details><summary>Solución</summary>

**Correcta: b)** La caché se construye con SRAM, que es muy rápida y no necesita refresco. La DRAM se usa en la memoria principal.

</details>

**15.** ¿Cuál de las siguientes arquitecturas es de tipo RISC?
- a) Intel x86
- b) AMD64
- c) ARM
- d) Intel 8086

<details><summary>Solución</summary>

**Correcta: c)** ARM es una arquitectura RISC. x86, AMD64 y el 8086 son CISC.

</details>

**16.** Una caché tiene un tiempo de acceso de 2 ns y una tasa de aciertos del 90 %. La memoria principal tiene un tiempo de acceso de 100 ns. ¿Cuál es el tiempo medio de acceso?
- a) 10 ns
- b) 12 ns
- c) 20 ns
- d) 92 ns

<details><summary>Solución</summary>

**Correcta: b)** Tmedio = 2 + 0,10 × 100 = 2 + 10 = **12 ns**.

</details>

**17.** ¿Qué tabla de particiones utiliza UEFI y permite discos de más de 2 TiB?
- a) MBR
- b) GPT
- c) FAT
- d) NTFS

<details><summary>Solución</summary>

**Correcta: b)** GPT (GUID Partition Table) es la tabla de UEFI. MBR está limitada a 2 TiB y 4 particiones primarias. FAT y NTFS son sistemas de ficheros, no tablas de particiones.

</details>

**18.** Se mejora un componente que se usa el 50 % del tiempo haciéndolo 5 veces más rápido. Según la ley de Amdahl, ¿cuál es la aceleración global?
- a) 1,67
- b) 2,5
- c) 3
- d) 5

<details><summary>Solución</summary>

**Correcta: a)** S = 1 / (0,5 + 0,5/5) = 1 / (0,5 + 0,1) = 1 / 0,6 ≈ **1,67**.

</details>
