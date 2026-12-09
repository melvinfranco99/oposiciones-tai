# Tema 3. SQL, procedimientos almacenados y disparadores

> **Programa oficial (resumen):** Lenguajes de interrogación de bases de datos. Estándar ANSI SQL. Procedimientos almacenados. Eventos y disparadores.

## Mapa del tema

```mermaid
mindmap
  root((SQL))
    Estándar
      SQL-86 a SQL:2023
    DDL
      CREATE
      ALTER
      DROP y TRUNCATE
      Restricciones
      Vistas e índices
    DML
      SELECT
      WHERE
      GROUP BY y HAVING
      JOIN
      Subconsultas
      UNION
      INSERT UPDATE DELETE MERGE
    DCL y TCL
      GRANT y REVOKE
      COMMIT y ROLLBACK
    Programación
      Procedimientos
      Funciones
      Cursores
      Disparadores
      Eventos
```

> [!TIP]
> **SQL se aprende escribiendo SQL.** Todos los ejemplos de este tema funcionan en el **laboratorio SQL** de la web, que tiene una base de datos de ejemplo y retos con corrección automática.

## 1. El estándar SQL

**SQL** (*Structured Query Language*) es el lenguaje estándar de las bases de datos relacionales. Nació en IBM en los años 70 (con el nombre SEQUEL) y lo estandarizan **ANSI** e **ISO** (norma **ISO/IEC 9075**).

| Versión | Novedades principales |
|---|---|
| **SQL-86** (SQL-87) | Primera versión estándar |
| SQL-89 | Integridad referencial básica |
| **SQL-92** (SQL2) | La gran revisión: `JOIN` explícitos, más tipos de datos, `CASE`, niveles de aislamiento |
| **SQL:1999** (SQL3) | **Disparadores** (*triggers*), **consultas recursivas** (`WITH RECURSIVE`), **características objeto-relacionales**, expresiones regulares |
| **SQL:2003** | **Funciones de ventana** (`OVER`), **XML**, `MERGE`, secuencias, columnas autonuméricas |
| SQL:2006 / 2008 | Más XML, `TRUNCATE`, `FETCH FIRST` |
| SQL:2011 | **Datos temporales** (tablas versionadas en el tiempo) |
| **SQL:2016** | **JSON**, reconocimiento de patrones en filas |
| **SQL:2023** | **Consultas sobre grafos de propiedades (SQL/PGQ)**, mejoras de JSON |

> [!NOTE]
> Cada fabricante añade **extensiones propias**: **PL/SQL** (Oracle), **T-SQL** (SQL Server), **PL/pgSQL** (PostgreSQL). También cambian detalles como limitar el número de filas: `LIMIT` (MySQL, PostgreSQL), `TOP` (SQL Server), `FETCH FIRST n ROWS ONLY` (el estándar, Oracle 12c+) o `ROWNUM` (Oracle antiguo).

## 2. La base de datos de ejemplo

Usaremos estas dos tablas en todo el tema:

**DEPARTAMENTO**

| id_dep | nombre | ciudad |
|---|---|---|
| 10 | Sistemas | Madrid |
| 20 | Desarrollo | Madrid |
| 30 | Atención a Usuarios | Sevilla |
| 40 | Seguridad | Valencia |

**EMPLEADO**

| id_emp | nombre | cuerpo | sueldo | id_dep | id_jefe |
|---|---|---|---|---|---|
| 1 | Ana | TIC | 3200 | 10 | NULL |
| 2 | Luis | GSI | 2600 | 10 | 1 |
| 3 | Marta | TAI | 2100 | 20 | 1 |
| 4 | Pedro | TAI | 1950 | 20 | 3 |
| 5 | Lucía | GSI | 2500 | 30 | 1 |
| 6 | Jorge | TAI | 2000 | NULL | 5 |

Fíjate en dos detalles: **Jorge no tiene departamento** (NULL) y el **departamento 40 (Seguridad) no tiene empleados**. Los usaremos para entender los *joins*.

## 3. DDL: definición de datos

### 3.1 CREATE TABLE y restricciones

```sql
CREATE TABLE departamento (
    id_dep   INTEGER       PRIMARY KEY,
    nombre   VARCHAR(50)   NOT NULL UNIQUE,
    ciudad   VARCHAR(30)   DEFAULT 'Madrid'
);

CREATE TABLE empleado (
    id_emp   INTEGER       PRIMARY KEY,
    nombre   VARCHAR(50)   NOT NULL,
    cuerpo   VARCHAR(10)   CHECK (cuerpo IN ('TIC','GSI','TAI')),
    sueldo   DECIMAL(8,2)  CHECK (sueldo > 0),
    id_dep   INTEGER,
    id_jefe  INTEGER,
    CONSTRAINT fk_emp_dep  FOREIGN KEY (id_dep)  REFERENCES departamento(id_dep)
        ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT fk_emp_jefe FOREIGN KEY (id_jefe) REFERENCES empleado(id_emp)
);
```

| Restricción | Qué garantiza |
|---|---|
| `PRIMARY KEY` | Valores **únicos y no nulos**; identifica cada fila. Solo **una** por tabla (aunque puede ser compuesta). |
| `UNIQUE` | Valores únicos (admite nulos en la mayoría de SGBD). Puede haber varias. |
| `NOT NULL` | Obligatorio |
| `CHECK` | Una condición que deben cumplir los valores |
| `DEFAULT` | Valor por defecto si no se indica otro |
| `FOREIGN KEY … REFERENCES` | **Integridad referencial**, con `ON DELETE` / `ON UPDATE` `CASCADE`, `SET NULL`, `SET DEFAULT`, `RESTRICT` o `NO ACTION` |

**Tipos de datos estándar más usados:**

| Tipo | Uso |
|---|---|
| `CHAR(n)` | Cadena de **longitud fija** (se rellena con espacios): códigos, NIF |
| `VARCHAR(n)` | Cadena de **longitud variable** hasta n |
| `INTEGER`, `SMALLINT`, `BIGINT` | Enteros |
| `DECIMAL(p,s)` / `NUMERIC(p,s)` | Números **exactos**: p dígitos en total, s decimales. `DECIMAL(8,2)` → hasta 999999,99. **Para importes.** |
| `FLOAT`, `REAL`, `DOUBLE PRECISION` | Coma flotante (aproximados) |
| `DATE`, `TIME`, `TIMESTAMP` | Fecha, hora, fecha y hora |
| `BOOLEAN` | Verdadero / falso |
| `BLOB` / `CLOB` | Objetos grandes binarios / de texto |

### 3.2 ALTER, DROP y TRUNCATE

```sql
ALTER TABLE empleado ADD email VARCHAR(100);           -- añadir una columna
ALTER TABLE empleado DROP COLUMN email;                -- quitarla
ALTER TABLE empleado ADD CONSTRAINT ck_sueldo CHECK (sueldo < 10000);
ALTER TABLE empleado RENAME TO personal;               -- renombrar (varía según el SGBD)

DROP TABLE empleado;        -- elimina la tabla entera (estructura y datos)
TRUNCATE TABLE empleado;    -- vacía la tabla pero mantiene la estructura
```

| | `DELETE FROM t` | `TRUNCATE TABLE t` | `DROP TABLE t` |
|---|---|---|---|
| Tipo | **DML** | **DDL** | **DDL** |
| Qué elimina | Filas (todas o las del `WHERE`) | **Todas** las filas | **La tabla** (estructura + datos + índices) |
| `WHERE` | **Sí** | No | No |
| Dispara triggers de borrado | Sí | No | No |
| Se puede deshacer con ROLLBACK | Sí | Normalmente no (depende del SGBD) | Normalmente no |
| Velocidad | Lenta (fila a fila, registra cada fila) | **Muy rápida** | Rápida |

### 3.3 Vistas e índices

```sql
-- Vista: una consulta guardada que se usa como una tabla
CREATE VIEW v_empleados_madrid AS
SELECT e.nombre, e.cuerpo, d.nombre AS departamento
FROM empleado e JOIN departamento d ON e.id_dep = d.id_dep
WHERE d.ciudad = 'Madrid';

SELECT * FROM v_empleados_madrid;

-- Índice: acelera las búsquedas por esa columna
CREATE INDEX idx_emp_cuerpo ON empleado(cuerpo);
CREATE UNIQUE INDEX idx_dep_nombre ON departamento(nombre);
```

## 4. DML: la sentencia SELECT

### 4.1 Sintaxis completa y orden de ejecución

```sql
SELECT   [DISTINCT] columnas, expresiones, funciones de agregado   -- 5
FROM     tablas y JOINs                                           -- 1
WHERE    condiciones sobre las filas                              -- 2
GROUP BY columnas de agrupación                                   -- 3
HAVING   condiciones sobre los grupos                             -- 4
ORDER BY columnas [ASC | DESC]                                    -- 6
```

> [!IMPORTANT]
> **El orden en que se escribe no es el orden en que se ejecuta.** El SGBD procesa: **FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY**. Por eso:
> * En el `WHERE` **no se pueden usar funciones de agregado** (los grupos aún no existen).
> * En el `WHERE` **no se pueden usar los alias** definidos en el SELECT (aún no se han calculado), pero en el `ORDER BY` sí.

```mermaid
flowchart LR
    F["1. FROM / JOIN<br/>(qué tablas)"] --> W["2. WHERE<br/>(filtra filas)"] --> G["3. GROUP BY<br/>(forma grupos)"] --> H["4. HAVING<br/>(filtra grupos)"] --> S["5. SELECT<br/>(elige columnas)"] --> O["6. ORDER BY<br/>(ordena)"]
```

### 4.2 Consultas básicas y filtros

```sql
SELECT * FROM empleado;                               -- todas las columnas
SELECT nombre, sueldo * 14 AS sueldo_anual FROM empleado;   -- expresiones y alias
SELECT DISTINCT cuerpo FROM empleado;                 -- sin repetidos: TIC, GSI, TAI
```

| Operador | Ejemplo | Resultado con nuestros datos |
|---|---|---|
| `=`, `<>` (o `!=`), `<`, `>`, `<=`, `>=` | `WHERE sueldo >= 2500` | Ana, Luis, Lucía |
| `BETWEEN a AND b` (**incluye** los extremos) | `WHERE sueldo BETWEEN 2000 AND 2500` | Marta, Lucía, Jorge |
| `IN (lista)` | `WHERE cuerpo IN ('GSI','TIC')` | Ana, Luis, Lucía |
| `LIKE` con comodines: **`%`** = cualquier secuencia (incluso vacía), **`_`** = **un** carácter | `WHERE nombre LIKE 'L%'` | Luis, Lucía |
| | `WHERE nombre LIKE '_u%'` | Luis, Lucía (la 2.ª letra es «u») |
| `IS NULL` / `IS NOT NULL` | `WHERE id_dep IS NULL` | Jorge |
| `AND`, `OR`, `NOT` | `WHERE cuerpo = 'TAI' AND sueldo > 2000` | Marta |

```sql
SELECT nombre, sueldo
FROM empleado
WHERE cuerpo = 'TAI'
ORDER BY sueldo DESC;     -- Marta 2100, Jorge 2000, Pedro 1950
```

> [!WARNING]
> **Nunca escribas `= NULL`**. NULL significa «desconocido», y cualquier comparación con NULL da **UNKNOWN** (ni verdadero ni falso). `WHERE id_dep = NULL` no devuelve **ninguna fila**. Hay que usar **`IS NULL`**.

**Lógica de tres valores (TRUE, FALSE, UNKNOWN):**

| | `TRUE AND UNKNOWN` | `FALSE AND UNKNOWN` | `TRUE OR UNKNOWN` | `FALSE OR UNKNOWN` | `NOT UNKNOWN` |
|---|---|---|---|---|---|
| Resultado | UNKNOWN | **FALSE** | **TRUE** | UNKNOWN | UNKNOWN |

El `WHERE` solo devuelve las filas en las que la condición es **TRUE**.

### 4.3 Funciones de agregado

| Función | Qué calcula | ¿Cuenta los NULL? |
|---|---|---|
| `COUNT(*)` | Número de **filas** | **Sí** (cuenta filas, no valores) |
| `COUNT(columna)` | Número de valores **no nulos** de la columna | **No** |
| `COUNT(DISTINCT columna)` | Valores distintos no nulos | No |
| `SUM(col)` | Suma | Ignora los NULL |
| `AVG(col)` | Media | **Ignora los NULL** (no los cuenta como 0) |
| `MAX(col)` / `MIN(col)` | Máximo / mínimo | Ignora los NULL |

**Ejemplo con nuestros datos:**

```sql
SELECT COUNT(*), COUNT(id_dep), COUNT(DISTINCT cuerpo), MAX(sueldo), AVG(sueldo)
FROM empleado;
```

| COUNT(*) | COUNT(id_dep) | COUNT(DISTINCT cuerpo) | MAX(sueldo) | AVG(sueldo) |
|---|---|---|---|---|
| **6** | **5** (Jorge tiene NULL) | 3 | 3200 | 2391,67 |

### 4.4 GROUP BY y HAVING

```sql
SELECT cuerpo, COUNT(*) AS num, AVG(sueldo) AS media
FROM empleado
GROUP BY cuerpo;
```

| cuerpo | num | media |
|---|---|---|
| TIC | 1 | 3200,00 |
| GSI | 2 | 2550,00 |
| TAI | 3 | 2016,67 |

```sql
SELECT cuerpo, COUNT(*) AS num
FROM empleado
WHERE sueldo > 1950          -- 1º se filtran FILAS (fuera Pedro)
GROUP BY cuerpo
HAVING COUNT(*) >= 2;        -- 2º se filtran GRUPOS
```

| cuerpo | num |
|---|---|
| GSI | 2 |
| TAI | 2 (Marta y Jorge) |

| `WHERE` | `HAVING` |
|---|---|
| Filtra **filas** | Filtra **grupos** |
| **Antes** de agrupar | **Después** de agrupar |
| **No** admite funciones de agregado | **Sí** admite funciones de agregado |

> [!IMPORTANT]
> **Regla de oro del GROUP BY:** toda columna del `SELECT` que **no** esté dentro de una función de agregado **debe aparecer en el `GROUP BY`**. `SELECT cuerpo, nombre, COUNT(*) FROM empleado GROUP BY cuerpo` es **incorrecto** en SQL estándar.

### 4.5 Combinaciones de tablas (JOIN)

```mermaid
flowchart LR
    subgraph INNER["INNER JOIN"]
      I1["Solo las filas<br/>con coincidencia<br/>en ambas tablas"]
    end
    subgraph LEFT["LEFT JOIN"]
      L1["Todas las de la IZQUIERDA<br/>+ las coincidencias<br/>(NULL si no hay)"]
    end
    subgraph RIGHT["RIGHT JOIN"]
      R1["Todas las de la DERECHA<br/>+ las coincidencias"]
    end
    subgraph FULL["FULL OUTER JOIN"]
      F1["Todas las de AMBAS"]
    end
```

**INNER JOIN** (solo los que coinciden):

```sql
SELECT e.nombre, d.nombre AS departamento
FROM empleado e
INNER JOIN departamento d ON e.id_dep = d.id_dep;
```

→ **5 filas**: Ana-Sistemas, Luis-Sistemas, Marta-Desarrollo, Pedro-Desarrollo, Lucía-Atención a Usuarios. **Jorge no sale** (no tiene departamento) y **Seguridad tampoco** (no tiene empleados).

**LEFT JOIN** (todos los empleados, tengan o no departamento):

```sql
SELECT e.nombre, d.nombre AS departamento
FROM empleado e
LEFT JOIN departamento d ON e.id_dep = d.id_dep;
```

→ **6 filas**: las 5 anteriores + **Jorge con departamento NULL**.

**Departamentos sin empleados** (patrón muy preguntado):

```sql
SELECT d.nombre
FROM departamento d
LEFT JOIN empleado e ON e.id_dep = d.id_dep
WHERE e.id_emp IS NULL;
```

→ **Seguridad**.

**FULL OUTER JOIN** → **7 filas**: los 5 que coinciden + Jorge (sin departamento) + Seguridad (sin empleados).

**CROSS JOIN** (producto cartesiano): todas las combinaciones → 6 × 4 = **24 filas**.

**Autocombinación (*self join*):** una tabla consigo misma, usando alias.

```sql
-- Cada empleado con el nombre de su jefe
SELECT e.nombre AS empleado, j.nombre AS jefe
FROM empleado e
LEFT JOIN empleado j ON e.id_jefe = j.id_emp;
```

| empleado | jefe |
|---|---|
| Ana | NULL |
| Luis | Ana |
| Marta | Ana |
| Pedro | Marta |
| Lucía | Ana |
| Jorge | Lucía |

**Otras formas:** `NATURAL JOIN` (combina automáticamente por las columnas con el **mismo nombre**; peligroso) y `JOIN … USING (columna)`. La **sintaxis antigua** (SQL-89) ponía la condición en el WHERE: `FROM empleado e, departamento d WHERE e.id_dep = d.id_dep`.

> [!TIP]
> **Cuántas filas devuelve un *join*** es una pregunta típica de supuesto. Hazlo siempre a mano: busca qué filas **no tienen pareja** (NULL en la clave ajena, o valores sin referencias) y aplica la regla de cada tipo de *join*.

### 4.6 Subconsultas

Una **subconsulta** es un SELECT dentro de otra sentencia.

```sql
-- Escalar (devuelve un solo valor): empleados que ganan más que la media (2391,67)
SELECT nombre, sueldo FROM empleado
WHERE sueldo > (SELECT AVG(sueldo) FROM empleado);
-- Ana 3200, Luis 2600, Lucía 2500

-- Con IN (devuelve una lista)
SELECT nombre FROM empleado
WHERE id_dep IN (SELECT id_dep FROM departamento WHERE ciudad = 'Madrid');
-- Ana, Luis, Marta, Pedro

-- Con EXISTS: departamentos que tienen al menos un empleado TAI
SELECT d.nombre FROM departamento d
WHERE EXISTS (SELECT 1 FROM empleado e WHERE e.id_dep = d.id_dep AND e.cuerpo = 'TAI');
-- Desarrollo
```

| Operador | Significado |
|---|---|
| `IN` / `NOT IN` | El valor está (o no) en la lista devuelta |
| `EXISTS` / `NOT EXISTS` | La subconsulta devuelve **al menos una fila** (o ninguna) |
| `= ANY` / `> ANY` (= `SOME`) | Se cumple **para alguno** de los valores. `= ANY` equivale a `IN`. |
| `> ALL` | Se cumple **para todos** los valores. `> ALL (subconsulta)` = mayor que el máximo. |

**Subconsulta correlacionada:** hace referencia a la consulta **exterior** y se evalúa **una vez por cada fila** exterior.

```sql
-- Empleados que ganan más que la media de SU departamento
SELECT e.nombre, e.sueldo
FROM empleado e
WHERE e.sueldo > (SELECT AVG(e2.sueldo) FROM empleado e2 WHERE e2.id_dep = e.id_dep);
-- Ana (3200 > 2900 de Sistemas) y Marta (2100 > 2025 de Desarrollo)
```

> [!WARNING]
> **`NOT IN` con NULL:** si la subconsulta devuelve algún **NULL**, `NOT IN` **no devuelve ninguna fila** (porque `x <> NULL` es UNKNOWN). Usa `NOT EXISTS` en su lugar.

### 4.7 Operaciones de conjuntos

```sql
SELECT nombre FROM empleado WHERE cuerpo = 'TAI'
UNION                          -- une y QUITA duplicados
SELECT nombre FROM empleado WHERE sueldo > 2500;
```

| Operador | Resultado |
|---|---|
| `UNION` | Filas de ambas consultas **sin duplicados** |
| `UNION ALL` | Filas de ambas **con duplicados** (más rápido) |
| `INTERSECT` | Filas **comunes** a ambas |
| `EXCEPT` (`MINUS` en Oracle) | Filas de la primera que **no** están en la segunda |

**Requisito:** las dos consultas deben tener el **mismo número de columnas** y **tipos compatibles**.

### 4.8 Otras construcciones útiles

```sql
-- CASE: lógica condicional
SELECT nombre,
       CASE WHEN sueldo >= 2500 THEN 'Alto'
            WHEN sueldo >= 2000 THEN 'Medio'
            ELSE 'Bajo' END AS tramo
FROM empleado;

-- COALESCE: primer valor no nulo
SELECT nombre, COALESCE(id_dep, 0) AS departamento FROM empleado;

-- Limitar filas (estándar)
SELECT nombre, sueldo FROM empleado ORDER BY sueldo DESC FETCH FIRST 3 ROWS ONLY;

-- CTE (Common Table Expression) con WITH
WITH medias AS (
    SELECT id_dep, AVG(sueldo) AS media FROM empleado GROUP BY id_dep
)
SELECT d.nombre, m.media
FROM medias m JOIN departamento d ON d.id_dep = m.id_dep;

-- Funciones de ventana (SQL:2003): ranking de sueldos dentro de cada cuerpo
SELECT nombre, cuerpo, sueldo,
       RANK() OVER (PARTITION BY cuerpo ORDER BY sueldo DESC) AS puesto
FROM empleado;
```

**Funciones habituales:** de cadena (`UPPER`, `LOWER`, `SUBSTRING`, `TRIM`, `LENGTH`, `CONCAT` o `||`), numéricas (`ROUND`, `ABS`, `MOD`), de fecha (`CURRENT_DATE`, `CURRENT_TIMESTAMP`, `EXTRACT(YEAR FROM fecha)`) y de conversión (`CAST(x AS tipo)`).

## 5. DML: INSERT, UPDATE, DELETE y MERGE

```sql
-- Insertar una fila
INSERT INTO empleado (id_emp, nombre, cuerpo, sueldo, id_dep)
VALUES (7, 'Sara', 'TAI', 2050, 40);

-- Insertar varias filas desde una consulta
INSERT INTO historico_empleados (id_emp, nombre)
SELECT id_emp, nombre FROM empleado WHERE cuerpo = 'TAI';

-- Actualizar: subida del 2 % a los TAI
UPDATE empleado SET sueldo = sueldo * 1.02 WHERE cuerpo = 'TAI';

-- Borrar
DELETE FROM empleado WHERE id_emp = 7;

-- MERGE (SQL:2003): inserta o actualiza según exista o no ("upsert")
MERGE INTO empleado e
USING nuevos n ON (e.id_emp = n.id_emp)
WHEN MATCHED THEN UPDATE SET e.sueldo = n.sueldo
WHEN NOT MATCHED THEN INSERT (id_emp, nombre, sueldo) VALUES (n.id_emp, n.nombre, n.sueldo);
```

> [!CAUTION]
> **Un `UPDATE` o `DELETE` sin `WHERE` afecta a TODAS las filas.** Antes de ejecutarlo, prueba el `WHERE` con un `SELECT`, y trabaja dentro de una transacción para poder hacer `ROLLBACK`.

## 6. DCL y TCL

```sql
-- Conceder y retirar permisos
GRANT SELECT, INSERT ON empleado TO usuario_rrhh;
GRANT SELECT ON v_empleados_madrid TO PUBLIC;
GRANT UPDATE (sueldo) ON empleado TO jefe_nominas WITH GRANT OPTION;  -- puede concederlo a otros
REVOKE INSERT ON empleado FROM usuario_rrhh;

-- Roles
CREATE ROLE consulta;
GRANT SELECT ON empleado TO consulta;
GRANT consulta TO ana, luis;

-- Transacciones
START TRANSACTION;          -- o BEGIN
UPDATE empleado SET sueldo = sueldo + 100 WHERE id_emp = 3;
SAVEPOINT tras_subida;
DELETE FROM empleado WHERE id_emp = 4;
ROLLBACK TO SAVEPOINT tras_subida;   -- deshace solo el DELETE
COMMIT;                               -- confirma la subida
```

* `WITH GRANT OPTION`: el usuario que recibe el privilegio **puede concederlo a otros**.
* `REVOKE … CASCADE`: retira también los privilegios que ese usuario concedió a otros.
* **Privilegios de sistema** (crear tablas, crear usuarios) frente a **privilegios de objeto** (SELECT, INSERT, UPDATE, DELETE, EXECUTE sobre un objeto concreto).

## 7. Procedimientos almacenados y funciones

Un **procedimiento almacenado** es un programa guardado **dentro del servidor de base de datos**, escrito en una extensión procedimental de SQL (variables, condiciones, bucles, manejo de errores).

**Ventajas:**

* **Rendimiento:** se ejecutan en el servidor, cerca de los datos, y **reducen el tráfico de red** (una llamada en vez de muchas sentencias).
* **Reutilización** y **centralización** de la lógica de negocio.
* **Seguridad:** se puede dar permiso de **ejecutar** el procedimiento sin dar acceso directo a las tablas.
* Ayudan a prevenir la **inyección SQL** (si usan parámetros).

**Inconvenientes:** dependencia del fabricante (cada SGBD tiene su lenguaje), más difícil de versionar y probar, carga en el servidor de BD.

**Ejemplo en PL/SQL (Oracle):**

```sql
CREATE OR REPLACE PROCEDURE subir_sueldo (
    p_cuerpo     IN  VARCHAR2,
    p_porcentaje IN  NUMBER,
    p_afectados  OUT NUMBER
) AS
BEGIN
    UPDATE empleado
       SET sueldo = sueldo * (1 + p_porcentaje / 100)
     WHERE cuerpo = p_cuerpo;
    p_afectados := SQL%ROWCOUNT;
    COMMIT;
EXCEPTION
    WHEN OTHERS THEN
        ROLLBACK;
        RAISE;
END subir_sueldo;
/
-- Llamada
DECLARE n NUMBER;
BEGIN
    subir_sueldo('TAI', 2, n);
    DBMS_OUTPUT.PUT_LINE('Empleados actualizados: ' || n);
END;
```

**Ejemplo en T-SQL (SQL Server):**

```sql
CREATE PROCEDURE dbo.EmpleadosPorDepartamento @id_dep INT
AS
BEGIN
    SELECT nombre, cuerpo, sueldo FROM empleado WHERE id_dep = @id_dep;
END;
GO
EXEC dbo.EmpleadosPorDepartamento @id_dep = 10;
```

**Tipos de parámetros:** **IN** (entrada, el más habitual), **OUT** (salida) e **IN OUT** (entrada y salida).

| | Procedimiento | Función |
|---|---|---|
| Devuelve | Nada (o valores por parámetros OUT) | **Un valor** con `RETURN` |
| Uso dentro de un SELECT | **No** | **Sí** (`SELECT nombre, calcular_irpf(sueldo) FROM empleado`) |
| Llamada | `CALL` / `EXEC` / bloque anónimo | En expresiones |

**Cursores:** permiten recorrer **fila a fila** el resultado de una consulta dentro de un procedimiento (`DECLARE` → `OPEN` → `FETCH` en un bucle → `CLOSE`). Son menos eficientes que operar por conjuntos: úsalos solo cuando sea necesario.

```sql
-- PL/SQL: cursor implícito en un bucle FOR
BEGIN
    FOR r IN (SELECT nombre, sueldo FROM empleado WHERE cuerpo = 'TAI') LOOP
        DBMS_OUTPUT.PUT_LINE(r.nombre || ': ' || r.sueldo);
    END LOOP;
END;
```

**Excepciones:** bloques `EXCEPTION WHEN …` (PL/SQL) o `BEGIN TRY … END TRY BEGIN CATCH … END CATCH` (T-SQL) para tratar los errores.

## 8. Disparadores (triggers)

Un **disparador** (*trigger*) es un procedimiento que se ejecuta **automáticamente** cuando ocurre un **evento** sobre una tabla (INSERT, UPDATE o DELETE). Se estandarizaron en **SQL:1999**.

| Característica | Opciones |
|---|---|
| **Momento** | **`BEFORE`** (antes del evento: validar o modificar los datos que se van a guardar), **`AFTER`** (después: auditoría, actualizar otras tablas), **`INSTEAD OF`** (en lugar del evento: típico en **vistas** no actualizables) |
| **Evento** | `INSERT`, `UPDATE` (opcionalmente `OF columna`), `DELETE` |
| **Nivel** | **De fila** (`FOR EACH ROW`: se ejecuta **una vez por cada fila** afectada) o **de sentencia** (una sola vez por sentencia, aunque afecte a muchas filas) |
| **Valores** | En los disparadores de fila: **`NEW`** (el valor nuevo, en INSERT y UPDATE) y **`OLD`** (el valor anterior, en UPDATE y DELETE). En Oracle se escriben `:NEW` y `:OLD`; en SQL Server se usan las tablas virtuales `inserted` y `deleted`. |
| **Condición** | `WHEN (condición)` opcional |

**Ejemplo: auditoría de cambios de sueldo (PL/SQL).**

```sql
CREATE TABLE auditoria_sueldos (
    id_emp       INTEGER,
    sueldo_antes DECIMAL(8,2),
    sueldo_nuevo DECIMAL(8,2),
    usuario      VARCHAR(30),
    fecha        TIMESTAMP
);

CREATE OR REPLACE TRIGGER trg_audita_sueldo
AFTER UPDATE OF sueldo ON empleado
FOR EACH ROW
WHEN (NEW.sueldo <> OLD.sueldo)
BEGIN
    INSERT INTO auditoria_sueldos
    VALUES (:OLD.id_emp, :OLD.sueldo, :NEW.sueldo, USER, SYSTIMESTAMP);
END;
/
```

**Ejemplo: validación antes de insertar (MySQL).**

```sql
CREATE TRIGGER trg_valida_sueldo
BEFORE INSERT ON empleado
FOR EACH ROW
BEGIN
    IF NEW.sueldo < 1000 THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Sueldo inferior al mínimo';
    END IF;
END;
```

| Usos de los disparadores | Riesgos |
|---|---|
| **Auditoría** (quién cambió qué y cuándo) | Lógica «oculta» difícil de seguir y depurar |
| Reglas de negocio e **integridad compleja** que no se pueden expresar con CHECK | **Disparadores en cascada** (uno dispara otro) |
| Mantener datos derivados o réplicas | **Tablas mutantes** (en Oracle, un trigger de fila no puede consultar la tabla que se está modificando) |
| Hacer actualizables las vistas (`INSTEAD OF`) | Rendimiento en cargas masivas |

**Otros tipos de disparadores:** de **DDL** (se disparan con `CREATE`, `ALTER`, `DROP`: útiles para auditar cambios de estructura) y de **base de datos o sistema** (`LOGON`, `LOGOFF`, `STARTUP`, `SERVERERROR`).

## 9. Eventos programados

Los **eventos** son tareas que el SGBD ejecuta **según un calendario** (como el `cron` de Linux), no como reacción a un cambio de datos.

```sql
-- MySQL: borrar cada noche las sesiones caducadas
CREATE EVENT ev_limpia_sesiones
ON SCHEDULE EVERY 1 DAY STARTS '2026-12-10 03:00:00'
DO
    DELETE FROM sesiones WHERE caduca < NOW();
```

| SGBD | Mecanismo |
|---|---|
| MySQL / MariaDB | `CREATE EVENT` (requiere el **programador de eventos** activado: `event_scheduler = ON`) |
| Oracle | **`DBMS_SCHEDULER`** (antes `DBMS_JOB`) |
| SQL Server | **Trabajos del Agente SQL Server** (*SQL Server Agent jobs*) |
| PostgreSQL | Extensión **pg_cron** o el `cron` del sistema |

| | **Disparador** | **Evento** |
|---|---|---|
| Se ejecuta cuando… | Ocurre un **INSERT, UPDATE o DELETE** (o DDL, logon…) | Llega una **fecha y hora** programada |
| Ejemplo | Auditar cada cambio de sueldo | Calcular estadísticas cada noche |

## 10. SQL desde las aplicaciones e inyección SQL

Las aplicaciones ejecutan SQL mediante **API** como **JDBC** (Java), **ODBC**, ADO.NET (.NET), PDO (PHP) o DB-API (Python), o mediante **ORM** (Hibernate/JPA, Entity Framework).

> [!CAUTION]
> **Inyección SQL:** si una aplicación construye la consulta **concatenando** lo que escribe el usuario, un atacante puede alterar la sentencia.

```java
// ❌ VULNERABLE
String sql = "SELECT * FROM usuarios WHERE login = '" + login + "' AND clave = '" + clave + "'";
// Si el atacante escribe como login:   ' OR '1'='1' --
// La consulta queda: ... WHERE login = '' OR '1'='1' --' AND clave = ''   → ¡entra sin contraseña!

// ✅ SEGURO: consultas parametrizadas (PreparedStatement)
PreparedStatement ps = con.prepareStatement(
    "SELECT * FROM usuarios WHERE login = ? AND clave_hash = ?");
ps.setString(1, login);
ps.setString(2, hash(clave));
ResultSet rs = ps.executeQuery();
```

**Defensas:** **consultas parametrizadas** (*prepared statements*) como medida principal, procedimientos almacenados con parámetros, **validación** de entradas (listas blancas), **mínimo privilegio** del usuario de la BD y un WAF. Lo ampliarás en el tema 8 (OWASP).

## 11. Resumen para repasar

* **SQL = ISO/IEC 9075.** SQL-92 (*joins*), **SQL:1999 (triggers, recursividad, objetos)**, SQL:2003 (ventana, MERGE, XML), SQL:2016 (JSON), SQL:2023 (grafos).
* **Orden de ejecución: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY.**
* **WHERE filtra filas (sin agregados); HAVING filtra grupos (con agregados).** Lo que no está agregado en el SELECT, **al GROUP BY**.
* **`LIKE`: `%` = cualquier secuencia; `_` = un carácter. `BETWEEN` incluye los extremos. `IS NULL`, nunca `= NULL`.**
* **COUNT(*) cuenta filas; COUNT(col) ignora los NULL; AVG ignora los NULL.**
* **INNER** (coincidencias), **LEFT/RIGHT** (todas las de un lado), **FULL** (todas), **CROSS** (n × m). «Sin pareja» = LEFT JOIN + `IS NULL`.
* **UNION** quita duplicados; **UNION ALL** no. **NOT IN con NULL → vacío**: usa NOT EXISTS.
* **DELETE (DML, con WHERE) / TRUNCATE (DDL, todo) / DROP (DDL, la tabla).**
* **GRANT … WITH GRANT OPTION**; **REVOKE … CASCADE**; **SAVEPOINT** y **ROLLBACK TO**.
* **Procedimiento** (IN, OUT, IN OUT; no se usa en un SELECT) frente a **función** (devuelve un valor; sí en un SELECT).
* **Trigger:** BEFORE, AFTER, INSTEAD OF; de fila (**NEW/OLD**) o de sentencia. **Evento:** programado por tiempo.
* **Inyección SQL → consultas parametrizadas.**

## 🧪 Test de autoevaluación

*Las preguntas 1 a 8 usan las tablas EMPLEADO y DEPARTAMENTO del apartado 2.*

**1.** ¿Cuántas filas devuelve `SELECT * FROM empleado e INNER JOIN departamento d ON e.id_dep = d.id_dep;`?
- a) 4
- b) 5
- c) 6
- d) 24

<details><summary>Solución</summary>

**Correcta: b)** Jorge no tiene departamento y no aparece. Los otros 5 empleados sí tienen pareja.

</details>

**2.** ¿Cuántas filas devuelve un LEFT JOIN de EMPLEADO (izquierda) con DEPARTAMENTO?
- a) 4
- b) 5
- c) 6
- d) 7

<details><summary>Solución</summary>

**Correcta: c)** El LEFT JOIN devuelve todos los empleados (6), Jorge con los datos del departamento a NULL.

</details>

**3.** ¿Qué devuelve `SELECT COUNT(id_dep) FROM empleado;`?
- a) 4
- b) 5
- c) 6
- d) 3

<details><summary>Solución</summary>

**Correcta: b)** COUNT(columna) no cuenta los NULL. Jorge tiene id_dep NULL, así que el resultado es 5. COUNT(*) devolvería 6.

</details>

**4.** ¿Qué empleados devuelve `SELECT nombre FROM empleado WHERE nombre LIKE '_u%';`?
- a) Luis y Lucía
- b) Solo Luis
- c) Ana y Lucía
- d) Ninguno

<details><summary>Solución</summary>

**Correcta: a)** `_` representa exactamente un carácter y `%` cualquier secuencia. Luis y Lucía tienen una «u» en la segunda posición.

</details>

**5.** ¿Qué devuelve `SELECT nombre FROM empleado WHERE id_dep = NULL;`?
- a) Jorge
- b) Todos los empleados
- c) Ninguna fila
- d) Un error de sintaxis

<details><summary>Solución</summary>

**Correcta: c)** Cualquier comparación con NULL mediante = da UNKNOWN, así que no se devuelve ninguna fila. Hay que usar IS NULL.

</details>

**6.** ¿Qué cuerpos devuelve esta consulta?

```sql
SELECT cuerpo FROM empleado GROUP BY cuerpo HAVING AVG(sueldo) > 2500;
```
- a) TIC
- b) TIC y GSI
- c) GSI y TAI
- d) Todos

<details><summary>Solución</summary>

**Correcta: b)** Medias: TIC 3200, GSI 2550 y TAI 2016,67. Solo TIC y GSI superan los 2500.

</details>

**7.** ¿Qué consulta obtiene los departamentos que no tienen ningún empleado?
- a) `SELECT d.nombre FROM departamento d INNER JOIN empleado e ON e.id_dep = d.id_dep WHERE e.id_emp IS NULL`
- b) `SELECT d.nombre FROM departamento d LEFT JOIN empleado e ON e.id_dep = d.id_dep WHERE e.id_emp IS NULL`
- c) `SELECT d.nombre FROM departamento d WHERE d.id_dep IN (SELECT id_dep FROM empleado)`
- d) `SELECT d.nombre FROM departamento d WHERE d.id_dep = NULL`

<details><summary>Solución</summary>

**Correcta: b)** El LEFT JOIN conserva todos los departamentos, y los que no tienen pareja tienen e.id_emp a NULL. Con un INNER JOIN nunca habría filas sin pareja.

</details>

**8.** ¿Cuántas filas devuelve `SELECT * FROM empleado CROSS JOIN departamento;`?
- a) 6
- b) 10
- c) 24
- d) 5

<details><summary>Solución</summary>

**Correcta: c)** El producto cartesiano combina las 6 filas de EMPLEADO con las 4 de DEPARTAMENTO: 6 × 4 = 24.

</details>

**9.** ¿Cuál es el orden lógico de ejecución de las cláusulas de una consulta SELECT?
- a) SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY
- b) FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY
- c) FROM, SELECT, WHERE, GROUP BY, ORDER BY, HAVING
- d) WHERE, FROM, SELECT, GROUP BY, HAVING, ORDER BY

<details><summary>Solución</summary>

**Correcta: b)** Primero se determinan las tablas (FROM), se filtran las filas (WHERE), se agrupa, se filtran los grupos (HAVING), se calculan las columnas (SELECT) y se ordena.

</details>

**10.** ¿Cuál de las siguientes afirmaciones sobre WHERE y HAVING es correcta?
- a) WHERE filtra grupos y HAVING filtra filas
- b) En WHERE se pueden usar funciones de agregado
- c) HAVING se aplica después de agrupar y admite funciones de agregado
- d) HAVING solo puede usarse sin GROUP BY

<details><summary>Solución</summary>

**Correcta: c)** HAVING filtra los grupos después del GROUP BY y puede usar funciones como COUNT o AVG. WHERE filtra filas antes de agrupar.

</details>

**11.** ¿Qué diferencia hay entre UNION y UNION ALL?
- a) UNION ALL elimina los duplicados
- b) UNION elimina los duplicados y UNION ALL los conserva
- c) UNION solo une dos tablas y UNION ALL varias
- d) No hay diferencia

<details><summary>Solución</summary>

**Correcta: b)** UNION elimina las filas duplicadas (y por eso es más costosa). UNION ALL las mantiene.

</details>

**12.** ¿Qué sentencia elimina todas las filas de una tabla, es DDL y no admite cláusula WHERE?
- a) DELETE
- b) DROP
- c) TRUNCATE
- d) REMOVE

<details><summary>Solución</summary>

**Correcta: c)** TRUNCATE vacía la tabla conservando su estructura. DELETE es DML y admite WHERE; DROP elimina la tabla entera.

</details>

**13.** ¿Qué permite la cláusula WITH GRANT OPTION de la sentencia GRANT?
- a) Conceder el privilegio a todos los usuarios
- b) Que el usuario que recibe el privilegio pueda concederlo a su vez a otros
- c) Conceder el privilegio de forma temporal
- d) Conceder todos los privilegios sobre la tabla

<details><summary>Solución</summary>

**Correcta: b)** Con WITH GRANT OPTION el receptor puede conceder ese mismo privilegio a otros usuarios.

</details>

**14.** En un disparador de nivel de fila asociado a un UPDATE, ¿cómo se accede al valor que tenía una columna antes de la modificación?
- a) Con NEW
- b) Con OLD
- c) Con PREVIOUS
- d) No es posible

<details><summary>Solución</summary>

**Correcta: b)** OLD contiene los valores anteriores y NEW los nuevos. En un INSERT solo existe NEW y en un DELETE solo OLD.

</details>

**15.** ¿Qué tipo de disparador se utiliza típicamente para hacer actualizable una vista compleja?
- a) BEFORE
- b) AFTER
- c) INSTEAD OF
- d) FOR EACH STATEMENT

<details><summary>Solución</summary>

**Correcta: c)** Un disparador INSTEAD OF se ejecuta en lugar de la operación, lo que permite traducir un INSERT o UPDATE sobre la vista en operaciones sobre las tablas base.

</details>

**16.** Un UPDATE modifica 50 filas de una tabla que tiene un disparador AFTER UPDATE FOR EACH ROW. ¿Cuántas veces se ejecuta el disparador?
- a) 1
- b) 50
- c) 51
- d) 0

<details><summary>Solución</summary>

**Correcta: b)** Un disparador de nivel de fila se ejecuta una vez por cada fila afectada. Uno de nivel de sentencia se ejecutaría una sola vez.

</details>

**17.** ¿Qué diferencia principal hay entre una función y un procedimiento almacenado?
- a) La función devuelve un valor y puede usarse dentro de una sentencia SELECT
- b) El procedimiento devuelve siempre un valor
- c) Las funciones no admiten parámetros
- d) Los procedimientos solo existen en SQL Server

<details><summary>Solución</summary>

**Correcta: a)** La función devuelve un valor con RETURN y puede usarse en expresiones. El procedimiento no devuelve un valor directamente (puede usar parámetros OUT).

</details>

**18.** ¿Cuál es la medida principal para prevenir la inyección SQL?
- a) Cifrar la base de datos
- b) Usar consultas parametrizadas (prepared statements)
- c) Usar el nivel de aislamiento SERIALIZABLE
- d) Usar UNION en lugar de JOIN

<details><summary>Solución</summary>

**Correcta: b)** Las consultas parametrizadas separan el código SQL de los datos del usuario, de modo que estos nunca se interpretan como SQL.

</details>

**19.** ¿En qué versión del estándar SQL se incorporaron los disparadores?
- a) SQL-86
- b) SQL-92
- c) SQL:1999
- d) SQL:2016

<details><summary>Solución</summary>

**Correcta: c)** SQL:1999 (SQL3) incorporó los disparadores, las consultas recursivas y las características objeto-relacionales.

</details>

**20.** ¿Qué mecanismo de MySQL permite ejecutar automáticamente una sentencia cada noche a las 3:00?
- a) Un disparador AFTER INSERT
- b) Un evento creado con CREATE EVENT
- c) Una vista materializada
- d) Un cursor

<details><summary>Solución</summary>

**Correcta: b)** Los eventos (CREATE EVENT … ON SCHEDULE) se ejecutan según un calendario. Los disparadores reaccionan a cambios en los datos.

</details>
