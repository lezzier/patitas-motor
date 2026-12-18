const simulate = require('./src/simulacion.js');
const {
    catalog, listCatalog, findService, servicePath, packagePrice
} = require('./src/dominio/catalogo.js');

console.log('Motor Patitas v1.0');
console.log('\n1. Catálogo de servicios');
listCatalog(catalog);

console.log('\n2. Recepción del sábado y prioridad de urgencias');
const { report, totals, registry, editor } = simulate();
simulate.printReport(report, totals);

console.log('\n3. Corrección de un registro duplicado');
const pet = 'Nala';
const history = registry.histories.get(pet);
const duplicate = { ...history.tail.data };

editor.add(pet, duplicate);
console.log('Atenciones de Nala tras duplicar la consulta:', history.getSize());

editor.remove(pet, visit => visit === duplicate);
console.log('Eliminar el duplicado:', history.getSize());

editor.undo();
console.log('Deshacer la eliminación:', history.getSize());

editor.redo();
console.log('Rehacer la eliminación:', history.getSize());

console.log('\n4. Historiales finales');
simulate.printHistories(registry);

console.log('\n5. Búsqueda de servicio y precio del paquete');
const service = findService(catalog, 'Gata');
const path = servicePath(catalog, service.name);
const surgeries = catalog.subcategories.find(category => category.name === 'Cirugías');

console.log(path.join(' › '));
console.log(`Precio individual: $${service.price.toLocaleString('es-CO')}`);
console.log(`Paquete de ${surgeries.name} con 10 % de descuento: $${packagePrice(surgeries).toLocaleString('es-CO')}`);
