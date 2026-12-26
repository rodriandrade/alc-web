import { FieldGroup } from "./FieldGroup";
import type { FieldProps } from "./FieldGroup";
import { FilePicker } from "./FilePicker";

export function VideoField({ def, valor, error, onChange }: FieldProps<"video">) {
  return (
    <FieldGroup def={def} error={error} grupo>
      <div className="pnl-archivo">
        {valor ? (
          <video
            key={valor}
            src={valor}
            className="pnl-archivo-vista"
            muted
            playsInline
            controls
            preload="metadata"
          />
        ) : (
          <span className="pnl-archivo-vista pnl-archivo-vacio">Sin video</span>
        )}
        <FilePicker
          id={`campo-${def.id}`}
          accept="video/mp4"
          label={`${valor ? "Cambiar" : "Subir"} video`}
          maxMb={20}
          puedeSacar={!!valor && !def.obligatorio}
          onChange={onChange}
        />
      </div>
    </FieldGroup>
  );
}
