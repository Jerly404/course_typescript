
/*
 * EXTENDS
 * --------------------------
 * Una clase hija hereda propiedades
 * y métodos de una clase padre.
 */

class Animal {
  public name: string;

  constructor(name: string) {
    this.name = name;
  }

  makeSound(): void {
    console.log('The animal makes a sound')
  }
}

// Clase hija
class Dog extends Animal {
  public breed: string;

  constructor(name: string, breed: string) {
    super(name); // llamar al constructor padre
    this.breed = breed;
  }

  bark(): void {
    console.log(`${this.name} is barking`);
  }
}

const dog1 = new Dog('Firulais', 'Labrador');

dog1.makeSound();
dog1.bark();


/*
 * Explicación:
 *
 * extends:
 * class Dog extends Animal
 *  - Dog hereda de Animal
 *  - Obtiene sus propiedades y métodos
 *
 * super():
 * super(name);
 *  - Lllama al constructor de la clase padre
 *  - Debe lla,arse antes de usar this
 *
 * La clase hija es la clase padre + cosas nuevas
 */
