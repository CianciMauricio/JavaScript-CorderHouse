let suma = 0;
let cantidad = 0;
let entrada = prompt("ingrese una nota del 1 al 10 (escriba ESC para salir):");

//Bucle
while (entrada !== "ESC" && entrada !== null) {
    const nota = parseFloat(entrada);

    //condicion nota del 1 al 10
    if (isNaN(nota) || nota < 1 || nota > 10) {
        alert("nota invalida, ingrese un numero del 1 al 10.");
    } else {
        suma += nota;
        cantidad++;
    }
    entrada = prompt("ingrese una nota del 1 al 10 (escriba ESC para salir):");
}
//Calculo promedio
if (cantidad === 0) {
    console.log("No se ingresaron notas.");
} else {
    const promedio = suma / cantidad;
    if (promedio >= 6) {
        console.log("ingreso " + cantidad + " notas, el promedio es: " + promedio + " y esta aprobado!.");
    } else {
        console.log("ingreso " + cantidad + " notas, el promedio es: " + promedio + " y esta desaprobado!.");
    }
}

