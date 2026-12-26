import Image from "next/image";

import { FieldGroup } from "./FieldGroup";
import type { FieldProps } from "./FieldGroup";
import { FilePicker } from "./FilePicker";

export function ImageField({ def, valor, error, onChange }: FieldProps<"imagen">) {
  const nombre = def.logo ? "logo" : "foto";

  return (
    <FieldGroup def={def} error={error} grupo>
      <div className="pnl-archivo">
        {valor ? (
          <Image
            src={valor}
            alt=""
            width={168}
            height={112}
            unoptimized
            className={`pnl-archivo-vista ${def.logo ? "pnl-mini-logo" : ""}`.trim()}
          />
        ) : (
          <span className="pnl-archivo-vista pnl-archivo-vacio">Sin {nombre}</span>
        )}
        <FilePicker
          id={`campo-${def.id}`}
          accept={def.logo ? "image/svg+xml,image/png" : "image/jpeg,image/png,image/webp"}
          label={`${valor ? "Cambiar" : "Subir"} ${nombre}`}
          maxMb={10}
          puedeSacar={!!valor && !def.obligatorio}
          onChange={onChange}
        />
      </div>
    </FieldGroup>
  );
}
