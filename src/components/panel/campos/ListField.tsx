import { Add, Close } from "@carbon/icons-react";

import { PanelButton } from "../ui/PanelButton";
import { PanelIconButton } from "../ui/PanelIconButton";
import { FieldGroup } from "./FieldGroup";
import type { FieldProps } from "./FieldGroup";

export function ListField({ def, valor, error, onChange }: FieldProps<"lista", string[]>) {
  return (
    <FieldGroup def={def} error={error} grupo>
      <ol className="pnl-items">
        {valor.map((item, i) => (
          <li key={i}>
            <span className="pnl-gris" aria-hidden="true">
              {i + 1}
            </span>
            <input
              id={i === 0 ? `campo-${def.id}` : undefined}
              className="pnl-campo"
              aria-label={`${def.etiqueta}, ${i + 1}`}
              value={item}
              onChange={(event) =>
                onChange(valor.map((previo, n) => (n === i ? event.target.value : previo)))
              }
            />
            <PanelIconButton
              label={`Sacar ${i + 1}`}
              onClick={() => onChange(valor.filter((_, n) => n !== i))}
            >
              <Close size={20} />
            </PanelIconButton>
          </li>
        ))}
      </ol>
      <PanelButton size="sm" className="pnl-inicio" onClick={() => onChange([...valor, ""])}>
        <Add size={16} aria-hidden="true" />
        Agregar
      </PanelButton>
    </FieldGroup>
  );
}
