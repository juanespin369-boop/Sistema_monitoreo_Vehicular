const express = require("express");

function crearAutenticacionRoutes(autenticacionController) {

    const router = express.Router();

    router.post(
        "/login",
        autenticacionController.iniciarSesion.bind(
            autenticacionController
        )
    );

    return router;
}

module.exports = crearAutenticacionRoutes;