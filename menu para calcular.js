// mostrar un menu: suma, resta, multiplicacion, division    
    let operacion = prompt("Ingrese la operación que desea realizar (suma, resta, multiplicacion, division):");
    let numA = Number(prompt("Ingrese el primer número:"));
    let numB = Number(prompt("Ingrese el segundo número:"));
    let resultado;
    switch (operacion.toLowerCase()) {
        case "suma":
            resultado = numA + numB;
            break;
        case "resta":
            resultado = numA - numB;
            break;
        case "multiplicacion":
            resultado = numA * numB;
            break;
        case "division":
            if (numB !== 0) {
                resultado = numA / numB;
            } else {
                resultado = "Error: División por cero no es permitida.";
            } 
            break;
        default:
            resultado = "Operación no válida.";
    } 