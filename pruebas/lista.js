const assert = require('node:assert/strict');
const LinkedList = require('../src/estructuras/ListaEnlazada.js');

function verifyList(list, expected) {
    assert.equal(list.size, expected.length);
    assert.equal(list.getSize(), expected.length);
    assert.equal(list.isEmpty(), expected.length === 0);

    let current = list.head;
    let last = null;
    for (const data of expected) {
        assert.equal(current.data, data);
        last = current;
        current = current.next;
    }
    assert.equal(current, null);
    assert.equal(list.tail, last);
    assert.deepEqual(list.toArray(), expected);

    const visited = [];
    list.traverse(data => visited.push(data));
    assert.deepEqual(visited, expected);
}

for (const initial of [[], ['A'], ['A', 'B', 'C']]) {
    for (const position of ['final', 'inicio']) {
        const list = new LinkedList();
        const expected = [];
        verifyList(list, expected);

        for (const data of initial) {
            list.append(data);
            expected.push(data);
            verifyList(list, expected);
        }

        const previousHead = list.head;
        const previousTail = list.tail;
        if (position === 'final') {
            list.append('X');
            expected.push('X');
            if (previousHead !== null) {
                assert.equal(list.head, previousHead);
                assert.equal(previousTail.next, list.tail);
            }
        } else {
            list.prepend('X');
            expected.unshift('X');
            assert.equal(list.head.next, previousHead);
            if (previousTail !== null) {
                assert.equal(list.tail, previousTail);
            }
        }

        verifyList(list, expected);
        if (initial.length === 0) {
            assert.equal(list.head, list.tail);
        }
        console.log(`OK | Inserción al ${position} | [${initial.join(', ')}] → [${expected.join(', ')}]`);
    }
}

const history = new LinkedList();
assert.equal(history.remove(data => data === 'A'), null);
verifyList(history, []);
console.log('OK | Eliminar en una lista vacía');

history.append('A');
assert.equal(history.remove(data => data === 'A'), 'A');
verifyList(history, []);
console.log('OK | Eliminar el único nodo');

history.append('A');
history.append('B');
history.append('C');
assert.equal(history.remove(data => data === 'A'), 'A');
verifyList(history, ['B', 'C']);
console.log('OK | Eliminar la cabeza');

assert.equal(history.remove(data => data === 'C'), 'C');
verifyList(history, ['B']);
assert.equal(history.tail.next, null);
console.log('OK | Eliminar la cola');

const remaining = history.head;
assert.equal(history.remove(data => data === 'X'), null);
verifyList(history, ['B']);
assert.equal(history.head, remaining);
console.log('OK | Eliminar un dato inexistente');

history.insertAfter(data => data === 'B', 'D');
verifyList(history, ['B', 'D']);
assert.equal(history.head, remaining);
console.log('OK | Insertar después de la cola');

const records = new LinkedList();
const first = { date: '02/02', reason: 'vacunación' };
const second = { date: '20/05', reason: 'vacunación' };
const checkup = { date: '15/03', reason: 'control de peso' };
const isVaccination = record => record.reason === 'vacunación';

records.append(first);
records.append(second);
assert.equal(records.find(isVaccination), first);
assert.equal(records.find(record => record.date === '15/03'), null);
verifyList(records, [first, second]);
console.log('OK | Buscar la primera coincidencia y un dato inexistente');

records.insertAfter(isVaccination, checkup);
verifyList(records, [first, checkup, second]);
records.insertAfter(record => record.date === '01/01', checkup);
verifyList(records, [first, checkup, second]);
console.log('OK | Insertar entre dos atenciones y conservar la lista sin coincidencia');

assert.equal(records.remove(record => record === checkup), checkup);
verifyList(records, [first, second]);
console.log('OK | Eliminar un nodo intermedio');

assert.equal(records.remove(isVaccination), first);
verifyList(records, [second]);
console.log('OK | Eliminar solo la primera coincidencia');
