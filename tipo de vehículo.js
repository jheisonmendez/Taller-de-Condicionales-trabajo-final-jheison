// Solicitar al usuario que elija un tipo de vehículo
let vehiculo = prompt("Seleccione un tipo de vehículo (Carro, Moto, Bicicleta):");
let mensaje;

switch (vehiculo.toLowerCase()) {
    case "carro":
        mensaje = "Has seleccionado Carro. Perfecto para viajes largos y comodidad.";
        break;
    case "moto":
        mensaje = "Has seleccionado Moto. Ideal para moverse rápido en el tráfico.";
        break;
    case "bicicleta":
        mensaje = "Has seleccionado Bicicleta. Ecológica y excelente para tu salud.";
        break;
    default:
        mensaje = "Selección no válida. Por favor, elige entre: Carro, Moto o Bicicleta.";
}
alert(mensaje);
console.log(mensaje);