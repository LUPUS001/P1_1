function mostrarCampo() {
    var contenedor = document.getElementById('zonaDinamica');

    // Evitamos crear el campo más de una vez si el usuario pulsa mucho el botón
    if (document.getElementById('inputClave')) {
        return; 
    }

    // 1. Crear el salto de línea (estético)
    var salto = document.createElement('br');
    contenedor.appendChild(salto);

    // 2. Crear el input para la clave
    var input = document.createElement('input');
    input.setAttribute('type', 'text');
    input.setAttribute('id', 'inputClave');
    input.setAttribute('placeholder', 'Ej: A444');
    contenedor.appendChild(input);

    // 3. Crear el botón de validar
    var boton = document.createElement('input');
    boton.setAttribute('type', 'button');
    boton.setAttribute('value', 'Validar');
    boton.onclick = validarClave; // Asignamos la función sin parentesis
    contenedor.appendChild(boton);
}

function validarClave() {
    var campo = document.getElementById('inputClave');
    var valor = campo.value;

    // Patrón: Una mayúscula (A-Z) y tres números (0-9)
    // ^ -> inicio, $ -> fin
    var patron = /^[A-Z][0-9]{3}$/;

    if (patron.test(valor)) {
        alert('¡La clave es correcta!');
    } else {
        alert('Clave incorrecta. Formato: Letra Mayúscula + 3 Números.');
        campo.value = ''; // Borramos el contenido
        campo.focus();    // Le damos el foco de nuevo al campo
    }
}