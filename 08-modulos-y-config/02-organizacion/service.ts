
/*
 * Los services contienen la lógica del negocio.
 * Aquí:
 *  - Usas los modelos
 *  - Procesas datos
 *  - Ejecutas acciones
 */

import { User, Product } from "./models";

export class UserService {
  getUser(): User {
    return {
      id: 1,
      name: "Jherly",
      email: "jherly@gmail.com"
    };
  }
}

export class ProductService {
  getProduct(): Product {
    return {
      id: 1,
      title: "Laptop",
      price: 3500
    };
  }
}

/*
 * Usa models
 * Contien lógica
 * Código claro
 */
