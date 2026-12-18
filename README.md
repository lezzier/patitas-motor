# Motor Patitas v0.1

Motor Patitas organiza las atenciones clínicas de cada mascota en memoria. El reporte muestra los historiales de Lola, Toby y Mía con la fecha, el motivo, el veterinario y el costo de cada atención. También indica la cantidad de atenciones, el costo total y la fecha de la última vacunación.

## Ejecutar el reporte

Con Node.js instalado, abre una terminal en la raíz del proyecto y ejecuta

```bash
node src/reporte.js
```

El proyecto usa solo JavaScript y módulos incluidos en Node.js. Cada ejecución carga las ocho atenciones de ejemplo en orden cronológico. Para añadir otra atención, usa `registry.registerVisit(nombre, atencion)` en `src/reporte.js` antes del reporte. El registro agrega al final, por lo que las fechas deben ingresarse en orden para cada mascota.

## Estructuras

- [Node](src/Nodo.js) guarda una atención en `data` y la referencia al siguiente nodo en `next`.
- [LinkedList](src/ListaEnlazada.js) mantiene la cabeza, la cola y el tamaño del historial. Permite insertar, recorrer, buscar y eliminar atenciones.
- [ClinicalRegistry](src/RegistroClinico.js) usa un `Map` para asociar el nombre de cada mascota con su propia lista enlazada. La primera atención crea la lista.

## Pruebas

Ejecuta ambos scripts desde la raíz del proyecto.

```bash
node pruebas/nodos.js
node pruebas/lista.js
```

El primero muestra tres atenciones enlazadas manualmente y su costo total. El segundo verifica las operaciones de la lista y sus casos borde.
