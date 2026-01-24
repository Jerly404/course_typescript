
/*
 * ¿Por qué usar promesas en funciones?
 * En proyectos:
 *  - no trabajas con promesas sueltas
 *  - trabajas con funciones que hacen cosas
 * Ejemplo:
 *  - obtener usuario
 *  - guardar datos
 *  - pedir información a una API
 */

// Función que devuelve una promesa
function obtenerUsuario(id: number): Promise<string> {
  return new Promise((resolve, reject) => {
    if (id === 1) {
      resolve("Usuario encontrado");
    } else {
      resolve("Usuario no existe");
    }
  });
}

/*
 * Esta función:
 *  - NO devuelve un string
 *  - devuleve una Promise<string>
 */

// Usar la función (consumir la promesa): SI no usas then o await, no obtienes el valor
obtenerUsuario(1)
  .then((usuario) => {
    console.log(usuario);
  })
  .catch((error) => {
    console.error(error);
  });

// Encadenar promesas
function obtenerPosts(usuario: string): Promise<string[]> {
  return new Promise((resolve) => {
    resolve(["Post 1", "Post 2"]);
  });
}

obtenerUsuario(1)
  .then((usuario) => obtenerPosts(usuario))
  .then((posts) => console.log(posts))
  .catch((error) => console.error(error));
