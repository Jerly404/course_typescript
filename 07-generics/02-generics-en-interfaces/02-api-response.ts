
/*
 * Respuesta de una API
 * Este archivo es clave, porque representa un patrón muy usado
 * en proyectos reales.
 *
 * Problema típico:
 * Una API puede devolver:
 *  - Datos correctos
 *  - Un error
 * Pero los datos cambian según el endpoint.
 */

// Diseño correcto con Generics
interface ApiResponse<T> {
  data: T;
  succes: boolean;
  message: string;
}

// Uso con distintos endpoints: Endpoint de usuarios
interface User {
  id: number;
  email: string;
}

const userApiResponse: ApiResponse<User> = {
  data: {
    id: 1,
    email: "user@mail.com"
  },
  succes: true,
  message: "Usuario obtenido"
}
console.log(userApiResponse);

// Endpoint de productos
interface Product {
  id: number;
  name: string;
  price: number;
}

const productApiResponse: ApiResponse<Product[]> = {
  data: [
    { id: 1, name: "Laptop", price: 1200 }
  ],
  succes: true,
  message: "Productos obtenidos"
};
console.log(productApiResponse);

/*
 * Ventaja de este patrón
 *  - Tipado exacto
 *  - Autocompletado
 *  - Prevención de erroes
 *  - Cambias la interfaz -> impacta todo el proyecto
 */

// Combinando con funciones
function handleResponse<T>(response: ApiResponse<T>): T {
  if (!response.succes) {
    throw new Error(response.message);
  }

  return response.data;
}

// Uso:
const userData = handleResponse(userApiResponse);
console.log(userData);


/*
 * Las interfaces genéricas permiten definir contratos
 * reutilizables que se adaptan a cualquier tipo de 
 * dato sin perder seguridad.
 *
 * Este patrón se usa en:
 *  - APIs REST
 *  - GrphQL
 *  - Axios / Fetch
 *  - React Props
 *  - Redux / Zustand
 *  - Backend (NestJS, Express)
 *  - Librerias TypeScript
 */
