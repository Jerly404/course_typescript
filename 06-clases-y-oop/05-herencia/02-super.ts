
/*
 * SUPER
 * -------------------
 *  super permite acceder a métodos
 *  y constructor de la clase padre.
 */

class Employee {
  constructor(public name: string) { }

  work(): void {
    console.log(`${this.name} is working`);
  }
}

class Developer extends Employee {
  constructor(name: string, public language: string) {
    super(name);
  }

  work(): void {
    super.work();
    console.log(`Programing in ${this.language}`);
  }
}

const dev = new Developer('Jerly', 'TypeScript');
dev.work();


/*
 * Explicación:
 *
 * super en constructor
 *  - Inicializa la parte heredada
 *  - Obligatorio si hay constructor en la hija
 *
 * super.metodo()
 * super.work();
 *  - Ejecuta la lógica del padre
 *  - Luego añade comportamiento propio
 *
 * No dupliques código del padre, reúsalo
 */
