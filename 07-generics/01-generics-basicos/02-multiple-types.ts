
/*
 * Generics con múltiples tipos
 * A veces un solo tipo no es suficiente.
 */

// Ejemplo sin Generics
function pair(value1: any, value2: any) {
  return [value1, value2];
}

/*
 * Sin seguridad
 * any peligroso
 */

// Solución con múltiples Generics
function pairWithGenerics<T, U>(value1: T, value2: U): [T, U] {
  return [value1, value2];
}

/*
 * ¿Qué significan T y U?
 *  - T -> primer tipo
 *  - U -> segundo tipo
 *  - No tiene que ser iguales
 */

const result1 = pairWithGenerics("Edad", 25);
const result2 = pairWithGenerics(true, "Activo");

console.log(result1);
console.log(result2);

/*
 * TypeScript entiende:
 *  - result1 -> [string, number]
 *  - result2 -> [boolean, string]
 */

// Ejemplo práctico (API/Backend)
function response<T, E>(data: T, error: E) {
  return { data, error };
}

const res = response({ name: "Jerly" }, null);
console.log(res);

// Puedes usar tantos tipo genéricos como necesites.
