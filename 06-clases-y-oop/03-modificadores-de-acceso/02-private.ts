
/*
 * PRIVATE
 * -----------------
 *  private impide el acceso
 *  desde fuera de la clase.
 */

class BankAccount {
  public owner: string;
  private balance: number;

  constructor(owner: string, balance: number) {
    this.owner = owner;
    this.balance = balance;
  }

  public showBalance(): void {
    console.log(`Current balance: $${this.balance}`);
  }

  public deposit(amount: number): void {
    if (amount > 0) {
      this.balance += amount;
    }
  }
}

const account = new BankAccount('Jerly', 100);

// Permitido
account.showBalance();
account.deposit(50);
account.showBalance();

// Error (private)
// account.balance = 1000;


/*
 * Explicación:
 *
 * private
 * private balance: number;
 *  - Solo accesible dentro de la clase
 *  - NO desde fuera
 *  - Ni siquiera desde clases hijas
 *
 *  Encapsulación:
 *  El objeto controla sus propios datos
 *    En lugar de: cuenta.saldo = 88888;
 *    Usamos: account.deposit(100);
 *
 * Buena practica:
 *  - Usa private para datos sensibles
 *  - Obliga a usar métodos
 *  - Evita errores y trampas
 */
