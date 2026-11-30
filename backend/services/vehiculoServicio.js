const repositorio = require('../repositories/vehiculoRepositorio');

function obtenerVehiculos() {
    return repositorio.obtenerVehiculos();
}

function registrarVehiculo(vehiculo) {

    if (
        typeof vehiculo.placa !== 'string' ||
        typeof vehiculo.propietario !== 'string' ||
        typeof vehiculo.marca !== 'string'
    ) {
        throw new Error('Complete todos los campos');
    }

    vehiculo.placa = vehiculo.placa.trim().toUpperCase();
    vehiculo.propietario = vehiculo.propietario.trim();
    vehiculo.marca = vehiculo.marca.trim();

    if (!vehiculo.placa || !vehiculo.propietario || !vehiculo.marca) {
        throw new Error('Complete todos los campos');
    }

    if (vehiculo.placa[3] !== '-') {
        throw new Error('La placa debe tener un guion en la cuarta posición');
    }

    if (!Number.isInteger(vehiculo.fabricacion)) {
        throw new Error('El año debe ser un número entero');
    }

    if (
        !Number.isFinite(vehiculo.valor_comercial) ||
        vehiculo.valor_comercial < 0
    ) {
        throw new Error('El valor comercial debe ser un número no negativo');
    }

    if (repositorio.buscarPlaca(vehiculo.placa)) {
        throw new Error('La placa ya existe');
    }

    let impuesto = vehiculo.valor_comercial * 0.025;

    if (vehiculo.fabricacion < 2010) {
        impuesto = impuesto + impuesto * 0.10;
    }

    const letra = vehiculo.marca[0].toLowerCase();

    if ('aeiou'.includes(letra)) {
        impuesto = impuesto - 30;
    }

    if (impuesto < 0) {
        impuesto = 0;
    }

    vehiculo.impuesto = Number(impuesto.toFixed(2));

    const letras = vehiculo.placa.substring(0, 3);
    const longitud = vehiculo.propietario.length;
    const ultimo = String(vehiculo.fabricacion).slice(-1);

    vehiculo.codigo_revision = letras + longitud + ultimo;

    return repositorio.guardarVehiculo(vehiculo);
}

module.exports = {
    obtenerVehiculos,
    registrarVehiculo
};