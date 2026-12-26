"use client";

import { ChevronDown, ChevronUp, View, ViewOff } from "@carbon/icons-react";

import { estadoReal, texto } from "@/lib/panel/reglas";
import type { Registro, SubseccionLista } from "@/lib/panel/tipos";
import { PanelIconButton } from "../ui/PanelIconButton";
import { PanelLink } from "../ui/PanelLink";
import { StatusBadge } from "../ui/StatusBadge";
import { Thumbnail } from "../ui/Thumbnail";

type ContentRowProps = {
  registro: Registro;
  subseccion: SubseccionLista;
  detalle: string;
  hrefEditar: string;
  /** Sin estas funciones, la fila no muestra flechas (orden automático o lista filtrada). */
  alSubir?: () => void;
  alBajar?: () => void;
  ordenable?: boolean;
  alAlternar?: () => void;
};

export function ContentRow({
  registro,
  subseccion,
  detalle,
  hrefEditar,
  alSubir,
  alBajar,
  ordenable = false,
  alAlternar,
}: ContentRowProps) {
  const titulo = texto(registro.valores.titulo);
  const estado = estadoReal(registro);
  const oculto = estado === "oculto";
  const vista = subseccion.esquema.vista;

  return (
    <li className={`pnl-fila ${oculto || estado === "finalizado" ? "pnl-fila-apagada" : ""}`.trim()}>
      <div className="pnl-fila-orden">
        {ordenable && (
          <>
            <PanelIconButton label={`Subir ${titulo}`} disabled={!alSubir} onClick={alSubir}>
              <ChevronUp size={16} />
            </PanelIconButton>
            <PanelIconButton label={`Bajar ${titulo}`} disabled={!alBajar} onClick={alBajar}>
              <ChevronDown size={16} />
            </PanelIconButton>
          </>
        )}
      </div>

      <Thumbnail
        src={texto(registro.valores.foto)}
        alternativa={texto(registro.valores.ahorro) || titulo}
        logo={vista === "local" || vista === "gondola"}
      />

      <div className="pnl-fila-texto">
        <b>{titulo}</b>
        <span className="pnl-gris">{detalle}</span>
      </div>

      <StatusBadge estado={estado} femenino={subseccion.femenino} />

      <div className="pnl-acciones">
        {alAlternar && (
          <PanelIconButton
            label={`${oculto ? "Mostrar en la web" : "Ocultar de la web"}: ${titulo}`}
            onClick={alAlternar}
          >
            {oculto ? <ViewOff size={20} /> : <View size={20} />}
          </PanelIconButton>
        )}
        <PanelLink href={hrefEditar} className="pnl-btn pnl-btn-contorno pnl-btn-sm">
          Editar
        </PanelLink>
      </div>
    </li>
  );
}
