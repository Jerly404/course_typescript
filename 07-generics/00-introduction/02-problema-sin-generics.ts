// Ejemplo SIN generics
// function obtenerPrimerElemento(arr: any[]): any {
//   return arr[0];
// }

/*
 * ¿Cuál es el problema de any?
 *  - Pierdes seguridad de tipos
 *  - TypeScript no te protege
 *  - Puedes cometer errores sin darte cuenta
 */

// Ejemplo peligroso
// const numero = obtenerPrimerElemento([1, 2, 3]);
// numero.toUpperCase();

// Solución incorrecta (duplicar funciones)
function primerNumero(arr: number[]): number {
  return arr[0];
}

function primerTexto(arr: string[]): string {
  return arr[0];
}

/*
 * - Código repetido
 * - Poco mantenible
 * - No escala
 */

// Solución
function obtenerPrimerElemento<T>(arr: T[]): T {
  return arr[0];
}

const numero = obtenerPrimerElemento([1, 2, 3]);
const texto = obtenerPrimerElemento(["a", "b", "c"]);

console.log(numero);
console.log(texto);

/*
 * TypeScript sabe:
 *  - numero es number
 *  - texto es string
 */
