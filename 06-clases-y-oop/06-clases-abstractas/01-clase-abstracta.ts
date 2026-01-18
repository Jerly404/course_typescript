
/*
 * CLASE ABSTRACTA
 * -----------------------
 *  Una clase abstracta no se puede
 *  instanciar directamente.
 */

abstract class Animal {
  constructor(public name: string) { }

  // Método normal
  breathe(): void {
    console.log(`${this.name} is breathing`);
  }
}

// Error
// const animal = new Animal('Generic');

class Dog extends Animal {
  constructor(name: string) {
    super(name);
  }
}

const dog = new Dog('Firulais');
dog.breathe();

/*
 * Explicación:
 *
 * abstract class
 * abstract clase Animal
 *  - Define una clase incompleta
 *  - Sirve solo como base
 *
 * No se puede instanciar
 * new Animal()
 *  TypeScript lo prohíbe
 *
 * Cúando usar clases abstractas
 *  - Cuando quieres forzar estructura
 *  - Cuado compartes lógica base
 *  - Cuando no tiene sentido crear la clase base
 */

