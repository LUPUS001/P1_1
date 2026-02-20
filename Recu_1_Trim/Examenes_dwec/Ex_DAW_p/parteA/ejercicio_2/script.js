//Enunciado
/*Crea tres parrafos que contengan cada uno un enlace.
Al pasar con el raton sobre el primer enlace la fuente de todos los enlaces
del texto cambiara el tamaño a 20pt., al salir fuera del primer enlace el 
tamaño de la fuente de todos los enlaces volvera a ser 12pt.*/

document.getElementById("firstLink").addEventListener("mouseover", function(){
    
    document.querySelectorAll("a").forEach(link => {

        link.style.fontSize = "20pt";

    });

});

document.getElementById("firstLink").addEventListener("mouseout", function(){

    document.querySelectorAll("a").forEach(link => {

        link.style.fontSize = "12pt";

    });

});