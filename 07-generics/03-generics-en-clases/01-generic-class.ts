
// Problemasin Generics
class StorageString {

  private data: string[] = [];

  add(item: string) {
    this.data.push(item);
  }

  getAll(): string[] {
    return this.data;
  }
}

/*
 * Solo sirve para string
 * Debes duplicar la clase para otros tipos
 */

// Solución: Clase genérica
class StorageGeneric<T> {
  private data: T[] = [];

  add(item: T): void {
    this.data.push(item);
  }

  getAll(): T[] {
    return this.data;
  }
}

/*
 * ¿Qué hace <T> en una clase?
 *  - Define un tipo genérico para toda la clase
 *  - Todos los métodos comparten ese tipo
 *  - Se define cuando se crea la instancia
 */

// Uso de la clase
const storageString = new StorageGeneric<string>();
storageString.add("Hola");
storageString.add("TypeScript");

const numberStorage = new StorageGeneric<number>();
numberStorage.add(10);
numberStorage.add(20);

console.log(storageString);
console.log(numberStorage);


/*
 * Ventajas:
 *  - Reutilización total
 *  - Tipado fuerte
 *  - Patrón muy usado (repositorios, servicios, caches)
 */

// Ejemplo
class Repository<T> {
  private items: T[] = [];

  add(items: T): void {
    this.items.push(items);
  }

  findAll(): T[] {
    return this.items;
  }
}
