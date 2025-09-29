/**
 * Dado el siguiente array de números, aplica adecuadamente cada uno de los métodos de array obteenr la información requerida
 *
 * Resultado esperado: https://oscarm.tinytake.com/msc/ODg4NjgxMF8yMjM0MDYyNg
 */

const numbers = [-5, -3, -1, 1, 3, 5, 7, 9, 11, 13, 15, 17, 19];

/**
 * Utiliza la método forEach para mostrar cada número por consola
 */
numbers.forEach((n) => console.log('Ejercicio 1: Siguiente número ', n));

/**
 * Utiliza el método find para encontrar el primer número mayor de 10
 */
const found = numbers.find((n10) => n10 > 10);
console.log('Ejercicio 2: Primer número mayor de 10:', found); 

/**
 * Utliza el método some para saber si existe un número mayor de 20
 */
const mayor20 = (n20) => n20 > 20;
console.log('Ejercicio 3: ¿Existe número mayor de 20?', numbers.some(mayor20));

/**
 * Utiliza el método every para comprobar si todos los números de este array son impares
 */
const sonimpares = (ni) => ni % 2 != 0;
console.log('Ejercicio 4: ¿Son todos los números impares?', numbers.every(sonimpares));
/**
 * Utiliza el método filter para obtener un nuevo array con todos los números que son mayores de 3 pero menores de 9
 */
const rango = numbers.filter((numbers) => (numbers > 3) && (numbers < 9));
console.log(rango);

/**
 * Utiliza el método map para obtener otro array donde, para cada posición, ontengamos un -1 si el número que ocupaba aquella posición es negativo, y un +1 si el nuemero es positivo
 * [-1, -1, -1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1];
 */
const map1 = numbers.map((x) => {
    if (x < 0) {
        return '-1'
    } else {
        return '+1';
    }
});
console.log(map1)
