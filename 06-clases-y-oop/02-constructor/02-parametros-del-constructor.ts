
/*
 * PARÁMETROS DEL CONSTRUCTOR
 * ------------------------------
 *  Podemos definir parámetros obligatorios,
 *  opcionales y con valores por defecto.
 */

class User {
  username: string;
  mail: string;
  age?: number;

  constructor(
    username: string,
    mail: string,
    age: number = 18
  ) {
    this.username = username;
    this.mail = mail;
    this.age = age;
  }

  showUser(): void {
    console.log(`User: ${this.username}`);
    console.log(`Email: ${this.mail}`);
    console.log(`Age: ${this.age}`);
  }
}

// Diferentes formas de instanciar
const user1 = new User('admin', 'admin@gamil.com', 30);
const user2 = new User('guest', 'guestgmail.com');

user1.showUser();
user2.showUser();


/*
 * Explicación:
 *
 * Parametros obligatorios:
 * username: string;
 * mail: number;
 *  - Deben pasarse siempre
 *  - Si no, TypeScript da error
 *
 * Parametro opcional:
 * mail: string;
 *  - Puede existir o no
 *  - Útil cuando el dato no siempre está disponible
 *
 * Valor por defecto:
 * age: number = 18;
 *  - Si no se pasa, toma el valor dfinido
 *  - Evita undefine
 *
 * Usar valores por dfecto cuando sea posible, además el orden importa deve
 * ir ultimos los valores opcionales.
 */
