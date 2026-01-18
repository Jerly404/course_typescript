
/*
 * READONLY
 * -------------------------
 *  readonly permite que una propiedad
 *  solo se asigne una vez.
 */

class User {
  readonly id: number;
  public name: string;

  constructor(id: number, name: string) {
    this.id = id;
    this.name = name;
  }

  showInfo(): void {
    console.log(`ID: ${this.id}`);
    console.log(`Name: ${this.name}`);
  }
}

const user1 = new User(1, 'Jerly');

user1.showInfo();

// permitido
user1.name = 'Jose';
user1.showInfo();

// Error
// user1.id = 2;


/*
 * Explicación:
 *
 * readonly:
 * readonly id: number;
 * Solo puede asignarse:
 *  - En la declaración
 *  - En el constructor
 * Nunca más cambia
 *
 * ¿Por qué usar readonly?
 *  - IDs
 *  - Códigos únicos
 *  - Fechas de creación
 *  - Estados criticos
 *
 * Evita errores difíciles dedetectar
 */
