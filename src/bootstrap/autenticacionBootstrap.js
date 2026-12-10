const UsuarioRepositoryAdapter = require("../adapters/out/usuarioRepositoryAdapter");
const BcryptAdapter = require("../adapters/out/bcryptAdapter");
const JwtAdapter = require("../adapters/out/jwtAdapter");

const AutenticacionService = require("../application/use-cases/autenticacionService");

const AutenticacionController = require("../adapters/in/autenticacionController");
const crearAutenticacionRoutes = require("../adapters/in/autenticacionRoutes");

// Adaptadores de salida
const usuarioRepository = new UsuarioRepositoryAdapter();
const passwordAdapter = new BcryptAdapter();
const tokenAdapter = new JwtAdapter();

// Caso de uso
const autenticacionService = new AutenticacionService(
    usuarioRepository,
    passwordAdapter,
    tokenAdapter
);

// Adaptador de entrada
const autenticacionController = new AutenticacionController(
    autenticacionService
);

// Rutas
const autenticacionRoutes = crearAutenticacionRoutes(
    autenticacionController
);

module.exports = autenticacionRoutes;