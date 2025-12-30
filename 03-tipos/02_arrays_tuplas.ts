// ARRAYS: Colecciones de un mismo tipo
const skills: string[] = ['Strength', 'Speed'];
const scores: number[] = [10, 8, 9.5];

// TUPLAS: Arrays con orden y cantidades de elementos fijos
// Útil para coordenada [lat, lng] o repuestas de API [mensaje, código]
let heroStats: [string, number, boolean];

heroStats = ['Ironman', 45, true];
// heroStats = [45, 'Ironman', true]; // Error: El orden importa
