
/*
 * ¿Qué significa "consumir una promesa"?
 * Una promesa es algo que todavía no tiene un valor,
 * pero lo tendrá en el futuro.
 * Ejemplo:
 *  - Pides una pizza
 *  - No llega inmediatamente
 *  - Promesas: llegará o fallará
 */

// Promesa simple
const promesa = new Promise<string>((resolve, reject) => {
  setTimeout(() => {
    resolve("Datos recibidos");
  }, 2000);
});

/*
 * Esto NO muestra nada aún
 * Solo crea la promesa
 */

// .then() -> cuando todo sale bien: then se ejecuta cuando la promesa se resuelve
promesa.then((resultado) => {
  console.log(resultado);
});

// catch() -> cuando algo sale mal: catch se ejecuta la promesa falla
const promesaError = new Promise((resolve, reject) => {
  reject("Ocurrió un error");
})
promesaError.catch((error) => {
  console.error(error);
});

// then + catch juntos (forma correcta): Regla importante -> Toda la promesa debe tener manejo de error
promesa
  .then((resultado) => {
    console.log("Éxito:", resultado);
  })
  .catch((error) => {
    console.error("Error:", error);
  });
