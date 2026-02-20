function cambiarTamano(tamano) {
    // Seleccionamos todos los enlaces <a> del documento
    var enlaces = document.getElementsByTagName('a');

    // Recorremos la lista de enlaces
    for (var i = 0; i < enlaces.length; i++) {
        enlaces[i].style.fontSize = tamano; 
        // Cambiamos el tamaño de fuente a lo que recibimos por parámetro (20pt o 12pt)
    }
}