import { esc, route, title, empty } from './core.js';
const labs=[
 ['bases','Bases y representación numérica','Binario, complemento a dos, IEEE 754 y unidades.'],
 ['redes','Subredes IPv4 e IPv6','CIDR, VLSM y notación IPv6.'],
 ['sql','SQL','Consulta una base de datos de administración pública.'],
 ['terminal','Terminal Linux','Practica comandos en un sistema de archivos virtual.'],
 ['permisos','Permisos chmod','Octal, notación simbólica, bits especiales y umask.'],
 ['ordenacion','Ordenación y búsqueda','Observa cómo se comparan y mueven los valores.'],
 ['estructuras','Estructuras de datos','Pila, cola, lista enlazada y árbol binario.'],
 ['procesos','Planificación de procesos','Compara políticas de CPU con diagramas de Gantt.'],
 ['osi','Modelos OSI y TCP/IP','Sigue la encapsulación y clasifica protocolos.'],
 ['cripto','Criptografía','Cifrados clásicos, hash, RSA y firma digital.'],
 ['logica','Lógica booleana','Puertas, tablas de verdad y circuitos.'],
 ['raid','RAID y copias de seguridad','Capacidad, tolerancia y cadenas de restauración.'],
 ['git','Git interactivo','Practica con commits, ramas y fusiones.'],
 ['flashcards','Flashcards de leyes y plazos','Repasa conceptos con repetición espaciada.']
];
export async function show(root,{id,signal}){
  if(!id){root.innerHTML=title('Laboratorios interactivos','Practica conceptos del temario con herramientas y ejercicios autocorregidos.')+'<div class="grid">'+labs.map(([key,name,desc])=>`<a class="card" href="${route('labs',key)}"><h3>${esc(name)}</h3><p>${esc(desc)}</p><span>Practicar →</span></a>`).join('')+'</div>';return;}
  const entry=labs.find(l=>l[0]===id);
  if(!entry){root.innerHTML=empty('El laboratorio no existe.');return;}
  const module=await import('./labs/'+entry[0]+'.js');
  if(signal.aborted)return;
  root.innerHTML='<p><a href="#/labs">← Todos los laboratorios</a></p>'+title(entry[1],entry[2])+'<div class="stack" id="lab"></div>';
  await module.show(root.querySelector('#lab'),{signal});
}
