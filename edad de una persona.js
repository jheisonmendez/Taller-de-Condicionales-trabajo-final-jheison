// solicitar la edad de una persona para hacerle un descuento
let edad = Number(prompt("Ingrese su edad para verificar si tiene descuento:"));
if (edad < 12) {
    alert("Tienes un descuento del 50%.");
} else if (edad >= 13 && edad <= 18) {
    alert("Tienes un descuento del 25%.");
} else {
    alert("No tienes descuento.");
}