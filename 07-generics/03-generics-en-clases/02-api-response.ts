
/*
 * Clase genérica para respuestas de API
 *
 * Una API:
 *  - Devuelve datos
 *  - Maneja errores
 *  - Cambia el tipo de datos según el endpoint
 */

// Clase genérica para API
class ApiResponse<T> {
  constructor(
    public data: T,
    public status: number,
    public message: string
  ) { }

  isSucces(): boolean {
    return this.status >= 200 && this.status < 300;
  }
}

// Uso con distintos tipos
const userResponse = new ApiResponse(
  { id: 1, name: "Jerly" },
  200,
  "Usuario obtenido"
);

const productResponse = new ApiResponse(
  [{ id: 1, name: "Laptop" }],
  200,
  "Productos obtenidos"
);

/*
 * Una clase, múltiples modelos de datos.
 */
