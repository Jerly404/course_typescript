
/*
 * ¿Qué es un callback?
 * Un callback es una función que se pasa como argumento y se ejecuta más tarde.
 */
function procesarDato(dato: string, callback: (msg: string) => void) {
  setTimeout(() => {
    callback(`Dato procesando: ${dato}`);
  }, 1000);
}

procesarDato("Info", (resultado) => {
  console.log(resultado);
});

// Callbacks anidados (Callback Hell)
setTimeout(() => {
  console.log("Paso 1");

  setTimeout(() => {
    console.log("Paso 2");

    setTimeout(() => {
      console.log("Paso 3");
    }, 1000);
  }, 1000);
}, 1000);

/*
 * Problemas
 *  - Difícil de leer
 *  - Difícil de mantener
 *  - Manejo de errores horrible
 * Esto se llama Callback Hell
 *
 * ¿Por qué nacen las Promesas?
 * Para:
 *  - Evitar anidamientos
 *  - Manejar erroes de forma clara
 *  - Tener código más legible
 * Las promesas representan un valor que llegará en el futuro
 */

