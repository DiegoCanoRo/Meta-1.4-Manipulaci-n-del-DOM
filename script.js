
//selecciona el elemento con el id "titulo"
const titulo = document.getElementById("titulo");

//cambia el texto del titulo
titulo.textContent = "¡Manipulación del DOM!";

//selecciona todos los elementos con la clase parrafo
const parrafos = document.getElementsByClassName("parrafo");

for(let i = 0; i< parrafos.length;i++){
	parrafos[i].style.color = "blue";
}

//selecciona el primer <li> dentro de la lista con id lista
const primerElemento = document.querySelector("#lista li");
primerElemento.textContent = "Elemento Modificado";

//crear nuevo <li> 
const nuevoLi = document.createElement("li");
nuevoLi.textContent = "Elemento 3"

//agregarlo al final de la lista
const lista = document.getElementById("lista");
lista.appendChild(nuevoLi);

//crear nuevo parrafo
const nuevoParrafo = document.createElement("p");
nuevoParrafo.textContent = "Este es un párrafo nuevo";


//función para generar un color aleatorio
function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

//seleccionar el botón
const boton = document.getElementById("boton");

//agregar evento click
boton.addEventListener("click", function(){
	document.body.style.backgroundColor = getRandomColor();

});

//cambiar el tamaño de la fuente del <h1>

titulo.style.fontSize = "48px";

//aggregar borde rojo al primer parrafo
const primerParrafo = document.querySelector(".parrafo");
primerParrafo.style.border = "2px solid red";

//mostrar elementos de la lista en línea
const elementosLista = document.querySelectorAll("#lista li");
for (let i = 0; i < elementosLista.length; i++) {
    elementosLista[i].style.display = "inline-block";
}