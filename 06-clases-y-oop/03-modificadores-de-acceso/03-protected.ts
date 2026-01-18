
/*
 * PROTECTED
 * ----------------------------
 *  protected permite acceso solo
 *  dentro de la clase y sus hijas.
 */

class Employee {
  protected salary: number;

  constructor(salary: number) {
    this.salary = salary;
  }

  public showSalary(): void {
    console.log(`Salary: ${this.salary}`);
  }
}

class Manager extends Employee {
  public showBonus(): void {
    console.log(`Bonus calculated from salary: $${this.salary * 0.2}`);
  }
}

const manager = new Manager(3000);
const employee = new Employee(2000);

// Permitido
manager.showSalary();
manager.showBonus();
employee.showSalary();

// Error
// console.log(manager.salary);


/*
 * Explicación:
 *
 * protected
 * protected salary: number;
 * Accesible:
 *  - Dentro de la clase
 *  - Dentro de clases hijas
 * NO accesible desde fuera
 */
