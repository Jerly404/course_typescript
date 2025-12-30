// Unión de tipos basicos
let id: string | number;
id = 101;
id = "abcd-1001";

// Unión de valores específicos (Literal Types)
// Esto es genial para estados de una aplicación
let fightStatus: 'Won' | 'Lost' | 'Draw';

fightStatus = 'Won';
// fightStatus = 'Fleeing'; // Error: Only allowa the 3 values above
