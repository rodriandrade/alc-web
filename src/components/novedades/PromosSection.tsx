
"use client";

import { useState } from "react";

import { ArrowButton } from "@/components/ui/ArrowButton";
import { PromoCard, type Promo } from "./PromoCard";

const promos: Promo[] = [
  {
    bank: "Santander",
    percentage: "25%",
    description: "de ahorro en indumentaria",
    installments: "Hasta 6 cuotas sin interés",
    days: "Todos los miércoles",
  },
  {
    bank: "Macro Selecta",
    percentage: "30%",
    description: "de ahorro",
    installments: "Hasta 12 cuotas sin interés",
    days: "Jueves a sábado",
  },
  {
    bank: "Galicia",
    percentage: "20%",
    description: "en moda y beauty",
    installments: "3 cuotas sin interés",
    days: "Todos los sábados",
    example: true,
  },
  {
    bank: "BBVA",
    percentage: "15%",
    description: "en gastronomía",
    installments: "Sin tope de reintegro",
    days: "Lunes y martes",
    example: true,
  },
];

const VISIBLE_PROMOS = 3;

export function PromosSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const maxIndex = Math.max(0, promos.length - VISIBLE_PROMOS);

  const previous = () => {
    setActiveIndex((current) => Math.max(0, current - 1));
  };

  const next = () => {
    setActiveIndex((current) => Math.min(maxIndex, current + 1));
  };

  return (
    <section
      id="promos"
      className="mt-16 mb-16 bg-[#F2F1EF] py-12 xl:mx-10 xl:mb-24 xl:py-16"
    >
      <div className="contenedor">
        <div className="mb-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="t-h2">Promos bancarias</h2>

            <p className="t-bajada">
              Se renuevan todos los meses. Tocá una para ver el detalle.
            </p>
          </div>

          <div className="hidden items-center gap-4 md:flex">
            <span
              className="t-meta tabular-nums"
              aria-live="polite"
            >
              {activeIndex + 1} / {maxIndex + 1}
            </span>

            <ArrowButton
              direction="left"
              label="Promoción anterior"
              onClick={previous}
              disabled={activeIndex === 0}
            />

            <ArrowButton
              direction="right"
              label="Promoción siguiente"
              onClick={next}
              disabled={activeIndex === maxIndex}
            />
          </div>
        </div>

        {/* Carrusel desktop */}
        <div className="hidden overflow-hidden md:block">
            <div
            className="flex w-full gap-6 transition-transform duration-300 ease-out"
            style={{
                transform: `translateX(calc(-${activeIndex * 31.25}% - ${activeIndex * 1.5}px))`,
            }}
            >
            {promos.map((promo) => (
              <div
                key={promo.bank}
                className="flex-[0_0_calc((100%_-_72px)_/_3.2)]"
              >
                <PromoCard promo={promo} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Carrusel mobile */}
      <div className="mt-6 flex gap-4 overflow-x-auto px-4 pb-2 md:hidden">
        {promos.map((promo) => (
          <div
            key={promo.bank}
            className="w-[76%] shrink-0"
          >
            <PromoCard promo={promo} />
          </div>
        ))}
      </div>
    </section>
  );
}
