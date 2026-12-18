const Queue = require('../estructuras/Cola.js');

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

        if (!this.generalVisits.isEmpty()) {
            return this.generalVisits.dequeue();
        }

        console.log('Sala vacía. No hay mascotas en espera.');
        return null;
    }
}

module.exports = Reception;
