import { Locked } from "@carbon/icons-react";

import type { CampoDef } from "@/lib/panel/tipos";
import { FieldGroup } from "./FieldGroup";

type LockedFieldProps = { def: Extract<CampoDef, { tipo: "fijo" }> };

/** Texto de la marca que no se edita desde el panel. */
export function LockedField({ def }: LockedFieldProps) {
  return (
    <FieldGroup def={def} nota="Fijo" grupo>
      <p className="pnl-fijo">
        <Locked size={16} aria-hidden="true" />
        {def.valor}
      </p>
    </FieldGroup>
  );
}
