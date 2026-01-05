function convertir(valor: string): string
function convertir(valor: number): number

function convertir(valor: string | number): string | number {
  if (typeof valor === "string") {
    return valor.toUpperCase()
  }
  return valor * 2
}

console.log(convertir("hola"));
console.log(convertir(10));
