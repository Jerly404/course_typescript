
/*
 * ABSTRACTA VS NORMAL
 * ------------------------------
 *  Comparación clara entre ambos tipos.
 */

abstract class BaseLogger {
  abstract log(message: string): void;
}

class ConsoleLogger extends BaseLogger {
  override log(message: string): void {
    console.log('LOG:', message);
  }
}

class SimpleLogger {
  log(message: string): void {
    console.log('Simple:', message);
  }
}

const logger = new ConsoleLogger();
logger.log('Important message');

const simple = new SimpleLogger();
simple.log('Simple message');


/*
 * Diferencias:
 *
 * abstract
 *  - Define contratos
 *  - Métodos sin cuerpo
 *  - Uso en herencia
 *
 * Normal
 *  - Se instancia
 *  - Uso en herencia (opcional)
 *
 * Cuándo elegir abstracta:
 *  - Frameworks
 *  - Arquitecturas grandes
 *  - Código escalable
 */
