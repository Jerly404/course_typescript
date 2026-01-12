
/*
 * 08 - Extending Interfaces
 * ¿Qué significa extender una Interface?
 * Extender una Interface significa crear una nueva interface basada en
 * otra, heredando todas sus propiedades y pudiendo agregar nuevas.
 */

interface Person {
  name: string;
  age: number;
}

interface Employee extends Person {
  employeeId: number;
  role: string;
}

// Uso
const employee: Employee = {
  name: 'Jerly',
  age: 22,
  employeeId: 101,
  role: 'Frontend Developer'
}

// Employee hereda name y age de Person
console.log(employee);

// Extender interfaces con propiedades opcionales
interface User {
  username: string;
  email?: string;
}

interface Admin extends User {
  permissions: string[];
}

// Uso
const admin: Admin = {
  username: 'Jerly',
  permissions: ["write", "read", "delete"]
}
console.log(admin);

// Extender múltiples interfaces: una interfaz puede extender más de una interfaz.
interface HasId {
  id: number;
}

interface Timestamps {
  createdAt: Date;
  updatedAt: Date;
}

interface Post extends HasId, Timestamps {
  title: string;
  content: string;
}

// Uso:
const post: Post = {
  id: 1,
  title: 'TypeScript Advanced',
  content: 'INterfaces and inheritance',
  createdAt: new Date(),
  updatedAt: new Date()
}
console.log(post);
// Muy usado en backend y bases de datos


// Modelos API
interface ApiEntity {
  id: number;
}

interface ApiUser extends ApiEntity {
  username: string;
  email: string;
}

interface ApiAdmin extends ApiUser {
  role: 'admin';
}

// Uso
const apiAdmin: ApiAdmin = {
  id: 1,
  username: 'Jerly',
  email: 'jerly@gmail.com',
  role: 'admin'
}
console.log(apiAdmin);
