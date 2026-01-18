
/*
 * POLIMORFISMO
 * --------------------
 *  Diferentes clases responden
 *  de forma distinta al mismo método.
 */

class Shape {
  calculateArea(): number {
    return 0;
  }
}

class Square extends Shape {
  constructor(private side: number) {
    super();
  }

  override calculateArea(): number {
    return this.side * this.side;
  }
}

class Circle extends Shape {
  constructor(private radius: number) {
    super();
  }

  override calculateArea(): number {
    return Math.PI * this.radius * this.radius;
  }
}

// Polimorfismo
const shapes: Shape[] = [
  new Square(4),
  new Circle(3),
];

shapes.forEach(shape => {
  console.log(shape.calculateArea());
});


/*
 * Expliación:
 *
 * Polimorfismo
 *  - Mismo método: calculateArea
 *  - Distinta implementación
 *  - Se decide en tiempo de ejecución
 *
 * El código trabaja con la abstracción, no con la implementaciónExpliación:
 *
 * Polimorfismo
 *  - Mismo método: calculateArea
 *  - Distinta implementación
 *  - Se decide en tiempo de ejecución
 *
 * El código trabaja con la abstracción, no con la implementación
 */
