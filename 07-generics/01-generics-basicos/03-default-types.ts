
/*
 * Tipos genericos por defecto
 * A veces quieres que el generic tenga un valor por defecto
 */

// Sin tipo por defecto: Funcina, pero siempre debes indicar o inferir el tipo.
function createArray<T>(value: T): T[] {
  return [value];
}

// Con tipo por defecto:
function createArray2<T = string>(value: T): T[] {
  return [value];
}

// Uso
const arr1 = createArray2("Hola"); // string[]
const arr2 = createArray2<number>(100); // number[]

console.log(arr1);
console.log(arr2);

/*
 * ¿Por qué usar tipos por defecto?
 *  - Mejora la experiencia del desarrollador
 *  - Menos código repetitivo
 *  - Ideal para librerias
 */

// Example:
interface ApiResponse<T = any> {
  data: T;
  status: number;
}

const response: ApiResponse<string> = {
  data: "OK",
  status: 200
}

/*
 * Los generics permiten crear funciones flexibles, reutilizables
 * y seguras sin sacrificar el tipado.
 */



