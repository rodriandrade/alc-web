import { atributos, FieldGroup } from "./FieldGroup";
import type { FieldProps } from "./FieldGroup";

export function TextField({ def, valor, error, onChange }: FieldProps<"texto">) {
  return (
    <FieldGroup
      def={def}
      error={error}
      nota={def.max && !def.formato ? `${valor.length} de ${def.max}` : undefined}
    >
      <input
        {...atributos(def, error)}
        type="text"
        inputMode={def.formato === "numero" ? "numeric" : def.formato ? "url" : undefined}
        className="pnl-campo"
        maxLength={def.max}
        placeholder={def.ejemplo}
        value={valor}
        onChange={(event) => onChange(event.target.value)}
      />
    </FieldGroup>
  );
}
