var formulario = document.getElementById("formulario");

var boton = formulario.innerHTML;

formulario.innerHTML = '<input type="text" id="clave" placeholder="Ejemplo: A444"> <br><br>' + boton;

document.getElementById("btnValidar").onclick = function () {

    var valor = document.getElementById("clave").value;
    var patron = /^[A-Z][0-9]{3}$/;

    if (patron.test(valor)) {

        alert("formato de clave correcto");

    } else {

        alert("formato de clave incorrecto");
        document.getElementById("clave").value = "";
        document.getElementById("clave").focus();

    }

};