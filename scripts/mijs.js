// esto es un comentario
// alert('Hola si funciona')

// VARIABLES

//let nombreVariable = dato
// variable con dato String
let nombreCompleto = 'Adrian Mendoza'
let otroNombre = 'Marcela Mendoza'

console.log(nombreCompleto.toUpperCase())
console.log(nombreCompleto.toLowerCase())
console.log(typeof nombreCompleto);
console.log(nombreCompleto);

//variable de tipo number
let edad = 35

console.log(typeof edad);
console.log(edad);

const pais = 'Colombia'

console.log(pais);

let saludo = 'Hola ' + nombreCompleto

console.log(saludo);
console.log('Hola' + ' ' + nombreCompleto + ' ' + 'de' + ' ' + pais);

console.log(`Hola ${nombreCompleto}`)

let esMayor = true

console.log(typeof esMayor)

// variable con dato de tipo array
let listaMercado = ['Manzanas', 'Tomates', 'yogurt']

console.log(listaMercado);

// variable con dato tipo objeto
let carro = {marca: 'Mazda', modelo: 2018, placa: 'fgt-799'}

console.log(carro);

// Operadores Matematicos
const a = 36
const b = 50
const c = 10
const d = 0.1
const e = 0.2
const resultado = d + e

// sumar
console.log(a + b)
// restar
console.log(b - c)
//multiplicar
console.log(a * c)
//division
console.log(b / c)

console.log(resultado.toFixed(1))

// Operadores Comparativos
let otroNumero = '36'

console.log(a == otroNumero)
console.log(a === otroNumero)
console.log(b != c)
console.log(a != otroNumero)
console.log(a !== otroNumero)
console.log(a < b)
console.log(b > c)
console.log(a <= d)

console.log('___________')

// operadores logicos

// && (Y o And) si un valor y el otro son iguales, retorna verdadero o falso
console.log(nombreCompleto === otroNombre && a == otroNumero)
// || (o ó OR) al menos una de las condiciones se debe cumplir
console.log(nombreCompleto === otroNombre || a === otroNumero)
// ! (NOT) el valor no es el indicado
console.log(!(nombreCompleto === otroNombre))

