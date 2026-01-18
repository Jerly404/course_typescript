
/*
 * GETTERS Y SETTERS
 * --------------------------
 * Permiten controlar cómo se accede
 * u modifica una propiedad privada.
 */

class Product {
  private _price: number;

  constructor(price: number) {
    this._price = price;
  }

  // Getter (leer)
  get price(): number {
    return this._price;
  }

  // Setter (modificar)
  set price(newPrice: number) {
    if (newPrice <= 0) {
      throw new Error('The price must be greater than 0')
    }
    this._price = newPrice;
  }
}

const product1 = new Product(100);

// Leer
console.log(product1.price);

// modificar con validación
product1.price = 150;
console.log(product1.price);

// error
// product1.product1 = -50;


/*
 * Explicación:
 *
 * Propiedad privada
 * private _price: number;
 *  - No accesible desde fuera
 *  - Protegida
 *
 * Getter
 * get price(): number
 *  - Se usa como una propiedad
 *  - NO como función
 *    product1.price
 *
 * Setter
 * set price(value: number)
 *  - Controlar modificaciones
 *  - Permite validaciones
 *  - Evita estados inválidos
 *
 * Desde fuera parece una propiedad pero por dentro es lógica controlada
 */
