import { $, cdn, esc, script, table } from '../core.js';
import { opts, random } from './common.js';
const setup=`
PRAGMA foreign_keys=ON;
CREATE TABLE departamentos(id INTEGER PRIMARY KEY, nombre TEXT NOT NULL);
CREATE TABLE empleados(id INTEGER PRIMARY KEY, nombre TEXT NOT NULL, departamento_id INTEGER REFERENCES departamentos(id), salario INTEGER);
CREATE TABLE ciudadanos(id INTEGER PRIMARY KEY, nombre TEXT NOT NULL, municipio TEXT);
CREATE TABLE expedientes(id INTEGER PRIMARY KEY, ciudadano_id INTEGER REFERENCES ciudadanos(id), empleado_id INTEGER REFERENCES empleados(id), estado TEXT, tipo TEXT);
INSERT INTO departamentos VALUES(1,'Informática'),(2,'Registro'),(3,'Personal'),(4,'Archivo');
INSERT INTO empleados VALUES(1,'Ana',1,2600),(2,'Luis',1,2300),(3,'Marta',2,1950),(4,'Omar',3,2100),(5,'Irene',2,2000);
INSERT INTO ciudadanos VALUES(1,'Lucía','Madrid'),(2,'Pablo','Toledo'),(3,'Sara','Madrid'),(4,'Nora','Segovia');
INSERT INTO expedientes VALUES(1,1,1,'abierto','Acceso'),(2,2,3,'cerrado','Registro'),(3,1,2,'abierto','Acceso'),(4,3,5,'cerrado','Registro'),(5,4,4,'abierto','Personal');
`;
const retos=[
 ['Lista todos los datos de empleados.','SELECT * FROM empleados'],
 ['Extrae solo nombre y salario de empleados.','SELECT nombre,salario FROM empleados'],
 ['Lista el nombre de los ciudadanos de Madrid.','SELECT nombre FROM ciudadanos WHERE municipio=\'Madrid\''],
 ['Lista los estados distintos de expedientes.','SELECT DISTINCT estado FROM expedientes'],
 ['Devuelve los nombres de los dos empleados con mayor salario, en ese orden.','SELECT nombre FROM empleados ORDER BY salario DESC LIMIT 2',true],
 ['Lista nombre y salario de empleados entre 2000 y 2400, ambos incluidos.','SELECT nombre,salario FROM empleados WHERE salario BETWEEN 2000 AND 2400'],
 ['Cuenta los expedientes abiertos.','SELECT count(*) FROM expedientes WHERE estado=\'abierto\''],
 ['Devuelve la suma de salarios.','SELECT sum(salario) FROM empleados'],
 ['Devuelve nombre de cada empleado y nombre de su departamento.','SELECT e.nombre,d.nombre FROM empleados e JOIN departamentos d ON d.id=e.departamento_id'],
 ['Devuelve ID de expediente y nombre del ciudadano interesado.','SELECT e.id,c.nombre FROM expedientes e JOIN ciudadanos c ON c.id=e.ciudadano_id'],
 ['Devuelve nombre de departamento y cantidad de empleados, incluyendo los departamentos vacíos.','SELECT d.nombre,count(e.id) FROM departamentos d LEFT JOIN empleados e ON e.departamento_id=d.id GROUP BY d.id'],
 ['Devuelve cada estado de expediente y el número de casos en ese estado.','SELECT estado,count(*) FROM expedientes GROUP BY estado'],
 ['Devuelve el ID de ciudadano y cantidad de expedientes para ciudadanos con dos o más.','SELECT ciudadano_id,count(*) FROM expedientes GROUP BY ciudadano_id HAVING count(*)>=2'],
 ['Devuelve el nombre de quien gana más que el salario medio.','SELECT nombre FROM empleados WHERE salario>(SELECT avg(salario) FROM empleados)'],
 ['Lista nombres de empleados en el departamento Informática usando una subconsulta.','SELECT nombre FROM empleados WHERE departamento_id IN(SELECT id FROM departamentos WHERE nombre=\'Informática\')'],
 ['Devuelve el nombre del empleado con salario mínimo.','SELECT nombre FROM empleados WHERE salario=(SELECT min(salario) FROM empleados)'],
 ['Devuelve el nombre de cada municipio y el total de expedientes de sus ciudadanos.','SELECT c.municipio,count(e.id) FROM ciudadanos c LEFT JOIN expedientes e ON c.id=e.ciudadano_id GROUP BY c.municipio'],
 ['Inserta el departamento Compras con ID 5.','INSERT INTO departamentos VALUES (5,\'Compras\')','SELECT * FROM departamentos'],
 ['Sube 100 euros el salario de Ana sin cambiar los demás salarios.','UPDATE empleados SET salario=salario+100 WHERE nombre=\'Ana\'','SELECT * FROM empleados'],
 ['Borra solo el expediente de ID 5.','DELETE FROM expedientes WHERE id=5','SELECT * FROM expedientes'],
 ['Crea la vista abiertos con todas las columnas de los expedientes abiertos.','CREATE VIEW abiertos AS SELECT * FROM expedientes WHERE estado=\'abierto\'','SELECT * FROM abiertos'],
 ['Crea un trigger que, después de insertar un expediente nuevo, lo deje en estado abierto.','CREATE TRIGGER abrir AFTER INSERT ON expedientes BEGIN UPDATE expedientes SET estado=\'abierto\' WHERE id=NEW.id; END;', 'TEST_TRIGGER']
];
const triggerTest="INSERT INTO expedientes VALUES(99,1,1,'pendiente','Prueba'); SELECT * FROM expedientes;";
function rows(result,ordered){const values=result[0]?.values||[];const strings=values.map(row=>JSON.stringify(row));return JSON.stringify(ordered?strings:strings.sort());}
export async function show(root,{signal}){
  root.innerHTML='<p role="status">Cargando el motor SQLite…</p>';
  const prefix='sql.js@1.13.0/dist/';
  await script(prefix+'sql-wasm.js');
  const SQL=await window.initSqlJs({locateFile:file=>cdn+prefix+file});
  if(signal.aborted)return;
  const fresh=()=>{const db=new SQL.Database();db.run(setup);return db;};
  let db=fresh(), index=0;
  signal.addEventListener('abort',()=>db.close(),{once:true});
  root.innerHTML=`<details class="panel"><summary>Esquema de la base de datos</summary><pre>${esc(setup.split('INSERT')[0])}</pre></details><section class="panel stack"><label>Reto <select>${opts(retos.map(([prompt],i)=>[i,'Reto '+(i+1)+' · '+prompt]))}</select></label><div class="row"><button id="random">Reto aleatorio</button><button id="reset">Restablecer base</button></div><p id="prompt"></p><label>Editor SQL<textarea spellcheck="false">SELECT * FROM empleados;</textarea></label><div class="row"><button id="run">Ejecutar en mi base</button><button id="check" class="primary">Validar reto</button></div><p role="status"></p><div id="output"></div></section>`;
  const selector=$('select',root), editor=$('textarea',root), output=$('#output',root), status=$('[role=status]',root);
  const update=()=>{index=Number(selector.value);$('#prompt',root).textContent=retos[index][0];status.textContent='';};
  selector.onchange=update;update();
  $('#random',root).onclick=()=>{selector.value=random(0,retos.length-1);update();};
  $('#reset',root).onclick=()=>{db.close();db=fresh();output.replaceChildren();status.textContent='Base restablecida.';};
  $('#run',root).onclick=()=>{try{const result=db.exec(editor.value);output.innerHTML=result.map(r=>table(r.columns,r.values)).join('');status.textContent=result.length?'Consulta ejecutada.':db.getRowsModified()+' filas modificadas.';}catch(e){status.textContent=e.message;}};
  $('#check',root).onclick=()=>{
    const expected=fresh(), candidate=fresh(), [,solution,probe]=retos[index];
    try{
      const statement=probe==='TEST_TRIGGER'?triggerTest:typeof probe==='string'?probe:null;
      const a=expected.exec(solution), b=candidate.exec(editor.value);
      const left=statement?expected.exec(statement):a, right=statement?candidate.exec(statement):b;
      const same=right.length===1&&right[0].columns.length===left[0].columns.length&&rows(left,probe===true)===rows(right,probe===true);
      status.textContent=same?'Correcto. El resultado coincide en una base limpia.':'El resultado difiere. Revisa las filas, columnas y el orden si se pide.';
      output.innerHTML=right.map(r=>table(r.columns,r.values)).join('');
    }catch(e){status.textContent=e.message;}finally{expected.close();candidate.close();}
  };
}
