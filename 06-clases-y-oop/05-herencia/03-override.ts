
/*
 * OVERRIDE
 * ----------------------
 *  override indica que estamos
 *  sobrecribiendo un método heredado.
 */

class Vehicle {
  move(): void {
    console.log('The vehicle is moving');
  }
}

class Car extends Vehicle {
  override move(): void {
    console.log('The car is driving on the road');
  }
}

const car1 = new Car();
car1.move();


/*
 * Explicación:
 *
 * override:
 * override move(): void
 *  - Asegura que el método existe en el padre
 *  - Evita errores de escritura
 *  - Es buena práctica profesional
 *
 * Ventaja
 * TypeScript te proteje en tiempo de copilación
 */
