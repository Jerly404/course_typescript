
/*
 * Problema clásico:
 *  Imagina que quieres una función que devuelva
 *  el mismo valor que recibe:
 */

function identityString(value: string): string {
  return value;
}

function identityNumber(value: number): number {
  return value;
}

/*
 * Código duplicado
 * Poco escalable
 */

// Solución con Generics
function identy<T>(value: T): T {
  return value;
}

// Uso de la función: TypeScript detecta automáticamente el tipo.
const text = identy("Hello");
const number = identy(20);
const booleam = identy(true);

/*
 * ¿Qué está pasando aquí=
 *  - <T> -> tipo genérico
 *  - value: T -> el parámetro usa ese tipo
 *  - : T -> la función devuelve ese mismo tipo
 * Regla clave:
 *  Lo que entra como T, sale como T.
 */

// Uso explícito (opcional)
const user = identy<string>("Jerly");


/*
 * Beneficios:
 *  - Reutilización
 *  - Tipado fuerte
 *  - Menos errores
 *  - Código limpio
 */
