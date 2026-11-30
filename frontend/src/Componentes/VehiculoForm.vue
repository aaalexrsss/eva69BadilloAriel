<script setup>

import { ref } from 'vue';
import { registrarVehiculo } from '../Servicio/vehiculoApi';

const emitir = defineEmits(['registrado']);

const placa = ref('');
const propietario = ref('');
const marca = ref('');
const fabricacion = ref('');
const valor = ref('');

const mensaje = ref('');
const error = ref('');
const guardando = ref(false);

async function registrar() {

    mensaje.value = '';
    error.value = '';
    guardando.value = true;

    const vehiculo = {
        placa: placa.value,
        propietario: propietario.value,
        marca: marca.value,
        fabricacion: Number(fabricacion.value),
        valor_comercial: Number(valor.value)
    };

    try {

        await registrarVehiculo(vehiculo);

        mensaje.value = 'Vehiculo registrado correctamente';

        placa.value = '';
        propietario.value = '';
        marca.value = '';
        fabricacion.value = '';
        valor.value = '';

        emitir('registrado');

    } catch (problema) {

        error.value = problema.message;

    } finally {

        guardando.value = false;
    }
}

</script>

<template>

    <section class="panel">

        <h2>Registrar vehículo</h2>

        <form @submit.prevent="registrar">

            <label>Placa</label>
            <input v-model="placa" placeholder="ABC-123" required>

            <label>Propietario</label>
            <input v-model="propietario" required>

            <label>Marca</label>
            <input v-model="marca" required>

            <label>Año de fabricación</label>
            <input v-model="fabricacion" type="number" step="1" required>

            <label>Valor comercial</label>
            <input v-model="valor" type="number" min="0" step="0.01" required>

            <button :disabled="guardando">
                Registrar vehículo
            </button>

        </form>

        <p v-if="mensaje" class="exito">{{ mensaje }}</p>

        <p v-if="error" class="error">{{ error }}</p>

    </section>

</template>
