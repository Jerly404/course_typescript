enum PowerLevel {
  Low,    // 0
  Medium, // 1
  High,   // 2
  God = 100   // Podemos asignar valores personalizados
}

let heroPower: PowerLevel = PowerLevel.High;

if (heroPower === PowerLevel.High) {
  console.log('He is an elite hero!');
}
