function calcularViaje() {
    var total = 0;
    var mensaje = "RESUMEN DE RESERVA:\n------------------\n";

    // --- 1. DESTINO (Menú Desplegable <select>) ---
    var comboDestino = document.getElementById('destinoViaje');
    var valorDestino = comboDestino.value; // Saca el value (150, 200, 300)

    if (valorDestino == "") {
        alert("Por favor, selecciona un destino de la lista.");
        return; // Cortamos la ejecución
    }

    // Para sumar el valor de un select, es mejor convertirlo a número (parseInt)
    // porque a veces HTML lo trata como texto ("150" en vez de 150)
    total = total + parseInt(valorDestino);

    // comboDestino.options[comboDestino.selectedIndex].text saca el texto visible (Ej: "París (150€)")
    var nombreDestino = comboDestino.options[comboDestino.selectedIndex].text;
    mensaje = mensaje + "Destino: " + nombreDestino + "\n";


    // --- 2. EXTRAS (Checkboxes) ---
    var listaExtras = document.getElementsByName('extra');
    var nombresExtras = "";

    for (var i = 0; i < listaExtras.length; i++) {
        if (listaExtras[i].checked) {
            total = total + 50;
            nombresExtras = nombresExtras + listaExtras[i].value + " - ";
        }
    }

    if (nombresExtras == "") {
        nombresExtras = "Ninguno";
    }
    
    mensaje = mensaje + "Extras: " + nombresExtras + "\n";


    // --- 3. MOSTRAR RESULTADO ---
    mensaje = mensaje + "------------------\n";
    mensaje = mensaje + "TOTAL A PAGAR: " + total + " Euros";

    alert(mensaje);
}