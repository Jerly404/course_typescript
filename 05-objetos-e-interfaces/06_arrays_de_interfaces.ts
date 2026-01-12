/*
 * 06 - Arrays of Interfaces
 * En TypeScript, es muy común trabajar con listas de objetos.
 * Para esto usamos arrays de interfaces, que garantizan que cada elemento
 * del arreglo cumpla una estructura.
 */

// Definiendo una interface
interface User {
  id: number;
  name: string;
}

/*
 * ¿Qué representa esta interface?
 *  - Un modelo de usuario
 *  - La estructura que cada usuario debe cumplir
 *  - muy común en:
 *    . Respuestas de APIs.
 *    . Listas en frontend.
 *    . Registros en backend.
 */

// Declarando un array de interfaces
const users: User[] = [
  { id: 1, name: 'Jhon' },
  { id: 2, name: 'Anna' }
];
console.log(users);


/*
 * ¿Qué está pasando aquí?
 *  - User[] significa:
 *      "Un arreglo de objetos del tipo User"
 *  - TypeScript valida cada objeto dentro del array
 *  - Si uno falla -> error de copilación
 */

// Errores comunes: Objeto incompleto dentro del array
// const users: User[] = [
//   { id: 1, name: 'John' },
//   { id: 2 }
// ];
// Error: Property: 'name' is missing


// Operando con arrays de interfaces: TypeScript mantiene el tipo en método como map, filter, find.
const userNames = users.map(user => user.name);
console.log(userNames);


// Arrays de interfaces + funciones
function printUsers(users: User[]): void {
  users.forEach(user => {
    console.log(user.name);
  });
}

// Arrays de interfaces en APIs 
interface ApiUser {
  id: number;
  name: string;
  email: string;
}

const response: ApiUser[] = [
  { id: 1, name: 'Jhon', email: 'jhon@mail.com' },
  { id: 2, name: 'Anna', email: 'anna@mail.com' }
]
// Este patrón es uno de los mas usados en proyectos reales
