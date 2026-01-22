
/*
 * Restricción usando keyof
 */

// Problema común: Acceder a propiedades dinámicas sin seguridad
function getProperty(obj: any, key: string) {
  return obj[key];
}
/*
 * Peligroso
 * Sin autocompletado
 */

// Solución con keyof
function getPropertySolution<T, K extends keyof T>(
  obj: T,
  key: K
): T[K] {
  return obj[key];
}
/*
 * ¿Qué está pasando aquí?
 *  - keyof T -> todas las claves de T
 *  - K solo puede ser una propiedades válida de T
 *  - T[K] -> tipo del valor de esa propiedad
 */
// Uso correcto
const user = {
  id: 1,
  name: "Jerly",
  active: true
};

const name = getProperty(user, "name");
const id = getProperty(user, "id");
// const email = getProperty(user, "email"); error: "email" no existe en user
console.log(user);
