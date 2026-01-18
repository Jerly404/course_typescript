
/*
 * INTERFACE VS CLASE
 * -------------------------------
 *  Comparación práctica.
 */

interface Vehiculo {
  velocidad: number;
  acelerar(): void;
}

class Auto implements Vehiculo {
  velocidad: number = 0;

  constructor(velocidadInicial: number) {
    this.velocidad = velocidadInicial;
  }
  acelerar(): void {
    this.velocidad += 10;
  }
}

// CLase normal
class Bicicleta {
  velocidad: number = 0;

  acelerar(): void {
    this.velocidad += 5;
  }
}

const auto = new Auto(5);
const bici = new Bicicleta();

auto.acelerar();
bici.acelerar();

console.log(auto.velocidad, bici.velocidad);
