const nombre = prompt("¿Cómo te llamás?");
const ciudad = prompt("¿En qué ciudad vivís?");
const anioNacimiento = parseInt(prompt("¿En qué año naciste?"));


const anioActual = 2026;
const edad = anioActual - anioNacimiento;

const mensaje = "Hola " + nombre + ", vivís en " + ciudad + " y tenés " + edad + " años.";

console.log(mensaje);
alert(mensaje);