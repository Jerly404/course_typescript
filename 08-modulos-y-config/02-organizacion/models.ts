
/*
 * Los models representan la forma de los datos.
 *  - Aquí NO va lógica compleja
 *  - Aquí defines:
 *    . interfaces
 *    . types
 *    . clases simples de datos
 */

export interface User {
  id: number;
  name: string;
  email: string;
}

export interface Product {
  id: number;
  title: string;
  price: number;
}

/*
 * - Solo estructura
 * - Sin lógica
 * - Fácil de reutilizar
 */

