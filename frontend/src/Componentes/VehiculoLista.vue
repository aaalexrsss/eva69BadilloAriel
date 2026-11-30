<script setup>

defineProps(['vehiculos']);

</script>

<template>

    <section class="panel">

        <h2>Vehículos registrados</h2>

        <p>Total: {{ vehiculos.length }}</p>

        <p v-if="vehiculos.length === 0">
            No hay vehículos registrados
        </p>

        <div class="lista">

            <div
                v-for="vehiculo in vehiculos"
                :key="vehiculo.placa"
                class="tarjeta"
                :class="{ alerta: vehiculo.impuesto > 500 }"
            >

                <h3>{{ vehiculo.placa }}</h3>

                <p>Propietario: {{ vehiculo.propietario }}</p>

                <p>Marca: {{ vehiculo.marca }}</p>

                <p>Año: {{ vehiculo.fabricacion }}</p>

                <p>Valor comercial: {{ vehiculo.valor_comercial.toFixed(2) }}$</p>

                <p>Impuesto: {{ vehiculo.impuesto.toFixed(2) }}$</p>

                <p>Codigo: {{ vehiculo.codigo_revision }}</p>

                <p v-if="vehiculo.impuesto > 500" class="advertencia">
                    Advertencia: impuesto superior a 500$
                </p>

            </div>

        </div>

    </section>

</template>