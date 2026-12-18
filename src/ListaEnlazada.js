const Node = require('./Nodo.js');

class LinkedList {
    constructor() {
        this.head = null;
        this.tail = null;
        this.size = 0;
    }

    append(data) {
        const node = new Node(data);

        if (this.isEmpty()) {
            this.head = node;
        } else {
            this.tail.next = node;
        }

        this.tail = node;
        this.size++;
    }

    prepend(data) {
        const node = new Node(data);
        node.next = this.head;

        if (this.isEmpty()) {
            this.tail = node;
        }

        this.head = node;
        this.size++;
    }

    traverse(callback) {
        let current = this.head;
        while (current !== null) {
            callback(current.data);
            current = current.next;
        }
    }

    toArray() {
        const result = [];
        this.traverse(data => result.push(data));
        return result;
    }

    isEmpty() {
        return this.size === 0;
    }

    getSize() {
        return this.size;
    }
}

module.exports = LinkedList;
