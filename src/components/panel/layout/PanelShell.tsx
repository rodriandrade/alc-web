"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { Menu } from "@carbon/icons-react";

import { PanelIconButton } from "../ui/PanelIconButton";
import { PanelSidebar } from "./PanelSidebar";

type PanelShellProps = { children: ReactNode };

export function PanelShell({ children }: PanelShellProps) {
  const [menuAbierto, setMenuAbierto] = useState(false);

  return (
    <div className="pnl-app">
      <div className="pnl-barra-mobile">
        <PanelIconButton
          label="Abrir menú"
          aria-expanded={menuAbierto}
          onClick={() => setMenuAbierto(true)}
        >
          <Menu size={20} />
        </PanelIconButton>
        Panel Alcorta
      </div>

      {menuAbierto && (
        <button
          type="button"
          className="pnl-velo"
          aria-label="Cerrar menú"
          onClick={() => setMenuAbierto(false)}
        />
      )}

      <aside
        className={`pnl-lateral ${menuAbierto ? "pnl-lateral-abierto" : ""}`.trim()}
        onKeyDown={(event) => {
          if (event.key === "Escape") setMenuAbierto(false);
        }}
      >
        <PanelSidebar alNavegar={() => setMenuAbierto(false)} />
      </aside>

      <main className="pnl-contenido">{children}</main>
    </div>
  );
}
