
/*
 * ¿Qué es un módulo?
 * Un módulo es un archivo que encapsula código y que puede:
 *  - Exportar variables, funciones, clases, tipos, interfaces
 *  - Importar lo que necesita de otros archivos
 *  - Mantener el código organizado, reutilizable y escalable
 * En TypeScript (y JS moderno), cada archivo .ts es un módulo si usa import o export.
 */

// Código SIN módulos: Todo en un solo archivo
const PI = 3.14;

function sumar(a: number, b: number) {
  return a + b;
}

class Persona {
  name: string;
  constructor(name: string) {
    this.name = name;
  }
}

/*
 * Problemas:
 *  - Código difícil de mantener
 *  - No reutilizable
 *  - Conflictos de nombres
 *  - Escala muy mala
 */

/*
 * Código CON módulos
 * Dividimos el código en archivos especializados
 *  src/
 *  |--- math.ts
 *  |--- persona.ts
 *  |--- main.ts
 */

