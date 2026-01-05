// Automatic type inference
function multiply(a: number, b: number) {
  return a * b;
}
// TypeScript infers the type number

// Explicit typing (good practice)
function divide(a: number, b: number): number {
  return a / b;
}
console.log(divide(6, 2));
