const { suma, resta, multiplicacion } = require('./math');

console.assert(suma(2, 3) === 5, 'La funcion suma es erronea, no devuelve el resultado esperado');

console.assert(resta(3, 2), 'La funcion resta es erronea, no devuelve el resultado esperado');

console.assert(multiplicacion(2, 3) === 6, 'La funcion multiplicacion es erronea, no devuelve el resultado esperado');
