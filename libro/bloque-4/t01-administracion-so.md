# Tema 1. Administración del sistema operativo y del software de base

> **Programa oficial (resumen):** Administración del sistema operativo y software de base. Funciones y responsabilidades. Control de cambios de los programas de una instalación.

## Mapa del tema

```mermaid
mindmap
  root((Administración de SO))
    Funciones
      Usuarios y grupos
      Permisos
      Procesos y servicios
      Almacenamiento
      Software y parches
      Registros y monitorización
      Copias
    Linux
      Jerarquía de ficheros
      Comandos
      systemd
      cron
      Paquetes
    Windows Server
      Active Directory
      GPO
      PowerShell
      Servicios y visor de eventos
    Gestión del cambio
      ITIL
      CAB
      Entornos
      Gestión de la configuración
```

## 1. Funciones del administrador de sistemas

El **administrador de sistemas** (*sysadmin*) se encarga de que los servidores y equipos **funcionen de forma fiable, segura y eficiente**.

| Función | Tareas típicas |
|---|---|
| **Instalación y configuración** | Instalar el sistema operativo, configurar la red, el almacenamiento y los servicios. **Bastionar** (*hardening*) según las guías **CCN-STIC** |
| **Gestión de usuarios y grupos** | Altas, bajas y modificaciones; contraseñas; aplicar el **mínimo privilegio** |
| **Gestión de permisos** | Sobre ficheros, carpetas compartidas y recursos |
| **Gestión del software** | Instalar, actualizar y retirar aplicaciones; **aplicar parches** de seguridad |
| **Procesos y servicios** | Arrancar, parar, supervisar; planificar tareas |
| **Almacenamiento** | Particiones, sistemas de ficheros, cuotas, volúmenes lógicos (LVM) |
| **Monitorización y rendimiento** | CPU, memoria, disco, red; capacidad; alertas |
| **Registros (logs)** | Revisar, conservar y centralizar los registros; **auditoría** |
| **Copias de seguridad y recuperación** | Planificar, comprobar y **probar la restauración** (tema 2) |
| **Seguridad** | Antimalware, cortafuegos, control de accesos, gestión de vulnerabilidades |
| **Documentación** | Procedimientos, inventario (CMDB), configuraciones |
| **Soporte** | Resolver incidencias de segundo nivel |

**Software de base:** el que hace posible que funcionen las aplicaciones: **sistema operativo**, controladores (*drivers*), **compiladores e intérpretes**, **SGBD**, **servidores web y de aplicaciones**, *middleware*, utilidades de copia y monitorización.

> [!IMPORTANT]
> **Separación de funciones:** el ENS (medida **op.acc.3**) exige separar funciones incompatibles. Por ejemplo, quien **desarrolla** no debe tener acceso a **producción**, y quien **administra** los sistemas no debe ser quien **audita** sus registros.

## 2. Administración de Linux

### 2.1 Jerarquía de ficheros (FHS)

| Directorio | Contenido |
|---|---|
| **`/`** | Raíz de todo el sistema |
| **`/bin`**, **`/usr/bin`** | Programas (comandos) de usuario |
| **`/sbin`**, **`/usr/sbin`** | Programas de **administración** del sistema |
| **`/etc`** | **Ficheros de configuración** (`/etc/passwd`, `/etc/fstab`, `/etc/hosts`…) |
| **`/home`** | Directorios personales de los usuarios |
| **`/root`** | Directorio personal del superusuario |
| **`/var`** | Datos **variables**: **`/var/log`** (registros), colas de correo e impresión, bases de datos |
| **`/tmp`** | Ficheros **temporales** (se borran al reiniciar) |
| **`/boot`** | **Núcleo** y cargador de arranque (GRUB) |
| **`/dev`** | Ficheros de **dispositivos** (`/dev/sda`, `/dev/null`) |
| **`/proc`**, **`/sys`** | Sistemas de ficheros **virtuales** con información del núcleo y los procesos |
| **`/lib`**, **`/usr/lib`** | **Bibliotecas** compartidas y módulos del núcleo |
| **`/mnt`**, **`/media`** | Puntos de **montaje** temporales y de dispositivos extraíbles |
| **`/opt`** | Software **opcional** de terceros |
| **`/usr`** | Programas, bibliotecas y documentación de usuario (de solo lectura) |

### 2.2 Usuarios, grupos y contraseñas

| Fichero | Contenido |
|---|---|
| **`/etc/passwd`** | Cuentas de usuario: `nombre:x:UID:GID:comentario:home:shell`. Legible por todos |
| **`/etc/shadow`** | **Contraseñas cifradas (*hash*)** y su caducidad. **Solo legible por root** |
| **`/etc/group`** | Grupos y sus miembros |
| **`/etc/sudoers`** | Quién puede usar **`sudo`** y para qué (se edita con **`visudo`**) |

* **root** tiene **UID 0**: es el superusuario con todos los privilegios.
* Usuarios del sistema (servicios): UID bajos; usuarios normales: normalmente desde el **1000**.

```bash
useradd -m -s /bin/bash -G desarrollo ana   # crear usuario con home y grupo adicional
passwd ana                                    # asignar contraseña
usermod -aG docker ana                        # añadir a otro grupo (-a = sin quitar los demás)
userdel -r ana                                # borrar usuario y su home
groupadd auditores
chage -M 90 ana                               # la contraseña caduca cada 90 días
id ana                                        # UID, GID y grupos
sudo systemctl restart nginx                  # ejecutar como root una orden concreta
```

> [!TIP]
> **Buenas prácticas:** **no trabajar como root**: usar `sudo` (queda registrado quién hizo qué); desactivar el acceso SSH directo de root (`PermitRootLogin no`) y usar **claves SSH** en lugar de contraseñas.

### 2.3 Permisos

Cada fichero tiene un **propietario**, un **grupo** y permisos para tres clases: **usuario (u)**, **grupo (g)** y **otros (o)**.

```text
-rwxr-x---  1 ana desarrollo  4096 dic 10 09:30 script.sh
│└┬┘└┬┘└┬┘
│ │  │  └── otros: ---  (sin permisos)        = 0
│ │  └───── grupo: r-x  (leer y ejecutar)    = 5
│ └──────── usuario (propietario): rwx       = 7
└────────── tipo: - fichero, d directorio, l enlace simbólico
```

| Permiso | Valor | En un fichero | En un directorio |
|---|---|---|---|
| **r** (lectura) | **4** | Leer el contenido | **Listar** su contenido |
| **w** (escritura) | **2** | Modificar | **Crear y borrar** ficheros dentro |
| **x** (ejecución) | **1** | Ejecutarlo | **Entrar** en él (`cd`) |

**Notación octal:** se suman los valores. **rwx = 7, rw- = 6, r-x = 5, r-- = 4.**

| Octal | Simbólico | Uso típico |
|---|---|---|
| **755** | `rwxr-xr-x` | Programas y directorios públicos |
| **644** | `rw-r--r--` | Ficheros normales |
| **700** | `rwx------` | Directorio privado |
| **600** | `rw-------` | Ficheros privados (claves SSH) |
| 777 | `rwxrwxrwx` | **Todos pueden todo: ¡peligroso!** |

```bash
chmod 750 script.sh          # rwxr-x---
chmod u+x,g-w,o-rwx fichero  # notación simbólica
chown ana:desarrollo fichero # cambiar propietario y grupo
chmod -R 640 /datos          # recursivo
umask 027                    # permisos por defecto de lo que se crea: 666-027 = 640 (ficheros), 777-027 = 750 (directorios)
```

**Permisos especiales:**

| Permiso | Octal | Efecto | Ejemplo |
|---|---|---|---|
| **SUID** | **4000** | El programa se ejecuta con los permisos del **propietario** (no de quien lo lanza) | `/usr/bin/passwd` (`-rwsr-xr-x`): permite al usuario cambiar su contraseña en `/etc/shadow` |
| **SGID** | **2000** | Con los permisos del **grupo**; en un directorio, lo creado **hereda el grupo** | Directorios compartidos de un equipo |
| **Sticky bit** | **1000** | En un directorio, solo el **propietario** de un fichero puede borrarlo | **`/tmp`** (`drwxrwxrwt`) |

**ACL** (listas de control de acceso): permisos más finos para usuarios o grupos concretos: `setfacl -m u:luis:r informe.pdf`, `getfacl informe.pdf`. **SELinux** (Red Hat) y **AppArmor** (Ubuntu, SUSE) añaden **control de acceso obligatorio (MAC)**.

### 2.4 Procesos y servicios

```bash
ps aux                      # todos los procesos
top / htop                  # monitor interactivo de CPU y memoria
pgrep nginx                 # PID de un proceso por nombre
kill 1234                   # envía SIGTERM (15): terminar de forma ordenada
kill -9 1234                # SIGKILL (9): matar sin contemplaciones (último recurso)
nice -n 10 backup.sh        # lanzar con menor prioridad (nice de -20 a 19; más alto = menos prioridad)
renice 5 -p 1234
comando &                   # ejecutar en segundo plano; jobs, fg, bg
nohup comando &             # sigue al cerrar la sesión
```

**systemd** es el sistema de **inicio** y gestor de servicios de la mayoría de distribuciones actuales (sustituyó a **SysV init**). Es el **proceso con PID 1**.

```bash
systemctl status nginx      # estado del servicio
systemctl start|stop|restart|reload nginx
systemctl enable nginx      # arrancar automáticamente al iniciar el sistema
systemctl disable nginx
systemctl list-units --type=service --state=failed
journalctl -u nginx --since "1 hour ago"   # registros del servicio (journald)
journalctl -p err -b        # errores desde el último arranque
systemctl get-default       # objetivo (target) por defecto: multi-user.target o graphical.target
```

| SysV init: **niveles de ejecución** | systemd: **targets** |
|---|---|
| 0 Apagar | `poweroff.target` |
| 1 Monousuario (mantenimiento) | `rescue.target` |
| 3 Multiusuario con red, sin interfaz gráfica | **`multi-user.target`** |
| 5 Multiusuario con interfaz gráfica | **`graphical.target`** |
| 6 Reiniciar | `reboot.target` |

### 2.5 Tareas programadas: cron

```text
# crontab -e   (formato: minuto hora día-del-mes mes día-de-la-semana orden)
# ┌──── minuto (0-59)
# │ ┌──── hora (0-23)
# │ │ ┌──── día del mes (1-31)
# │ │ │ ┌──── mes (1-12)
# │ │ │ │ ┌──── día de la semana (0-7; 0 y 7 = domingo)
# │ │ │ │ │
  30 2 * * *   /usr/local/bin/backup.sh          # todos los días a las 2:30
  0 */4 * * *  /usr/local/bin/limpia.sh          # cada 4 horas, en punto
  0 8 * * 1-5  /usr/local/bin/informe.sh         # de lunes a viernes a las 8:00
  15 0 1 * *   /usr/local/bin/mensual.sh         # el día 1 de cada mes a las 0:15
```

**Otras opciones:** `at` (una sola ejecución en un momento dado), **temporizadores de systemd** (*timers*), `anacron` (equipos que no están siempre encendidos).

### 2.6 Software y paquetes

| Familia | Formato | Herramienta de bajo nivel | Gestor de alto nivel (resuelve dependencias) |
|---|---|---|---|
| **Debian, Ubuntu** | **.deb** | `dpkg` | **`apt`** (`apt update`, `apt upgrade`, `apt install`) |
| **Red Hat, RHEL, Fedora, Rocky, AlmaLinux** | **.rpm** | `rpm` | **`dnf`** (antes `yum`) |
| SUSE | .rpm | rpm | `zypper` |
| Universales | Snap, Flatpak, AppImage | | |

### 2.7 Comandos esenciales de administración

| Área | Comandos |
|---|---|
| Ficheros | `ls -la`, `cd`, `pwd`, `cp`, `mv`, `rm -r`, `mkdir -p`, `find / -name "*.log" -mtime +30`, `ln -s` |
| Contenido | `cat`, `less`, `head`, `tail -f /var/log/syslog` (seguir en vivo), **`grep -i error`**, `wc -l`, `sort`, `uniq`, `cut`, `awk`, `sed` |
| Disco | **`df -h`** (espacio de los sistemas de ficheros), **`du -sh`** (lo que ocupa un directorio), `lsblk`, `fdisk`, `mkfs.ext4`, `mount`, `/etc/fstab` |
| Memoria | `free -h`, `vmstat` |
| Red | **`ip a`** (antes `ifconfig`), `ip route`, **`ss -tulpn`** (puertos a la escucha; antes `netstat`), `ping`, `traceroute`, `dig`/`nslookup`, `curl` |
| Sistema | `uname -a`, `uptime`, `hostnamectl`, `shutdown -r now`, `dmesg` |
| Compresión | `tar -czvf copia.tar.gz /datos`, `tar -xzvf`, `gzip`, `zip` |
| Remoto | **`ssh usuario@servidor`**, **`scp`**, **`rsync -av`** |

**Redirecciones y tuberías:** `>` (redirige la salida sobrescribiendo), `>>` (añade al final), `2>` (redirige los errores), `<` (entrada), **`|`** (tubería: la salida de una orden es la entrada de otra).

```bash
grep "Failed password" /var/log/auth.log | awk '{print $(NF-3)}' | sort | uniq -c | sort -rn | head
# → IP que más intentos fallidos de SSH han hecho
```

### 2.8 Registros (logs)

| Fichero (Debian/Ubuntu · Red Hat) | Contenido |
|---|---|
| `/var/log/syslog` · `/var/log/messages` | Mensajes generales del sistema |
| **`/var/log/auth.log`** · **`/var/log/secure`** | **Autenticaciones** (SSH, sudo) |
| `/var/log/kern.log` | Núcleo |
| `/var/log/apache2/`, `/var/log/nginx/` | Servidores web |

* **rsyslog** / **syslog-ng**: servicios de registro que pueden **enviar los logs a un servidor central** (protocolo **syslog**, puerto **514 UDP/TCP**, o 6514 con TLS).
* **journald**: registro de systemd (`journalctl`).
* **logrotate**: **rota**, comprime y elimina los registros antiguos para que no llenen el disco.
* **Centralización y SIEM**: el ENS (**op.exp.8**, registro de la actividad) exige registrar la actividad de los usuarios y proteger los registros. Herramientas: ELK/Elastic, Graylog, Splunk, **GLORIA** y **microCLAUDIA/CLAUDIA** y otras soluciones del CCN-CERT.

## 3. Administración de Windows Server

### 3.1 Active Directory

**Active Directory Domain Services (AD DS)** es el **servicio de directorio** de Microsoft: base de datos **centralizada** y **jerárquica** de usuarios, equipos, grupos e impresoras de la organización. Permite el **inicio de sesión único** en el dominio y la **gestión centralizada**.

```mermaid
flowchart TB
    B["<b>Bosque</b> (forest)<br/>límite de seguridad;<br/>esquema y catálogo global comunes"] --> A1["<b>Árbol</b><br/>ministerio.local"]
    A1 --> D1["<b>Dominio</b><br/>ministerio.local"]
    D1 --> D2["Dominio hijo<br/>madrid.ministerio.local"]
    D1 --> OU1["<b>Unidad organizativa (OU)</b><br/>Secretaría General"]
    OU1 --> OU2["OU Informática"]
    OU2 --> U["Usuarios · Grupos · Equipos"]
```

| Concepto | Descripción |
|---|---|
| **Dominio** | Unidad administrativa y de seguridad con una base de datos de directorio común. Nombre DNS (`ministerio.local`) |
| **Controlador de dominio (DC)** | Servidor que **almacena** una copia del directorio y **autentica** a los usuarios. Debe haber **al menos dos** (redundancia); se **replican** entre sí |
| **Árbol** | Dominios con un **espacio de nombres DNS contiguo** |
| **Bosque** | Conjunto de árboles; es el **límite de seguridad** |
| **Unidad organizativa (OU)** | **Contenedor** dentro de un dominio para organizar objetos y **delegar la administración** y **aplicar GPO** |
| **Sitio** | Agrupación **física** (por red/ubicación) para optimizar la replicación y el inicio de sesión |
| **Relaciones de confianza** | Permiten que usuarios de un dominio accedan a recursos de otro |
| **Catálogo global** | Índice parcial de **todos los objetos del bosque** para búsquedas rápidas |
| **Roles FSMO** (maestros de operaciones) | 5 funciones que **solo un DC** puede realizar: maestro de **esquema** y de **nombres de dominio** (uno por bosque), **RID**, **emulador de PDC** e **infraestructura** (uno por dominio) |

**Protocolos de AD:** **LDAP** (consultar y modificar el directorio; puertos **389** y **636** con TLS), **Kerberos** (**autenticación**, puerto **88**: **tickets** emitidos por el **KDC**), **DNS** (**imprescindible**: los clientes localizan los DC mediante registros **SRV**) y **NTLM** (autenticación antigua, que debe evitarse).

**Grupos de AD:**

| Por tipo | Por ámbito |
|---|---|
| **De seguridad** (para asignar **permisos**) | **Local de dominio** (permisos sobre recursos del propio dominio) |
| **De distribución** (solo listas de **correo**) | **Global** (agrupa usuarios del propio dominio) |
| | **Universal** (usuarios de cualquier dominio del bosque) |

Estrategia clásica **AGDLP**: **A**ccounts (cuentas) → **G**lobal groups → **D**omain **L**ocal groups → **P**ermissions.

> [!NOTE]
> **Microsoft Entra ID** (antes **Azure AD**) es el servicio de identidad **en la nube** de Microsoft (Microsoft 365). No es un AD «en la nube» con OU y GPO, sino un servicio de identidad con **OAuth 2.0, OpenID Connect y SAML**. Ambos se sincronizan con **Entra Connect** (identidad **híbrida**). Alternativas libres a AD: **Samba** (puede actuar como controlador de dominio compatible con AD) y **FreeIPA**; servidor LDAP: **OpenLDAP**.

### 3.2 Directivas de grupo (GPO)

Las **GPO** (*Group Policy Objects*) aplican **configuraciones de forma centralizada** a usuarios y equipos: contraseñas, bloqueo de cuentas, restricciones del escritorio, instalación de software, scripts de inicio, configuración de seguridad, mapeo de unidades…

**Orden de aplicación: LSDOU** (la **última** que se aplica **prevalece** en caso de conflicto):

```mermaid
flowchart LR
    L["1. <b>L</b>ocal<br/>(del propio equipo)"] --> S["2. <b>S</b>itio"] --> D["3. <b>D</b>ominio"] --> OU["4. <b>OU</b><br/>(de la más alta a<br/>la más anidada)"]
    OU --> R["Gana la última<br/>en caso de conflicto"]
```

* **Exigido** (*Enforced*): la GPO no puede ser anulada por las de niveles inferiores.
* **Bloquear herencia**: una OU no recibe las GPO de niveles superiores (salvo las exigidas).
* Se actualizan cada **90 minutos** (± 30) o al momento con **`gpupdate /force`**. **`gpresult /r`** muestra las aplicadas.

### 3.3 Herramientas de administración de Windows

| Herramienta | Uso |
|---|---|
| **Administrador del servidor** (*Server Manager*) | Añadir **roles** (AD DS, DNS, DHCP, IIS, servidor de archivos, Hyper-V) y **características** |
| **Usuarios y equipos de Active Directory** (`dsa.msc`) | Gestionar usuarios, grupos, equipos y OU |
| **Administración de directivas de grupo** (`gpmc.msc`) | Crear y vincular GPO |
| **Visor de eventos** (`eventvwr.msc`) | Registros: **Aplicación**, **Seguridad**, **Sistema**… (tipos: información, advertencia, error; auditoría correcta/errónea) |
| **Servicios** (`services.msc`) | Arrancar, parar y configurar el inicio (automático, manual, deshabilitado) |
| **Administrador de tareas**, **Monitor de recursos**, **Monitor de rendimiento** (`perfmon`) | Rendimiento |
| **Programador de tareas** | Equivalente a cron |
| **Administración de discos** (`diskmgmt.msc`) | Particiones y volúmenes |
| **Windows Admin Center** | Consola web de administración |
| **WSUS** (*Windows Server Update Services*) | **Distribución centralizada de actualizaciones** de Microsoft |
| **Registro de Windows** (`regedit`) | Base de datos jerárquica de configuración (**HKLM**, **HKCU**…) |
| **PowerShell** | Administración por línea de comandos y **automatización** |
| **Microsoft Intune**, **Configuration Manager (SCCM)** | Gestión de equipos y dispositivos móviles a gran escala |

**Permisos en Windows:** **NTFS** (sobre ficheros y carpetas: control total, modificar, leer y ejecutar, leer, escribir) y **permisos de recurso compartido** (al acceder por la red: control total, cambiar, leer). Cuando se accede **por la red**, se aplica **el más restrictivo** de los dos. Los permisos **se heredan** de la carpeta padre y una **denegación explícita prevalece** sobre una concesión.

```powershell
Get-ADUser -Filter 'Enabled -eq $false' -SearchBase "OU=Informatica,DC=ministerio,DC=local"
New-ADUser -Name "Ana García" -SamAccountName agarcia -Path "OU=Informatica,DC=ministerio,DC=local"
Add-ADGroupMember -Identity "GG_Desarrollo" -Members agarcia
Get-Service -Name W3SVC | Restart-Service
Get-EventLog -LogName Security -InstanceId 4625 -Newest 20   # inicios de sesión fallidos
Get-HotFix | Sort-Object InstalledOn -Descending | Select-Object -First 5
```

**Identificadores de eventos de seguridad muy usados:** **4624** (inicio de sesión correcto), **4625** (inicio de sesión **fallido**), 4720 (cuenta creada), 4740 (cuenta **bloqueada**).

### 3.4 Comparativa de comandos Linux y Windows

| Tarea | Linux | Windows (cmd / PowerShell) |
|---|---|---|
| Listar ficheros | `ls -l` | `dir` / `Get-ChildItem` |
| Procesos | `ps aux`, `top` | `tasklist` / `Get-Process` |
| Matar proceso | `kill PID` | `taskkill /PID n` / `Stop-Process` |
| Configuración de red | `ip a` | **`ipconfig /all`** / `Get-NetIPAddress` |
| Vaciar caché DNS | `resolvectl flush-caches` | **`ipconfig /flushdns`** |
| Conexiones | `ss -tulpn` | `netstat -ano` / `Get-NetTCPConnection` |
| Ruta | `traceroute` | **`tracert`** |
| Servicios | `systemctl` | `sc`, `net start` / `Get-Service` |
| Usuarios | `useradd` | `net user` / `New-LocalUser` |
| Buscar texto | `grep` | `findstr` / `Select-String` |
| Permisos | `chmod`, `chown` | `icacls` |
| Copiar con sincronización | `rsync` | **`robocopy`** |

## 4. Control de cambios en una instalación

### 4.1 Gestión del cambio (ITIL)

**ITIL** (*Information Technology Infrastructure Library*) es el **marco de buenas prácticas** de **gestión de servicios TI** más extendido (versión actual **ITIL 4**, 2019). La norma equivalente es la **ISO/IEC 20000**.

Un **cambio** es la adición, modificación o eliminación de **cualquier elemento** que pueda afectar a los servicios TI. **Objetivo de la gestión del cambio (*habilitación del cambio* en ITIL 4):** maximizar los cambios exitosos **minimizando los riesgos** y las interrupciones.

| Tipo de cambio | Descripción | Aprobación |
|---|---|---|
| **Estándar** | De **bajo riesgo**, frecuente y **preautorizado** con un procedimiento conocido | **Preautorizado** (no pasa por el CAB). Ejemplo: alta de un usuario, instalar una aplicación del catálogo |
| **Normal** | Requiere **evaluación y autorización** según su riesgo | Por la autoridad de cambios o el **CAB** |
| **De emergencia** | Debe implementarse **lo antes posible** (incidente grave, vulnerabilidad crítica) | Por un comité reducido de emergencia (**ECAB**); se documenta después |

**CAB** (*Change Advisory Board*, comité asesor de cambios): grupo que **evalúa** y **asesora** sobre la autorización de los cambios (técnicos, negocio, seguridad…).

```mermaid
flowchart LR
    RFC["1. <b>Petición de cambio</b><br/>(RFC)"] --> EV["2. Registro y<br/><b>evaluación</b><br/>(impacto, riesgo,<br/>recursos)"] --> AU{"3. <b>Autorización</b><br/>(CAB)"}
    AU -- "rechazado" --> X["Cierre"]
    AU -- "aprobado" --> PL["4. <b>Planificación</b><br/>(ventana de cambio,<br/>plan de marcha atrás)"] --> CO["5. Construcción<br/>y <b>pruebas</b>"] --> IM["6. <b>Implantación</b>"] --> RV["7. <b>Revisión</b><br/>posimplantación<br/>y cierre"]
```

**Elementos de un buen procedimiento de cambio:**

* **RFC** con la descripción, la justificación, el impacto y el riesgo.
* **Pruebas** en un entorno distinto del de producción.
* **Plan de marcha atrás (*rollback*)**: cómo volver al estado anterior si algo falla. **Siempre** debe existir.
* **Ventana de mantenimiento** acordada (fuera de horas de servicio) y **comunicación** a los usuarios.
* **Calendario de cambios** (*Forward Schedule of Change*) para evitar conflictos.
* **Revisión posimplantación** (PIR).

### 4.2 Entornos

```mermaid
flowchart LR
    DES["<b>Desarrollo</b><br/>(programadores)"] --> INT["<b>Integración /<br/>pruebas</b>"] --> PRE["<b>Preproducción</b><br/>(réplica de producción;<br/>pruebas de aceptación<br/>y rendimiento)"] --> PRO["<b>Producción</b><br/>(usuarios reales)"]
```

> [!CAUTION]
> **Nunca se desarrolla ni se prueba directamente en producción**, y **no se deben usar datos personales reales en desarrollo o pruebas** (se **anonimizan** o **seudonimizan**). Lo exigen el ENS (**mp.sw.1**, desarrollo de aplicaciones) y el RGPD.

### 4.3 Gestión de la configuración y de versiones

| Proceso | Objetivo |
|---|---|
| **Gestión de la configuración** (*Service Configuration Management*) | Mantener información **precisa** de los **elementos de configuración (CI)** —servidores, aplicaciones, licencias, documentos— y de sus **relaciones**, en una **CMDB** (*Configuration Management Database*) |
| **Gestión de versiones y despliegues** (*Release Management*) | Planificar, construir, probar y **desplegar** de forma controlada **paquetes de cambios** (versiones). Las versiones aprobadas se guardan en una biblioteca de software definitiva (**DML**) |
| **Gestión de incidencias** | Restablecer el servicio **lo antes posible** |
| **Gestión de problemas** | Encontrar la **causa raíz** de las incidencias para evitar que se repitan |

| | **Incidencia** | **Problema** |
|---|---|---|
| Qué es | Interrupción o degradación **no planificada** de un servicio | La **causa** (conocida o desconocida) de una o más incidencias |
| Objetivo | **Restaurar** el servicio rápido (aunque sea con una **solución temporal**) | **Eliminar la causa raíz** (error conocido → solución definitiva mediante un **cambio**) |

**Herramientas:** de gestión de servicios TI (GLPI, Jira Service Management, ServiceNow, OTRS), **inventario** (GLPI, OCS Inventory), **gestión de la configuración automatizada** (**Ansible**, Puppet, Chef, SaltStack), **control de versiones** (Git) e **infraestructura como código** (Terraform).

> [!TIP]
> En el ENS, la gestión de cambios corresponde a la medida **op.exp.5** (gestión de cambios), la configuración de seguridad a **op.exp.2** y la gestión de la configuración a **op.exp.3**. El **inventario de activos** es **op.exp.1**.

## 5. Resumen para repasar

* **Funciones del administrador:** instalar y bastionar, usuarios y permisos, software y parches, procesos, almacenamiento, monitorización, logs, copias, seguridad, documentación. **Separación de funciones** (op.acc.3).
* **Linux:** `/etc` configuración, `/var/log` registros, `/home`, `/tmp`, `/boot`, `/dev`, `/proc`. **`/etc/passwd`** (cuentas) / **`/etc/shadow`** (hash de contraseñas, solo root). **root = UID 0. sudo.**
* **Permisos r=4, w=2, x=1; 755, 644, 600.** **SUID 4000** (passwd), **SGID 2000**, **sticky 1000** (/tmp). `umask`. ACL. SELinux/AppArmor.
* **systemd (PID 1):** `systemctl start/enable`, `journalctl`. Targets multi-user (3) y graphical (5). **`kill -15` (SIGTERM) antes que `kill -9` (SIGKILL).**
* **cron:** minuto hora día mes día-semana. **apt/dpkg (.deb)**, **dnf/rpm (.rpm)**. `df` (espacio) / `du` (lo que ocupa). **`ss -tulpn`**. **syslog 514**, logrotate.
* **Active Directory:** bosque (límite de seguridad) ⊃ árbol ⊃ dominio ⊃ **OU**. **DC** (≥ 2). **LDAP 389/636, Kerberos 88, DNS (SRV).** 5 roles **FSMO**. Grupos de seguridad/distribución; local de dominio, global, universal; **AGDLP**.
* **GPO: L → S → D → OU** (gana la última; *Enforced*, bloquear herencia). `gpupdate /force`, `gpresult /r`.
* **NTFS + compartido → el más restrictivo.** La denegación explícita prevalece. **WSUS** = actualizaciones. **Evento 4625** = inicio de sesión fallido.
* **ITIL 4 / ISO 20000.** Cambios **estándar** (preautorizados), **normales** (CAB) y **de emergencia** (ECAB). **RFC → evaluar → autorizar → planificar → probar → implantar → revisar.** Siempre **plan de marcha atrás**.
* **Entornos:** desarrollo → pruebas → **preproducción** → producción. Sin datos reales en pruebas. **CMDB**. **Incidencia** (restaurar) / **problema** (causa raíz).

## 🧪 Test de autoevaluación

**1.** ¿En qué fichero de Linux se almacenan los hashes de las contraseñas de los usuarios?
- a) /etc/passwd
- b) /etc/shadow
- c) /etc/group
- d) /etc/sudoers

<details><summary>Solución</summary>

**Correcta: b)** /etc/shadow guarda los hashes y solo es legible por root. /etc/passwd contiene las cuentas y es legible por todos.

</details>

**2.** ¿Qué permisos otorga `chmod 640 informe.txt`?
- a) rw-r-----
- b) rwxr-----
- c) rw-rw----
- d) r--r-----

<details><summary>Solución</summary>

**Correcta: a)** 6 = rw- (propietario), 4 = r-- (grupo) y 0 = --- (otros).

</details>

**3.** ¿Qué permiso especial tiene el directorio /tmp para que cada usuario solo pueda borrar sus propios ficheros?
- a) SUID
- b) SGID
- c) Sticky bit
- d) ACL

<details><summary>Solución</summary>

**Correcta: c)** El sticky bit en un directorio impide que un usuario borre ficheros de otros. Se ve como una «t» final: drwxrwxrwt.

</details>

**4.** El programa /usr/bin/passwd permite a un usuario normal modificar /etc/shadow gracias al permiso:
- a) Sticky bit
- b) SUID
- c) umask
- d) chown

<details><summary>Solución</summary>

**Correcta: b)** Con SUID el programa se ejecuta con los privilegios de su propietario (root).

</details>

**5.** ¿Qué orden de systemd hace que un servicio arranque automáticamente al iniciar el sistema?
- a) systemctl start
- b) systemctl enable
- c) systemctl reload
- d) journalctl -u

<details><summary>Solución</summary>

**Correcta: b)** enable lo configura para el arranque. start lo arranca solo en ese momento.

</details>

**6.** ¿Cuándo se ejecuta la tarea de cron `0 8 * * 1-5 /usr/local/bin/informe.sh`?
- a) Cada día a las 8:00
- b) De lunes a viernes a las 8:00
- c) El día 8 de cada mes
- d) Cada 8 minutos de lunes a viernes

<details><summary>Solución</summary>

**Correcta: b)** Minuto 0, hora 8, cualquier día del mes, cualquier mes y días de la semana del 1 (lunes) al 5 (viernes).

</details>

**7.** ¿Qué señal envía por defecto el comando `kill PID` sin opciones?
- a) SIGKILL (9)
- b) SIGTERM (15)
- c) SIGHUP (1)
- d) SIGSTOP

<details><summary>Solución</summary>

**Correcta: b)** kill envía SIGTERM, que permite al proceso terminar de forma ordenada. SIGKILL (kill -9) lo mata sin darle opción.

</details>

**8.** ¿Qué comando de Linux muestra el espacio libre y ocupado de los sistemas de ficheros montados?
- a) du -sh
- b) df -h
- c) free -h
- d) lsblk

<details><summary>Solución</summary>

**Correcta: b)** df muestra el espacio de los sistemas de ficheros. du muestra lo que ocupa un directorio y free, la memoria.

</details>

**9.** En Active Directory, ¿qué elemento constituye el límite de seguridad?
- a) La unidad organizativa
- b) El sitio
- c) El bosque
- d) El grupo global

<details><summary>Solución</summary>

**Correcta: c)** El bosque es el límite de seguridad de Active Directory: comparte esquema y catálogo global.

</details>

**10.** ¿Qué protocolo utiliza Active Directory para la autenticación de los usuarios del dominio?
- a) SNMP
- b) Kerberos
- c) SMTP
- d) RADIUS

<details><summary>Solución</summary>

**Correcta: b)** Kerberos (puerto 88) es el protocolo de autenticación por defecto en AD. LDAP se usa para consultar el directorio.

</details>

**11.** ¿En qué orden se aplican las directivas de grupo (GPO) en un equipo del dominio?
- a) OU, dominio, sitio y local
- b) Local, sitio, dominio y OU
- c) Dominio, local, OU y sitio
- d) Sitio, local, dominio y OU

<details><summary>Solución</summary>

**Correcta: b)** LSDOU: local, sitio, dominio y unidades organizativas. En caso de conflicto prevalece la última aplicada.

</details>

**12.** Un usuario accede por la red a una carpeta con permiso de recurso compartido «Control total» y permiso NTFS «Leer». ¿Qué permiso efectivo tiene?
- a) Control total
- b) Leer
- c) Modificar
- d) Ninguno

<details><summary>Solución</summary>

**Correcta: b)** Al acceder por la red se aplica el más restrictivo entre los permisos de recurso compartido y los NTFS.

</details>

**13.** ¿Qué rol de Windows Server permite distribuir de forma centralizada las actualizaciones de Microsoft?
- a) WSUS
- b) IIS
- c) DHCP
- d) Hyper-V

<details><summary>Solución</summary>

**Correcta: a)** Windows Server Update Services gestiona y distribuye las actualizaciones en la red corporativa.

</details>

**14.** ¿Qué identificador del registro de seguridad de Windows corresponde a un inicio de sesión fallido?
- a) 4624
- b) 4625
- c) 4720
- d) 1102

<details><summary>Solución</summary>

**Correcta: b)** 4625 indica un inicio de sesión fallido. 4624 es un inicio de sesión correcto y 4720 la creación de una cuenta.

</details>

**15.** Según ITIL, un cambio de bajo riesgo, frecuente y con procedimiento conocido que no necesita pasar por el CAB es un cambio:
- a) Normal
- b) De emergencia
- c) Estándar
- d) Mayor

<details><summary>Solución</summary>

**Correcta: c)** Los cambios estándar están preautorizados.

</details>

**16.** ¿Qué elemento debe incluir siempre la planificación de un cambio en producción para poder volver a la situación anterior si falla?
- a) Una CMDB
- b) Un plan de marcha atrás (rollback)
- c) Un acuerdo de nivel de servicio
- d) Un diagrama de Gantt

<details><summary>Solución</summary>

**Correcta: b)** El plan de marcha atrás describe cómo restaurar el estado anterior si el cambio no sale bien.

</details>

**17.** ¿Cuál es la diferencia entre la gestión de incidencias y la gestión de problemas en ITIL?
- a) No hay diferencia
- b) La de incidencias busca restaurar el servicio lo antes posible y la de problemas, eliminar la causa raíz
- c) La de problemas restaura el servicio y la de incidencias analiza las causas
- d) La de incidencias solo se aplica al hardware

<details><summary>Solución</summary>

**Correcta: b)** La gestión de incidencias restablece el servicio, aunque sea con una solución temporal. La de problemas investiga y elimina la causa raíz.

</details>

**18.** ¿Qué base de datos almacena los elementos de configuración y sus relaciones?
- a) CAB
- b) CMDB
- c) RFC
- d) DML

<details><summary>Solución</summary>

**Correcta: b)** La CMDB (Configuration Management Database) recoge los elementos de configuración y sus relaciones. El CAB es un comité, la RFC una petición de cambio y la DML una biblioteca de software.

</details>
