function sumarPrecio() {
    var tablas = document.getElementsByClassName('tablas');
    var totalPrecio = 0;
    var cantidadEntrantes = 0;

    // Recorremos UNA sola vez
    for (var i = 0; i < tablas.length; i++) {
        if (tablas[i].checked) {
            totalPrecio = totalPrecio + 8; // Sumamos 8 euros por tabla
            cantidadEntrantes++;           // Contamos 1 más
        }
    }

    // Si la cantidad es mayor que 0, es que marcó algo
    if (cantidadEntrantes > 0) {
        alert("Total: " + totalPrecio + " €\nEntrantes: " + cantidadEntrantes);
    } else {
        alert("Selecciona algo, por favor.");
    }
}