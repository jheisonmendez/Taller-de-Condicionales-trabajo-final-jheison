
function simularSemaforo() {
  let color;

  do {
    // Solicitar el color
    color = prompt(
      "Ingresa un color del semáforo (Rojo, Amarillo o Verde).\n" +
      "Escribe 'salir' para terminar el programa."
    );

    if (color === null) {
      alert("Programa terminado por cancelación.");
      break; // Salir del bucle
    }

    let colorNormalizado = color.toLowerCase().trim();

    if (colorNormalizado === "salir") {
      alert("Saliendo del programa del semáforo.");
      break;
    }

    switch (colorNormalizado) {
      case 'rojo':
        alert("ROJO: ¡Detenerse inmediatamente!");
        break;

      case 'amarillo':
        alert("AMARILLO: Precaución, prepárese para detenerse.");
        break;

      case 'verde':
        alert("VERDE: Puede avanzar con seguridad.");
        break;

      default:
        alert(`Error: "${color}" no es un color de semáforo válido.`);
        break;
    }

  } while (color.toLowerCase().trim() !== "salir");
}

// Ejecutar la función
simularSemaforo();