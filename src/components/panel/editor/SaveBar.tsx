import type { ReactNode } from "react";

type SaveBarProps = { sucio: boolean; children: ReactNode };

/** Barra fija de abajo con las acciones del formulario. */
export function SaveBar({ sucio, children }: SaveBarProps) {
  return (
    <div className="pnl-guardar">
      <span className="pnl-gris">{sucio ? "Tenés cambios sin guardar" : "Sin cambios"}</span>
      {children}
    </div>
  );
}
