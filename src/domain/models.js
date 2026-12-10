class Usuario{
    constructor(id_usuario, nombre, correo, rol){
        this.id_usuario = id_usuario;
        this.nombre = nombre;
        this.correo = correo;
        this.rol = rol;
    }
}

class Vehiculo{
    constructor(id_vehiculo, id_usuario, marca, modelo, placa ){
        this.id_vehiculo = id_vehiculo;
        this.id_usuario = id_usuario;
        this.marca = marca;
        this.modelo = modelo;
        this.placa = placa;
    }
}


class Medicion{
    constructor(
        id_medicion, 
        id_vehiculo,
        temperatura_motor, 
        presion_delantera_izquierda, 
        presion_delantera_derecha, 
        presion_trasera_izquierda, 
        presion_trasera_derecha, 
        voltaje_bateria, 
        nivel_gasolina, 
        fecha_medicion
    ){
        this.id_medicion = id_medicion;
        this.id_vehiculo = id_vehiculo;
        this.temperatura_motor = temperatura_motor;
        this.presion_delantera_izquierda = presion_delantera_izquierda;
        this.presion_delantera_derecha = presion_delantera_derecha;
        this.presion_trasera_izquierda = presion_trasera_izquierda;
        this.presion_trasera_derecha = presion_trasera_derecha;
        this.voltaje_bateria = voltaje_bateria;
        this.nivel_gasolina = nivel_gasolina;
        this.fecha_medicion = fecha_medicion
    }
}



module.exports = {
    Usuario,
    Vehiculo,
    Medicion
};