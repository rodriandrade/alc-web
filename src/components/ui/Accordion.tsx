
"use client";

import { useId, useState } from "react";
import type { ReactNode } from "react";
import { Add, Subtract } from "@carbon/icons-react";
import { Eyebrow } from "./Eyebrow";

type AccordionProps = {
  eyebrow?: string;
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
  className?: string;
};

export function Accordion({
  eyebrow,
  title,
  children,
  defaultOpen = false,
  className = "",
}: AccordionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const panelId = useId();

  return (
    <section className={`desplegable ${className}`.trim()}>
      <button
        type="button"
        className="desplegable-boton"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen((previous) => !previous)}
      >
        <span>
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <span className="t-h3">{title}</span>
        </span>

        <span className="desplegable-label">
          {isOpen ? "Ocultar legales" : "Ver legales"}
        </span>

        <span className="desplegable-icono" aria-hidden="true">
          {isOpen ? <Subtract size={20} /> : <Add size={20} />}
        </span>
      </button>

      {isOpen && (
        <div id={panelId} className="desplegable-panel">
          {children}
        </div>
      )}
    </section>
  );
}
