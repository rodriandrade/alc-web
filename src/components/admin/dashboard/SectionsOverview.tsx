
"use client";

import { ChevronRight } from "@carbon/icons-react";

const sections = [
  {
    id: "home",
    title: "Home",
    description: "Hero, Novedades destacadas, #MuyAlcorta",
  },
  {
    id: "nov",
    title: "Novedades",
    description: "Promos, Eventos, Turistas, Kids, Prensa",
  },
  {
    id: "marcas",
    title: "Marcas",
    description: "Locales, Góndolas, Rubros",
  },
  {
    id: "gastro",
    title: "Gastronomía",
    description:
      "Horario, Restaurantes, Café y dulces, Delicatessen, Comida rápida",
  },
  {
    id: "exc",
    title: "Alcorta Exclusive",
    description: "Wish Box, Catálogo de beneficios, Niveles",
  },
  {
    id: "nos",
    title: "Sobre nosotros",
    description: "Textos, Tres pilares, Cierre",
  },
];

export function SectionsOverview() {
  return (
    <section>
      <header className="mb-7">
        <h1 className="text-[28px] font-semibold leading-9 tracking-[-0.03em] text-[#16191D]">
          ¿Qué querés cambiar?
        </h1>

        <p className="mt-1 text-base leading-6 text-[#5C646D]">
          Elegí la sección de la web. Adentro están sus partes,
          cada una por separado.
        </p>
      </header>

      <div className="overflow-hidden rounded-[12px] border border-[#DFE2E6] bg-[#FFFFFF]">
        {sections.map((section, index) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            className={[
              "group flex min-h-[92px] items-center justify-between",
              "gap-6 px-[22px] py-5 transition-colors",
              "hover:bg-[#FAFAFB]",
              index !== sections.length - 1
                ? "border-b border-[#DFE2E6]"
                : "",
            ].join(" ")}
          >
            <div className="min-w-0">
              <h2 className="text-[17px] font-semibold leading-6 text-[#16191D]">
                {section.title}
              </h2>

              <p className="mt-0.5 text-base leading-6 text-[#5C646D]">
                {section.description}
              </p>
            </div>

            <ChevronRight
              size={16}
              aria-hidden="true"
              className="shrink-0 text-[#16191D] transition-transform group-hover:translate-x-1"
            />
          </a>
        ))}
      </div>
    </section>
  );
}
