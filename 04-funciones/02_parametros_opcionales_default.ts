// Parametros opcionales se usa ?
function greet(name: string, lastName?: string): string {
  if (lastName) {
    return `Hello ${name} ${lastName}`;
  }
  return `Hello ${name}`;
}
console.log(greet('Juan'));
console.log(greet('Juan', 'Perez'));

// Parametros con valor por defecto
function greetWithCountry(
  name: string,
  country: string = "Perú"
): string {
  return `Hello ${name} desde ${country}`;
}
console.log(greetWithCountry("Carlos"));
console.log(greetWithCountry("Carlos", "Chile"));
