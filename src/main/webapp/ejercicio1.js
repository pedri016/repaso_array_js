/**
 * 
 */
const listaPeliculas = ["Parque Jurasico", "Pelicula Generica 4", "Avatar", "Harry Potter", "Spider-Man"];
function escribirPeliculas() {
	//Lo hacemos como en JAVA "recorriendo"" el array
	document.getElementById("navidad").innerText=" ";
	for(let i=0;i<listaPeliculas.length;i++)
	//Document--> referencia a HTML
	//getElementById--->Busca el ID
	//+= para mantener lo que habia antes y añade
	document.getElementById("navidad").innerText+=(i+1)+") "+ listaPeliculas[i];
	document.getElementById("navidad").innerHTML+="<br>";
}