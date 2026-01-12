/*
 * 05 - Interfaces with Functions (Methods)
 * Las interfaces en TypeScript no solo definen propiedades, tambien pueden definir
 * funcones (métodos) que un objeto debe implementar.
 * Esto es muy útil cuando queremos mdoelar comportamientos, no solo datos.
*/

interface Product {
  name: string;
  price: number;
  calculateTax(): number;
}

/*
 * ¿Qué estamos haciendo aquí?
 *  - Definimos la estructura del objeto.
 *  - Definimos un método obligatorio.
 *  - El método:
 *    . No tiene implementación.
 *    . Solo define su firma.
 *    . Indica qué devuelve (number)
 *  - La lógica se implementa en el objeto, no en la interface.
 */

// Implementando la interface en un objeto
const laptop: Product = {
  name: 'Laptop',
  price: 3000,
  calculateTax() {
    return this.price * 0.18;
  }
};
console.log(laptop);
console.log(laptop.calculateTax());

/*
 * ¿Qué pasa aquí?
 *  . laptop debe implementar:
 *    - Todas las propiedades
 *    - Todos lo métodos definidos en Product
 *  . Si falta un método -> error
 *  . Si el método devuelve otro tipo -> error
*/

/*
 * Uso de this en métodos: Dentro de un método, this hace referencia al objeto actual.
 * calculateTax() {
 *  return this.price * 18;
 *  }
 *
 *  - this.price es seguro
 *  - TypeScript sabe que price es number
 *  - Autocompletado garantizado
 *
 *  Error: Property 'calculateTax' is missing
 *
 *  Tipo de retorno incorrecto
 *  calculateTax() {
 *    return '18%';
 *  }
 *
 *  Error: Type 'string' is not assignable to type 'number'
*/

// Interfaces con parámetros en métodos: Los métodos también pueden recibir parámetros.
interface Product2 {
  name: string;
  price: number;
  calculateDiscount(discount: number): number;
}

// implementación:
const tv: Product2 = {
  name: 'TV',
  price: 2000,
  calculateDiscount(discount: number) {
    return this.price - discount;
  }
};
console.log(tv);
console.log(tv.calculateDiscount(30));

// Interfaces con arrow functions (alternatica): También puedes usar funciones flecha:
const mouse: Product = {
  name: 'Mouse',
  price: 100,
  calculateTax: () => {
    return 100 * 0.18;
  }
};
console.log(mouse.calculateTax());
// Aquí no se recomienda usar this porque las arrow functions no tienen su propio this.

/*
 * Las interfaces definen el contrato,
 * los objetos definen la lógica.
 */


