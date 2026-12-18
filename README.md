# Motor Patitas v1.0

Patitas simula la recepción de una clínica veterinaria. Organiza los turnos por prioridad, registra las consultas en el historial de cada mascota y permite corregir errores. El catálogo ofrece búsqueda por nombre, rutas de facturación y paquetes con un 10 % de descuento.

Los datos de ejemplo viven en memoria. Cada ejecución comienza desde cero. El nombre identifica a cada mascota, por lo que dos pacientes homónimos compartirían historial.

## Empezar desde cero

Requisitos — Git y Node.js. La versión se probó con Node.js 26.12.0. Todos los módulos son locales o están incluidos en Node.js.

```bash
git clone https://github.com/lezzier/patitas-motor.git
cd patitas-motor
node demo.js
```

Si ya tienes el repositorio, ejecuta `node demo.js` desde la raíz. La demostración presenta cinco secciones.

1. **Catálogo.** Muestra los nueve servicios y sus precios bajo las categorías correspondientes.
2. **Recepción.** Simula siete llegadas y un consultorio de 20 minutos por turno. Una urgencia espera a que termine la consulta en curso. Las llegadas simultáneas al cierre participan en la elección siguiente. La espera media es de 8,33 minutos en urgencias y 58,75 en consultas generales.
3. **Corrección.** La consulta de Nala se duplica. El editor elimina la copia, deshace la eliminación y la rehace. El contador pasa por 2, 1, 2 y 1.
4. **Historiales.** Muestra las siete atenciones del sábado, una por mascota, con horario y motivo.
5. **Facturación.** Busca Patitas › Cirugías › Esterilización › Gata. El servicio cuesta $280.000 y el paquete de Cirugías cuesta $702.000 con el descuento aplicado una sola vez.

## Pruebas

```bash
node pruebas/todo.js
```

Cada grupo informa `OK` o `FALLA`. Si falla una comprobación, se ejecutan las demás y el proceso termina con código 1. La simulación incluye avisos deliberados sobre la sala vacía y el registro equivocado de Luna.

| Comando adicional | Qué permite revisar |
|---|---|
| `node pruebas/cola.js` | Orden FIFO y medición con 100.000 turnos |
| `node pruebas/editor.js` | Ocho pasos de deshacer y rehacer |
| `node pruebas/listaRecursiva.js` | Comparación de recorridos y desbordamiento controlado con 100.000 nodos |
| `node src/reporte.js` | Historiales de ejemplo de Lola, Toby y Mía, independientes del sábado |
| `node src/simulacion.js` | Reporte de la mañana y tiempos de espera |
| `node src/dominio/catalogo.js` | Comparación del catálogo original y la ampliación con Oftalmología |

## Guía para continuar el desarrollo

- [demo.js](demo.js) coordina la presentación. [src/simulacion.js](src/simulacion.js) define las llegadas en minutos desde medianoche, ordenadas por hora, y devuelve el reporte, los acumuladores, el registro y su editor.
- [src/estructuras](src/estructuras) contiene las estructuras reutilizables. [src/dominio](src/dominio) define cómo las usa la clínica. Los módulos se importan con CommonJS.
- Para que las correcciones se puedan deshacer, modifica los historiales mediante el mismo editor. Una acción nueva descarta la pila de rehacer. Conserva el orden cronológico al agregar atenciones.
- Cada categoría del [catálogo](src/dominio/catalogo.js) tiene `name`, `services` y `subcategories`. Cada servicio tiene `name` y `price`. La búsqueda devuelve la primera coincidencia.
- [La bitácora](bitacora.md) reúne los diagramas, las trazas, las mediciones y las decisiones de los doce retos.

## Operaciones y complejidad

Se indica tiempo en el peor caso salvo donde se especifica otro costo. La memoria auxiliar excluye los datos ya almacenados. **n** es la cantidad de elementos del historial o estructura, **c** las categorías, **s** los servicios, **h** la altura del catálogo y **k** las coincidencias de precio. Se asume costo constante por condición y por dato de tamaño fijo.

| Estructura y uso | Operaciones | Tiempo | Memoria auxiliar |
|---|---|---|---|
| Nodo, enlace entre registros | Crear, leer o cambiar `next` | O(1) | O(1) |
| Lista enlazada, historial | `append`, `prepend`, `getSize`, `isEmpty` | O(1) | O(1) |
| Lista enlazada | `find`, `insertAfter`, `remove`, `traverse` | O(n) | O(1) |
| Lista enlazada | `toArray` | O(n) | O(n) para la copia |
| Lista enlazada, versiones recursivas | `recursiveSize`, `recursiveTotalCost`, `recursiveFind`, `printReverse` | O(n) | O(n) en la pila de llamadas |
| Cola FIFO, turnos | `enqueue`, `dequeue`, `peek`, `isEmpty`, `size` | O(1) | O(1) |
| Pila LIFO, acciones | `push`, `pop`, `peek`, `isEmpty`, `size` | O(1) | O(1) |
| Registro clínico, Map por mascota | Consultar historial y `registerVisit` | O(1) promedio con tabla hash | O(1) por alta |
| Recepción, dos colas FIFO | `registerArrival`, `callNext` | O(1) | O(1) |
| Editor, dos pilas | `add` | O(1) promedio | O(1) por acción |
| Editor, restauración por posición | `remove`, `undo`, `redo` | O(n) | O(1) por acción |
| Arreglo de llegadas y reporte | Acceso por índice, agregar al final, recorrer | O(1), O(1) amortizado, O(n) | O(n) para guardar el reporte |
| Catálogo jerárquico | `countServices`, `depth` | O(c) | O(h) |
| Catálogo | `findService`, `packagePrice` | O(c + s) | O(h) |
| Catálogo | `listCatalog` | O(c + s + caracteres impresos) | O(h²) con las sangrías pendientes |
| Catálogo | `servicePath` | O(c + s + h²) por copiar rutas al retornar | O(h) de datos vivos |
| Catálogo | `servicesInRange` | O(c + s + k·h) al combinar resultados | O(h + k) |
