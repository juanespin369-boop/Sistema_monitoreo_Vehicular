const medicionesRepository = require("../persistence/medicionesRepository");
const vehiculoService = require("./vehiculoService");
const { evaluarAlertas } = require("../domain/rules");

async function obtenerAlertas(usuario, id_vehiculo) {

    await vehiculoService.verificarAcceso(usuario, id_vehiculo);

    const medicion = await medicionesRepository.obtenerUltimaMedicion(
        id_vehiculo
    );

    return evaluarAlertas(medicion);
}

module.exports = {
    obtenerAlertas
};