document.getElementById('coches').onchange = oferta;

//alert kia
function oferta() {
    if (this.value === 'Kia') {
        alert("Oferta especial: 10% de descuento en todos los modelos Kia.");
    }
}

//campos dinamicos
document.getElementById('checkCoches').onchange = function () {

    let modeloDiv = document.getElementById('modeloDiv');
    let correoDiv = document.getElementById('correoDiv');

    if (this.checked) {
        modeloDiv.innerHTML = '<label>Modelo: <input type="text" id="modelo" name="modelo"></label>';
        correoDiv.innerHTML = '<label>Correo: <input type="text" id="correo" name="correo"></label><br>';
    } else {
        modeloDiv.innerHTML = '';
        correoDiv.innerHTML = '';
    }
}

//intentos
document.getElementById('boton').onclick = validarClaveEnvio;

let errores = 0;

function validarClaveEnvio(evento) {

    if (evento) { evento.preventDefault(); }

    let clave = document.getElementById('claveEnvio').value.trim();

    let patron = /^[A-Z][0-9]{3}[a-z]$/;

    if (patron.test(clave)) {

        alert("Clave correcta. Enviando formulario al servidor...");
        errores = 0;

    } else {

        errores++;

        if (errores >= 3) {
            alert('Has superado el número de intentos permitido.');
            document.getElementById('formulario').reset();
            document.getElementById('modeloDiv').innerHTML = '';
            document.getElementById('correoDiv').innerHTML = '';

            errores = 0;

        } else {
            alert('Clave inválida. Llevas ' + errores + ' error');
        }
    }
}