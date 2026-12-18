const Node = require('../src/estructuras/Nodo.js');

const attention1 = new Node({
    date: "02/02", 
    reason: "vacunación", 
    veterinarian: "Dra. Ríos", 
    cost: 85000
});

const attention2 = new Node({
    date: "15/03", 
    reason: "control de peso", 
    veterinarian: "Dr. Gómez", 
    cost: 40000
});

const attention3 = new Node({
    date: "20/05", 
    reason: "limpieza dental", 
    veterinarian: "Dra. Ríos", 
    cost: 150000
});

const head = attention1; 
attention1.next = attention2;
attention2.next = attention3;
attention3.next = null;

let current = head;

while (current !== null){
    console.log (current.data)
    current = current.next
};

let addition = 0;
let current1 = head;

while (current1 !== null){
    addition = addition + (current1.data.cost)
    current1 = current1.next 
};

console.log (addition);