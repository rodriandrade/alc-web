"use client";

import { texto } from "@/lib/panel/reglas";
import type { Seccion, SubseccionUnica } from "@/lib/panel/tipos";
import { usePanel } from "../PanelProvider";
import { PageHeader } from "../ui/PageHeader";
import { PanelButton } from "../ui/PanelButton";
import { EditorForm } from "./EditorForm";
import { SaveBar } from "./SaveBar";
import { useBorrador } from "./useBorrador";

type SingleEditorProps = { seccion: Seccion; subseccion: SubseccionUnica };

/** Contenido único: hero, horario, Wish Box, niveles, textos de Sobre nosotros. */
export function SingleEditor({ seccion, subseccion }: SingleEditorProps) {
  const panel = usePanel();
  const clave = `${seccion.id}/${subseccion.id}`;
  const borrador = useBorrador(subseccion.esquema, panel.datos.unicos[clave] ?? {});
  const visible = texto(borrador.valores.visible) !== "no";

  const guardar = async () => {
    if (!borrador.revisar()) {
      panel.avisar("Revisá los campos marcados en rojo");
      return;
    }
    if (await panel.guardarUnico(clave, borrador.valores)) {
      panel.setSucio(false);
      panel.avisar("Cambios guardados");
    }
  };

  return (
    <>
      <PageHeader
        titulo={subseccion.titulo}
        descripcion={subseccion.descripcion}
        migas={[
          { label: seccion.titulo, href: `/panel/${seccion.id}` },
          { label: subseccion.titulo },
        ]}
        acciones={
          subseccion.ocultable && (
            <>
              <span className={`pnl-estado ${visible ? "pnl-estado-publicado" : ""}`.trim()}>
                {visible ? "Se ve en la web" : "No se ve en la web"}
              </span>
              <PanelButton
                size="sm"
                onClick={() => borrador.cambiar("visible", visible ? "no" : "si")}
              >
                {visible ? "Ocultar" : "Mostrar"}
              </PanelButton>
            </>
          )
        }
      />

      <EditorForm esquema={subseccion.esquema} borrador={borrador} />

      <SaveBar sucio={panel.sucio}>
        <PanelButton disabled={!panel.sucio} onClick={borrador.descartar}>
          Descartar
        </PanelButton>
        <PanelButton variant="principal" disabled={!panel.sucio} onClick={guardar}>
          Guardar cambios
        </PanelButton>
      </SaveBar>
    </>
  );
}
