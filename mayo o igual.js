//3. solicitar si dos números son iguales mayor o iguales
let numero1 = Number(prompt("Ingrese el primer número:"));
let numero2 = Number(prompt("Ingrese el segundo número:")); 
if (numero1 === numero2) {
    alert("Los números son iguales.");
} else if (numero1 > numero2) {
    alert("El primer número es mayor.");
} else {
    alert ("El segundo número es mayor.");
}
