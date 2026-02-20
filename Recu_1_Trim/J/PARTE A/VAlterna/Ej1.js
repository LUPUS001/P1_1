function crearCampoMatricula() {
    var zona = document.getElementById('zonaMatricula');

    if (document.getElementById('inputMatricula')) {
        return; // Si ya existe, no hacemos nada
    }

    zona.appendChild(document.createElement('br'));

    var input = document.createElement('input');
    input.setAttribute('type', 'text');
    input.setAttribute('id', 'inputMatricula');
    input.setAttribute('placeholder', 'Ej: 1234ABC');
    zona.appendChild(input);

    var boton = document.createElement('input');
    boton.setAttribute('type', 'button');
    boton.setAttribute('value', 'Validar Matrícula');
    boton.onclick = validarMatricula;
    zona.appendChild(boton);
}

function validarMatricula() {
    var campo = document.getElementById('inputMatricula');
    var valor = campo.value;

    // Patrón: 4 números (0-9) seguidos de 3 letras mayúsculas (A-Z)
    var patron = /^[0-9]{4}[A-Z]{3}$/;

    if (patron.test(valor)) {
        // Si acierta, fondo verde
        campo.style.backgroundColor = "lightgreen";
        alert("Matrícula válida");
    } else {
        // Si falla, fondo rojo y vaciamos
        campo.style.backgroundColor = "salmon";
        alert("Error. Formato: 4 números y 3 letras mayúsculas.");
        campo.value = "";
        campo.focus();
    }
}