
/*
 * ¿Por qué manejar errores?
 * En asincronía:
 *  - las cosas pueden fallar
 *  - la red falla
 *  - los datos no existen
 * Si no manejas errores, tu app se rompe
 */

// try / catch con async
async function getUser(id: number): Promise<string> {
  if (id != 1) {
    throw new Error("User not found");
  }
  return "Valid User";
}

// Uso
async function run() {
  try {
    const user = await getUser(2);
    console.log(user);
  } catch (error) {
    console.error("Caught error:", error);
  }
}

run();
