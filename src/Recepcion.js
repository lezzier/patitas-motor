const Queue = require('./Cola.js');

class Reception {
    constructor() {
        this.emergencies = new Queue();
        this.generalVisits = new Queue();
    }

    registerArrival(ticket) {
        if (ticket.type === 'Urgencia') {
            this.emergencies.enqueue(ticket);
        } else {
            this.generalVisits.enqueue(ticket);
        }
    }

    callNext() {
        if (!this.emergencies.isEmpty()) {
            return this.emergencies.dequeue();
        }

        return this.generalVisits.dequeue();
    }
}

module.exports = Reception;
