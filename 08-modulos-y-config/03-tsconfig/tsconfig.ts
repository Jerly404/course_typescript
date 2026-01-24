
/*
 * ¿Qué es tsconfig.json?
 *  tsconfig.json es el cerebro de TypeScript
 *  Le dice al copilador:
 *    - Cómo validar el código
 *    - Qué tan estricto debe ser
 *    - Cómo generar JavaScript
 *    - Cómo tratar módulos, path, etc.
 *  Sin tsconfig, TypeScript no sabe cómo comportarse.
 */

// Configuración básica
{
  "compilerOptions": {
    "target": "ES2020",
      "module": "ESNext",
        "strict": true,
          "esModuleInterop": true,
            "forceConsistentCasingInFileNames": true,
              "skipLibCheck": true
  }
}

/*
 * Explicación de cada ipción
 *  - target
 *    "target": "ES2020"
 *  A qué versión de JavaScript se transpila.
 *  
 *  - module
 *     "module": "ESNext"
 *  Usa import / export modernos
 *  Ideal para Angular, Vite, Node moderno
 *
 *  - strict
 *     "strict": true
 *  La opción más importante
 *  Activa:
 *    - noImplicitAny
 *    - strictNullChecks
 *    - strictFunctionTypes
 *    - y más...
 *  TypeScript se pone exigente
 *
 *  - esModuleInterop
 *      "esModuleInterop": true
 *  Permite importar librerías JS sin problems.
 *  Evita errores raros con default import.
 *
 *  - etc...
 */

