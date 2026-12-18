const Reception = require('./Recepcion.js');

const reception = new Reception();
const duration = 20;
const arrivals = [
    { arrivalTime: 8 * 60, pet: 'Toby', type: 'General', reason: 'Control de vacunas' },
    { arrivalTime: 8 * 60 + 5, pet: 'Max', type: 'General', reason: 'Revisión de piel' },
    { arrivalTime: 8 * 60 + 10, pet: 'Luna', type: 'Urgencia', reason: 'Intoxicación' },
    { arrivalTime: 8 * 60 + 20, pet: 'Simón', type: 'General', reason: 'Corte de uñas' },
    { arrivalTime: 8 * 60 + 25, pet: 'Kira', type: 'Urgencia', reason: 'Herida en pata' },
    { arrivalTime: 8 * 60 + 40, pet: 'Nala', type: 'General', reason: 'Desparasitación' },
    { arrivalTime: 9 * 60, pet: 'Rocky', type: 'Urgencia', reason: 'Dificultad para respirar' }
];

function formatTime(minutes) {
    const hour = String(Math.floor(minutes / 60)).padStart(2, '0');
    const minute = String(minutes % 60).padStart(2, '0');
    return `${hour}:${minute}`;
}

const totals = {
    Urgencia: { wait: 0, count: 0 },
    General: { wait: 0, count: 0 }
};

let index = 0;
let availableAt = 0;

console.log('Mascota | Tipo | Llegada | Atención | Espera (min)');

while (true) {
    const nextArrival = arrivals[index];

    if (nextArrival && nextArrival.arrivalTime <= availableAt) {
        reception.registerArrival(nextArrival);
        index++;
        continue;
    }

    const ticket = reception.callNext();
    if (!ticket) {
        if (!nextArrival) {
            break;
        }

        availableAt = nextArrival.arrivalTime;
        continue;
    }

    const wait = availableAt - ticket.arrivalTime;
    const group = totals[ticket.type];
    group.wait += wait;
    group.count++;

    console.log(`${ticket.pet} | ${ticket.type} | ${formatTime(ticket.arrivalTime)} | ${formatTime(availableAt)} | ${wait}`);
    availableAt += duration;
}

for (const [type, group] of Object.entries(totals)) {
    const average = (group.wait / group.count).toFixed(2).replace('.', ',');
    console.log(`Espera promedio (${type}): ${average} min`);
}
