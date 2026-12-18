// Nombre y Apellido: Lautaro Huarte
// Curso: 6° Año
// Grupo: No existe
// Taller de desarrollo de aplicaciones web estaticas

// Trabajo Practico N°2
// Variables y expresiones
const nuevaString = "Hola, JavaScript";
const nuevoNum = 42;
const nuevoBool = true;

const nuevaResta = 10 - 5 === 5;
const nuevaMultiplicacion = 10 * 4 === 40;
const nuevoModulo = 21 % 5 === 1;

// Funciones
function devolverString(str) {
  return str;
}

function suma(x, y) {
  return x + y;
}

function resta(x, y) {
  // La consigna pide restar x de y.
  return y - x;
}

function multiplica(x, y) {
  return x * y;
}

function divide(x, y) {
  return x / y;
}

function sonIguales(x, y) {
  return x === y;
}

function tienenMismaLongitud(str1, str2) {
  return str1.length === str2.length;
}

function menosQueNoventa(num) {
  return num < 90;
}

function mayorQueCincuenta(num) {
  return num > 50;
}

function obtenerResto(x, y) {
  return x % y;
}

function esPar(num) {
  return num % 2 === 0;
}

function esImpar(num) {
  return num % 2 !== 0;
}

function elevarAlCuadrado(num) {
  return num ** 2;
}

function elevarAlCubo(num) {
  return num ** 3;
}

function elevar(num, exponent) {
  return num ** exponent;
}

function redondearNumero(num) {
  return Math.round(num);
}

function redondearHaciaArriba(num) {
  return Math.ceil(num);
}

function agregarSimboloExclamacion(str) {
  return str + "!";
}

function combinarNombres(nombre, apellido) {
  return nombre.trim() + " " + apellido.trim();
}

function obtenerSaludo(nombre) {
  return "Hola " + nombre + "!";
}

function obtenerAreaRectangulo(alto, ancho) {
  return alto * ancho;
}

// No modificar nada debajo de esta línea
module.exports = {
  nuevaString,
  nuevoNum,
  nuevoBool,
  nuevaResta,
  nuevaMultiplicacion,
  nuevoModulo,
  devolverString,
  tienenMismaLongitud,
  sonIguales,
  menosQueNoventa,
  mayorQueCincuenta,
  suma,
  resta,
  divide,
  multiplica,
  obtenerResto,
  esPar,
  esImpar,
  elevarAlCuadrado,
  elevarAlCubo,
  elevar,
  redondearNumero,
  redondearHaciaArriba,
  agregarSimboloExclamacion,
  combinarNombres,
  obtenerSaludo,
  obtenerAreaRectangulo,
};
