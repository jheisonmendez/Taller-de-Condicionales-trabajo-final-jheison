 // si es mayor de 18 se muestra puedes igresar al sistema de lo contrario accceso denegado

let edad = prompt("ingresa tu edad");

let edadNumero = Number(edad);

if (edadNumero >= 18) {
  alert("puedes ingresar al sistema");
} else {
  alert("acceso denegado");
}