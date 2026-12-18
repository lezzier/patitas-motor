const assert = require('node:assert/strict');
const Queue = require('../src/estructuras/Cola.js');

const tickets = [
    { pet: 'Lola', guardian: 'Ana', arrivalTime: '08:00', reason: 'Vacunación' },
    { pet: 'Toby', guardian: 'Luis', arrivalTime: '08:10', reason: 'Cojera' },
    { pet: 'Mía', guardian: 'Sara', arrivalTime: '08:15', reason: 'Control posquirúrgico' },
    { pet: 'Bruno', guardian: 'José', arrivalTime: '08:20', reason: 'Limpieza dental' },
    { pet: 'Luna', guardian: 'Eva', arrivalTime: '08:30', reason: 'Control de peso' }
];

const queue = new Queue();
assert.equal(queue.dequeue(), null);
assert.equal(queue.peek(), null);

for (const ticket of tickets) {
    queue.enqueue(ticket);
    assert.equal(queue.rear.data, ticket);
    assert.equal(queue.rear.next, null);
}

assert.equal(queue.isEmpty(), false);
assert.equal(queue.size(), tickets.length);

for (const ticket of tickets) {
    const waiting = queue.size();
    assert.equal(queue.peek(), ticket);
    assert.equal(queue.size(), waiting);

    const next = queue.dequeue();
    assert.equal(next, ticket);
    assert.equal(queue.size(), waiting - 1);
    console.log(`OK | Sale ${next.pet} | En espera: ${queue.size()}`);
}

assert.equal(queue.front, null);
assert.equal(queue.rear, null);
assert.equal(queue.dequeue(), null);
assert.equal(queue.peek(), null);
assert.equal(queue.isEmpty(), true);
assert.equal(queue.size(), 0);

queue.enqueue(tickets[0]);
assert.equal(queue.front, queue.rear);
assert.equal(queue.dequeue(), tickets[0]);
console.log('OK | Cola vacía y reutilización');

const batch = Array.from({ length: 100000 }, (_, index) => ({
    ...tickets[index % tickets.length]
}));
const array = [];

console.time('Cola | Encolar');
for (const ticket of batch) {
    queue.enqueue(ticket);
}
console.timeEnd('Cola | Encolar');

console.time('Cola | Desencolar');
for (let i = 0; i < batch.length; i++) {
    queue.dequeue();
}
console.timeEnd('Cola | Desencolar');

console.time('Arreglo | Encolar con push');
for (const ticket of batch) {
    array.push(ticket);
}
console.timeEnd('Arreglo | Encolar con push');

console.time('Arreglo | Desencolar con shift');
for (let i = 0; i < batch.length; i++) {
    array.shift();
}
console.timeEnd('Arreglo | Desencolar con shift');

assert.equal(queue.size(), 0);
assert.equal(array.length, 0);
