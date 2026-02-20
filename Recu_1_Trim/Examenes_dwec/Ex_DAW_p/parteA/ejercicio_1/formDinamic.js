//Enunciado
/*Inicialmente crea un formulairo con un boton para validar una clave,
después debes crear dinámicamente un campo para introducirla.
La clave debe adaptarse a la plantilla siguiente:
letra mayuscula y 3 numeros. (ej: A444 -> valida, a444 -> invalida, A44 ->invalida).
Si la clave no es correcta le daremos de nuevo foco al campo y la borraremos para
volver a introducirla, si es correcta debe salir un mensaje indicando que la clave
es correcta.*/


//Cargar al iniciar la pagina
document.addEventListener("DOMContentLoaded", function(){

//crear formulario
var formDinamic = document.createElement('form');
formDinamic.id = "dinamicForm";

//crear input para texto
var inputText = document.createElement('input');
inputText.type = "text";
inputText.name = "clave";
inputText.id = "clave";
inputText.placeholder = "Ingrese la clave";
inputText.maxLength = 4;
//cargamos el input al form
formDinamic.appendChild(inputText);

//crear boton de envio
var submitBtn = document.createElement("button");
submitBtn.textContent = "Enviar";
submitBtn.type = "button";
submitBtn.addEventListener("click", validatePassword);

formDinamic.appendChild(submitBtn);

//insertar formulario en el contenedor
document.getElementById("formContainer").appendChild(formDinamic);
});