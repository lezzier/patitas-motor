const Node = require('./Nodo.js');

class Queue {
    constructor() {
        this.front = null;
        this.rear = null;
        this.count = 0;
    }

    enqueue(data) {
        const node = new Node(data);

        if (this.isEmpty()) {
            this.front = node;
        } else {
            this.rear.next = node;
        }

        this.rear = node;
        this.count++;
    }

    dequeue() {
        if (this.isEmpty()) {
            return null;
        }

        const data = this.front.data;
        this.front = this.front.next;
        this.count--;

        if (this.isEmpty()) {
            this.rear = null;
        }

        return data;
    }

    peek() {
        return this.isEmpty() ? null : this.front.data;
    }

    isEmpty() {
        return this.count === 0;
    }

    size() {
        return this.count;
    }
}

module.exports = Queue;
