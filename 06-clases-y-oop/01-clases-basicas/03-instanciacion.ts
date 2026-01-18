
/*
 * INSTANCIACIÓN
 * --------------------------
 * Instaciar = crear objetos desde una clase
*/

class Product {
  name: string;
  price: number;

  constructor(name: string, price: number) {
    this.name = name;
    this.price = price;
  }

  showProduct(): void {
    console.log(`${this.name} - $${this.price}`);
  }
}

// Instancias (objetos)
const product1 = new Product('Laptop', 1200);
const product2 = new Product('Mouse', 25);
const product3 = new Product('Keyboard', 80);

// Cada objeto es independiente
product1.showProduct();
product2.showProduct();
product3.showProduct();


/*
 * Explicación
 * ¿Qué es una instancia?
 *  - Es un objeto creado desde una clase
 *  - Todos siguen la misma estructura
 *  - Pero tienen datos distintos
 *
 * Reutilización
 * new Product(...)
 *  - Usas la misma clase muchas veces
 *  - Evita duplicar código
 *  - Es uno de los grandes beneficios de OPP
 *
 *  Resultado:
 *  Laptop - $1200
 *  Mouse - $25
 *  Keyboard - $80

 */
