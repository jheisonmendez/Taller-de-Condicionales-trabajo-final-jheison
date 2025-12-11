// 6. solicitar un numero del 1 al 7 y mostrar el día de la semana correspondiente
let DiaNumero = Number(prompt("Ingrese un número del 1 al 7 para conocer el día de la semana:"));
switch (DiaNumero) {
    case 1:
        dia = "Lunes";
        break;
        case 2:
        dia = "Martes";
        break;
        
        case 3:
        dia = "Miercoles";
        break;
        case 4:
         dia = "Jueves";
        break;
        case 5:
        dia = "Viernes";
        break;
        case 6:
        dia = "Sabado";
        break;
        case 7:
        dia = "Domingo";
        break;
        default:
        dia = "numero no valido deve ser del 1 al 7";
    }
    alert("dia de la semana: " + dia);