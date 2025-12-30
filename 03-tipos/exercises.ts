/**
 * En esta sección pondremos a prueba: Any, Arrays, Tuplas, Enums y Union Types.
 */

// --- EJERCICIO 1: El Inventario de la Batcueva ---
// Instrucción: Crea un ARRAY que solo acepte strings (nombres de gadgets).
// Luego, añade 3 gadgets usando el método .push()

// Tu código aquí:
let batCueva: string[] = ['Batarang', 'Grappling', 'Smoke Bomb'];
console.log(batCueva);
batCueva.push('Batmobile Remote');
console.log(batCueva);


// --- EJERCICIO 2: La Tupla de Coordenadas ---
// Instrucción: Crea una TUPLA para representar una ubicación geográfica.
// Debe tener: [latitud (number), longitud (number), nombre_ciudad (string)]
// Ejemplo: [-12.0463, -77.0427, "Lima"]

// Tu código aquí:
let ubiGrafica: [number, number, string];
ubiGrafica = [-12.0463, -77.0427, 'Lima'];
console.log(ubiGrafica);

// --- EJERCICIO 3: El Enum de Estados de Pedido ---
// Instrucción:
// 1. Crea un ENUM llamado 'EstadoEnvio' con los valores: Pendiente, Procesando, Enviado, Entregado.
// 2. Crea una variable 'estadoActual' y asígnale el valor 'Enviado' usando el Enum.

// Tu código aquí:
enum estadoEnvio {
  Pendiente,
  Procesando,
  Enviado,
  Entregado
}
let estadoActual: estadoEnvio = estadoEnvio.Enviado;
console.log(estadoActual);

// --- EJERCICIO 4: Union Types (El sistema de login) ---
// Instrucción: Crea una variable llamada 'resultadoLogin'.
// Debe permitir: 
// - Un string (cuando el login es exitoso y devuelve un token).
// - Un boolean (cuando el login falla y devuelve false).
// - Un número (cuando devuelve un código de error, ej: 404).

// Tu código aquí:
let resultadoLogin: string | boolean | number;
resultadoLogin = 'user_01';
resultadoLogin = true;
resultadoLogin = 404;

// --- EJERCICIO 5: Type Assertions (Casteo) ---
// Instrucción: Tenemos una variable de tipo 'any' que viene de una "API externa".
// Úsala para obtener la longitud (.length) de la cadena, pero asegúrate de
// decirle a TypeScript que confíe en que es un string usando 'as'.

const respuestaAPI: any = "Conexión exitosa al servidor de Arch Linux";

// Tu código aquí (crea una variable 'longitud'):
let longitud = (respuestaAPI as string).length;
console.log(longitud);

// --- ⚡ RETO PRO: Combinando todo ---
// Instrucción: Crea una función que reciba un parámetro llamado 'input'.
// El 'input' puede ser un string O un number.
// - Si es string, debe retornar "El texto tiene X caracteres".
// - Si es number, debe retornar "El número al cuadrado es X".

function procesarDato(input: string | number) {
  // Tip: Usa 'typeof input === "string"' para diferenciar
  // Tu código aquí:
  return typeof input === 'string'
    ? 'El texto tiene X caracteres'
    : 'El número al cuadrado es X';
}

// Pruebas:
console.log(procesarDato("Hola"));
console.log(procesarDato(10));
