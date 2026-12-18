const ClinicalRegistry = require('./RegistroClinico.js');
const Stack = require('../estructuras/Pila.js');

function atPosition(position) {
    let index = 0;
    return () => index++ === position;
}

class Editor {
    constructor(registry = new ClinicalRegistry()) {
        this.registry = registry;
        this.undoStack = new Stack();
        this.redoStack = new Stack();
    }

    add(pet, visit) {
        const history = this.registry.histories.get(pet);
        const position = history ? history.getSize() : 0;

        this.registry.registerVisit(pet, visit);
        this.undoStack.push({ type: 'add', pet, visit, position, createdHistory: !history });
        this.redoStack = new Stack();
    }

    remove(pet, condition) {
        const history = this.registry.histories.get(pet);
        if (!history) {
            return null;
        }

        let position = 0;
        const visit = history.remove(data => {
            if (condition(data)) {
                return true;
            }
            position++;
            return false;
        });

        if (visit !== null) {
            this.undoStack.push({ type: 'remove', pet, visit, position });
            this.redoStack = new Stack();
        }

        return visit;
    }

    undo() {
        const action = this.undoStack.pop();
        if (!action) {
            return;
        }

        const { pet, visit, position } = action;
        const history = this.registry.histories.get(pet);

        if (action.type === 'add') {
            history.remove(atPosition(position));
            if (action.createdHistory) {
                this.registry.histories.delete(pet);
            }
        } else if (position === 0) {
            history.prepend(visit);
        } else {
            history.insertAfter(atPosition(position - 1), visit);
        }

        this.redoStack.push(action);
    }

    redo() {
        const action = this.redoStack.pop();
        if (!action) {
            return;
        }

        const { pet, visit, position } = action;
        if (action.type === 'add') {
            this.registry.registerVisit(pet, visit);
        } else {
            this.registry.histories.get(pet).remove(atPosition(position));
        }

        this.undoStack.push(action);
    }
}

module.exports = Editor;
