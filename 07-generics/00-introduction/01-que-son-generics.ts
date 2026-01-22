
/*
 * ¿Qué es un Generic?
 * Un Generic es una forma de decirle a TypeScript:
 *  "Este código va a trabajar con un tipo, pero ese tipo lo decidirás más tarde."
 * 
 * Es como una variable de tipo, en vez de escribir código para:
 *  - string
 *  - number
 *  - boolean
 * Escribes una sola vez y lo reutilizas para cualquier tipo.
 */

// Ejemplo sin Generic: funciona, solo dirve para string
function devolverTexto(texto: string): string {
  return texto;
}

// Usando Generic
function devolverValor<T>(valor: T): T {
  return valor;
}

/*
 * ¿Qué significa <T>?
 *  - T es un tipo genérico
 *  - Puede ser cualquier tipo
 *  - TypeScript lo reemplaza automáticamente
 */

// Usando la función: TypeScript entiende exactamente qupe tipo devuleve cada llamado.
const texto = devolverValor("Hello");
const numero = devolverValor(100);
const boolean = devolverValor(true);

console.log(texto);
console.log(numero);
console.log(boolean);
/*
 * ¿Por qué es importante?
 *  - Reutilización de código
 *  - Menos duplicación
 *  - Tipos seguros
 *  - Código escalable
 */
