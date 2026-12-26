"use client";

import { useState } from "react";

import { buscarSeccion, buscarSubseccion } from "@/lib/panel/secciones";
import { texto } from "@/lib/panel/reglas";
import type { Registro, SubseccionLista, Valores } from "@/lib/panel/tipos";
import { RecordEditor } from "../editor/RecordEditor";
import { usePanel } from "../PanelProvider";
import { EmptyState } from "../ui/EmptyState";
import { PageHeader } from "../ui/PageHeader";

type RecordScreenProps = { seccionId: string; subseccionId: string; id: string };

/** Registro vacío, con la primera opción de cada desplegable ya elegida. */
function crearRegistro(subseccion: SubseccionLista, rubro: string): Registro {
  const valores: Valores = {};
  const { modulos, opcionales = [] } = subseccion.esquema;
  for (const campo of [...modulos, ...opcionales].flatMap((modulo) => modulo.campos)) {
    if (campo.tipo === "seleccion") {
      valores[campo.id] = campo.desdeColeccion ? rubro : (campo.opciones?.[0]?.valor ?? "");
    }
  }
  if (subseccion.filtro) valores[subseccion.filtro.campo] = [subseccion.filtro.valor];
  return { id: crypto.randomUUID(), estado: "borrador", modulos: [], valores };
}

function NewRecord({ seccionId, subseccion }: { seccionId: string; subseccion: SubseccionLista }) {
  const { datos } = usePanel();
  const [registro] = useState(() =>
    crearRegistro(subseccion, texto(datos.colecciones["marcas/rubros"]?.[0]?.valores.titulo))
  );
  const seccion = buscarSeccion(seccionId);
  return seccion ? (
    <RecordEditor seccion={seccion} subseccion={subseccion} registro={registro} esNuevo />
  ) : null;
}

export function RecordScreen({ seccionId, subseccionId, id }: RecordScreenProps) {
  const { datos } = usePanel();
  const seccion = buscarSeccion(seccionId);
  const subseccion = buscarSubseccion(seccionId, subseccionId);
  if (!seccion || subseccion?.tipo !== "lista") return null;

  if (id === "nuevo") {
    return <NewRecord key={subseccion.id} seccionId={seccionId} subseccion={subseccion} />;
  }

  const registro = datos.colecciones[subseccion.coleccion]?.find((item) => item.id === id);
  if (!registro) {
    return (
      <>
        <PageHeader
          titulo={subseccion.titulo}
          migas={[
            { label: seccion.titulo, href: `/panel/${seccion.id}` },
            { label: subseccion.titulo, href: `/panel/${seccion.id}/${subseccion.id}` },
          ]}
        />
        <div className="pnl-tarjeta">
          <EmptyState titulo="No lo encontramos" detalle="Puede que lo hayan borrado o movido." />
        </div>
      </>
    );
  }
  return (
    <RecordEditor key={registro.id} seccion={seccion} subseccion={subseccion} registro={registro} />
  );
}
