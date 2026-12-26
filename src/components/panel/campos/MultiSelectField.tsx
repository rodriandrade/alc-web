import { FieldGroup } from "./FieldGroup";
import type { FieldProps } from "./FieldGroup";

export function MultiSelectField({
  def,
  valor,
  error,
  onChange,
}: FieldProps<"varias", string[]>) {
  return (
    <FieldGroup def={def} error={error} grupo>
      <div className="pnl-opciones">
        {def.opciones.map((opcion) => {
          const marcada = valor.includes(opcion.valor);
          return (
            <label key={opcion.valor} className="pnl-opcion">
              <input
                type="checkbox"
                checked={marcada}
                onChange={() =>
                  onChange(
                    marcada
                      ? valor.filter((item) => item !== opcion.valor)
                      : [...valor, opcion.valor]
                  )
                }
              />
              {opcion.etiqueta}
            </label>
          );
        })}
      </div>
    </FieldGroup>
  );
}
