
/*
 * ¿Qué es una Promesa?
 * Una Promesa es un objeto que puede estar en uno de estos estados:
 * Estado: pending    Significado: En espera
 * Estado: fulfilled  Significado: Resuelta
 * Estado: rejected   Significado: Rechazada
 */

// Promesa básica
const promesa = new Promise<string>((resolve, reject) => {
  const exito = true;

  setTimeout(() => {
    if (exito) {
      resolve("Operación exitosa");
    } else {
      reject("Algo salió mal")
    }
  }, 2000);
});

/*
 * Explicación
 *  - resolve -> la promesa se cumple
 *  - reject -> la promesa falla
 */

// Consumir una promesa
promesa
  .then((resultado) => {
    console.log(resultado);
  })
  .catch((error) => {
    console.error(error);
  })
  .finally(() => {
    console.log("Promesa finalizada");
  });

// Promesa vs Callback (comparación)
// Callback
hacerAlgo(data, (result) => {
  hacerOtraCosa(result, (res2) => {
    console.log(res2);
  });
});

// Promesa
hacerAlgo(data)
  .then(res => hacerOtraCosa(res))
  .then(final => console.log(final))
  .catch(err => console.error(err));

/*
 * Más legible
 * Mejor manejo de errores
 * Escalable
 *
 * Resumen general de la subsección
 *  - JavaScript es single-thread
 *  - Usa asincronía para no bloquear
 *  - Callback fueron la primera solución
 *  - Promesas solucionan el Callback hell
 *  - Son la base de async / await
 */
