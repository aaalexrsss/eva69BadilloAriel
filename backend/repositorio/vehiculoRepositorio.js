const baseDatos = require('../database/database');

function obtenerVehiculos() {
    return baseDatos.prepare(
        'SELECT * FROM vehiculos'
    ).all();
}

function buscarPlaca(placa) {
    return baseDatos.prepare(
        'SELECT * FROM vehiculos WHERE placa = ?'
    ).get(placa);
}

function guardarVehiculo(vehiculo) {

    baseDatos.prepare(`
        INSERT INTO vehiculos VALUES (?, ?, ?, ?, ?, ?, ?)
    `).run(
        vehiculo.placa,
        vehiculo.propietario,
        vehiculo.marca,
        vehiculo.fabricacion,
        vehiculo.valor_comercial,
        vehiculo.impuesto,
        vehiculo.codigo_revision
    );

    return vehiculo;
}

module.exports = {
    obtenerVehiculos,
    buscarPlaca,
    guardarVehiculo
};
