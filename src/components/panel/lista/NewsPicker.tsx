"use client";

import { buscarSeccion } from "@/lib/panel/secciones";
import { Dialog } from "../ui/Dialog";
import { PanelButton } from "../ui/PanelButton";
import { PanelLink } from "../ui/PanelLink";

type NewsPickerProps = {
  abierto: boolean;
  alCerrar: () => void;
  alElegir?: () => void;
};

/** "Nueva noticia": primero se elige en qué subsección de Novedades va. */
export function NewsPicker({ abierto, alCerrar, alElegir }: NewsPickerProps) {
  return (
    <Dialog
      abierto={abierto}
      titulo="¿Dónde va la noticia?"
      alCerrar={alCerrar}
      acciones={<PanelButton onClick={alCerrar}>Cancelar</PanelButton>}
    >
      <div className="pnl-elegir">
        {buscarSeccion("novedades")?.subsecciones.map((subseccion) => (
          <PanelLink
            key={subseccion.id}
            href={`/panel/novedades/${subseccion.id}/nuevo`}
            onClick={() => {
              alCerrar();
              alElegir?.();
            }}
          >
            <b>{subseccion.titulo}</b>
            <span className="pnl-gris">{subseccion.descripcion}</span>
          </PanelLink>
        ))}
      </div>
    </Dialog>
  );
}
