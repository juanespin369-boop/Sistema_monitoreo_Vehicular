const vehiculoRepository = require("../persistence/vehiculoRepository");
const { administrador, cliente, puedeAccederVehiculo } = require("../domain/rules");

async function listarVehiculos(usuario) {

    if (administrador(usuario)) {
        return await vehiculoRepository.listarVehiculos();
    }

    if (cliente(usuario)) {

        const vehiculo = await vehiculoRepository.buscarPorUsuario(
            usuario.id_usuario
        );

        return vehiculo ? [vehiculo] : [];
    }

    const error = new Error("Acceso no autorizado");
    error.status = 403;
    throw error;
}

async function verificarAcceso(usuario, id_vehiculo) {

    const vehiculo = await vehiculoRepository.buscarPorId(id_vehiculo);

    if (!vehiculo) {
        const error = new Error("Vehículo no encontrado");
        error.status = 404;
        throw error;
    }

    if (puedeAccederVehiculo(usuario, vehiculo)) {
        return vehiculo;
    }

    const error = new Error("No tiene permiso para acceder a este vehículo");
    error.status = 403;
    throw error;
}

module.exports = {
    listarVehiculos,
    verificarAcceso
};