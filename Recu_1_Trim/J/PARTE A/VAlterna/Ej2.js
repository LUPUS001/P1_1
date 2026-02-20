function cambiarLista(colorFondo, grosor) {
    // En lugar de 'a', buscamos los 'li'
    var elementos = document.getElementsByTagName('li');

    // Recorremos todos los elementos de la lista
    for (var i = 0; i < elementos.length; i++) {
        elementos[i].style.color = colorFondo;
        elementos[i].style.fontWeight = grosor;
    }
}