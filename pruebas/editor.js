const assert = require('node:assert/strict');
const Editor = require('../src/dominio/Editor.js');

const editor = new Editor();
const pet = 'Lola';
const a = { date: '02/02', reason: 'Vacunación anual', veterinarian: 'Dra. Ríos', cost: 85000 };
const b = { date: '15/03', reason: 'Control de peso', veterinarian: 'Dr. Gómez', cost: 40000 };
const c = { date: '20/05', reason: 'Limpieza dental', veterinarian: 'Dra. Ríos', cost: 150000 };
const labels = new Map([[a, 'A'], [b, 'B'], [c, 'C']]);

function stackLabels(stack) {
    const actions = [];
    let node = stack.top;

    while (node !== null) {
        const { type, visit } = node.data;
        actions.unshift((type === 'add' ? '+' : '-') + labels.get(visit));
        node = node.next;
    }

    assert.equal(stack.size(), actions.length);
    return actions.join(' ');
}

function verify(step, expected, undo, redo) {
    const history = editor.registry.histories.get(pet);
    assert.deepEqual(history.toArray(), expected);
    assert.equal(history.getSize(), expected.length);
    assert.equal(history.head.data, expected[0]);
    assert.equal(history.tail.data, expected.at(-1));
    assert.equal(history.tail.next, null);
    assert.equal(stackLabels(editor.undoStack), undo);
    assert.equal(stackLabels(editor.redoStack), redo);

    const visits = expected.map(visit => labels.get(visit)).join(' ');
    console.log(`| ${step} | ${visits} | ${undo || '∅'} | ${redo || '∅'} |`);
}

editor.undo();
editor.redo();
assert.equal(editor.registry.histories.size, 0);
assert.equal(editor.undoStack.peek(), null);

editor.add(pet, a);
verify('1. Agregar A', [a], '+A', '');

editor.add(pet, b);
verify('2. Agregar B', [a, b], '+A +B', '');

assert.equal(editor.remove(pet, visit => visit === a), a);
verify('3. Eliminar A', [b], '+A +B -A', '');

editor.undo();
verify('4. Deshacer', [a, b], '+A +B', '-A');

editor.undo();
verify('5. Deshacer', [a], '+A', '-A +B');

editor.redo();
verify('6. Rehacer', [a, b], '+A +B', '-A');

editor.add(pet, c);
verify('7. Agregar C', [a, b, c], '+A +B +C', '');

editor.redo();
verify('8. Rehacer', [a, b, c], '+A +B +C', '');
