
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
  openLabel: string;
  closeLabel: string;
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
      .map((heading) =>
        heading.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
      )
      .join("|")})`,
    "g"
  );

  return content.split(pattern).map((part, index) => {
    if (legalHeadings.includes(part)) {
      return (
        <strong key={index} className="font-bold text-negro">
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
  openLabel,
  closeLabel,
}: WishBoxLegalProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section
      id="legales"
      className="contenedor mb-20 xl:mb-24"
    >
      {/* Encabezado del acordeón */}
      <div className="flex min-h-[176px] items-center justify-center bg-[#F7F6F4] px-4 py-8">
        <div className="flex flex-wrap items-center justify-center gap-6">
          {/* Títulos */}
          <div className="flex flex-col gap-2">
            <span className="t-eyebrow text-center text-tinta-secundaria">
              <span className="hidden xl:inline">
                {title.desktop}
              </span>

              <span className="xl:hidden">
                {title.mobile}
              </span>
            </span>

            <h2 className="m-0 text-center text-[28px] leading-9 font-light tracking-[-0.02em] text-negro xl:text-[32px] xl:leading-10">
              {heading}
            </h2>
          </div>

          {/* Acciones */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls="legales-texto"
              onClick={() => setIsOpen((prev) => !prev)}
              className="text-sm text-tinta-secundaria transition-colors hover:text-negro"
            >
              {isOpen ? closeLabel : openLabel}
            </button>

            <button
              type="button"
              aria-label={isOpen ? closeLabel : openLabel}
              aria-expanded={isOpen}
              aria-controls="legales-texto"
              onClick={() => setIsOpen((prev) => !prev)}
              className={`flex size-16 shrink-0 items-center justify-center transition-colors ${
                isOpen
                  ? "bg-negro text-white"
                  : "bg-rosa text-negro"
              }`}
            >
              {isOpen ? (
                <Subtract size={20} aria-hidden="true" />
              ) : (
                <Add size={20} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Contenido legal */}
      {isOpen && (
        <div id="legales-texto" className="pt-8">
          <p className="m-0 text-xs leading-5 text-[#2B2B2B] xl:text-[13px] xl:leading-[22px]">
            {renderLegalContent(content)}
          </p>
        </div>
      )}
    </section>
  );
}
