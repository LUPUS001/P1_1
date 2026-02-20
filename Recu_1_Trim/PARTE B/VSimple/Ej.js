// Variable global para guardar los errores sin que se borren cada vez que pulsas el botón
var errores = 0;

// 1. Alert si elige Kia
function comprobarOferta() {
    var desplegable = document.getElementById('coches');
    if (desplegable.value === 'Kia') {
        alert("Oferta especial: 10% de descuento en todos los modelos Kia.");
    }
}

// 2. Mostrar/Ocultar campos dinámicos
function mostrarCampos() {
    var caja = document.getElementById('checkCoches');
    var divModelo = document.getElementById('modeloDiv');
    var divCorreo = document.getElementById('correoDiv');

    if (caja.checked) {
        // Si lo marca, rellenamos los div con el código HTML
        divModelo.innerHTML = '<label>Modelo: <input type="text"></label>';
        divCorreo.innerHTML = '<label>Correo: <input type="text"></label><br>';
    } else {
        // Si lo desmarca, los vaciamos
        divModelo.innerHTML = '';
        divCorreo.innerHTML = '';
    }
}

// 3. Validar la clave con contador de intentos
function validarEnvio() {
    var clave = document.getElementById('claveEnvio').value;
    
    // Patrón: 1 Mayúscula (A-Z), 3 Números (0-9), 1 Minúscula (a-z)
    var patron = /^[A-Z][0-9]{3}[a-z]$/;

    if (patron.test(clave)) {
        alert("Clave correcta. Enviando formulario...");
        errores = 0; // Si acierta, ponemos los errores a cero
    } else {
        errores++; // Sumamos un fallo a la cuenta
        
        if (errores >= 3) {
            alert("Has superado el número de intentos permitido.");
            document.getElementById('formulario').reset(); // Borramos el formulario
            
            // Al resetear, el checkbox se desmarca, así que hay que ocultar los div a mano
            document.getElementById('modeloDiv').innerHTML = '';
            document.getElementById('correoDiv').innerHTML = '';
            
            errores = 0; // Reiniciamos el contador para darle otra oportunidad desde cero
        } else {
            alert("Clave inválida. Llevas " + errores + " error(es).");
        }
    }
}