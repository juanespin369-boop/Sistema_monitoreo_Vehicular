const TIEMPO_MAXIMO = 15000;

function evaluarAlertas(medicion) {

    const alertas = [];

    // Comprobar si existen mediciones
    if (!medicion) {
        alertas.push({
            tipo: "comunicacion",
            mensaje: "No se reciben nuevas mediciones"
        });

        return alertas;
    }

    // Comprobar el tiempo de la última medición
    const tiempoTranscurrido =
        Date.now() - new Date(medicion.fecha_medicion).getTime();

    if (tiempoTranscurrido >= TIEMPO_MAXIMO) {
        alertas.push({
            tipo: "comunicacion",
            mensaje: "No se reciben nuevas mediciones"
        });

        return alertas;
    }

    // Temperatura del motor
    if (medicion.temperatura_motor > 100) {
        alertas.push({
            tipo: "temperatura",
            mensaje: "Temperatura del motor elevada"
        });
    }

    // Presión de los neumáticos
    const neumaticos = {
        "Delantero izquierdo": medicion.presion_delantera_izquierda,
        "Delantero derecho": medicion.presion_delantera_derecha,
        "Trasero izquierdo": medicion.presion_trasera_izquierda,
        "Trasero derecho": medicion.presion_trasera_derecha
    };

    for (const [nombre, presion] of Object.entries(neumaticos)) {

        if (presion < 32 || presion > 35) {
            alertas.push({
                tipo: "presion",
                mensaje: `Presión fuera de rango: ${nombre}`
            });
        }
    }

    // Voltaje de la batería
    if (medicion.voltaje_bateria < 12.4 ||
        medicion.voltaje_bateria > 14.5) {

        alertas.push({
            tipo: "bateria",
            mensaje: "Voltaje de batería fuera de rango"
        });
    }

    // Nivel de combustible
    if (medicion.nivel_combustible <= 15) {
        alertas.push({
            tipo: "combustible",
            mensaje: "Nivel de combustible bajo"
        });
    }

    return alertas;
}


function administrador(usuario) {
    return usuario.rol === "administrador";
}

function cliente(usuario) {
    return usuario.rol === "cliente";
}

function puedeAccederVehiculo(usuario, vehiculo) {

    return administrador(usuario) ||
        (
            cliente(usuario) &&
            usuario.id_usuario === vehiculo.id_usuario
        );
}

function evaluarMedicion(medicion){
    return Boolean(medicion);
}

function rangoValido(inicio, fin){
    if(!inicio || !fin || isNaN(Date.parse(inicio))|| isNaN(Date.parse(fin))||
    new Date (inicio) > new Date(fin)
    ){
        return false
    }
    
    return true
}

function medicionPerteneceVehiculo(medicion, vehiculo){
    return medicion.vehiculo_id === vehiculo.vehiculo_id;
}





module.exports = {
    evaluarAlertas,
    administrador,
    cliente, 
    puedeAccederVehiculo,
    evaluarMedicion,
    rangoValido,
    medicionPerteneceVehiculo
};