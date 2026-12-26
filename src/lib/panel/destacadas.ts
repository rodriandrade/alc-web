import { estadoReal, lista, texto } from "./reglas";
import type { Registro, Valores } from "./tipos";

export type Novedad = Registro & { subseccion: string; subseccionTitulo: string };

/**
 * Resuelve "Novedades destacadas" de la Home. Sirve igual para el panel y la web.
 * - La grande se elige a mano. Si ya no está publicada, entra la más nueva que no sea de Prensa.
 * - Las otras tres son las últimas publicadas, o las elegidas a mano.
 */
export function resolverDestacadas(novedades: Novedad[], config: Valores) {
  const publicadas = novedades
    .filter((novedad) => estadoReal(novedad) === "publicado")
    .sort((a, b) => (b.publicadoEl ?? "").localeCompare(a.publicadoEl ?? ""));
  const sinPrensa = publicadas.filter((novedad) => novedad.subseccion !== "prensa");

  const grande =
    publicadas.find((novedad) => novedad.id === texto(config.grande)) ?? sinPrensa[0];

  const automaticas = sinPrensa.filter((novedad) => novedad.id !== grande?.id);
  const elegidas =
    texto(config.modo) === "manual"
      ? lista(config.otras)
          .map((id) => publicadas.find((novedad) => novedad.id === id))
          .filter((novedad): novedad is Novedad => !!novedad && novedad.id !== grande?.id)
      : [];
  const relleno = automaticas.filter((novedad) => !elegidas.includes(novedad));

  return { publicadas, grande, otras: [...elegidas, ...relleno].slice(0, 3) };
}
