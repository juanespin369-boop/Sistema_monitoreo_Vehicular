const UsuarioRepositoryPort = require("../../application/ports/out/usuarioRepositoryPort");
const usuarioRepository = require("../../persistence/usuarioRepository");

class UsuarioRepositoryAdapter extends UsuarioRepositoryPort {

    async buscarPorCorreo(correo) {
        return await usuarioRepository.buscarPorCorreo(correo);
    }

}

module.exports = UsuarioRepositoryAdapter;