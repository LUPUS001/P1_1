function calcularTotal() {
    var total = 0;
    var mensaje = "RESUMEN DEL MENÚ:\n------------------\n";

    // --- 1. ENTRANTE (Ahora es un Radio Button) ---
    var listaEntrantes = document.getElementsByName('entrante');
    var entranteElegido = ""; // Ya no necesitamos contador, solo guardar el nombre

    for (var i = 0; i < listaEntrantes.length; i++) {
        if (listaEntrantes[i].checked) {
            entranteElegido = listaEntrantes[i].value;
            total = total + 5; 
        }
    }

    // Comprobamos si no ha elegido entrante
    if (entranteElegido == "") {
        alert("Por favor, selecciona un entrante.");
        return; // Paramos la ejecución
    }
    
    // Añadimos al mensaje
    mensaje = mensaje + "Entrante: " + entranteElegido + "\n";


    // --- 2. SEGUNDO PLATO (Igual que antes) ---
    var listaSegundos = document.getElementsByName('segundo');
    var segundoElegido = "";

    for (var j = 0; j < listaSegundos.length; j++) {
        if (listaSegundos[j].checked) {
            segundoElegido = listaSegundos[j].value;
            total = total + 10; 
        }
    }

    if (segundoElegido == "") {
        alert("Por favor, selecciona un segundo plato.");
        return;
    }
    mensaje = mensaje + "Segundo Plato: " + segundoElegido + "\n";


    // --- 3. POSTRE ---
    total = total + 5; 
    mensaje = mensaje + "Postre: Tronco de Navidad (Incluido)\n";


    // --- 4. MOSTRAR RESULTADO ---
    mensaje = mensaje + "------------------\n";
    mensaje = mensaje + "PRECIO FINAL: " + total + " Euros";

    alert(mensaje);
}

function borrarTodo() {
    document.getElementById('formMenu').reset();
}