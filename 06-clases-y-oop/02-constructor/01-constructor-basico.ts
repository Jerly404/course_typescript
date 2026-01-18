
/*
 * CONSTRUCTOR BÁSICO
 * ---------------------------
 *  El constructor inicializa las propiedades
 *  cuando se crea el objeto
 */

class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  greet(): void {
    console.log(`Hello, my name is ${this.name} I am ${this.age} year old.`)
  }
}

// Crear instancia
const person1 = new Person('Jerly', 22);
person1.greet();

/*
 * Explicación:
 *
 * constructor():
 * constructor(name: string, age: number) {}
 *  - Es un método especial
 *  - No retorna nada
 *  - Se ejecuta al usar new
 *
 * this:
 * this.name = name;
 *  - this apunta al objeto creado
 *  - Diferencia propiedad vs párametro
 *
 *  Sin constructor, el objeto nace incompleto
 */
