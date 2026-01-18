
/*
 * PUBLIC
 * -----------------------------
 *  public permite acceder a propiedades
 *  y métodos desde cualquier lugar.
 */

class Person {
  public name: string;
  public age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  public introduce(): void {
    console.log(`Hello, I'm ${this.name} I'm ${this.age} years old`);
  }
}

const person1 = new Person('Luis', 22);

// Acceso libre
console.log(person1.name);
person1.introduce();

/*
 * Explicación:
 *
 * public:
 * public name: string;
 *  - Se puede acceder desde cualquier lugar
 *  - Dentro y fuera de clase
 *  - Es el valor por defecto en TypeScript
 *
 * Esto también es public
 * name: string;
 *
 * Usar public cuando:
 *  - Los datos no son sensibles
 *  - Métodos que el usuario debe usar
 *  - APIs públicas de la clase
 */
