
/*
 * ¿Qué es OPP?
 * ---------------------------
 * OPP (Programación Orienta a Objetos) es una forma de programar
 * basada en clases y objetos.
 *
 * Una clase es una plantilla.
 * Un objeto es una instancia de una clase.
 */

/*
 * Ejemplo:
 *
 * Clase: Person
 * Objeto: una persona especifica (Juan, Ana, etc.)
 */

// Definimos una CLASE
class Person {

  // Propiedades (características)
  name: string;
  age: number;

  // Constructor: se ejecuta cuando se crea un objeto
  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  // Método (acción)
  greet(): void {
    console.log(`Hello, my name is ${this.name}. I am ${this.age} years old.`)
  }
}

/*
 * Crear OBJETOS a partir de la clase
 * ----------------------------------
 *  Usamos la palabra clave 'new'
 */

const person1 = new Person('Juan', 34);
const person2 = new Person('Ana', 30);

// Usamos los métodos del objeto
person1.greet();
person2.greet();
