const Node = require('./Nodo.js');

class Stack {
    constructor() {
        this.top = null;
        this.count = 0;
    }

    push(data) {
        const node = new Node(data);
        node.next = this.top;
        this.top = node;
        this.count++;
    }

    pop() {
        if (this.isEmpty()) {
            return null;
        }

        const data = this.top.data;
        this.top = this.top.next;
        this.count--;
        return data;
    }

    peek() {
        return this.isEmpty() ? null : this.top.data;
    }

    isEmpty() {
        return this.count === 0;
    }

    size() {
        return this.count;
    }
}

module.exports = Stack;
