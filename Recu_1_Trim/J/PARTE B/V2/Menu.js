function calcularTotal() {
    var total = 0;
    var mensaje = "RESUMEN DEL MENÚ:\n------------------\n";

    // --- 1. ENTRANTES ---
    var listaEntrantes = document.getElementsByName('entrante');
    var contadorEntrantes = 0;
    var nombresEntrantes = "";

    // Recorremos los checkboxes para ver cuáles están marcados
    for (var i = 0; i < listaEntrantes.length; i++) {
        if (listaEntrantes[i].checked) {
            total = total + 5; // Sumamos 5 euros
            contadorEntrantes++;
            nombresEntrantes = nombresEntrantes + listaEntrantes[i].value + " ";
        }
    }
    mensaje = mensaje + "Entrantes (" + contadorEntrantes + "): " + nombresEntrantes + "\n";


    // --- 2. SEGUNDO PLATO ---
    var listaSegundos = document.getElementsByName('segundo');
    var segundoElegido = "";

    for (var j = 0; j < listaSegundos.length; j++) {
        if (listaSegundos[j].checked) {
            segundoElegido = listaSegundos[j].value;
            total = total + 10; // Sumamos 10 euros
        }
    }

    // Validación: Si no ha elegido segundo, avisamos y paramos la función
    if (segundoElegido == "") {
        alert("Por favor, selecciona un segundo plato.");
        return;
    }
    mensaje = mensaje + "Segundo Plato: " + segundoElegido + "\n";


    // --- 3. POSTRE ---
    total = total + 5; // El postre siempre se cobra
    mensaje = mensaje + "Postre: Tronco de Navidad (Incluido)\n";


    // --- 4. MOSTRAR RESULTADO ---
    mensaje = mensaje + "------------------\n";
    mensaje = mensaje + "PRECIO FINAL: " + total + " Euros";

    alert(mensaje);
}

function borrarTodo() {
    // Usamos .reset() para limpiar todo el formulario rápidamente
    document.getElementById('formMenu').reset();
}