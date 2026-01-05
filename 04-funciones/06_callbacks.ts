function procesar(
  valor: number,
  callback: (n: number) => number
): number {
  return callback(valor)
}

console.log(procesar(10, (n) => n * 2))
console.log(procesar(5, (n) => n + 10))

/*
 * Fundamental para:
 *  - Promesas
 *  - Eventos
 *  - Hooks
 *  - APIs
 */
