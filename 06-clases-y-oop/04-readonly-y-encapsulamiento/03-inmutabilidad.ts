
/*
 * INMUTABILIDAD
 * -------------------------------
 *  Un objeto inmutable no cambia
 *  depués de ser creado.
 */

class Configuration {
  readonly apiUrl: string;
  readonly timeout: number;

  constructor(apiUrl: string, timeout: number) {
    this.apiUrl = apiUrl;
    this.timeout = timeout;
  }

  showConfiguration(): void {
    console.log(`API: ${this.apiUrl}`);
    console.log(`Timeout: ${this.timeout}`);
  }
}

const config = new Configuration(
  'http://api.myapp.com',
  3000
);

// No se puede modificar
// config.apiUrl = 'otra-url';

config.showConfiguration();

/*
 * Explicación:
 * 
 * Inmutabilidad:
 *  - El objeto nace completo
 *  - No se modifica depués
 *  - Solo se consulta
 *
 * Ventajas:
 *  - Menos errores
 *  - Código predecible
 *  - Más fácil de depurar
 *  - Ideal para configuración
 */
