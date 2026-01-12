
/*
 * 09 - Interfaces vs Classes
 * Diferencia fundamental:
 *  . Interface:
 *      - Define la forma de un objeto
 *      - Solo existe en TypeScript
 *      - No genera código JS
 *      - No tiene lógica
 *
 *  . Class:
 *      - Define forma + comportamiento
 *      - Existe en JS (runtime)
 *      - Genera código JS
 *      - Tiene lógica (métodos)
 *
 * Interface = contrato
 * Class = implementación
 */

// Interface (estructura)
interface User {
  id: number;
  name: string;
  email: string;
}

// Uso
const user: User = {
  id: 1,
  name: "Jerly",
  email: "jerly@email.com"
}
console.log(user);
// No hay métodos solo forma.


// CLass (estructura + lógica)
class User {
  id: number
  name: string
  email: string

  constructor(id: number, name: string, email: string) {
    this.id = id
    this.name = name
    this.email = email
  }

  getProfile(): string {
    return `${this.name} <${this.email}>`
  }
}

const user = new User(1, "Jerly", "jerly@email.com")
console.log(user.getProfile())

