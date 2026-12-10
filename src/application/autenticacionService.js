const AutenticacionPort = require("../ports/in/autenticacionPort");

class AutenticacionService extends AutenticacionPort {

    constructor(usuarioRepository, passwordAdapter, tokenAdapter) {
        super();

        this.usuarioRepository = usuarioRepository;
        this.passwordAdapter = passwordAdapter;
        this.tokenAdapter = tokenAdapter;
    }

    async iniciarSesion(correo, password) {

        const usuario = await this.usuarioRepository.buscarPorCorreo(correo);

        if (!usuario) {
            return null;
        }

        const passwordValida = await this.passwordAdapter.comparar(
            password,
            usuario.password_hash
        );

        if (!passwordValida) {
            return null;
        }

        const token = this.tokenAdapter.generar({
            id_usuario: usuario.id_usuario,
            rol: usuario.rol
        });

        return {
            token,
            usuario: {
                id_usuario: usuario.id_usuario,
                nombre: usuario.nombre,
                correo: usuario.correo,
                rol: usuario.rol
            }
        };
    }

}

module.exports = AutenticacionService;