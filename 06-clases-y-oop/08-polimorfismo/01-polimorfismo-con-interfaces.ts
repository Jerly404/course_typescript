
/*
 * POLIMORFISMO CON INTERFACES
 * ---------------------------------
 * El código trabaja con una interface,
 * no con una clase concreta.
 */

interface MetodoPago {
  pagar(monto: number): void;
}

class PagoEfectivo implements MetodoPago {
  pagar(monto: number): void {
    console.log(`Pagando $${monto} en efectivo`);
  }
}

class PagoTarjeta implements MetodoPago {
  pagar(monto: number): void {
    console.log(`Pagando $${monto} con tarjeta`);
  }
}

function procesarPago(metodo: MetodoPago) {
  metodo.pagar(100);
}

procesarPago(new PagoEfectivo());
procesarPago(new PagoTarjeta());


/*
 * Explicación:
 *
 * Polimorfismo
 *  - procesarPago no sabe cómo se paga
 *  - Sol conoce el contrato MetodoPago
 *
 * Cambiar comportamineto sin tocar la funcion
 */
