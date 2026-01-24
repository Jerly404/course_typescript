
/*
 * Cuando usas async / await, TypeScript no pierde el tipado,
 * pero tú debes declararlo bien.
 * Error común: "Uso async y no sé qué tipo devulve mi función"
 */

// Función async SIEMPRE devuelve una promesa
async function obtenerNumero(): Promise<number> {
  return 10;
}
// Aunque devuelvas 10, en realidad devuelves: Promise<number>

// Tipar correctamente el valor esperado
async function obtenerNombre(): Promise<string> {
  return "Juan";
}
// Uso correcto
async function ejecutar() {
  const nombre: string = await obtenerNombre();
  console.log(nombre);
}
// await "desenvuelve" la promesa


// Error común
async function malTipado() {
  return "Texto";
}
// TypeScript infiere Promise<string> pero es buena práctica tiparlo explícitamente

