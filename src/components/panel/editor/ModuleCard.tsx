import type { ModuloDef, Valor, Valores } from "@/lib/panel/tipos";
import { Field } from "../campos/Field";
import { PanelButton } from "../ui/PanelButton";

type ModuleCardProps = {
  modulo: ModuloDef;
  valores: Valores;
  errores: Record<string, string>;
  onChange: (id: string, valor: Valor) => void;
  /** Solo en los módulos opcionales. */
  alSacar?: () => void;
};

export function ModuleCard({ modulo, valores, errores, onChange, alSacar }: ModuleCardProps) {
  return (
    <section className="pnl-tarjeta pnl-modulo">
      <header className="pnl-modulo-cabecera">
        <h2 className="pnl-h2">{modulo.titulo}</h2>
        {alSacar && (
          <PanelButton
            size="sm"
            variant="peligro"
            aria-label={`Sacar ${modulo.titulo}`}
            onClick={alSacar}
          >
            Sacar
          </PanelButton>
        )}
      </header>
      <div className={modulo.dosColumnas ? "pnl-dos" : "pnl-campos"}>
        {modulo.campos.map((campo) => (
          <Field
            key={campo.id}
            def={campo}
            valor={valores[campo.id]}
            error={errores[campo.id]}
            onChange={(valor) => onChange(campo.id, valor)}
          />
        ))}
      </div>
    </section>
  );
}
