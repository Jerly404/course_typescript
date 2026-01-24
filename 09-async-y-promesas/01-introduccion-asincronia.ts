
/*
 * ¿Qué es código síncrono?
 * El código síncrono se ejecuta línea por línea, esperando que cada instrucción
 * termine antes de pasar a la siguiente.
 */

// Bloquea la ejecución.
console.log("Inicio");
console.log("Proceso");
console.log("Fin");

/*
 * Inicio
 * Proceso
 * Fin
 *
 * Todo ocurre en orden, sin pausas.
 */


/*
 * Problema del código síncrono
 * Si una tarea tarda mucho (leer un archivo, pedir datos a una API), bloquea todo
 * el programa.
 *
 * El programa se congela hasta que termine la tarea pasada.
 */

function tareaPasada() {
  for (let i = 0; i < 1_000_000_000; i++) { }
  console.log("Tarea pasada terminada");
}

console.log("Inicio");
tareaPasada();
console.log("Fin");

/*
 * ¿Qué es código asíncrono?
 * El código asíncrono permite que una tarea se ejecute en segudo plano, sin bloquear
 * el flujo principal.
 *
 * JavaScrip no espera a que termine.
 */

// setTimeout - primer ejemplo de asncronía
console.log("Inicio");
setTimeout(() => {
  console.log("Esto es asíncrono");
}, 2000);

console.log("Fin");

/*
 * Salida:
 *  Inicio
 *  Fin
 *  Esto es asíncrono
 *
 * Explicación:
 *  - setTimeout se envía al event loop
 *  - El programa sigue ejecutándose
 *  - Después de 2 segundos, se ejecuta el callback
 */
