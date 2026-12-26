import { atributos, FieldGroup } from "./FieldGroup";
import type { FieldProps } from "./FieldGroup";

export function TextAreaField({ def, valor, error, onChange }: FieldProps<"area">) {
  return (
    <FieldGroup
      def={def}
      error={error}
      nota={def.max ? `${valor.length} de ${def.max}` : undefined}
    >
      <textarea
        {...atributos(def, error)}
        className="pnl-campo"
        rows={def.filas ?? 3}
        maxLength={def.max}
        value={valor}
        onChange={(event) => onChange(event.target.value)}
      />
    </FieldGroup>
  );
}
