const assert = require('node:assert/strict');
const {
    catalog, findService, servicePath, packagePrice, servicesInRange
} = require('../src/dominio/catalogo.js');

const consultations = catalog.subcategories.find(category => category.name === 'Consultas');
const surgeries = catalog.subcategories.find(category => category.name === 'Cirugías');
const empty = { name: 'Vacía', services: [], subcategories: [] };

assert.deepEqual(findService(catalog, 'Consulta general'), { name: 'Consulta general', price: 60000 });
assert.deepEqual(findService(catalog, 'Gata'), { name: 'Gata', price: 280000 });
assert.equal(findService(catalog, 'Peluquería'), null);
assert.equal(findService(empty, 'Gata'), null);

const unvisited = {
    get services() {
        assert.fail('La búsqueda continuó después de encontrar el servicio');
    }
};
const branch = { ...catalog, subcategories: [surgeries, unvisited] };
assert.equal(findService(branch, 'Gata').price, 280000);
console.log('OK | Búsqueda y retorno temprano');

assert.deepEqual(servicePath(catalog, 'Consulta general'), ['Patitas', 'Consultas', 'Consulta general']);
const path = servicePath(catalog, 'Gata');
assert.deepEqual(path, ['Patitas', 'Cirugías', 'Esterilización', 'Gata']);
assert.equal(servicePath(catalog, 'Peluquería'), null);
assert.equal(servicePath(empty, 'Gata'), null);
console.log('OK | Ruta:', path.join(' › '));

assert.equal(packagePrice(consultations), 351000);
assert.equal(packagePrice(surgeries), 702000);
assert.equal(packagePrice(surgeries.subcategories[0]), 567000);
assert.equal(packagePrice(catalog), 1170000);
assert.equal(packagePrice(empty), 0);
console.log('OK | Paquete de Cirugías: $702.000');

const matches = servicesInRange(catalog, 80000, 150000);
assert.deepEqual(matches.map(service => service.name), [
    'Consulta a domicilio', 'Dermatología', 'Cardiología', 'Con anestesia', 'Triple felina'
]);
assert.deepEqual(servicesInRange(catalog, 60000, 60000), [findService(catalog, 'Consulta general')]);
assert.deepEqual(servicesInRange(catalog, 280000, 280000), [findService(catalog, 'Gata')]);
assert.deepEqual(servicesInRange(catalog, 1, 1000), []);
assert.deepEqual(servicesInRange(empty, 0, 150000), []);
console.log('OK | Servicios entre $80.000 y $150.000:', matches.length);
