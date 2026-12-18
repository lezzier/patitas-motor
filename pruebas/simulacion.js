const assert = require('node:assert/strict');
const Reception = require('../src/dominio/Recepcion.js');
const simulate = require('../src/simulacion.js');

const reception = new Reception();
assert.equal(reception.callNext(), null);

const { report, totals, registry } = simulate();
const expected = [
    ['Toby', 'Control de vacunas', 480, 0],
    ['Luna', 'Intoxicación', 500, 10],
    ['Kira', 'Herida en pata', 520, 15],
    ['Rocky', 'Dificultad para respirar', 540, 0],
    ['Max', 'Revisión de piel', 560, 75],
    ['Simón', 'Corte de uñas', 580, 80],
    ['Nala', 'Desparasitación', 600, 80]
];

assert.equal(registry.histories.size, expected.length);
assert.equal(report.length, expected.length);

for (const [index, [pet, reason, start, wait]] of expected.entries()) {
    const ticket = report[index];
    assert.equal(ticket.pet, pet);
    assert.equal(ticket.start, start);
    assert.equal(ticket.wait, wait);
    assert.equal(ticket.arrivalTime, start - wait);

    const history = registry.histories.get(pet);
    assert.equal(history.getSize(), 1);
    assert.deepEqual(history.toArray(), [
        { type: ticket.type, reason, start, end: start + 20 }
    ]);
}

assert.deepEqual(totals.Urgencia, { wait: 25, count: 3 });
assert.deepEqual(totals.General, { wait: 235, count: 4 });
console.log('OK | Orden, esperas, corrección y siete historiales verificados');
