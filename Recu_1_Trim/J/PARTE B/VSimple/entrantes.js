function calcular() {
    var total = 0;
    var cantEntrantes = 0;
    var nombreSegundo = "";

    // 1. Mirar los Entrantes (Checkboxes)
    var checks = document.getElementsByName('entrante');
    for (var i = 0; i < checks.length; i++) {
        if (checks[i].checked) {
            total = total + 5; // Sumamos 5€
            cantEntrantes++;   // Contamos cuántos lleva
        }
    }

    // 2. Mirar el Segundo Plato (Radios)
    var radios = document.getElementsByName('segundo');
    for (var j = 0; j < radios.length; j++) {
        if (radios[j].checked) {
            total = total + 10; // Sumamos 10€
            nombreSegundo = radios[j].value; // Guardamos el nombre
        }
    }

    // 3. Comprobar si eligió segundo plato (Obligatorio para que tenga sentido)
    if (nombreSegundo == "") {
        alert("Por favor, selecciona un segundo plato.");
        return; // Salimos y no hacemos el alert de abajo
    }

    // 4. Sumar el postre fijo
    total = total + 5;

    // 5. Mostrar el resultado final (Todo concatenado con + de forma sencilla)
    alert(
        "Entrantes seleccionados: " + cantEntrantes + "\n" +
        "Segundo plato: " + nombreSegundo + "\n" +
        "Postre incluido.\n" +
        "TOTAL: " + total + " euros."
    );
}

function borrar() {
    // El truco más rápido del mundo para vaciar un formulario
    document.getElementById('miFormulario').reset();
}