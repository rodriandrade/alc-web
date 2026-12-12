
"use client";

import { useId } from "react";
import type { ReactNode } from "react";
import { Add, Subtract } from "@carbon/icons-react";

import { Eyebrow } from "./Eyebrow";

type AccordionProps = {
  eyebrow?: string;
  title: string;
  children: ReactNode;
  isOpen: boolean;
  onToggle: () => void;
  className?: string;
};

export function Accordion({
  eyebrow,
  title,
  children,
  isOpen,
  onToggle,
  className = "",
}: AccordionProps) {
  const panelId = useId();

  return (
    <section className={`desplegable ${className}`.trim()}>
      <button
        type="button"
        className="desplegable-boton"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={onToggle}
      >
        <span className="flex flex-col gap-1">
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <span className="t-h3">{title}</span>
        </span>

        <span className="desplegable-icono" aria-hidden="true">
          {isOpen ? <Subtract size={20} /> : <Add size={20} />}
        </span>
      </button>

      {isOpen && (
        <div
          id={panelId}
          className="desplegable-panel"
        >
          {children}
        </div>
      )}
    </section>
  );
}
