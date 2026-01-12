
/*
 * 07 - Interfaces Anidadas en TypeScript
 * ¿Qué son las interfaces anidades?
 * Una interfaz anidada es una interfaz que contiene otras interfaces como
 * tipos de sus propiedades.
 *
 * Se usan cuando un objeto tiene estructura completa y datos jerárquicos,
 * como:
 *  - APIs (JSON)
 *  - Usuarios con direcciones
 *  - Configuraciones
 *  - Productos con variantes
 *  - Apps reales (frontend / backend)
 */

// Interface anidada
interface Address {
  street: string;
  city: string;
  country: string;
}

interface User {
  name: string;
  age: number;
  address: Address;
}

// Uso
const user: User = {
  name: 'Jerly',
  age: 21,
  address: {
    street: 'Linux Avenue',
    city: 'Cajamarca',
    country: 'Perú'
  }
}
console.log(user);
// User depende de Address -> eso es una interface anidada.

//Nested interfaces en varios niveles
interface Coordinates {
  lat: number;
  lng: number;
}

interface Address2 {
  street: string;
  city: string;
  coordinates: Coordinates;
}

interface User2 {
  id: number;
  username: string;
  address: Address2;
}

// Uso
const user2: User2 = {
  id: 1,
  username: 'Jerly',
  address: {
    street: 'Terminal Arch',
    city: 'Cajamarca',
    coordinates: {
      lat: -13.5319,
      lng: -71.9675,
    }
  }
}
console.log(user2);
// Muy común en respuestas JSON se APIs.

// Nested interfaces con arrays
interface Course {
  title: string;
  durationHours: number;
}

interface Student {
  name: string;
  courses: Course[];
}

// Uso
const student: Student = {
  name: 'Jerly',
  courses: [
    { title: 'TypeScript', durationHours: 20 },
    { title: 'NodeJs', durationHours: 10 }
  ]
}
console.log(student);
// Course[] indica array de objetos tipados,


// Ejercicio: Crea un objeto order Válido
interface Product {
  id: number;
  name: string;
  price: number;
}

interface Order {
  customer: string;
  products: Product[];
  total: number;
}

const order: Order = {
  customer: 'Jerly',
  products: [
    { id: 1, name: 'Yogourth', price: 4.00 },
    { id: 2, name: 'Agua', price: 2.50 }
  ],
  total: 3
}
console.log(order);

