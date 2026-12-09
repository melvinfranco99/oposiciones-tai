# Tema 2. Periféricos, almacenamiento, impresión y videoconferencia

> **Programa oficial (resumen):** Periféricos: conectividad y administración. Elementos de impresión. Elementos de almacenamiento. Elementos de visualización y digitalización. Dispositivos para videoconferencia.

## Mapa del tema

```mermaid
mindmap
  root((Periféricos))
    Conexión
      USB y Thunderbolt
      Vídeo HDMI y DisplayPort
      SATA, SAS, NVMe
      Inalámbricos
      E/S programada, interrupciones, DMA
    Impresión
      Láser
      Inyección
      Matricial y térmica
      3D
    Almacenamiento
      HDD
      SSD
      Óptico
      Cinta LTO
    Visualización
      LCD IPS VA TN
      OLED
      Resolución y Hz
    Digitalización
      Escáner
      OCR
    Videoconferencia
      Cámaras y micrófonos
      Códecs
      SIP, H.323, WebRTC
```

## 1. Qué es un periférico

Un **periférico** es cualquier dispositivo que se conecta a la unidad central para **introducir, sacar o almacenar** información.

| Tipo | Ejemplos |
|---|---|
| **Entrada** | Teclado, ratón, escáner, micrófono, cámara web, lector de códigos de barras, lector de tarjetas (DNIe) |
| **Salida** | Monitor, impresora, altavoces, proyector |
| **Entrada/salida** (mixtos) | Pantalla táctil, impresora multifunción, casco de realidad virtual, tarjeta de red |
| **Almacenamiento** | Disco duro, SSD, memoria USB, unidad de cinta, unidad óptica |

## 2. Conectividad

### 2.1 Cómo se comunica la CPU con los periféricos

Entre la CPU y el periférico hay un **controlador** (hardware) y un **driver** (software del sistema operativo).

| Técnica de E/S | Cómo funciona | Ventaja / inconveniente |
|---|---|---|
| **E/S programada (*polling*, sondeo)** | La CPU **pregunta continuamente** al dispositivo si está listo | Sencilla, pero **desperdicia CPU** (espera activa) |
| **E/S por interrupciones** | El dispositivo **avisa a la CPU** con una señal (IRQ) cuando está listo; la CPU deja lo que hace y ejecuta la **rutina de servicio de interrupción** | La CPU no espera, pero interviene en cada transferencia |
| **DMA** (*Direct Memory Access*) | Un **controlador DMA** transfiere **bloques completos** entre el dispositivo y la memoria **sin pasar por la CPU**; solo la interrumpe al terminar | **La más eficiente** para grandes volúmenes (discos, red) |

```mermaid
sequenceDiagram
    participant CPU
    participant DMA as Controlador DMA
    participant MEM as Memoria
    participant DISCO as Disco
    CPU->>DMA: Lee 64 KB del disco a la dirección X
    Note over CPU: La CPU sigue con otras tareas
    DISCO->>DMA: Datos
    DMA->>MEM: Escribe los datos directamente
    DMA-->>CPU: Interrupción: ¡terminado!
```

**Plug and Play (PnP):** el sistema operativo detecta el dispositivo al conectarlo, le asigna recursos y carga el driver automáticamente. **Hot plug / hot swap:** conectar y desconectar **en caliente** (con el equipo encendido): USB, discos SAS/SATA en bahías extraíbles.

### 2.2 Interfaces y puertos

**USB (*Universal Serial Bus*)**

| Versión | Nombre comercial | Velocidad máxima |
|---|---|---|
| USB 1.1 | Full Speed | 12 Mbit/s |
| **USB 2.0** | High Speed | **480 Mbit/s** |
| **USB 3.2 Gen 1** (antes USB 3.0) | SuperSpeed USB 5 Gbps | **5 Gbit/s** |
| USB 3.2 Gen 2 (antes USB 3.1) | SuperSpeed USB 10 Gbps | 10 Gbit/s |
| USB 3.2 Gen 2×2 | SuperSpeed USB 20 Gbps | 20 Gbit/s |
| **USB4** | USB 40 Gbps | **40 Gbit/s** |
| USB4 versión 2.0 | USB 80 Gbps | 80 Gbit/s |

* **USB-C** es un **conector** (reversible), no una velocidad: puede llevar USB 2.0, USB4, Thunderbolt, DisplayPort y **alimentación** (**USB Power Delivery**, hasta **240 W**).
* USB permite hasta **127 dispositivos** por controlador (con concentradores o *hubs*).
* Desde 2024 la UE obliga a usar **USB-C** como cargador común en móviles y otros dispositivos.

**Otras interfaces**

| Interfaz | Uso | Datos clave |
|---|---|---|
| **Thunderbolt 3 / 4** | Periféricos de alto rendimiento, monitores, *docks* | 40 Gbit/s, conector USB-C. Thunderbolt 5: 80 Gbit/s (120 en ráfagas). |
| **HDMI** | Vídeo y audio digital (televisores, monitores) | HDMI 2.1: hasta **48 Gbit/s** (4K a 120 Hz, 8K) |
| **DisplayPort** | Vídeo y audio (monitores de PC) | DP 2.1: hasta 80 Gbit/s. Permite **encadenar monitores** (MST). |
| **DVI** | Vídeo digital (y analógico en DVI-I) | Antiguo |
| **VGA** | Vídeo **analógico**, conector D-sub de 15 pines | Obsoleto |
| **SATA** | Discos y unidades ópticas internas | **SATA III: 6 Gbit/s** (~600 MB/s) |
| **SAS** (*Serial Attached SCSI*) | Discos de servidor | 12 o 24 Gbit/s, más fiable, doble puerto |
| **NVMe** sobre **PCIe** | SSD de alto rendimiento (formato **M.2** o U.2) | Miles de MB/s, colas paralelas |
| **RJ-45** | Red Ethernet | Lo verás en el Bloque IV |

**Conexiones inalámbricas**

| Tecnología | Alcance | Uso |
|---|---|---|
| **Bluetooth** | ~10 m (clase 2) | Ratones, teclados, auriculares. **Bluetooth LE** (bajo consumo) para sensores. |
| **NFC** | **< 10 cm** (típicamente ~4 cm) | Pagos, **DNIe 3.0/4.0**, emparejamiento |
| **Wi-Fi** | Decenas de metros | Impresoras de red, proyectores |
| **Infrarrojos (IrDA)** | Visión directa, ~1 m | Mandos a distancia (obsoleto en datos) |
| **RFID** | De cm a metros | Inventario, control de acceso |

> [!TIP]
> **Serie frente a paralelo:** hoy casi todas las interfaces son **serie** (USB, SATA, PCIe), porque a altas velocidades los buses paralelos sufren desfases entre las líneas (*skew*) e interferencias. Los antiguos IDE/PATA, SCSI paralelo y el puerto de impresora Centronics eran paralelos.

### 2.3 Administración de periféricos

* **Drivers (controladores):** software que permite al SO manejar el dispositivo. Mantenerlos **actualizados** y **firmados**.
* **Administrador de dispositivos** (Windows: `devmgmt.msc`) y comandos en Linux (`lsusb`, `lspci`, `lsblk`, `dmesg`).
* **Inventario** de hardware (herramientas de gestión de activos, GLPI, OCS Inventory).
* **Políticas de seguridad:** bloquear el almacenamiento USB por directiva de grupo (GPO), cifrar los dispositivos extraíbles, controlar los dispositivos (medida **mp.si** del ENS sobre soportes de información).

## 3. Elementos de impresión

### 3.1 Tecnologías de impresión

| Tecnología | Funcionamiento | Ventajas | Inconvenientes | Uso |
|---|---|---|---|---|
| **Matricial (impacto)** | Una cabeza de **agujas** golpea una **cinta entintada** | **Copias en papel autocopiativo**, muy barata por página, papel continuo | Ruidosa, lenta, baja calidad | Facturas con copias, logística |
| **Inyección de tinta** | Gotas de tinta por **calor** (térmica, burbuja) o por **piezoeléctrico** | Buen color, impresora barata | Tinta cara, lenta en volumen | Hogar, fotos |
| **Láser** | Un láser carga electrostáticamente un **tambor**, que atrae el **tóner** y lo transfiere al papel; el **fusor** lo fija con calor | **Rápida**, nítida, coste por página bajo | Equipo más caro, emite partículas | **Oficinas** |
| **Térmica** | El papel **termosensible** se oscurece con calor (directa) o se funde una cinta (transferencia térmica) | Silenciosa, sin tinta | Papel que se degrada | Tiques, etiquetas |
| **Sublimación** | El tinte pasa de sólido a gas | Calidad fotográfica | Cara | Fotos, tarjetas |
| **Impresión 3D** | Deposita material **capa a capa** (FDM: filamento fundido; SLA: resina con luz) | Prototipos | Lenta | Fabricación aditiva |

**El proceso de la impresora láser, paso a paso:**

```mermaid
flowchart LR
    A["1. Carga<br/>(el tambor se carga<br/>electrostáticamente)"] --> B["2. Escritura<br/>(el láser dibuja la<br/>imagen descargando zonas)"] --> C["3. Revelado<br/>(el tóner se adhiere<br/>a las zonas)"] --> D["4. Transferencia<br/>(el tóner pasa<br/>al papel)"] --> E["5. Fusión<br/>(el fusor lo fija<br/>con calor y presión)"] --> F["6. Limpieza<br/>(del tambor)"]
```

### 3.2 Características de una impresora

| Característica | Unidad | Comentario |
|---|---|---|
| **Velocidad** | **ppm** (páginas por minuto) | |
| **Resolución** | **ppp** (puntos por pulgada) o **dpi** | 600 × 600 ppp es habitual en láser de oficina |
| **Ciclo de trabajo mensual** | Páginas/mes | Volumen máximo recomendado |
| **Coste por página** | € | Consumibles: tóner, tambor, tinta |
| **Dúplex** | Sí/No | Impresión a doble cara |
| **Conectividad** | USB, Ethernet, Wi-Fi | |
| **Lenguaje de descripción de página** | — | **PCL** (HP), **PostScript** (Adobe), PDF directo |

**Modelos de color:** las pantallas usan **RGB** (rojo, verde, azul: **aditivo**, la luz se suma) y las impresoras usan **CMYK** (cian, magenta, amarillo y negro: **sustractivo**, la tinta absorbe luz).

### 3.3 Impresión en red

* **Servidor de impresión:** gestiona las **colas**, los drivers y los permisos de las impresoras compartidas (en Windows Server: rol *Print Server*; en Linux: **CUPS**).
* **Protocolos:** **IPP** (*Internet Printing Protocol*, puerto **631**), **LPD/LPR** (puerto 515), **RAW / JetDirect** (puerto **9100**), SMB.
* **Impresión segura (*pull printing*):** el trabajo se libera solo cuando el usuario se **identifica** en la impresora (tarjeta o PIN), para que nadie recoja documentos ajenos.
* **Gestión:** contadores de páginas, cuotas, avisos de consumibles por **SNMP**.

## 4. Elementos de almacenamiento

### 4.1 Disco duro magnético (HDD)

```mermaid
flowchart TB
    subgraph HDD["Disco duro"]
      P["Platos magnéticos<br/>(giran a 5.400 – 15.000 rpm)"]
      C["Cabezales de lectura/escritura<br/>(uno por cara)"]
      B["Brazo actuador"]
      CT["Controladora y caché"]
    end
    P --- G["Geometría: Cilindros · Cabezas · Sectores (CHS)<br/>Pista = círculo concéntrico · Sector = trozo de pista (512 B o 4 KiB)<br/>Cilindro = pistas en la misma posición en todos los platos"]
```

**Tiempo de acceso = tiempo de búsqueda + latencia rotacional + tiempo de transferencia**

| Componente | Qué es |
|---|---|
| **Tiempo de búsqueda (*seek*)** | Mover el cabezal a la pista correcta (~4–9 ms) |
| **Latencia rotacional** | Esperar a que el sector pase bajo el cabezal. **De media, media vuelta.** |
| **Tiempo de transferencia** | Leer los datos |

**Ejemplo.** Un disco de **7.200 rpm**: una vuelta dura 60 / 7.200 = 8,33 ms; la **latencia media** es la mitad: **4,17 ms**.

| rpm | Latencia rotacional media |
|---|---|
| 5.400 | 5,56 ms |
| 7.200 | 4,17 ms |
| 10.000 | 3,00 ms |
| 15.000 | 2,00 ms |

**Tecnologías de grabación:** perpendicular (PMR), **SMR** (*shingled*: pistas solapadas, más capacidad pero escritura lenta), **CMR** (convencional), HAMR (con láser, para discos de más de 30 TB).

### 4.2 Unidad de estado sólido (SSD)

Un **SSD** guarda los datos en **memoria flash NAND**, sin partes móviles.

| Tipo de celda | Bits por celda | Durabilidad | Coste |
|---|---|---|---|
| **SLC** | 1 | Máxima (~100.000 ciclos) | El más caro |
| **MLC** | 2 | Alta | |
| **TLC** | 3 | Media | El más común |
| **QLC** | 4 | Menor (~1.000 ciclos) | El más barato |

**Conceptos clave del SSD:**

* **Nivelación de desgaste (*wear leveling*):** la controladora reparte las escrituras para que todas las celdas se desgasten por igual.
* **TRIM:** el SO avisa al SSD de qué bloques ya no se usan, para que los borre y mantenga el rendimiento.
* **Sobreaprovisionamiento:** espacio reservado para la gestión interna.
* **Durabilidad:** se mide en **TBW** (*Terabytes Written*) o **DWPD** (escrituras completas del disco al día).
* **No se desfragmenta un SSD** (no tiene sentido y lo desgasta).
* **Borrado seguro:** sobrescribir no garantiza el borrado (por el *wear leveling*). Hay que usar el comando de **borrado seguro** del fabricante (*Secure Erase*, *Sanitize*) o el **cifrado** con destrucción de la clave.

| | HDD | SSD SATA | SSD NVMe (PCIe 4.0) |
|---|---|---|---|
| Lectura secuencial | ~150–250 MB/s | ~550 MB/s | ~7.000 MB/s |
| Tiempo de acceso | ~5–10 ms | ~0,1 ms | ~0,02 ms |
| Ruido y golpes | Ruidoso, sensible a golpes | Silencioso, resistente | Silencioso, resistente |
| Coste por TB | **El más barato** | Medio | Medio-alto |

```mermaid
xychart-beta
    title "Velocidad de lectura secuencial (MB/s)"
    x-axis ["HDD 7200", "SSD SATA", "NVMe PCIe 3", "NVMe PCIe 4", "NVMe PCIe 5"]
    y-axis "MB/s" 0 --> 14000
    bar [200, 550, 3500, 7000, 12000]
```

### 4.3 Almacenamiento óptico

| Soporte | Láser | Capacidad |
|---|---|---|
| **CD** | Infrarrojo (780 nm) | **700 MB** (80 min de audio) |
| **DVD** | Rojo (650 nm) | **4,7 GB** (una capa), 8,5 GB (doble capa) |
| **Blu-ray** | **Azul-violeta (405 nm)** | **25 GB por capa** (50 GB doble capa; BDXL hasta 100–128 GB) |

**Sufijos:** **-ROM** (solo lectura), **-R** (grabable una vez), **-RW** (regrabable).

### 4.4 Cintas magnéticas (LTO)

Las cintas **LTO** (*Linear Tape-Open*) son el soporte clásico para **copias de seguridad** y **archivo a largo plazo**: muy baratas por TB, duraderas (~30 años) y **desconectables** (protección *air gap* frente al ransomware).

| Generación | Capacidad nativa | Comprimida (2,5:1) |
|---|---|---|
| LTO-7 | 6 TB | 15 TB |
| LTO-8 | 12 TB | 30 TB |
| **LTO-9** | **18 TB** | **45 TB** |
| LTO-10 | 30 TB | 75 TB |

* Acceso **secuencial** (lento para recuperar un fichero concreto).
* **WORM** (*Write Once Read Many*): cartuchos que no se pueden sobrescribir, para cumplimiento normativo.
* **LTFS:** sistema de ficheros que permite usar la cinta como si fuera un disco.
* Se manejan con **librerías robotizadas** (*autoloaders*).

### 4.5 Memorias flash extraíbles

Memorias **USB** (*pendrives*), tarjetas **SD** (SDHC hasta 32 GB, SDXC hasta 2 TB, SDUC hasta 128 TB), microSD. Las clases de velocidad (Class 10, UHS U3, Video V30) indican la velocidad mínima de escritura sostenida.

## 5. Elementos de visualización

### 5.1 Tecnologías de pantalla

| Tecnología | Cómo funciona | Características |
|---|---|---|
| **LCD TN** (*Twisted Nematic*) | Cristal líquido + retroiluminación | **Muy rápida** (tiempo de respuesta), barata, **ángulos de visión pobres** |
| **LCD IPS** (*In-Plane Switching*) | Cristal líquido | **Mejores colores** y ángulos de visión: diseño y oficina |
| **LCD VA** (*Vertical Alignment*) | Cristal líquido | **Mejor contraste** (negros profundos) |
| **LED** | Es un LCD con **retroiluminación LED** (no una tecnología distinta) | Mini-LED: miles de LED para regular el brillo por zonas |
| **OLED** | Cada píxel **emite su propia luz** (diodos orgánicos) | **Negro perfecto**, contraste infinito, muy delgada. Riesgo de **quemado** (*burn-in*). |
| **Tinta electrónica (e-ink)** | Partículas que reflejan la luz | Consumo mínimo, sin retroiluminación (lectores de libros) |

### 5.2 Características de un monitor

| Característica | Explicación | Valores habituales |
|---|---|---|
| **Tamaño** | **Diagonal** en pulgadas (1" = 2,54 cm) | 24", 27", 32" |
| **Resolución** | Píxeles horizontales × verticales | Ver tabla siguiente |
| **Relación de aspecto** | Ancho : alto | 16:9, 16:10, 21:9 (panorámico) |
| **Densidad de píxeles** | **PPI** (píxeles por pulgada) | Cuanto más, más nítida |
| **Frecuencia de refresco** | **Hz**: veces por segundo que se redibuja la imagen | 60, 75, 144, 240 Hz |
| **Tiempo de respuesta** | Lo que tarda un píxel en cambiar de color (ms) | 1–5 ms |
| **Brillo** | **cd/m²** (nits) | 250–400 en oficina; 1.000+ en HDR |
| **Contraste** | Relación entre el blanco más brillante y el negro más oscuro | 1.000:1 (IPS), 3.000:1 (VA) |
| **Profundidad de color** | Bits por canal | 8 bits (16,7 millones de colores), 10 bits (1.070 millones) |
| **Gama de color** | % del espacio sRGB, DCI-P3, Adobe RGB | |
| **HDR** | Alto rango dinámico (HDR10, Dolby Vision) | |

**Resoluciones estándar:**

| Nombre | Resolución | Píxeles |
|---|---|---|
| HD (720p) | 1280 × 720 | 0,9 M |
| **Full HD (1080p)** | **1920 × 1080** | 2,1 M |
| WUXGA | 1920 × 1200 (16:10) | 2,3 M |
| QHD / 2K (1440p) | 2560 × 1440 | 3,7 M |
| **4K UHD** | **3840 × 2160** | 8,3 M |
| 8K UHD | 7680 × 4320 | 33,2 M |

**Ejemplo: densidad de píxeles.** Un monitor de 24" Full HD tiene una diagonal en píxeles de √(1920² + 1080²) ≈ 2.203. PPI = 2.203 / 24 ≈ **92 ppi**.

**Ejemplo: memoria de una imagen.** Una pantalla Full HD con color de 24 bits necesita 1920 × 1080 × 3 bytes = **6.220.800 bytes ≈ 5,9 MiB** por fotograma. A 60 Hz: ~356 MiB/s.

**Proyectores:** tecnologías **LCD**, **DLP** (microespejos) y **láser**. Se miden en **lúmenes ANSI** (brillo). Interesan la distancia de proyección y la relación de tiro (*throw ratio*).

## 6. Elementos de digitalización

### 6.1 Escáneres

| Tipo | Uso |
|---|---|
| **Plano** (*flatbed*) | Documentos sueltos, libros |
| **Con alimentador automático (ADF)** | **Lotes de documentos**, digitalización masiva en registros |
| **De producción** | Grandes volúmenes (cientos de ppm), dúplex |
| **De tambor** | Máxima calidad (artes gráficas) |
| **De mano / de libros (cenital)** | Documentos frágiles, archivo histórico |

**Características:**

* **Resolución óptica** (la real del sensor) frente a **interpolada** (calculada por software, no añade detalle real).
* **Profundidad de color** (bits por píxel).
* **Velocidad** (ppm o ipm, imágenes por minuto: un folio a doble cara son 2 imágenes).
* **Sensor**: **CCD** (más calidad y profundidad de campo) o **CIS** (más compacto y barato).

**Ejemplo: tamaño de un A4 escaneado.** Un A4 mide 8,27" × 11,69". A **300 ppp**: 2.480 × 3.508 píxeles. En color de 24 bits: 2.480 × 3.508 × 3 ≈ **26 MB** sin comprimir. Por eso se comprime (JPEG, JBIG2 en PDF) o se escanea en escala de grises o en blanco y negro.

> [!IMPORTANT]
> **NTI de Digitalización de Documentos:** en la Administración se exige una resolución mínima de **200 ppp**, tanto para imágenes en blanco y negro como en color o escala de grises, y formatos del catálogo de estándares (por ejemplo, **PDF/A**). Además, la imagen debe ser **fiel** al original y llevar sus **metadatos**.

### 6.2 Reconocimiento automático

| Tecnología | Qué reconoce |
|---|---|
| **OCR** (*Optical Character Recognition*) | **Texto impreso** → texto editable y buscable |
| **ICR** (*Intelligent Character Recognition*) | **Texto manuscrito** (letras de molde) |
| **OMR** (*Optical Mark Recognition*) | **Marcas** en casillas: **hojas de respuestas de un examen tipo test** |
| **Códigos de barras** (1D) y **QR** (2D) | Identificadores. El QR permite corrección de errores (niveles L, M, Q, H). |
| **Biometría** | Huellas, rostro, iris |

## 7. Dispositivos para videoconferencia

La videoconferencia se generalizó en la Administración con el teletrabajo. Elementos:

| Elemento | Detalles |
|---|---|
| **Cámara** | Resolución (1080p o 4K), campo de visión, **encuadre automático** y seguimiento del orador (*autoframing*). Cámaras **PTZ** (*Pan-Tilt-Zoom*) motorizadas en salas. |
| **Micrófonos** | **Matrices** (*arrays*) con formación de haz (*beamforming*), **cancelación de eco acústico (AEC)** y **supresión de ruido** |
| **Altavoces** y barras de sonido | Muchos equipos integran cámara, micrófonos y altavoces en una **barra de videoconferencia** |
| **Pantallas** | Monitores o pantallas interactivas táctiles; doble pantalla (participantes y contenido) |
| **Códec** | Hardware o software que comprime el audio y el vídeo |
| **Auriculares** | Con cancelación de ruido, para puestos individuales |
| **Sistemas de sala** | Equipos dedicados para salas (huddle rooms, salas de juntas) con panel de control táctil |

**Códecs de vídeo y audio:**

| Códec | Tipo | Notas |
|---|---|---|
| **H.264 / AVC** | Vídeo | El más compatible |
| **H.265 / HEVC** | Vídeo | ~50 % menos de ancho de banda que H.264 con la misma calidad |
| **VP8 / VP9** | Vídeo | Abiertos (Google), usados en WebRTC |
| **AV1** | Vídeo | Abierto, libre de regalías, muy eficiente |
| **Opus** | Audio | Abierto, el estándar en WebRTC |
| G.711 / G.722 | Audio | Telefonía (G.722 es de banda ancha, «HD voice») |

**Protocolos de señalización y transporte:**

| Protocolo | Uso |
|---|---|
| **H.323** | Estándar ITU-T clásico de videoconferencia |
| **SIP** (*Session Initiation Protocol*) | Estándar IETF; telefonía IP y videoconferencia (puerto 5060, o 5061 con TLS) |
| **WebRTC** | Videoconferencia **en el navegador**, sin instalar nada (cifrado obligatorio con DTLS-SRTP) |
| **RTP / SRTP** | Transporte del audio y el vídeo en tiempo real (**SRTP**: cifrado) |

**Arquitecturas para multiconferencia:**

* **MCU** (*Multipoint Control Unit*): un servidor **mezcla** los flujos de todos y envía un único flujo compuesto a cada participante. Consume mucha CPU en el servidor.
* **SFU** (*Selective Forwarding Unit*): el servidor **reenvía** los flujos sin mezclarlos. Es lo que usan Teams, Zoom o Jitsi.
* **Malla (*mesh*) P2P:** cada participante envía su flujo a todos los demás. Solo vale para pocos participantes.

**Requisitos de red:** ancho de banda (≈ 1,5–4 Mbit/s por flujo HD), baja **latencia** (< 150 ms), bajo **jitter** (variación del retardo) y poca **pérdida de paquetes**. Se aplica **calidad de servicio (QoS)** para priorizar el tráfico de voz y vídeo.

> [!NOTE]
> En la Administración, las videoconferencias deben cumplir el **ENS** (cifrado, control de acceso a las salas) y la protección de datos (aviso de grabación). El CCN ha publicado guías sobre la seguridad de las herramientas de videoconferencia.

## 8. Resumen para repasar

* **E/S:** programada (sondeo) < interrupciones < **DMA** (sin CPU, bloques).
* **USB 2.0 = 480 Mbit/s; USB 3.2 Gen 1 = 5 Gbit/s; USB4 = 40 Gbit/s.** USB-C es un conector. **SATA III = 6 Gbit/s.**
* **Láser:** carga, escritura, revelado, transferencia, fusión y limpieza. **ppm** y **ppp**. **RGB aditivo** (pantallas) / **CMYK sustractivo** (impresión). **IPP puerto 631**, RAW 9100.
* **HDD:** latencia media = **media vuelta** (7.200 rpm → 4,17 ms). **SSD:** NAND (SLC > MLC > TLC > QLC en durabilidad), TRIM, *wear leveling*, NVMe.
* **CD 700 MB · DVD 4,7 GB · Blu-ray 25 GB/capa · LTO-9 18 TB nativos.**
* **IPS** (color), **VA** (contraste), **TN** (velocidad), **OLED** (negro perfecto). **Full HD 1920×1080; 4K 3840×2160.**
* **NTI de digitalización: mínimo 200 ppp.** **OCR** (impreso), **ICR** (manuscrito), **OMR** (marcas).
* **Videoconferencia:** códecs H.264/H.265/VP9/AV1/Opus; **SIP**, **H.323**, **WebRTC**; **SFU** frente a **MCU**.

## 🧪 Test de autoevaluación

**1.** ¿Qué técnica de entrada/salida permite transferir bloques de datos entre un dispositivo y la memoria sin intervención de la CPU?
- a) E/S programada
- b) Sondeo (polling)
- c) Interrupciones
- d) DMA

<details><summary>Solución</summary>

**Correcta: d)** El acceso directo a memoria (DMA) transfiere bloques sin pasar por la CPU, que solo recibe una interrupción al terminar.

</details>

**2.** ¿Cuál es la velocidad máxima teórica de USB 2.0?
- a) 12 Mbit/s
- b) 480 Mbit/s
- c) 5 Gbit/s
- d) 10 Gbit/s

<details><summary>Solución</summary>

**Correcta: b)** USB 2.0 (High Speed) alcanza 480 Mbit/s. USB 1.1 llegaba a 12 Mbit/s y USB 3.2 Gen 1 a 5 Gbit/s.

</details>

**3.** ¿Cuál de las siguientes afirmaciones sobre USB-C es correcta?
- a) Es una versión de USB con velocidad de 10 Gbit/s
- b) Es un tipo de conector reversible que puede llevar distintos protocolos y alimentación
- c) Solo transmite vídeo
- d) Es incompatible con Thunderbolt

<details><summary>Solución</summary>

**Correcta: b)** USB-C es un conector. La velocidad depende del protocolo (USB 2.0, USB 3.2, USB4, Thunderbolt).

</details>

**4.** En una impresora láser, ¿qué componente fija el tóner al papel mediante calor y presión?
- a) El tambor
- b) El fusor
- c) La cinta
- d) El cabezal

<details><summary>Solución</summary>

**Correcta: b)** El fusor fija el tóner con calor y presión. El tambor (fotoconductor) es donde el láser dibuja la imagen.

</details>

**5.** ¿Qué tipo de impresora es la más adecuada para imprimir facturas con copias en papel autocopiativo?
- a) Láser
- b) Inyección de tinta
- c) Matricial
- d) Térmica

<details><summary>Solución</summary>

**Correcta: c)** Las impresoras matriciales son de impacto, así que pueden imprimir varias copias a la vez en papel autocopiativo.

</details>

**6.** ¿Qué modelo de color utilizan las impresoras?
- a) RGB, aditivo
- b) CMYK, sustractivo
- c) HSV
- d) YUV

<details><summary>Solución</summary>

**Correcta: b)** Las impresoras usan CMYK (cian, magenta, amarillo y negro), un modelo sustractivo. Las pantallas usan RGB, aditivo.

</details>

**7.** Un disco duro gira a 10.000 rpm. ¿Cuál es su latencia rotacional media?
- a) 1,5 ms
- b) 3 ms
- c) 6 ms
- d) 10 ms

<details><summary>Solución</summary>

**Correcta: b)** Una vuelta dura 60 / 10.000 = 6 ms. La latencia media es media vuelta: **3 ms**.

</details>

**8.** ¿Qué comando o función permite que el sistema operativo indique a un SSD qué bloques ya no están en uso?
- a) DEFRAG
- b) TRIM
- c) CHKDSK
- d) FORMAT

<details><summary>Solución</summary>

**Correcta: b)** TRIM informa al SSD de los bloques libres, lo que mantiene el rendimiento y reduce el desgaste. No se debe desfragmentar un SSD.

</details>

**9.** ¿Qué tipo de celda NAND ofrece mayor durabilidad (más ciclos de escritura)?
- a) SLC
- b) MLC
- c) TLC
- d) QLC

<details><summary>Solución</summary>

**Correcta: a)** SLC guarda 1 bit por celda y es la más duradera y cara. QLC (4 bits por celda) es la más barata y la que menos ciclos soporta.

</details>

**10.** ¿Cuál es la capacidad de un disco Blu-ray de una capa?
- a) 4,7 GB
- b) 8,5 GB
- c) 25 GB
- d) 50 GB

<details><summary>Solución</summary>

**Correcta: c)** Un Blu-ray de una capa almacena 25 GB. 4,7 GB es un DVD de una capa y 8,5 GB uno de doble capa.

</details>

**11.** ¿Qué capacidad nativa tiene un cartucho LTO-9?
- a) 6 TB
- b) 12 TB
- c) 18 TB
- d) 45 TB

<details><summary>Solución</summary>

**Correcta: c)** LTO-9 tiene 18 TB nativos (45 TB comprimidos con una relación 2,5:1).

</details>

**12.** ¿Qué tecnología de panel LCD destaca por su fidelidad de color y sus amplios ángulos de visión?
- a) TN
- b) IPS
- c) VA
- d) CRT

<details><summary>Solución</summary>

**Correcta: b)** IPS ofrece los mejores colores y ángulos de visión. TN destaca por la velocidad y VA por el contraste. CRT no es LCD.

</details>

**13.** ¿Cuál es la resolución 4K UHD?
- a) 2560 × 1440
- b) 3840 × 2160
- c) 4096 × 2304
- d) 7680 × 4320

<details><summary>Solución</summary>

**Correcta: b)** 4K UHD es 3840 × 2160. 2560 × 1440 es QHD y 7680 × 4320 es 8K.

</details>

**14.** Según la Norma Técnica de Interoperabilidad de Digitalización de Documentos, ¿cuál es la resolución mínima de digitalización?
- a) 100 ppp
- b) 150 ppp
- c) 200 ppp
- d) 300 ppp

<details><summary>Solución</summary>

**Correcta: c)** La NTI de digitalización fija un mínimo de 200 píxeles por pulgada.

</details>

**15.** ¿Qué tecnología permite corregir automáticamente las hojas de respuestas de un examen tipo test?
- a) OCR
- b) ICR
- c) OMR
- d) RFID

<details><summary>Solución</summary>

**Correcta: c)** OMR (Optical Mark Recognition) detecta marcas en casillas. OCR reconoce texto impreso e ICR texto manuscrito.

</details>

**16.** ¿Qué protocolo permite realizar videoconferencias directamente en el navegador sin instalar software adicional?
- a) H.323
- b) WebRTC
- c) SNMP
- d) LDAP

<details><summary>Solución</summary>

**Correcta: b)** WebRTC está integrado en los navegadores modernos. H.323 es el estándar clásico de la ITU-T para equipos de videoconferencia.

</details>

**17.** En una multiconferencia, ¿qué elemento reenvía los flujos de audio y vídeo de cada participante sin mezclarlos?
- a) MCU
- b) SFU
- c) Gatekeeper
- d) Códec

<details><summary>Solución</summary>

**Correcta: b)** La SFU (Selective Forwarding Unit) reenvía los flujos. La MCU los mezcla en un único flujo compuesto.

</details>

**18.** ¿Qué puerto utiliza por defecto el protocolo IPP de impresión?
- a) 515
- b) 631
- c) 9100
- d) 161

<details><summary>Solución</summary>

**Correcta: b)** IPP usa el puerto 631. El 515 es LPD, el 9100 es RAW/JetDirect y el 161 es SNMP.

</details>
