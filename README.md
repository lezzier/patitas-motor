# Motor Patitas v0.2

Motor Patitas gestiona la recepción de mascotas y sus historiales clínicos en memoria. La versión v0.2 integra turnos con prioridad, registro de consultas y correcciones con deshacer y rehacer.

## Simular la mañana del sábado

Con Node.js instalado, ejecuta este comando desde la raíz del proyecto.

```bash
node src/simulacion.js
```

La simulación inicia un registro vacío para los siete turnos del sábado. El consultorio atiende durante 20 minutos por mascota. Las urgencias tienen prioridad al quedar libre el consultorio y cada grupo respeta el orden de llegada.

El programa muestra cómo se corrige con `undo()` una atención de Luna asignada a Toby. Al terminar, avisa que la sala está vacía y muestra el orden, las horas, las esperas individuales, los promedios por tipo y los historiales del sábado.

## Consultar los historiales de ejemplo

Para consultar por separado los datos de Lola, Toby y Mía con sus costos y su última vacunación, ejecuta el reporte de v0.1.

```bash
node src/reporte.js
```

El proyecto usa solo JavaScript y módulos incluidos en Node.js. Cada ejecución carga las ocho atenciones de ejemplo en orden cronológico. Para añadir otra atención, usa `registry.registerVisit(nombre, atencion)` en `src/reporte.js` antes del reporte. El registro agrega al final, por lo que las fechas deben ingresarse en orden para cada mascota.

## Estructuras

- [Node](src/Nodo.js) guarda una atención en `data` y la referencia al siguiente nodo en `next`.
- [LinkedList](src/ListaEnlazada.js) mantiene la cabeza, la cola y el tamaño del historial. Permite insertar, recorrer, buscar y eliminar atenciones.
- [ClinicalRegistry](src/RegistroClinico.js) usa un `Map` para asociar el nombre de cada mascota con su propia lista enlazada. La primera atención crea la lista.

- [Reception](src/Recepcion.js) usa dos instancias de [Queue](src/Cola.js) para las urgencias y las consultas generales.
- [Editor](src/Editor.js) usa dos instancias de [Stack](src/Pila.js) para deshacer y rehacer cambios. Una edición nueva descarta las acciones pendientes de rehacer.

## Pruebas

Ejecuta los scripts desde la raíz del proyecto.

```bash
node pruebas/nodos.js
node pruebas/lista.js
node pruebas/cola.js
node pruebas/editor.js
node pruebas/simulacion.js
```

Las pruebas cubren nodos, listas, colas, pilas, edición y recepción. La prueba de cola también mide 100.000 turnos. La de simulación comprueba el orden, los tiempos y el contenido de los siete historiales.
