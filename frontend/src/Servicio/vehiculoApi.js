const url = 'http://localhost:3000/vehiculos';

export async function obtenerVehiculos() {

    const respuesta = await fetch(url);

    if (!respuesta.ok) {
        throw new Error('Error al consultar los vehiculos');
    }

    return respuesta.json();
}

export async function registrarVehiculo(vehiculo) {

    const respuesta = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(vehiculo)
    });

    const datos = await respuesta.json();

    if (!respuesta.ok) {
        throw new Error(datos.mensaje);
    }

    return datos;
}