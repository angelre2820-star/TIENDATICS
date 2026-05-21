function cotizar(){

let servicio =

document.getElementById(
"producto").value;

let cantidad =

document.getElementById(
"cantidad").value;

let total =

servicio * cantidad;

document.getElementById(
"resultado").innerHTML =

"TOTAL: $" + total;

}