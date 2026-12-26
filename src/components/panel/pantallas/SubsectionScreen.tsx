"use client";

import { buscarSeccion, buscarSubseccion } from "@/lib/panel/secciones";
import { FeaturedEditor } from "../editor/FeaturedEditor";
import { SingleEditor } from "../editor/SingleEditor";
import { ContentList } from "../lista/ContentList";

type SubsectionScreenProps = { seccionId: string; subseccionId: string };

/** Elige la pantalla según el tipo de subsección. */
export function SubsectionScreen({ seccionId, subseccionId }: SubsectionScreenProps) {
  const seccion = buscarSeccion(seccionId);
  const subseccion = buscarSubseccion(seccionId, subseccionId);
  if (!seccion || !subseccion) return null;

  switch (subseccion.tipo) {
    case "lista":
      return <ContentList seccion={seccion} subseccion={subseccion} />;
    case "unico":
      return <SingleEditor seccion={seccion} subseccion={subseccion} />;
    case "destacadas":
      return <FeaturedEditor seccion={seccion} subseccion={subseccion} />;
  }
}
