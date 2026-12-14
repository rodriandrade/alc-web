
"use client";

import { useState } from "react";
import { Add, Subtract } from "@carbon/icons-react";

type WishBoxLegalProps = {
  title: string;
  heading: string;
  content: string;
};

export function WishBoxLegal({
  title,
  heading,
  content,
}: WishBoxLegalProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section
      id="legales"
      className="contenedor mb-20 flex flex-col xl:mb-24"
    >
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls="legales-texto"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex min-h-20 w-full items-center justify-between gap-4 border-b border-negro py-4 text-left"
      >
        <span className="flex flex-col gap-1">
          <span className="t-eyebrow text-tinta-secundaria">
            {title}
          </span>

          <span className="text-[22px] leading-7 font-light tracking-[-0.02em] text-negro">
            {heading}
          </span>
        </span>

        <span className="flex shrink-0 items-center justify-center">
          {isOpen ? (
            <Subtract size={20} aria-hidden="true" />
          ) : (
            <Add size={20} aria-hidden="true" />
          )}
        </span>
      </button>

      {isOpen && (
        <div id="legales-texto">
          <p className="border-b border-negro py-6 text-xs leading-5 text-[#2B2B2B]">
            {content}
          </p>
        </div>
      )}
    </section>
  );
}
