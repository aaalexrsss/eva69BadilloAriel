<script setup>

import { ref, onMounted } from 'vue';

import VehiculoForm from './Componentes/VehiculoForm.vue';
import VehiculoLista from './Componentes/VehiculoLista.vue';

import { obtenerVehiculos } from './Servicio/vehiculoApi';

const vehiculos = ref([]);
const error = ref('');

async function cargarVehiculos() {

    error.value = '';

    try {

        vehiculos.value = await obtenerVehiculos();

    } catch (problema) {

        error.value = 'No se pudo conectar con el servidor';
    }
}

onMounted(cargarVehiculos);

</script>

<template>

    <header>
        <h1>Sistema de matrícula vehicular</h1>
        <p>Registro y consulta de vehículos</p>
    </header>

    <main class="contenedor">

        <VehiculoForm @registrado="cargarVehiculos" />

        <p v-if="error" class="error">{{ error }}</p>

        <VehiculoLista :vehiculos="vehiculos" />

    </main>

    <footer>
        <p>Ariel Badillo</p>
    </footer>

</template>