
/*
 * Sistema simple de gestión de productos y usuarios
 * Objetivo practicas:
 *  - Interfaces
 *  - Propiedades opcionales
 *  - Propiedades readonly
 *  - Interfaces con funciones
 *  - Arrays de interfaces
 *  - Interfaces anidades
 *  - Extender interfaces
 *  - Comparación interfaces vs clases
 */

/*
 * 1. Interface base
 * 
 * Una interface es un contrato que define la forma que debe tener un objeto.
 * Dice:
 *  - Qué propiedades debe tener
 *  - Qué tipo de dato es cada una
 *  - (Opcionalmente) qué métodos existen
 * No crea objetos, solo define reglas.
 */
interface Person {
  readonly id: number;
  name: string;
  age: number;
  mail: string;
  isActive: boolean;
}

/*
 * 2. Interface extendida
 *
 * Una interface extendida es una interface que hereda las propiedaes de otra.
 * Se usa cuando:
 *  - Tine una base común
 *  - Quieres reutilizar código
 *  - Necesitas especializar un modelo
 * Se usa la palabra extends
 */
interface User extends Person {
  role: 'admin' | 'customer';
  address?: Address;
}


/*
 * 3. Interface anidada
 *
 * Una interface anidada es cuando una interface usa otra interface como tipo de una
 * de sus propiedades.
 * En otras palabras: Una interface contiene dentro otra interface.
 *          "Se llama anidada porque refleja una estructura 
 *               jerárquica (objeto dentro de objeto".
 */
interface Address {
  street: string;
  city: string;
  country: string;
}


/*
 * 4. Interface Product
 */
interface Product {
  readonly id: number;
  name: string;
  price: number;
  stock: number;
  category?: string;
}


/*
 * 5. Interface con funciones
 *
 * Una interface con funciones es una interface que, además de propiedades, define
 * métodos (funciones) que una clase u objeto está obligado a implementar.
 * Técnicamente:
 *  - Define la firma de una función: qué parámetros recibe y qué retorna, pero
 *  no su implementación.
 */
interface ShoppingCart {
  user: User;
  products: Product[];

  addProduct(product: Product): void;
  calculateTotal(): number;
}


/*
 * 6. Implementación de una interface
 *
 * Implementar una interface significa crear un objeto o clase que cumple
 * exactamente con la estructura y los métodos definidos por la interface.
 *
 * Técnicamente:
 *  - La interface define el contrato (qué debe existir).
 *  - La implementación define el comportamiento real (cómo funciona).
 *  - TypeScript valida en tiempo de compilación que el contrato se cumpla.
 */

const shoppingCart: ShoppingCart = {
  user: {
    id: 1,
    name: 'Jerly',
    age: 21,
    mail: 'jerly@gmail.com',
    isActive: true,
    role: 'admin',
    address: {
      street: 'Ts. Couse',
      city: 'Lima',
      country: 'Perú',
    }
  },

  products: [],

  addProduct(product) {
    this.products.push(product);
  },

  calculateTotal() {
    return this.products.reduce((total, p) => total + p.price, 0);
  }
}


/*
 * 7. Product
 */
const product1: Product = {
  id: 1,
  name: 'Water',
  price: 3.50,
  stock: 50,
  category: 'Drink'
}

const product2: Product = {
  id: 2,
  name: 'Mouse Gamer',
  price: 150,
  stock: 5,
  category: 'Technology'
}


/*
 * 9. Uso del carrito
 */
shoppingCart.addProduct(product1);
shoppingCart.addProduct(product2);

console.log('Productos en carrito: ', shoppingCart.products);
console.log('Total a pagar: ', shoppingCart.calculateTotal());


/*
 * 9. Interface vs Class
 *
 * Una interface y una clase se usan para modelar estructuras, pero cumplen
 * propósitos distintos en TypeScript.
 *
 * Interface:
 *  - Define un contrato (qué propiedades y métodos deben existir).
 *  - No contiene implementación ni lógica.
 *  - Se usa solo en tiempo de compilación (desaparece en JavaScript).
 *  - Una clase u objeto puede implementar múltiples interfaces.
 *
 * Class:
 *  - Define estructura y comportamiento.
 *  - Contiene lógica, estado y métodos con implementación.
 *  - Existe en tiempo de ejecución.
 *  - Puede implementar interfaces para garantizar un contrato.
 */
class ProductClass implements Product {
  constructor(
    public id: number,
    public name: string,
    public price: number,
    public stock: number,
    public category?: string
  ) { }
}

const product3 = new ProductClass(
  3,
  'Monitor 34"',
  1200,
  3,
  'Technology'
)

shoppingCart.addProduct(product3);

console.log('Total final:', shoppingCart.calculateTotal());
