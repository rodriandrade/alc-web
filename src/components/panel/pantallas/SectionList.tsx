import type { ReactNode } from "react";
import { ChevronRight } from "@carbon/icons-react";

import { PanelLink } from "../ui/PanelLink";

type SectionListProps = {
  items: { href: string; titulo: string; detalle: string; nota?: ReactNode }[];
};

/** Lista de secciones o subsecciones para entrar. */
export function SectionList({ items }: SectionListProps) {
  return (
    <ul className="pnl-tarjeta pnl-lista pnl-entradas">
      {items.map((item) => (
        <li key={item.href}>
          <PanelLink href={item.href}>
            <span>
              <b>{item.titulo}</b>
              <span className="pnl-gris">{item.detalle}</span>
            </span>
            <span className="pnl-gris">{item.nota}</span>
            <ChevronRight size={16} aria-hidden="true" />
          </PanelLink>
        </li>
      ))}
    </ul>
  );
}
