const express = require('express');
const cors = require('cors');

const controlador = require('./controlador/vehiculoControlador');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/vehiculos', controlador.obtenerVehiculos);

app.post('/vehiculos', controlador.registrarVehiculo);

app.listen(3000, () => {
    console.log('Servidor iniciado en http://localhost:3000');
});
