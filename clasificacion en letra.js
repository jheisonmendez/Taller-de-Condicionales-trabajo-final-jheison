// 8. solicitar al usuario en letras (A, B, C, D, F)
let calificacion = prompt("Ingrese su calificación en letras (A, B, C, D, F):").toUpperCase();
let mensaje;
switch (calificacion){
    case "A":
        mensaje = "Excelente";
        break;
        case "B":
        mensaje = "Muy bien";
        break;
        case "C":
        mensaje = "Bien";
        break;
        case "D":
        mensaje = "Regular";
        break;
        case "F":
        mensaje = "Insuficiente";
        break;
        default:
        mensaje = "Calificación no válida. Por favor ingrese A, B, C, D o F.";
}
alert("Su calificación es: " + mensaje);