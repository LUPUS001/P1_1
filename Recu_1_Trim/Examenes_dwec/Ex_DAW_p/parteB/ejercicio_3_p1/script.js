//Enunciado
/*Crear un formuulario para seleccionar por web el menu navideño de estas
proximas fiestas (la parte de envio de datos no esta contemplada en el
ejercicio)
Para seleccionar el menu se tendra en cuenta lo siguiente:
-Entrantes: Se podra seleccionar los entrantes que se deseen, nunguno, uno
    o los dos. El precio de cada entrante es 5 euros.
-Segundo Plato: Se seleccionara uno de los dos platos que entran en el menu.
    El precio del segundo es de 10 euros.
-Postre: No es seleccionable, el postre de la casa se ofrece con el menu e
    incrementa el precio en 5 euros.

La primera parte del ejercicio es mostrar mediante un alert el total de entrantes
seleccionados y el segundo y el precio final del menu (incluido el postre)*/

function calcularTotal(){
    
    var precioTotal = 5; //Postre incluido
    var entrantesSeleccionados = 0;

    if(document.getElementById('entrante1').checked){
        entrantesSeleccionados++;
    }
    if(document.getElementById('entrante2').checked){
        entrantesSeleccionados++;
    }


    precioTotal += entrantesSeleccionados * 5;

    var segundoPlatoSeleccionado = document.querySelector('input[name="segundo"]:checked');
    if(segundoPlatoSeleccionado){
        precioTotal += 10;
    } else{
        alert("Debes seleccionar un segundo plato.");
        return;
    }

    alert(`Tienes seleccionados: ${entrantesSeleccionados} Entrantes, 1 Segundo, Precio final es: ${precioTotal}€`);
}