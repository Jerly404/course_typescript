// Arrow function tipada
const greetUser = (name: string): string => {
  return `Hello ${name}`;
};
console.log(greetUser('Carlos'));

// Inferencia en arrow functions
const sayGoodbyeUser = (name: string) => `Goodbye ${name}`;
console.log(sayGoodbyeUser('Maria'));

