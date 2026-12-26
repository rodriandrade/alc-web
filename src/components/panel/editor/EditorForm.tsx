import { modulosActivos } from "@/lib/panel/reglas";
import type { Esquema } from "@/lib/panel/tipos";
import { LivePreview } from "../vista/LivePreview";
import { AddModules } from "./AddModules";
import { ModuleCard } from "./ModuleCard";
import type { Borrador } from "./useBorrador";

type EditorFormProps = { esquema: Esquema; borrador: Borrador };

/** Formulario con sus módulos y, al lado, "Así se ve". */
export function EditorForm({ esquema, borrador }: EditorFormProps) {
  const { valores, modulos, errores, cambiar, agregarModulo, sacarModulo } = borrador;
  const opcionales = esquema.opcionales ?? [];

  return (
    <div className={`pnl-editor ${esquema.vista ? "" : "pnl-editor-solo"}`.trim()}>
      <div className="pnl-columna">
        {modulosActivos(esquema, modulos).map((modulo) => (
          <ModuleCard
            key={modulo.id}
            modulo={modulo}
            valores={valores}
            errores={errores}
            onChange={cambiar}
            alSacar={opcionales.includes(modulo) ? () => sacarModulo(modulo.id) : undefined}
          />
        ))}
        <AddModules
          disponibles={opcionales.filter((modulo) => !modulos.includes(modulo.id))}
          alAgregar={agregarModulo}
        />
      </div>

      {esquema.vista && (
        <LivePreview vista={esquema.vista} valores={valores} modulos={modulos} />
      )}
    </div>
  );
}
