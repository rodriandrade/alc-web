import { notFound } from "next/navigation";

import { SubsectionScreen } from "@/components/panel/pantallas/SubsectionScreen";
import { buscarSubseccion } from "@/lib/panel/secciones";

type SubseccionPageProps = { params: Promise<{ seccion: string; subseccion: string }> };

export default async function SubseccionPage({ params }: SubseccionPageProps) {
  const { seccion, subseccion } = await params;
  if (!buscarSubseccion(seccion, subseccion)) notFound();

  return (
    <SubsectionScreen
      key={`${seccion}/${subseccion}`}
      seccionId={seccion}
      subseccionId={subseccion}
    />
  );
}
