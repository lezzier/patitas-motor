const Reception = require('./dominio/Recepcion.js');
const Editor = require('./dominio/Editor.js');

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

function simulate() {
    const reception = new Reception();
    const editor = new Editor();
    const report = [];
    const totals = {
        Urgencia: { wait: 0, count: 0 },
        General: { wait: 0, count: 0 }
    };

    let index = 0;
    let availableAt = arrivals[0].arrivalTime;

    while (true) {
        while (index < arrivals.length && arrivals[index].arrivalTime <= availableAt) {
            reception.registerArrival(arrivals[index]);
            index++;
        }

        const ticket = reception.callNext();
        if (!ticket) {
            if (index === arrivals.length) {
                break;
            }

            availableAt = arrivals[index].arrivalTime;
            continue;
        }

        const start = availableAt;
        const wait = start - ticket.arrivalTime;
        availableAt += duration;

        const visit = {
            type: ticket.type,
            reason: ticket.reason,
            start,
            end: availableAt
        };

        const selectedPet = ticket.pet === 'Luna' ? 'Toby' : ticket.pet;
        editor.add(selectedPet, visit);

        if (selectedPet !== ticket.pet) {
            console.log(`Error a las ${formatTime(visit.end)}. La atención de ${ticket.pet} quedó en el historial de ${selectedPet}.`);
            editor.undo();
            editor.add(ticket.pet, visit);
            console.log(`Se deshizo el registro equivocado y se guardó la atención de ${ticket.pet}.`);
        }

        report.push({ ...ticket, start, wait });
        totals[ticket.type].wait += wait;
        totals[ticket.type].count++;
    }

    return { report, totals, registry: editor.registry, editor };
}

function printReport(report, totals) {
    console.log('\nMascota | Tipo | Llegada | Atención | Espera (min)');
    for (const { pet, type, arrivalTime, start, wait } of report) {
        console.log(`${pet} | ${type} | ${formatTime(arrivalTime)} | ${formatTime(start)} | ${wait}`);
    }

    for (const [type, group] of Object.entries(totals)) {
        const average = (group.wait / group.count).toFixed(2).replace('.', ',');
        console.log(`Espera promedio (${type}): ${average} min`);
    }
}

function printHistories(registry) {
    console.log('\nHistoriales del sábado');
    for (const [pet, history] of registry.histories) {
        history.traverse(visit => {
            console.log(`${pet} | ${formatTime(visit.start)}–${formatTime(visit.end)} | ${visit.type} | ${visit.reason}`);
        });
    }
}

if (require.main === module) {
    console.log('Motor Patitas v0.2 — Sábado');
    const { report, totals, registry } = simulate();
    printReport(report, totals);
    printHistories(registry);
}

module.exports = simulate;
module.exports.printReport = printReport;
module.exports.printHistories = printHistories;
