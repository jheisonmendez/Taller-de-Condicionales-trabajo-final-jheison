// Pedir el número
let numeroTexto = prompt("Ingresa un número:");

let numero = Number(numeroTexto);

if (numero > 0) {
  // Si es mayor que cero, es Positivo
  alert("El número ingresado es Positivo.");
} else if (numero < 0) {
  // Si no es Positivo y es menor que cero, es Negativo
  alert("El número ingresado es Negativo.");
} else {
  // Si no fue ni mayor ni menor que cero, debe ser Cero
  alert("El número ingresado es Cero.");
}