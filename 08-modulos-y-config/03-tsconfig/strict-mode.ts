
/*
 * ¿Qué es el modo estricto?
 * Este archivo demuestra por qué strict es tan importante.
 */


// Ejemplo SIN strict: JS lo permite -> errores en runtime.
let age;
age = 20;
age = "value";

// Ejemplo CON strict
let ageTwo: number;
ageTwo = 20;
ageTwo = "veinte"; // Error en TypeScript

// strictNullChecks
let username: string;
username = null;
// Solución correcta: let username: strict | null = null;

/*
 * tsconfig.json controla TODO
 * strict: true es obligatorio
 * Menos bugs
 * Código más seguro
 * Nivel profesional
 */
