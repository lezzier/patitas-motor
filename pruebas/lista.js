const assert = require('node:assert/strict');
const LinkedList = require('../src/ListaEnlazada.js');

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
