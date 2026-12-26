import type { Registro, Usuaria, Valores } from "./tipos";

/*
 * ÚNICO punto de conexión con el backend.
 *
 * Hoy no guarda nada: los cambios viven en memoria (PanelProvider) y se pierden
 * al recargar. Para conectarlo a MySQL y Azure, se reemplaza el cuerpo de cada
 * función por una Server Action o un fetch. Si una función falla, tiene que tirar
 * un error: el panel avisa y no pierde lo que la usuaria escribió.
 *
 * Cada función tiene que revisar en el servidor la sesión, el rol y los datos.
 */

/* eslint-disable @typescript-eslint/no-unused-vars */

export async function guardarRegistro(coleccion: string, registro: Registro): Promise<void> {}

export async function borrarRegistro(coleccion: string, id: string): Promise<void> {}

export async function guardarOrden(coleccion: string, ids: string[]): Promise<void> {}

export async function guardarUnico(clave: string, valores: Valores): Promise<void> {}

export async function guardarUsuaria(usuaria: Usuaria): Promise<void> {}

export async function eliminarUsuaria(id: string): Promise<void> {}

/** Sube el archivo y devuelve su URL pública. Hoy devuelve una URL local, solo para probar. */
export async function subirArchivo(archivo: File): Promise<string> {
  return URL.createObjectURL(archivo);
}
