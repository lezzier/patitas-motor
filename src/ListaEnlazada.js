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

    find(condition) {
        let current = this.head;
        while (current !== null) {
            if (condition(current.data)) {
                return current.data;
            }
            current = current.next;
        }
        return null;
    }

    insertAfter(condition, data) {
        let current = this.head;
        while (current !== null) {
            if (condition(current.data)) {
                if (current === this.tail) {
                    this.append(data);
                    return;
                }

                const node = new Node(data);
                node.next = current.next;
                current.next = node;
                this.size++;
                return;
            }
            current = current.next;
        }
    }

    remove(condition) {
        let previous = null;
        let current = this.head;

        while (current !== null) {
            if (condition(current.data)) {
                if (previous === null) {
                    this.head = current.next;
                } else {
                    previous.next = current.next;
                }

                if (current === this.tail) {
                    this.tail = previous;
                }

                this.size--;
                return current.data;
            }
            previous = current;
            current = current.next;
        }
        return null;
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

    recursiveSize() {
        function count(node) {
            if (node === null) {
                return 0;
            }

            return 1 + count(node.next);
        }

        return count(this.head);
    }

    recursiveTotalCost() {
        function sumCosts(node) {
            if (node === null) {
                return 0;
            }

            return node.data.cost + sumCosts(node.next);
        }

        return sumCosts(this.head);
    }

    recursiveFind(condition) {
        function search(node) {
            if (node === null) {
                return null;
            }

            if (condition(node.data)) {
                return node.data;
            }

            return search(node.next);
        }

        return search(this.head);
    }

    printReverse() {
        function print(node) {
            if (node === null) {
                return;
            }

            print(node.next);
            console.log(node.data);
        }

        print(this.head);
    }
}

module.exports = LinkedList;
