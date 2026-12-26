import { atributos, FieldGroup } from "./FieldGroup";
import type { FieldProps } from "./FieldGroup";

export function DateField({ def, valor, error, onChange }: FieldProps<"fecha">) {
  return (
    <FieldGroup def={def} error={error}>
      <input
        {...atributos(def, error)}
        type="date"
        className="pnl-campo"
        value={valor}
        onChange={(event) => onChange(event.target.value)}
      />
    </FieldGroup>
  );
}
