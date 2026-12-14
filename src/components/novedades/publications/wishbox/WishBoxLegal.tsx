
"use client";

import { useState } from "react";
import { Add, Subtract } from "@carbon/icons-react";

type WishBoxLegalProps = {
  title: {
    desktop: string;
    mobile: string;
  };
  heading: string;
  content: string;
};

const legalHeadings = [
  "Promoción:",
  "Organizador:",
  "Vigencia:",
  "Participantes:",
  "Mecánica:",
  "Participación sin obligación de compra:",
  "Determinación del ganador:",
  "Premio:",
  "Notificación y entrega:",
  "Responsabilidad:",
  "Datos personales e imagen:",
  "Facultades del Organizador:",
  "Exclusiones:",
  "Ley aplicable y jurisdicción:",
];

function renderLegalContent(content: string) {
  const pattern = new RegExp(
    `(${legalHeadings
      .sort((a, b) => b.length - a.length)
      .map((heading) => heading.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
      .join("|")})`,
    "g"
  );

  return content.split(pattern).map((part, index) => {
    if (legalHeadings.includes(part)) {
      return (
        <strong key={index} className="font-semibold text-negro">
          {part}
        </strong>
      );
    }

    return part;
  });
}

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
        className={`flex min-h-20 w-full items-center justify-between gap-4 border-y border-negro py-4 text-left xl:min-h-24 ${
          isOpen ? "border-b-linea" : ""
        }`}
      >
        <span className="flex flex-col gap-1 xl:gap-2">
          <span className="t-eyebrow text-tinta-secundaria xl:hidden">
            {title.mobile}
          </span>

          <span className="t-eyebrow hidden text-tinta-secundaria xl:block">
            {title.desktop}
          </span>

          <span className="text-[22px] leading-7 font-light tracking-[-0.02em] text-negro xl:text-2xl xl:leading-8">
            {heading}
          </span>
        </span>

        <span className="flex size-10 shrink-0 items-center justify-center bg-rosa xl:size-12">
          {isOpen ? (
            <Subtract size={20} aria-hidden="true" />
          ) : (
            <Add size={20} aria-hidden="true" />
          )}
        </span>
      </button>

      {isOpen && (
        <div id="legales-texto">
          <p className="m-0 border-b border-negro py-6 text-xs leading-5 text-[#2B2B2B] xl:py-8 xl:text-[13px] xl:leading-[22px]">
            {renderLegalContent(content)}
          </p>
        </div>
      )}
    </section>
  );
}
