# Anexo 2. Chuleta de comandos, puertos y cifras técnicas

> **Para qué sirve:** las preguntas de «¿qué orden muestra…?» y «¿qué puerto usa…?» son **puntos fáciles** si te los sabes de memoria. Cada línea **Término: definición** es también una **tarjeta de memoria** en la web. Practica los comandos en el **laboratorio de terminal**.

## 1. Linux: ficheros y directorios

- **ls -la**: lista el contenido de un directorio con detalles (permisos, propietario, tamaño, fecha) incluidos los ficheros ocultos.
- **cd**: cambia de directorio (cd .. sube un nivel; cd ~ va al directorio personal).
- **pwd**: muestra el directorio de trabajo actual.
- **mkdir -p**: crea un directorio y, si hace falta, sus directorios padre.
- **cp -r**: copia ficheros y, con -r, directorios de forma recursiva.
- **mv**: mueve o renombra ficheros y directorios.
- **rm -r**: borra ficheros y, con -r, directorios con su contenido (sin papelera).
- **ln -s**: crea un enlace simbólico (acceso directo); sin -s crea un enlace duro.
- **find / -name "*.log"**: busca ficheros por nombre (también por tamaño, fecha, propietario…).
- **cat**: muestra el contenido completo de un fichero.
- **less**: muestra un fichero página a página, permitiendo avanzar y retroceder.
- **head -n 20 / tail -n 20**: muestran las primeras o las últimas líneas de un fichero.
- **tail -f**: sigue en tiempo real lo que se añade a un fichero (por ejemplo, un registro).
- **grep -ri "texto"**: busca un texto en ficheros (-r recursivo, -i sin distinguir mayúsculas).
- **wc -l**: cuenta las líneas de un fichero.
- **sort / uniq**: ordenan las líneas y eliminan las repetidas consecutivas.
- **tar -czvf copia.tar.gz dir/**: empaqueta y comprime un directorio con gzip (-x para extraer).
- **diff**: muestra las diferencias entre dos ficheros.

## 2. Linux: permisos y usuarios

- **chmod 755 fichero**: permisos rwx para el propietario y r-x para el grupo y los demás (r = 4, w = 2, x = 1).
- **chmod 640 fichero**: lectura y escritura para el propietario, lectura para el grupo y nada para los demás.
- **chown usuario:grupo fichero**: cambia el propietario y el grupo de un fichero.
- **umask 022**: máscara que hace que los ficheros nuevos se creen con 644 y los directorios con 755.
- **SUID (chmod u+s)**: el programa se ejecuta con los permisos de su propietario (por ejemplo, passwd).
- **Sticky bit (chmod +t)**: en un directorio compartido (como /tmp), solo el propietario de un fichero puede borrarlo.
- **sudo**: ejecuta una orden con privilegios de otro usuario (normalmente root), según /etc/sudoers.
- **useradd / usermod / userdel**: crean, modifican y eliminan usuarios.
- **passwd**: cambia la contraseña de un usuario.
- **id / whoami**: muestran la identidad del usuario actual (UID, GID y grupos).
- **/etc/passwd**: fichero con las cuentas de usuario (sin las contraseñas).
- **/etc/shadow**: fichero con los resúmenes (hash) de las contraseñas, legible solo por root.
- **/etc/group**: fichero con los grupos del sistema y sus miembros.

## 3. Linux: procesos, servicios y sistema

- **ps aux**: lista todos los procesos en ejecución.
- **top / htop**: muestran en tiempo real los procesos y el uso de CPU y memoria.
- **kill -9 PID**: envía la señal SIGKILL para terminar un proceso de forma inmediata (SIGTERM, 15, es la terminación ordenada).
- **nice / renice**: ajustan la prioridad de un proceso (de -20, máxima, a 19, mínima).
- **systemctl status|start|stop|restart|enable servicio**: gestiona los servicios con systemd.
- **journalctl -u servicio**: consulta los registros de un servicio en systemd.
- **crontab -e**: edita las tareas programadas del usuario (minuto, hora, día del mes, mes, día de la semana).
- **df -h**: muestra el espacio libre y usado de los sistemas de ficheros.
- **du -sh directorio**: muestra cuánto ocupa un directorio.
- **free -h**: muestra el uso de la memoria RAM y del área de intercambio (swap).
- **uname -a**: muestra la versión del núcleo y la información del sistema.
- **mount / umount**: montan y desmontan sistemas de ficheros; los montajes permanentes se definen en /etc/fstab.
- **lsblk**: lista los dispositivos de bloque (discos y particiones).
- **apt install / dnf install**: instalan paquetes en Debian/Ubuntu y en Red Hat/Fedora respectivamente.
- **chmod +x script.sh**: hace ejecutable un guion (script) de shell.

## 4. Linux: red

- **ip addr (ip a)**: muestra las interfaces de red y sus direcciones IP (sustituye a ifconfig).
- **ip route**: muestra la tabla de encaminamiento.
- **ss -tlnp**: muestra los puertos TCP en escucha y qué proceso los usa (sustituye a netstat).
- **ping**: comprueba la conectividad con otro equipo mediante ICMP Echo Request y Echo Reply.
- **traceroute**: muestra los routers del camino hacia un destino (variando el TTL).
- **dig / nslookup**: consultan el DNS.
- **curl -I https://sitio**: hace una petición HTTP y muestra las cabeceras de la respuesta.
- **ssh usuario@servidor**: acceso remoto cifrado (puerto 22).
- **scp / sftp / rsync**: copian ficheros entre equipos de forma segura (rsync solo transfiere las diferencias).
- **tcpdump**: captura el tráfico de red en la línea de órdenes (Wireshark es la herramienta gráfica).
- **nmap**: explora una red para descubrir equipos, puertos abiertos y servicios.

## 5. Windows

- **ipconfig /all**: muestra la configuración IP completa (IP, máscara, puerta de enlace, DNS, MAC, DHCP).
- **ipconfig /release y /renew**: liberan y renuevan la concesión DHCP.
- **ipconfig /flushdns**: vacía la caché DNS del equipo.
- **tracert**: equivalente de traceroute en Windows.
- **netstat -ano**: muestra las conexiones y puertos con el identificador del proceso.
- **nslookup**: consulta el DNS.
- **gpupdate /force**: aplica de inmediato las directivas de grupo (GPO).
- **gpresult /r**: muestra las directivas de grupo aplicadas al equipo y al usuario.
- **tasklist / taskkill**: listan y terminan procesos.
- **sfc /scannow**: comprueba y repara los ficheros protegidos del sistema.
- **chkdsk**: comprueba y repara el sistema de ficheros de un disco.
- **robocopy**: copia robusta de ficheros y directorios (reanudable, con espejo).
- **net user**: gestiona las cuentas de usuario locales o del dominio.
- **services.msc**: consola de servicios de Windows.
- **eventvwr.msc**: Visor de eventos (registros de aplicación, seguridad y sistema).
- **dsa.msc**: consola de Usuarios y equipos de Active Directory.
- **gpmc.msc**: consola de administración de directivas de grupo.
- **Get-Service / Get-Process (PowerShell)**: obtienen los servicios y los procesos; PowerShell trabaja con objetos, no con texto.

## 6. Git

- **git init**: crea un repositorio nuevo.
- **git clone URL**: copia un repositorio remoto completo con su historial.
- **git status**: muestra el estado de los ficheros (modificados, preparados, sin seguimiento).
- **git add**: lleva los cambios al área de preparación (staging).
- **git commit -m "mensaje"**: registra los cambios preparados en el historial local.
- **git push**: envía los commits locales al repositorio remoto.
- **git pull**: trae los cambios del remoto y los integra (fetch + merge).
- **git fetch**: descarga los cambios del remoto sin integrarlos.
- **git branch / git switch -c rama**: lista ramas / crea una rama y se cambia a ella.
- **git merge rama**: integra los cambios de otra rama en la actual.
- **git rebase**: reaplica los commits de la rama actual sobre otra base, dejando un historial lineal.
- **git log --oneline --graph**: muestra el historial de forma compacta.
- **git diff**: muestra las diferencias de los cambios no preparados.
- **git revert**: crea un commit nuevo que deshace otro, sin reescribir el historial.
- **git reset --hard**: devuelve la rama a un commit anterior descartando los cambios (peligroso).
- **git stash**: guarda temporalmente los cambios sin hacer commit.
- **.gitignore**: fichero con los patrones de ficheros que Git no debe seguir.

## 7. SQL

- **DDL**: lenguaje de definición de datos: CREATE, ALTER, DROP, TRUNCATE.
- **DML**: lenguaje de manipulación de datos: SELECT, INSERT, UPDATE, DELETE.
- **DCL**: lenguaje de control de datos: GRANT y REVOKE.
- **TCL**: control de transacciones: COMMIT, ROLLBACK y SAVEPOINT.
- **Orden lógico de ejecución de SELECT**: FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY.
- **WHERE frente a HAVING**: WHERE filtra filas antes de agrupar; HAVING filtra grupos y admite funciones de agregado.
- **INNER JOIN**: devuelve solo las filas con coincidencia en ambas tablas.
- **LEFT JOIN**: devuelve todas las filas de la tabla izquierda y las coincidentes de la derecha (con NULL si no las hay).
- **DELETE frente a TRUNCATE**: DELETE borra filas (puede llevar WHERE y se registra fila a fila); TRUNCATE vacía la tabla entera de golpe.
- **COUNT(*) frente a COUNT(columna)**: COUNT(*) cuenta todas las filas; COUNT(columna) no cuenta los NULL.
- **UNION frente a UNION ALL**: UNION elimina los duplicados; UNION ALL los conserva.

## 8. Puertos

- **Puerto 20/21**: FTP (20 datos, 21 control).
- **Puerto 22**: SSH, SFTP y SCP.
- **Puerto 23**: Telnet (inseguro, en claro).
- **Puerto 25**: SMTP (correo entre servidores).
- **Puerto 53**: DNS (UDP para consultas, TCP para transferencias de zona).
- **Puerto 67/68**: DHCP (67 servidor, 68 cliente), sobre UDP.
- **Puerto 69**: TFTP, sobre UDP.
- **Puerto 80**: HTTP.
- **Puerto 88**: Kerberos.
- **Puerto 110**: POP3.
- **Puerto 123**: NTP (sincronización horaria), sobre UDP.
- **Puerto 143**: IMAP.
- **Puerto 161/162**: SNMP (161 consultas, 162 traps), sobre UDP.
- **Puerto 179**: BGP, sobre TCP.
- **Puerto 389**: LDAP.
- **Puerto 443**: HTTPS (y HTTP/3 sobre QUIC en UDP).
- **Puerto 445**: SMB (compartición de ficheros de Windows).
- **Puerto 465**: SMTPS (SMTP sobre TLS implícito).
- **Puerto 514**: Syslog, sobre UDP.
- **Puerto 587**: envío de correo por los clientes (submission) con STARTTLS.
- **Puerto 636**: LDAPS.
- **Puerto 853**: DNS sobre TLS (DoT).
- **Puerto 993**: IMAPS.
- **Puerto 995**: POP3S.
- **Puerto 1433**: Microsoft SQL Server.
- **Puerto 1521**: Oracle Database.
- **Puerto 1812/1813**: RADIUS (autenticación y contabilidad).
- **Puerto 2049**: NFS.
- **Puerto 3306**: MySQL y MariaDB.
- **Puerto 3389**: RDP (Escritorio remoto de Windows).
- **Puerto 5060/5061**: SIP (5061 sobre TLS).
- **Puerto 5432**: PostgreSQL.
- **Puerto 5900**: VNC.
- **Puerto 6443**: API de Kubernetes.
- **Puerto 8080**: HTTP alternativo (proxies y servidores de aplicaciones).
- **Puerto 27017**: MongoDB.

## 9. Cifras de redes

- **Rangos IPv4 privados (RFC 1918)**: 10.0.0.0/8, 172.16.0.0/12 (hasta 172.31.255.255) y 192.168.0.0/16.
- **Loopback IPv4 e IPv6**: 127.0.0.1 (red 127.0.0.0/8) y ::1.
- **APIPA**: 169.254.0.0/16, dirección autoasignada cuando no responde el DHCP.
- **Hosts útiles de una subred**: 2 elevado al número de bits de host, menos 2 (red y difusión).
- **Prefijo /24**: máscara 255.255.255.0, 254 hosts.
- **Prefijo /25**: máscara 255.255.255.128, 126 hosts.
- **Prefijo /26**: máscara 255.255.255.192, 62 hosts.
- **Prefijo /27**: máscara 255.255.255.224, 30 hosts.
- **Prefijo /28**: máscara 255.255.255.240, 14 hosts.
- **Prefijo /29**: máscara 255.255.255.248, 6 hosts.
- **Prefijo /30**: máscara 255.255.255.252, 2 hosts (enlaces punto a punto).
- **Dirección IPv4**: 32 bits; IPv6: 128 bits; MAC: 48 bits.
- **IPv6 de enlace local**: fe80::/10; global: 2000::/3; local única: fc00::/7; multidifusión: ff00::/8.
- **MTU de Ethernet**: 1.500 bytes; trama entre 64 y 1.518 bytes.
- **Cabeceras**: IPv4 mínimo 20 bytes, IPv6 fija de 40 bytes, TCP mínimo 20 bytes, UDP 8 bytes.
- **Longitud máxima de un enlace Ethernet de cobre**: 100 m (90 m de cable horizontal + 10 m de latiguillos).
- **Canales WiFi no solapados en 2,4 GHz**: 1, 6 y 11.
- **VLAN 802.1Q**: identificador de 12 bits (4.094 VLAN utilizables).

## 10. Cifras de sistemas y almacenamiento

- **Capacidad útil de RAID 0**: la suma de todos los discos; no tolera ningún fallo.
- **Capacidad útil de RAID 1**: la de un disco (espejo); tolera el fallo de un disco.
- **Capacidad útil de RAID 5**: (n − 1) discos; tolera el fallo de un disco.
- **Capacidad útil de RAID 6**: (n − 2) discos; tolera el fallo de dos discos.
- **Capacidad útil de RAID 10**: la mitad de los discos; tolera un fallo por cada espejo.
- **PUE**: energía total del CPD dividida entre la energía de los equipos de TI (ideal = 1).
- **Disponibilidad Tier I / II / III / IV**: 99,671 % / 99,741 % / 99,982 % / 99,995 %.
- **Disponibilidad del 99,9 %**: unas 8,76 horas de parada al año.
- **Disponibilidad del 99,99 %**: unos 52,6 minutos de parada al año.
- **Regla de copias 3-2-1**: 3 copias, en 2 soportes distintos, 1 fuera de las instalaciones (ampliada a 3-2-1-1-0).
- **RPO**: pérdida de datos máxima admisible (tiempo desde la última copia recuperable).
- **RTO**: tiempo máximo admisible para recuperar el servicio.
- **1 KiB / 1 kB**: 1.024 bytes (binario) frente a 1.000 bytes (decimal).
- **Canal de voz PCM**: 64 kbit/s (8.000 muestras por segundo × 8 bits).
- **Latencia máxima recomendada para la voz (G.114)**: 150 ms en un sentido.
