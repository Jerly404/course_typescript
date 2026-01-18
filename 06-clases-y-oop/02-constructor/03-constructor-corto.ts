
/*
 * CONSTRUCTOR CORTO
 * ---------------------
 *  TypeScript permite definir propiedades
 *  directamente en el constructor
 */

class Product {
  constructor(
    public name: string,
    public price: number,
    public stock: number
  ) { }

  showProduct(): void {
    console.log(`Product: ${this.name}`);
    console.log(`Price: ${this.price}`);
    console.log(`Stock: ${this.stock}`);
  }
}

const product1 = new Product('Monitor', 300, 10);
product1.showProduct();

/*
 * Explicación:
 *
 * ¿Qué hace este constructor?
 * constructor(public name: string)
 *  TypeScript:
 *    - Crea la propiedad
 *    - Asigna el valor
 *    - Todo en una sola línea
 *
 * Modificadores:
 *  - public -> accesible desde afuera
 *  - private -> solo dentro de la clase
 *
 * Usar constructor corto:
 *  - Clases simples
 *  - Modelo de datos
 *  - Código limpio
 */
