const ClinicalRegistry = require('./dominio/RegistroClinico.js');

const registry = new ClinicalRegistry();
const currency = new Intl.NumberFormat('es-CO', { useGrouping: true });

registry.registerVisit('Lola', {
    date: '02/02', reason: 'Vacunación anual', veterinarian: 'Dra. Ríos', cost: 85000
});
registry.registerVisit('Lola', {
    date: '15/03', reason: 'Control de peso', veterinarian: 'Dr. Gómez', cost: 40000
});
registry.registerVisit('Lola', {
    date: '20/05', reason: 'Limpieza dental', veterinarian: 'Dra. Ríos', cost: 150000
});

registry.registerVisit('Toby', {
    date: '10/01', reason: 'Consulta por cojera', veterinarian: 'Dr. Gómez', cost: 60000
});
registry.registerVisit('Toby', {
    date: '12/01', reason: 'Radiografía de pata', veterinarian: 'Dr. Gómez', cost: 120000
});
registry.registerVisit('Toby', {
    date: '05/04', reason: 'Vacunación anual', veterinarian: 'Dra. Ríos', cost: 85000
});

registry.registerVisit('Mía', {
    date: '18/02', reason: 'Esterilización', veterinarian: 'Dra. Ríos', cost: 280000
});
registry.registerVisit('Mía', {
    date: '25/02', reason: 'Control posquirúrgico', veterinarian: 'Dra. Ríos', cost: 0
});

if (require.main === module) {
    const isVaccination = visit => visit.reason.startsWith('Vacunación');

    console.log('Motor Patitas v0.1');
    for (const [pet, history] of registry.histories) {
        let total = 0;
        let remainingVaccinations = 0;

        console.log(`\nHistorial de ${pet}`);
        history.traverse(visit => {
            console.log(`${visit.date} | ${visit.reason} | ${visit.veterinarian} | $${currency.format(visit.cost)}`);
            total += visit.cost;
            if (isVaccination(visit)) {
                remainingVaccinations++;
            }
        });

        const lastVaccination = history.find(visit => {
            if (!isVaccination(visit)) {
                return false;
            }
            remainingVaccinations--;
            return remainingVaccinations === 0;
        });

        console.log(`Atenciones: ${history.getSize()}`);
        console.log(`Costo total: $${currency.format(total)}`);
        console.log(`Última vacunación: ${lastVaccination ? lastVaccination.date : 'sin registro'}`);
    }
}

module.exports = registry;
