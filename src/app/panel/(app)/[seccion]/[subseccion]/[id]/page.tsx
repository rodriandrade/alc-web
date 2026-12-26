import { notFound } from "next/navigation";

import { RecordScreen } from "@/components/panel/pantallas/RecordScreen";
import { buscarSubseccion } from "@/lib/panel/secciones";

type RegistroPageProps = {
  params: Promise<{ seccion: string; subseccion: string; id: string }>;
};

/** `id` es el del registro, o "nuevo" para crear uno. */
export default async function RegistroPage({ params }: RegistroPageProps) {
  const { seccion, subseccion, id } = await params;
  if (buscarSubseccion(seccion, subseccion)?.tipo !== "lista") notFound();

  return (
    <RecordScreen seccionId={seccion} subseccionId={subseccion} id={decodeURIComponent(id)} />
  );
}
