function obtenCheck(tablas) {
    for (var i = 0; i < tablas.length; i++) {
        if (tablas[i].checked) {
            return true;
        }
    }
    return false;
}

function sumarPrecio(evento) {

    if (evento) {
        evento.preventDefault();
    }

    var tablas = document.getElementsByClassName('tablas');
    var total = 0;
    var precio = 0;

    if (obtenCheck(tablas)) {

        for (var i = 0; i < tablas.length; i++) {
            if (tablas[i].checked) {
                precio += 8;
                total++;
            }
        }

        alert("Total: " + precio + " €\n" + "Entrantes: " + total);

    } else {
        alert("Selecciona algo");
    }
}

//Cambialo a mi forma que me lo ha pasado un compañero y quiero hacerlo de forma diferente