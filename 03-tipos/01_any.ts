/**
 * ANY: El tipo que rompe el propósito de TS.
 * Se debe usar solo como último recurso o en migraciones de JS.
 */

let superPoder: any = 123;
superPoder = "Volar"; // No hay error
superPoder = { id: 1 }; // Sigue sin haber error

// Peligro: TS no te ayuda con los métodos
console.log(superPoder.toUpperCase()); // Esto daría error en ejecución porque superPoder es un objeto, no un string, ¡pero TS no te avisó!

// Consejo: Si no sabes qué tipo es, usa 'unknown' en lugar de 'any'.
