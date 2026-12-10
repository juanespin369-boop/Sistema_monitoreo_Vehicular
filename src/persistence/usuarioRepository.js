const { Vehiculo } = require("../domain/models");
const pool = require("./database");

async function buscarPorCorreo(correo) {

    const resultado = await pool.query(
        `SELECT id_usuario, nombre, correo, password_hash, rol
         FROM usuarios
         WHERE correo = $1`,
        [correo]
    );

    return resultado.rows[0] || null;
}

async function buscarPorId(id_usuario) {

    const resultado = await pool.query(
        `SELECT id_usuario, nombre, correo, rol
         FROM usuarios
         WHERE id_usuario = $1`,
        [id_usuario]
    );

    const usuario_fila = resultado.rows[0];

    if(!usuario_fila){
        return null
    }

    return new Vehiculo(
        usuario_fila.id_usuario,
        usuario_fila.nombre,
        usuario_fila.correo,
        usuario_fila.rol
    )

}

module.exports = {
    buscarPorCorreo,
    buscarPorId
};