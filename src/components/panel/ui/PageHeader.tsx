import type { ReactNode } from "react";

import { PanelLink } from "./PanelLink";

type Miga = { label: string; href?: string };

type PageHeaderProps = {
  titulo: string;
  descripcion?: string;
  migas?: Miga[];
  acciones?: ReactNode;
};

export function PageHeader({ titulo, descripcion, migas = [], acciones }: PageHeaderProps) {
  return (
    <header className="pnl-cabecera">
      {migas.length > 0 && (
        <nav aria-label="Dónde estás" className="pnl-migas">
          {migas.map((miga, i) => (
            <span key={miga.label}>
              {i > 0 && <span aria-hidden="true">/ </span>}
              {miga.href ? <PanelLink href={miga.href}>{miga.label}</PanelLink> : miga.label}
            </span>
          ))}
        </nav>
      )}

      <div className="pnl-cabecera-fila">
        <div>
          <h1 className="pnl-h1">{titulo}</h1>
          {descripcion && <p className="pnl-gris">{descripcion}</p>}
        </div>
        {acciones && <div className="pnl-acciones">{acciones}</div>}
      </div>
    </header>
  );
}
