// import.ts

import { PI, sumar, Persona } from "./export";

console.log("PI:", PI);
console.log("Suma:", sumar(10, 5));

const persona = new Persona("Jerly");
console.log(persona.nombre);

/*
 * Observa:
 *  - Usas {} porque son exports nombrados
 *  - La ruta es ./export.ts (mismo directorio)
 */

// Import por default
import saludar from "./export-default";
console.log(saludar("Jerly"));
