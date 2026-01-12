// Objetos tipados
const persona = {
  name: 'Juan',
  age: 25
};
console.log(persona);
// Funciona, pero no es seguro

// Tipado objetos correctamente
const person: {
  name: string;
  age: number;
} = {
  name: 'Carlos',
  age: 82
};
console.log(person);
// Genera error si falta o sobra una propiedad
