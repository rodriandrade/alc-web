import { nombreEstado } from "@/lib/panel/reglas";
import type { Estado } from "@/lib/panel/tipos";

type StatusBadgeProps = { estado: Estado; femenino?: boolean };

export function StatusBadge({ estado, femenino }: StatusBadgeProps) {
  return (
    <span className={`pnl-estado pnl-estado-${estado}`}>{nombreEstado(estado, femenino)}</span>
  );
}
