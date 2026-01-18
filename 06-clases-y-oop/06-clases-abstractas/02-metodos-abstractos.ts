
/*
 * MÉTODOS ABSTRACTOS
 * -----------------------
 *  Las clases hijas deben implementar
 *  lo métodos abstractos.
 */

abstract class Shape {
  abstract calculateArea(): number;
}

class Rectangle extends Shape {
  constructor(private width: number, private height: number) {
    super();
  }

  override calculateArea(): number {
    return this.width * this.height;
  }
}

const rect = new Rectangle(4, 5);
console.log(rect.calculateArea());

/*
 * Explicación:
 *
 * Método abstracto
 * abstract calculateArea(): number;
 *  - No tiene cuerpo
 *  - Obliga a implementar
 *  - Define qué debe existir
 *
 * Si no se implementa
 *  TypeScript marca error
 *
 * Las clases abstactas definen qué hace, no cómo
 */

