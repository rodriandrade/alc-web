import { Add } from "@carbon/icons-react";

import type { ModuloDef } from "@/lib/panel/tipos";
import { PanelButton } from "../ui/PanelButton";

type AddModulesProps = { disponibles: ModuloDef[]; alAgregar: (id: string) => void };

export function AddModules({ disponibles, alAgregar }: AddModulesProps) {
  if (disponibles.length === 0) return null;

  return (
    <section className="pnl-agregar">
      <h2 className="pnl-h2">Agregar algo más</h2>
      <div className="pnl-acciones">
        {disponibles.map((modulo) => (
          <PanelButton key={modulo.id} size="sm" onClick={() => alAgregar(modulo.id)}>
            <Add size={16} aria-hidden="true" />
            {modulo.titulo}
          </PanelButton>
        ))}
      </div>
      <p className="pnl-ayuda">Lo que no agregues no aparece en la web.</p>
    </section>
  );
}
