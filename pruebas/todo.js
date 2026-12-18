const assert = require('node:assert/strict');
const Node = require('../src/estructuras/Nodo.js');
const LinkedList = require('../src/estructuras/ListaEnlazada.js');
const Queue = require('../src/estructuras/Cola.js');
const Stack = require('../src/estructuras/Pila.js');
const ClinicalRegistry = require('../src/dominio/RegistroClinico.js');
const Reception = require('../src/dominio/Recepcion.js');
const Editor = require('../src/dominio/Editor.js');
const {
    catalog, countServices, depth, findService, servicePath, packagePrice, servicesInRange
} = require('../src/dominio/catalogo.js');

function test(label, check) {
    try {
        check();
        console.log('OK | ' + label);
    } catch (error) {
        console.error('FALLA | ' + label, error);
        process.exitCode = 1;
    }
}

test('Nodo | Enlace y final de cadena', () => {
    const first = new Node('Lola');
    first.next = new Node('Toby');
    assert.equal(first.next.data, 'Toby');
    assert.equal(first.next.next, null);
});

test('Lista | Recorrido, búsqueda y eliminación del último nodo', () => {
    const list = new LinkedList();
    list.append({ cost: 10 });
    list.prepend({ cost: 5 });
    assert.equal(list.recursiveTotalCost(), 15);
    assert.equal(list.find(visit => visit.cost === 5), list.head.data);
    list.remove(() => true);
    list.remove(() => true);
    assert.equal(list.head, null);
    assert.equal(list.tail, null);
    assert.equal(list.recursiveSize(), 0);
});

test('Cola | Orden FIFO y cola vacía', () => {
    const queue = new Queue();
    queue.enqueue('A');
    queue.enqueue('B');
    assert.equal(queue.peek(), 'A');
    assert.equal(queue.dequeue(), 'A');
    assert.equal(queue.dequeue(), 'B');
    assert.equal(queue.dequeue(), null);
    assert.equal(queue.rear, null);
});

test('Pila | Orden LIFO y pila vacía', () => {
    const stack = new Stack();
    stack.push('A');
    stack.push('B');
    assert.equal(stack.peek(), 'B');
    assert.equal(stack.pop(), 'B');
    assert.equal(stack.pop(), 'A');
    assert.equal(stack.pop(), null);
    assert.equal(stack.size(), 0);
});

test('Registro | Primera atención, costo cero e historiales separados', () => {
    const registry = new ClinicalRegistry();
    registry.registerVisit('Mía', { cost: 0 });
    registry.registerVisit('Toby', { cost: 60000 });
    assert.deepEqual(registry.histories.get('Mía').toArray(), [{ cost: 0 }]);
    assert.equal(registry.histories.get('Toby').getSize(), 1);
});

test('Recepción | Prioridad y sala vacía', () => {
    const reception = new Reception();
    reception.registerArrival({ type: 'General', pet: 'Max' });
    reception.registerArrival({ type: 'Urgencia', pet: 'Luna' });
    assert.equal(reception.callNext().pet, 'Luna');
    assert.equal(reception.callNext().pet, 'Max');
    assert.equal(reception.callNext(), null);
});

test('Editor | Corrección de duplicados y rehacer vacío', () => {
    const editor = new Editor();
    const original = { reason: 'Desparasitación' };
    const copy = { ...original };
    editor.add('Nala', original);
    editor.add('Nala', copy);
    editor.remove('Nala', visit => visit === copy);
    const history = editor.registry.histories.get('Nala');
    assert.equal(history.getSize(), 1);
    editor.undo();
    assert.equal(history.tail.data, copy);
    editor.redo();
    editor.redo();
    assert.equal(history.getSize(), 1);
    assert.equal(history.head.data, original);
});

test('Catálogo | Ruta, descuento, rango y servicio inexistente', () => {
    const surgeries = catalog.subcategories.find(category => category.name === 'Cirugías');
    assert.equal(countServices(catalog), 9);
    assert.equal(depth(catalog), 3);
    assert.equal(findService(catalog, 'Gata').price, 280000);
    assert.deepEqual(servicePath(catalog, 'Gata'), ['Patitas', 'Cirugías', 'Esterilización', 'Gata']);
    assert.equal(packagePrice(surgeries), 702000);
    assert.equal(servicesInRange(catalog, 80000, 150000).length, 5);
    assert.equal(findService(catalog, 'Peluquería'), null);
});

test('Simulación | Siete turnos, esperas y corrección de Luna', () => {
    require('./simulacion.js');
});
