const servicio = require('../servicio/vehiculoServicio');

function obtenerVehiculos(peticion, respuesta) {

    try {
        const vehiculos = servicio.obtenerVehiculos();

        respuesta.json(vehiculos);

    } catch (error) {

        respuesta.status(500).json({
            mensaje: 'Error al consultar los vehículos'
        });
    }
}

function registrarVehiculo(peticion, respuesta) {

    try {
        const vehiculo = servicio.registrarVehiculo(
            peticion.body || {}
        );

        respuesta.status(201).json(vehiculo);

    } catch (error) {

        respuesta.status(400).json({
            mensaje: error.message
        });
    }
}

module.exports = {
    obtenerVehiculos,
    registrarVehiculo
};
