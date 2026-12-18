const assert = require('node:assert/strict');
const LinkedList = require('../src/estructuras/ListaEnlazada.js');
const registry = require('../src/reporte.js');

function verifyHistory(pet, history) {
    let count = 0;
    let total = 0;

    history.traverse(visit => {
        count++;
        total += visit.cost;
    });

    assert.equal(history.recursiveSize(), count);
    assert.equal(history.getSize(), count);
    assert.equal(history.recursiveTotalCost(), total);

    const conditions = [
        visit => visit.reason === 'Vacunación anual',
        visit => visit.veterinarian === 'Dra. Ríos',
        visit => visit.cost === 0,
        visit => visit.reason === 'Servicio inexistente'
    ];

    for (const condition of conditions) {
        assert.equal(history.recursiveFind(condition), history.find(condition));
    }

    const expected = history.toArray().reverse();
    const originalLog = console.log;
    let printed = 0;

    try {
        console.log = visit => {
            assert.equal(visit, expected[printed]);
            printed++;
            originalLog(visit);
        };
        history.printReverse();
    } finally {
        console.log = originalLog;
    }

    assert.equal(printed, count);
    console.log(`OK | ${pet} | Atenciones: ${count} | Costo total: ${total}`);
}

for (const [pet, history] of registry.histories) {
    verifyHistory(pet, history);
}
verifyHistory('Lista vacía', new LinkedList());

const largeHistory = new LinkedList();
for (let i = 0; i < 100000; i++) {
    largeHistory.append({ reason: 'Control', cost: 40000 });
}

let iterativeSize = 0;
largeHistory.traverse(() => iterativeSize++);
assert.equal(iterativeSize, 100000);
assert.equal(largeHistory.getSize(), iterativeSize);
console.log('Conteo iterativo:', iterativeSize);

try {
    const size = largeHistory.recursiveSize();
    assert.equal(size, iterativeSize);
    console.log('Conteo recursivo:', size);
} catch (error) {
    if (!(error instanceof RangeError) || !error.message.includes('call stack')) {
        throw error;
    }
    console.log('Conteo recursivo:', error.toString());
}
