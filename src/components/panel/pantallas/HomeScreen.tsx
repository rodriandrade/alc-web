"use client";

import { useState } from "react";
import { Add } from "@carbon/icons-react";

import { estadoReal, texto } from "@/lib/panel/reglas";
import { buscarSeccion, secciones } from "@/lib/panel/secciones";
import { ContentRow } from "../lista/ContentRow";
import { NewsPicker } from "../lista/NewsPicker";
import { usePanel } from "../PanelProvider";
import { PageHeader } from "../ui/PageHeader";
import { PanelButton } from "../ui/PanelButton";
import { SectionList } from "./SectionList";

export function HomeScreen() {
  const { datos } = usePanel();
  const [eligiendo, setEligiendo] = useState(false);

  // Primero los borradores, que son lo pendiente, y después lo último publicado.
  const ultimas = (buscarSeccion("novedades")?.subsecciones ?? [])
    .flatMap((subseccion) =>
      subseccion.tipo === "lista"
        ? (datos.colecciones[subseccion.coleccion] ?? []).map((registro) => ({
            registro,
            subseccion,
          }))
        : []
    )
    .filter(({ registro }) => ["borrador", "publicado"].includes(estadoReal(registro)))
    .sort((a, b) => {
      const orden = (estado: string) => (estado === "borrador" ? 0 : 1);
      return (
        orden(a.registro.estado) - orden(b.registro.estado) ||
        texto(b.registro.publicadoEl).localeCompare(texto(a.registro.publicadoEl))
      );
    })
    .slice(0, 6);

  return (
    <>
      <PageHeader
        titulo="¿Qué querés cambiar?"
        descripcion="Elegí la sección de la web. Adentro están sus partes, cada una por separado."
      />
      <SectionList
        items={secciones.map((seccion) => ({
          href: `/panel/${seccion.id}`,
          titulo: seccion.titulo,
          detalle: seccion.subsecciones.map((subseccion) => subseccion.titulo).join(", "),
        }))}
      />

      <div className="pnl-cabecera-fila pnl-bloque">
        <h2 className="pnl-h2">Últimas novedades</h2>
        <PanelButton size="sm" onClick={() => setEligiendo(true)}>
          <Add size={16} aria-hidden="true" />
          Nueva noticia
        </PanelButton>
      </div>
      <ul className="pnl-tarjeta pnl-lista">
        {ultimas.map(({ registro, subseccion }) => (
          <ContentRow
            key={registro.id}
            registro={registro}
            subseccion={subseccion}
            detalle={subseccion.titulo}
            hrefEditar={`/panel/novedades/${subseccion.id}/${registro.id}`}
          />
        ))}
      </ul>

      <NewsPicker abierto={eligiendo} alCerrar={() => setEligiendo(false)} />
    </>
  );
}
