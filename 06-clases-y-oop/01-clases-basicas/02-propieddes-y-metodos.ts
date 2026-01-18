
/*
 * PROPIEDADES Y MÉTODOS
 * --------------------------
 *  Las propiedades guardan datos.
 *  Los métodos definen acciones.
 */

class User {

  // Propiedades
  name: string;
  email: string;

  constructor(name: string, email: string) {
    this.name = name;
    this.email = email;
  }

  // Método
  showInfo(): void {
    console.log(`User: ${this.name}`);
    console.log(`Email: ${this.email}`);
  }

  // Otro método
  changeEmail(newEmail: string): void {
    this.email = newEmail;
  }
}

// Crear objeto
const user1 = new User('Jerly', 'jerly@email.com');

// Usar métodos
user1.showInfo();
user1.changeEmail('new@email.com');
user1.showInfo();

/*
 * Explicación:
 *
 * Propiedades
 * name: string;
 * email: string;
 *  - Guardan información
 *  - Cada objeto tiene las suyas
 *
 * Métodos
 * showInfo(): void {}
 *  - Son funciones dentro de una clase
 *  - Usan this para acceder a propiedades
 *  - void = no retorna nada
 *
 *  Modificar datos
 *  this.email = newEmail;
 *    - El método cambia el estado del objeto
 *    - Esto es comportamiento OOP
 */

