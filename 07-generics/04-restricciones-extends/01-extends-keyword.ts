
/*
 * Restricción de tipos con extends
 */

// Problema sin restricciones
// function getLenght<T>(value: T): number {
//   return value.length;
// }
// TypeScript no sabe si T tiene length

// Solución con extends
interface HasLength {
  length: number;
}

function getLength<T extends HasLength>(value: T): number {
  return value.length;
}

// Uso válido
getLength("Hola");
getLength([1, 2, 3]);
// getLenght(123); number no tiene length

// Ejemplos con objetos
function printName<T extends { name: string }>(obj: T): void {
  console.log(obj);
}

// Uso básico: Funciona porque el objeto tiene name: string
printName({ name: "Jerly" });

// Usandolo con objetos más grandes: Funciona porque cumple la condición minima
printName({
  name: "Jerly",
  age: 21,
  country: "Perú"
})
