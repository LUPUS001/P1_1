//script para validar que la clave sea valida

function validatePassword(){

    var input = document.getElementById("clave");

    var plant = /^[A-Z]\\d{3}$/;

    if(plant.test(input.value)){

        alert("Clave Correcta");

    }else {

        alert("Clave incorrecta");

        input.value = "";
        input.focus();
    }
}