import { notFound } from "next/navigation";

import { SectionScreen } from "@/components/panel/pantallas/SectionScreen";
import { buscarSeccion } from "@/lib/panel/secciones";

type SeccionPageProps = { params: Promise<{ seccion: string }> };

export default async function SeccionPage({ params }: SeccionPageProps) {
  const { seccion } = await params;
  if (!buscarSeccion(seccion)) notFound();

  return <SectionScreen seccionId={seccion} />;
}
