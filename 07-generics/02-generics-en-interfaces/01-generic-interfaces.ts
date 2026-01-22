
/*
 * Interfaces Genéricas
 */

// Problema sin generics
interface ResponseString {
  data: string;
  status: number;
}

/*
 * Si luego necesitas:
 *  - number
 *  - User
 *  - Product
 * Tines que duplicar interfaces
 * Código repetido
 */

// Solución: Interface con Generic
interface ResponseInterface<T> {
  data: T;
  status: number;
}

/*
 * ¿Qué significa <T> aquí?
 *  - T es un tipo genérico
 *  - La interface no sabe aún qué tipo será data
 *  - El tipo se define cuando se usa
 */

// Uso de la interface
const responseText: ResponseInterface<string> = {
  data: "OK",
  status: 200
}

const responseNumber: ResponseInterface<number> = {
  data: 100,
  status: 200
}

// Ejemplo con objetos
interface User {
  id: number;
  name: string;
}

const userResponse: ResponseInterface<User> = {
  data: {
    id: 1,
    name: "Jerly"
  },
  status: 200
}

// Interfaces genéricas con múltiples tipos
interface ApiResult<T, E> {
  data: T;
  error: E;
}

// Uso
const succes: ApiResult<string, null> = {
  data: "Todo OK",
  error: null
};

const failure: ApiResult<null, string> = {
  data: null,
  error: "Error de servidor"
};

console.log(succes);
console.log(failure);
