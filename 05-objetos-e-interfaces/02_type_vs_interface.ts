/*
 * En TypeScript, type e interface se usan para definir la forma de los datos.
 * A simple vista parecen iguales, pero tienen diferencias importantes que in
 * fluyen en cuándo usar cada uno.
*/

/*
  * interface - Pensada para objetos
  *
  * Caracteristicas principales:
  *   - Define contratos (forma que debe cumplir un objeto)
  *   - Es extendible (herencia)
  *   - Es más legible para modelos de datos
  *   - Se puede fusionar (declaration merging)
*/
interface Person {
  name: string;
  age: number;
}

// Extender interfaces
interface User extends Person {
  email: string;
}
/*
 * Muy útil para modelos grandes
 * Ideal para entidades: User, Product, Order, etc
 */

// Declaration Merging (solo interfaces): TypeScript permite reabrir una interface:
interface Person {
  name: string;
}

interface Person {
  age: number;
}
/*
  Resultado Final:
  interfaece Person {
    name: string;
    age: number;
  }
*/


/*--------------------------------------------------------------------------*/

// type - Más flexible y poderoso: type es alias de tipo, no solo para objetos
type Animal = {
  name: string;
  age: number;
};

/*
 * Características principales
 *  - Puede representar:
 *    . Objetos.
 *    . Uniones.
 *    . Intersecciones.
 *    . Tipos primitivos.
 *  - Es ideal para tipos complejos.
 *  - No permite redefinición.
*/

// Uniones (solo type)
type ID = number | string;

// Ejemplo practico
type State = "loading" | "success" | "error";

// Intersecciones
type WithUsername = {
  username: string;
};

type WithRole = WithUsername & {
  role: "admin" | "user";
};

// Tipos derivados
type Edad = number;
type Nombre = string;

