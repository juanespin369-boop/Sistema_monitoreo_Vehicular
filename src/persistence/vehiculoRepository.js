const { Vehiculo } = require("../domain/models");
const pool = require("./database");

async function listarVehiculos() {

    const resultado = await pool.query(
        `SELECT id_vehiculo, id_usuario, marca, modelo, placa
         FROM vehiculos
         ORDER BY id_vehiculo`
    );

    return resultado.rows.map(fila => new Vehiculo(
        fila.id_usuario,
        fila.id_vehiculo,
        fila.marca,
        fila.modelo,
        fila.placa
    ))
}

async function buscarPorId(id_vehiculo) {

    const resultado = await pool.query(
        `SELECT id_vehiculo, id_usuario, marca, modelo, placa
         FROM vehiculos
         WHERE id_vehiculo = $1`,
        [id_vehiculo]
    );

    const fila_vehiculo = resultado.rows[0];

    if(!fila_vehiculo){
       return null 
    }

    return new Vehiculo(
        fila_vehiculo.id_usuario,
        fila_vehiculo.id_vehiculo,
        fila_vehiculo.marca,
        fila_vehiculo.modelo,
        fila_vehiculo.placa
    )
}

async function buscarPorUsuario(id_usuario) {

    const resultado = await pool.query(
        `SELECT id_vehiculo, id_usuario, marca, modelo, placa
         FROM vehiculos
         WHERE id_usuario = $1`,
        [id_usuario]
    );

    const fila_vehiculo = resultado.rows[0];

    if(!fila_vehiculo){
       return null 
    }

    return new Vehiculo(
        fila_vehiculo.id_usuario,
        fila_vehiculo.id_vehiculo,
        fila_vehiculo.marca,
        fila_vehiculo.modelo,
        fila_vehiculo.placa
    )



}

module.exports = {
    listarVehiculos,
    buscarPorId,
    buscarPorUsuario
};