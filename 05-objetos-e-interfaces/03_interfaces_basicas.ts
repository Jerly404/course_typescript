/*
 * 03 - Interfaces básicas
 * Una interface en TypeScript se usa para definir la fomra que debe tener un objeto.
 * Actúa como un contrato: cualquier objeto que use esa interface debe cumplir
 * exactamente esa estructura.
 */

// Definiendo una interface
interface User {
  id: number;
  username: string;
  email: string;
  isActive: boolean;
}

/*
 * ¿Qué estamos haciendo aquí?
 *  - Estamos creando un modelo de datos.
 *  - Definimos qué propiedades existen.
 *  - Definimos qué tipo tiene cada propiedad.
 */


// Usando la interface en un objeto
const user: User = {
  id: 1,
  username: 'Jerly404',
  email: 'test@gamil.com',
  isActive: true
};
console.log(user);

/*
 * ¿Qué pasa aquí?
 *  - user debe cumplir con la estructura de User
 *  - Sí:
 *      . falta una propiedad
 *      . sobra una propiedad
 *      . o el tipo es incorrecto
 *        TypeScript mostrará un error
 */


// Ejemplo de errores comunes
// const user: User {
//   id: 2,
//   username: '404d',
//   email: 'test2@gamil.com'
// };
// Error:
// Property 'isActive' is missing
