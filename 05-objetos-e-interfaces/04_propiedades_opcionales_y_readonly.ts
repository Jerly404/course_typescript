/*
 * 04 - Optional & Readonly Properties
 * En TypeScript, las interfaces permiten definir propiedades con reglas especiales
 * que hacen el código más seguro y flexible.
 *  - Propiedades opcionales (?)
 *  - Propiedades de solo lectura (radonly)
 */

// Optional Properties (?)
// Las propiedades opcionales indican que un objeto puede o no tener esa propiedad.
interface Account {
  id: number;
  username: string;
  email?: string;
}
/*
 * ¿Qué significa esto?
 *  - email no es obligatoria
 *  - El objeto es válido con o sin email
 *  - Muy común cuando:
 *      . Datos vienen de una API.
 *      . Información no siempre está disponible.
 *      . Formularios incompletos.
*/

// Ejemplo válido (con email)
const account1: Account = {
  id: 1,
  username: 'jerly404',
  email: 'test@gmail.com'
};
console.log(account1);

// Ejemplo válido (sin email)
const account2: Account = {
  id: 2,
  username: 'guest_user'
};
console.log(account2);

/*
 * Ejemplo inválido
 * const account3: Account = {
 *  id: 3
 * };
 *
 * Error: 
 * Property 'username' is missing
*/

/*
 * Readonly Properties (readonly)
 * Las propiedades radonly solo pueden asignarse una vez (normalmente al crear
 * el objeto).
*/
interface Account2 {
  readonly id: number;
  username: string;
}

/*
 * ¿Qué estamos protegiendo?
 *   . id no puede ser modificado
 *   . Evita errores accidentales
 *   . Refuerza reglas de negocio
 */
const account4: Account2 = {
  id: 1,
  username: 'jerly404'
};
console.log(account4);

account4.username = 'new_username'; // permitido
console.log(account4);

/*
 * Uso incorrecto
 * account.id = 2; 
 * Error: 
 * Cannot assign to 'id' because it is a read-only property
 */


// Convinando optional + radonly
interface Accountt {
  readonly id: number;
  username: string;
  email?: string;
}

// id es inmutable
// email es opcional
