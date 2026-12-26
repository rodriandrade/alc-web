import type { ReactNode } from "react";
import { WarningFilled } from "@carbon/icons-react";

import type { CampoDef } from "@/lib/panel/tipos";

/** Lo que recibe cada campo. `Campo` afina el tipo de `def` en cada componente. */
export type FieldProps<Tipo extends CampoDef["tipo"], V = string> = {
  def: Extract<CampoDef, { tipo: Tipo }>;
  valor: V;
  error?: string;
  onChange: (valor: V) => void;
};

/** Atributos de accesibilidad para el control de un campo. */
export function atributos(def: CampoDef, error?: string) {
  const describe = [def.ayuda && `${def.id}-ayuda`, error && `${def.id}-error`]
    .filter(Boolean)
    .join(" ");
  return {
    id: `campo-${def.id}`,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describe || undefined,
  };
}

type FieldGroupProps = {
  def: CampoDef;
  error?: string;
  /** Texto a la derecha de la etiqueta: contador, "Opcional", "Fijo". */
  nota?: string;
  /** Si el control no es un input único (chips, fotos), la etiqueta nombra al grupo. */
  grupo?: boolean;
  children: ReactNode;
};

export function FieldGroup({ def, error, nota, grupo = false, children }: FieldGroupProps) {
  const aclaracion = nota ?? (def.obligatorio ? "" : "Opcional");
  const etiquetaId = `${def.id}-etiqueta`;

  return (
    <div
      className="pnl-grupo"
      role={grupo ? "group" : undefined}
      aria-labelledby={grupo ? etiquetaId : undefined}
      data-error={error ? "" : undefined}
    >
      <div className="pnl-etiqueta">
        {grupo ? (
          <span id={etiquetaId}>{def.etiqueta}</span>
        ) : (
          <label htmlFor={`campo-${def.id}`}>{def.etiqueta}</label>
        )}
        {aclaracion && <span className="pnl-gris">{aclaracion}</span>}
      </div>

      {children}

      {error && (
        <p id={`${def.id}-error`} className="pnl-error" role="alert">
          <WarningFilled size={16} aria-hidden="true" />
          {error}
        </p>
      )}
      {def.ayuda && (
        <p id={`${def.id}-ayuda`} className="pnl-ayuda">
          {def.ayuda}
        </p>
      )}
    </div>
  );
}
