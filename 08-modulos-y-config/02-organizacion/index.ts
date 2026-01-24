
/*
 * BARREL FILE
 * Este archivo es CLAVE, se llama barrel file.
 *
 * ¿Qué hace?
 * Re-exporta todo desde un solo lugar
 */

export * from "./models";
export * from "./service";

/*
 * No crea nada
 * Solo reexporta
 *
 * ¿Por qué index.ts es tan importante?
 * Sin index.ts:
 *  import { User } from "./models";
 *  import { UserService } from "./service";
 *
 * Con index.ts
 *  import { User, UserService } from"./02-orgaizacion";
 *
 * Imports más limpios
 * Menos rutas
 * Código más elegante
 */

