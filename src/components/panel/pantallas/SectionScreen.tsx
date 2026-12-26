"use client";

import { filtrarRegistros } from "@/lib/panel/reglas";
import { buscarSeccion } from "@/lib/panel/secciones";
import type { Subseccion } from "@/lib/panel/tipos";
import { usePanel } from "../PanelProvider";
import { PageHeader } from "../ui/PageHeader";
import { SectionList } from "./SectionList";

type SectionScreenProps = { seccionId: string };

export function SectionScreen({ seccionId }: SectionScreenProps) {
  const { datos } = usePanel();
  const seccion = buscarSeccion(seccionId);
  if (!seccion) return null;

  const nota = (subseccion: Subseccion): string => {
    if (subseccion.tipo === "destacadas") return "1 en grande y 3 más";
    if (subseccion.tipo === "unico") return "Contenido único";
    const cantidad = filtrarRegistros(
      datos.colecciones[subseccion.coleccion] ?? [],
      subseccion
    ).length;
    return `${cantidad} ${cantidad === 1 ? "elemento" : "elementos"}`;
  };

  return (
    <>
      <PageHeader titulo={seccion.titulo} descripcion={seccion.descripcion} />
      <SectionList
        items={seccion.subsecciones.map((subseccion) => ({
          href: `/panel/${seccion.id}/${subseccion.id}`,
          titulo: subseccion.titulo,
          detalle: subseccion.descripcion,
          nota: nota(subseccion),
        }))}
      />
    </>
  );
}
