
/*
 * CLASE SIMPLE
 * ----------------------------------------------
 *  Una clase es una plantilla para crear objetos.
 */

class Animal {

  // Propiedades
  name: string;
  type: string;

  // Constructor
  constructor(name: string, type: string) {
    this.name = name;
    this.type = type;
  }
}

// Crear un objeto (instancia)
const animal1 = new Animal('Firulais', 'Dog');

// Mostrar el objeto
console.log(animal1);


/*
 * Explicación:
 *
 * Clase:
 * class Animal {}
 *  - Define cómo será un objeto
 *  - NO es un objeto todavía
 *  - Es solo una plantilla
 *
 *  Propiedades:
 *  name: string;
 *  type: string;
 *    - Variables internas de la clase
 *    - Cada objeto tendrá sus propios valores
 *
 *  Constructor:
 *  constructor(name: string, type: string) {
 *    this.name = name;
 *    this.type = type;
 *  }
 *    - Se ejecuta cuando usas new
 *    - this = el objeto que se está creando
 *
 *  Instancia:
 *  const animal1 = new Animal('Firulais','Dog');
 *    - new crea un objeto real
 *    - Animal es la clase
 *    - 'Firulais' y 'Dog' llenan las propiedades
 *
 *  Resultado:
 *  Animal {name: 'Firulais', type: 'Dog'};
 */
