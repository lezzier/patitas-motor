const specialized = {
    name: 'Especializada',
    services: [
        { name: 'Dermatología', price: 110000 },
        { name: 'Cardiología', price: 130000 }
    ],
    subcategories: []
};

const catalog = {
    name: 'Patitas',
    services: [],
    subcategories: [
        {
            name: 'Consultas',
            services: [
                { name: 'Consulta general', price: 60000 },
                { name: 'Consulta a domicilio', price: 90000 }
            ],
            subcategories: [specialized]
        },
        {
            name: 'Cirugías',
            services: [],
            subcategories: [
                {
                    name: 'Esterilización',
                    services: [
                        { name: 'Gata', price: 280000 },
                        { name: 'Perra', price: 350000 }
                    ],
                    subcategories: []
                },
                {
                    name: 'Limpieza dental',
                    services: [
                        { name: 'Con anestesia', price: 150000 }
                    ],
                    subcategories: []
                }
            ]
        },
        {
            name: 'Vacunas',
            services: [
                { name: 'Rabia', price: 45000 },
                { name: 'Triple felina', price: 85000 }
            ],
            subcategories: []
        }
    ]
};

function countServices(category) {
    let total = category.services.length;

    for (const child of category.subcategories) {
        total += countServices(child);
    }

    return total;
}

function listCatalog(category, level = 0) {
    const indent = ' '.repeat(level * 2);
    console.log(indent + category.name);

    for (const service of category.services) {
        console.log(`${indent}  - ${service.name}: $${service.price.toLocaleString('es-CO')}`);
    }

    for (const child of category.subcategories) {
        listCatalog(child, level + 1);
    }
}

function depth(category) {
    let maxChildDepth = 0;

    for (const child of category.subcategories) {
        maxChildDepth = Math.max(maxChildDepth, depth(child));
    }

    return 1 + maxChildDepth;
}

function findService(category, name) {
    for (const service of category.services) {
        if (service.name === name) {
            return service;
        }
    }

    for (const child of category.subcategories) {
        const service = findService(child, name);
        if (service !== null) {
            return service;
        }
    }

    return null;
}

function servicePath(category, name) {
    for (const service of category.services) {
        if (service.name === name) {
            return [category.name, service.name];
        }
    }

    for (const child of category.subcategories) {
        const path = servicePath(child, name);
        if (path !== null) {
            return [category.name, ...path];
        }
    }

    return null;
}

function sumPrices(category) {
    let total = 0;

    for (const service of category.services) {
        total += service.price;
    }

    for (const child of category.subcategories) {
        total += sumPrices(child);
    }

    return total;
}

function packagePrice(category) {
    return sumPrices(category) * 0.9;
}

function servicesInRange(category, min, max) {
    const matches = [];

    for (const service of category.services) {
        if (service.price >= min && service.price <= max) {
            matches.push(service);
        }
    }

    for (const child of category.subcategories) {
        matches.push(...servicesInRange(child, min, max));
    }

    return matches;
}

if (require.main === module) {
    console.log('Catálogo original');
    listCatalog(catalog);
    console.log('Servicios:', countServices(catalog));
    console.log('Niveles:', depth(catalog));

    specialized.subcategories.push({
        name: 'Oftalmología',
        services: [{ name: 'Consulta oftalmológica', price: 120000 }],
        subcategories: []
    });

    console.log('\nCatálogo ampliado');
    listCatalog(catalog);
    console.log('Servicios:', countServices(catalog));
    console.log('Niveles:', depth(catalog));
}

module.exports = {
    catalog, countServices, listCatalog, depth,
    findService, servicePath, packagePrice, servicesInRange
};
