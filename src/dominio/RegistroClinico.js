const LinkedList = require('../estructuras/ListaEnlazada.js');

class ClinicalRegistry {
    constructor() {
        this.histories = new Map();
    }

    registerVisit(pet, visit) {
        if (!this.histories.has(pet)) {
            this.histories.set(pet, new LinkedList());
        }
        this.histories.get(pet).append(visit);
    }
}

module.exports = ClinicalRegistry;
