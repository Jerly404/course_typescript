
/*
 * IMPLEMENTS
 * --------------------
 *  Una clase puede implementar
 *  una o más interfaces.
 */

interface Autenticable {
  login(): boolean;
  logout(): void;
}

class UsuarioSistema implements Autenticable {
  constructor(private username: string) { }

  login(): boolean {
    console.log(`${this.username} inició de sessión`);
    return true;
  }

  logout(): void {
    console.log(`${this.username} cerró sessión`);
  }
}

const user = new UsuarioSistema('jerly');
user.login();
user.logout();


/*
 * Explicación:
 * 
 * implements
 * class UsuarioSistema implements Autenticable
 *  - Obliga a cumplir el contrato
 *  - Si falta un método -> error TS
 *
 * Múltiples interfaces
 * class A implements B, C
 * Algo que las clases no pueden hacer entre sí
 *
 * Interfaces = flexibilidad
 */
