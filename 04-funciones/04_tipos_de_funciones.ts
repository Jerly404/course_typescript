// We define a function type to describe the parameters and return value of a function
type Operation = (a: number, b: number) => number;

const add: Operation = (a, b) => a + b;
const subtract: Operation = (a, b) => a - b;

console.log(add(2, 5));
console.log(subtract(4, 2));

/*
 * Commonly used in:
 *  - Callbacks
 *  - APIs
 *  - CLean Architecture
*/
