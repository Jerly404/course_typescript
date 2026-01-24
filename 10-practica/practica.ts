
/*
 * Objetivo:
 * Crear un sistema que administre una cola de vehiculos para reparación.
 * Debe ser capaz de aceptar cualquier tipo de vehiculo (uso de Genéricos),
 * procesar sus reparaciones simulando tiempo real (uso de Promesas/Async)
 * y organizar los datos con clases estrictas (POO).
 */

interface IVehiculo {
  marca: string;
  modelo: string;
  tipo: 'auto' | 'moto' | 'camion';
  id: number;
}

abstract class VehiculoBase implements IVehiculo {
  constructor(
    public marca: string,
    public modelo: string,
    public tipo: 'auto' | 'moto' | 'camion',
    public readonly id: number
  ) { }

  detalles(): void {
    console.log(
      `[${this.tipo.toUpperCase()}] ${this.marca} ${this.modelo} (ID: ${this.id})`
    );
  }
}

class Auto extends VehiculoBase {

}

class Moto extends VehiculoBase {

}

class Taller<T extends VehiculoBase> {
  private vehiculosEspera: T[] = [];

  agregarVehiculo(vehiculo: T): void {
    this.vehiculosEspera.push(vehiculo);
  }

  repararVehiculo(id: number): Promise<T> {
    return new Promise((resolve, reject) => {
      const vehiculo = this.vehiculosEspera.find(v => v.id === id);

      if (!vehiculo) {
        reject(new Error(`Vehículo con id ${id} no encontrado`));
        return;
      }

      setTimeout(() => {
        resolve(vehiculo);
      }, 3000);
    });
  }
}

async function main() {
  const tallerAutos = new Taller<Auto>();
  const tallerMotos = new Taller<Moto>();

  // Agregar autos
  tallerAutos.agregarVehiculo(
    new Auto("Toyota", "Corolla", "auto", 1)
  );
  tallerAutos.agregarVehiculo(
    new Auto("Honda", "Civic", "auto", 2)
  );

  // Agregar motos
  tallerMotos.agregarVehiculo(
    new Moto("Yamaha", "R3", "moto", 10)
  );
  tallerMotos.agregarVehiculo(
    new Moto("Kawasaki", "Ninja", "moto", 11)
  );

  try {
    console.log("Iniciando reparación de auto...");
    const autoReparado = await tallerAutos.repararVehiculo(1);
    autoReparado.detalles();

    console.log("Iniciando reparación de moto...");
    const motoReparada = await tallerMotos.repararVehiculo(10);
    motoReparada.detalles();

  } catch (error) {
    if (error instanceof Error) {
      console.error("Error:", error.message);
    }
  }
}

main();
