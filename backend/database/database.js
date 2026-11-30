const { DatabaseSync } = require('node:sqlite');
const path = require('path');

const baseDatos = new DatabaseSync(
    path.join(__dirname, 'vehiculos.db')
);

baseDatos.exec(`
    CREATE TABLE IF NOT EXISTS vehiculos (
        placa TEXT PRIMARY KEY NOT NULL,
        propietario TEXT NOT NULL,
        marca TEXT NOT NULL,
        fabricacion INTEGER NOT NULL,
        valor_comercial REAL NOT NULL CHECK(valor_comercial >= 0),
        impuesto REAL NOT NULL,
        codigo_revision TEXT NOT NULL
    )
`);

module.exports = baseDatos;