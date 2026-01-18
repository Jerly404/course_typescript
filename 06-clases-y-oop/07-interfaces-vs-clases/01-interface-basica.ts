
/*
 * INTERFACE BÁSICA
 * ------------------
 *  Define la estructura de un objeto.
 */

interface User {
  id: number;
  name: string;
  mail: string;
}

const user1: User = {
  id: 1,
  name: 'Jerly',
  mail: 'jerly@gmail.com'
}

console.log(user1);

/*
 * Explicación:
 *
 * interface:
 * interface User {}
 *  - No genera JS
 *  - Solo existe en TypeScript
 *  - Garantiza estructura
 *
 * Cúando usar interfaces
 *  - Tipar objetos
 *  - Respuestas de APIs
 *  - DTOs
 */
