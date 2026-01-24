
/*
 * ¿Qué es async / await?
 * Es una forma más fácil de escribir promesas
 *  Hace que el código se lea como si fuera síncrono
 */

// async -> Convierte una función en una función asíncrona: Simepre devuelve una promesa
async function saludo(): Promise<string> {
  return "Hello World";
}

// await -> Espera el resultado de una promesa
async function ejecutar() {
  const mensaje = await saludo();
  console.log(mensaje);
}
ejecutar();

/*
 * await:
 *  - espera la promesa
 *  - NO bloquea el programa
 */

// manejo de errores con try / catch: Es lo mismo que .then().catch(), pero más claro.
async function ejecutarUsuario() {
  try {
    const usuario = await obtenerUsuario(2);
    console.log(usuario);
  } catch (error) {
    console.error("Error:", error);
  }
}
ejecutarUsuario();

// Ejemplo completo
async function flujoCompleto() {
  try {
    const usuario = await obtenerUsuario(1);
    const posts = await obtenerPosts(usuario);
    console.log(posts);
  } catch (error) {
    console.error(error);
  }
}

flujoCompleto();

/*
 * Esto es:
 *  - profesional
 *  - moderno
 *  - estándar en TypeScript
 */
