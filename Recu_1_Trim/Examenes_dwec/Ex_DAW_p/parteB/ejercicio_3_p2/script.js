//Enunciado
/*La segunda parte de ejercicio consistira en añadir al alert el nombre
del plato seleccionado. Tambien añadira un nuevo boton con el texto
"Nuevo Menu" que borrara todos los datos y te permitira comenzar de nuevo
la eleccion del Menu sin ningun dato seleccionado.*/

function calcularTotal(){

    var precioTotal = 5; //Postre incluido
    var entrantesSeleccionados = [];

    //Calculo entrantes
    if(document.getElementById('entrante1').checked){
        entrantesSeleccionados.push("Patatas bravas");
    }
    if(document.getElementById('entrante2').checked){
        entrantesSeleccionados.push("Jamon iberico");
    }

    precioTotal += entrantesSeleccionados.length * 5;

    //segundo plato
    var segundoPlatoSeleccionado = document.querySelector('input[name="segundo"]:checked');
    if(segundoPlatoSeleccionado){
        precioTotal += 10;
    } else{
        alert("Debes seleccionar un segundo plato.");
        return;
    }

    //Mensaje
    var mensaje = "Has seleccionado: \n";
    if(entrantesSeleccionados.length >0){
        mensaje += "- Entrantes: " + entrantesSeleccionados.join(", ") + "\n";

    }
    mensaje += "- Segundo plato: " + segundoPlatoSeleccionado.value + "\n";
    mensaje += "- Postre: Postre de la casa\n";
    mensaje += "Total a pagar: " + precioTotal + "€";

    alert(mensaje);
}

function nuevoMenu(){
    //desmarcar entrantes
    document.getElementById('entrante1').checked = false;
    document.getElementById('entrante2').checked = false;

    //desmarcar segundo plato
    var radios = document.getElementsByName('segundo');
    for (var i = 0; i < radios.length; i++){
        radios[i].checked = false;
    }
}