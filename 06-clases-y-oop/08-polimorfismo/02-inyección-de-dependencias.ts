
/*
 * INYECCIÓN DE DEPENDENCIAS
 * ------------------------------
 *  Las dependencias se reciben,
 *  no se crean de la clase.
 */

interface Logger {
  log(message: string): void;
}

class ConsoleLogger implements Logger {
  log(message: string): void {
    console.log('LOG:', message);
  }
}

class FileLogger implements Logger {
  log(message: string): void {
    console.log('Archivo:', message);
  }
}

class ServicioUsuario {
  constructor(private logger: Logger) { }

  registrar(name: string): void {
    this.logger.log(`Usuario registrado: ${name}`);
  }
}

const servicio1 = new ServicioUsuario(new ConsoleLogger());
const servicio2 = new ServicioUsuario(new FileLogger());

servicio1.registrar('Jerly');
servicio2.registrar('Bartolito');


/*
 * Explicación:
 *
 * Dependencia:
 * private logger: Logger
 *  - La clase no crea su dependencia
 *  - Solo la usa
 *
 * Ventaja:
 *  - Fácil de cambiar
 *  - Fácil de testear
 *  - Bajo acoplamiento
 */
