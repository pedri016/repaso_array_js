/**
 * 
 */

//ARRAY
const listaPeliculas = ["Parque Jurasico", "Pelicula Generica 4", "Avatar", "Harry Potter", "Spider-Man"];
//recorrer el array y mostrarlo
//por consola
let numMax = listaPeliculas.length;
for (let i = 0;i < numMax;i++) {
		console.log(listaPeliculas[i]);	
}
let recorrer = mostrarArray();
for (let i = 0;i < numMax;i++) {
	document.getElementById("navidad").innerHTML+=listaPeliculas[i]+"<br>";
}
let end = mostrarArray();

function escribirPeliculas() {
	document.getElementById("navidad").innerText=peliculas
}