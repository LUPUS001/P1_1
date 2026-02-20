// --- EJERCICIO 1 ---
function crearCampo() {
    var zona = document.getElementById('zonaClave');

    // Si ya existe el campo, paramos para no crear 20 iguales
    if (document.getElementById('cajaClave')) {
        return; 
    }

    // Creamos el input de texto
    var input = document.createElement('input');
    input.type = 'text';
    input.id = 'cajaClave';
    zona.appendChild(input);

    // Creamos el botón de validar
    var boton = document.createElement('input');
    boton.type = 'button';
    boton.value = 'Validar';
    boton.onclick = comprobarClave; // Llama a la función de abajo
    zona.appendChild(boton);
}

function comprobarClave() {
    var caja = document.getElementById('cajaClave');
    // Regex: ^ (inicio), [A-Z] (1 mayúscula), [0-9]{3} (3 números), $ (fin)
    var patron = /^[A-Z][0-9]{3}$/; 

    if (patron.test(caja.value)) {
        alert("Clave Correcta");
    } else {
        alert("Mal. Debe ser 1 Mayúscula y 3 números (Ej: A444)");
        caja.value = ""; // Borramos lo escrito
        caja.focus();    // Ponemos el cursor dentro
    }
}

// --- EJERCICIO 2 ---
function cambiarTamano(nuevoTamano) {
    // Cogemos todos los enlaces de la página
    var todosLosEnlaces = document.getElementsByTagName('a');

    // Los recorremos uno a uno y les cambiamos el tamaño
    for (var i = 0; i < todosLosEnlaces.length; i++) {
        todosLosEnlaces[i].style.fontSize = nuevoTamano;
    }
}