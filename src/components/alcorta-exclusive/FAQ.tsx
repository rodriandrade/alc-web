
"use client";

import { useState } from "react";

import { Accordion } from "@/components/ui/Accordion";

const faqs = [
  {
    question: "¿Cómo uso un beneficio en el local?",
    answer:
      "Entrá a «Mis beneficios» en ¡appa!, elegí el beneficio y tocá «Escanear». Escaneá el QR del local, elegí tu porcentaje, cargá el monto de la compra que te indica quien te atiende, confirmá y pagá el resto en la caja.",
  },
  {
    question: "¿Cómo canjeo un premio del catálogo?",
    answer:
      "En «Catálogo» elegís el premio y ves cuántos puntos necesitás y dónde retirarlo. Cuando lo aceptás, te aparece «Tenés un premio para canjear»: lo retirás en el local o el stand escaneando su QR.",
  },
  {
    question: "¿Puedo bajar de nivel?",
    answer:
      "Sí. Para mantener tu nivel tenés que seguir activo en la app. Si pasa el plazo sin actividad, volvés al nivel anterior.",
  },
  {
    question: "¿Dónde veo mis estrellas y puntos?",
    answer:
      "En la tarjeta «Exclusive» de la home de ¡appa! tenés tu nivel, tus puntos, tus beneficios y el historial de lo que sumaste.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id="faq"
      className="seccion contenedor"
    >
      <div className="grid grid-cols-1 gap-y-6 lg:grid-cols-12 lg:gap-x-6">
        {/* Título */}
        <div className="lg:col-span-4">
          <h2 className="t-h2">
            Preguntas frecuentes
          </h2>
        </div>

        {/* Preguntas */}
        <div className="flex flex-col border-t border-[#E6E6E6] lg:col-start-6 lg:col-span-7">
          {faqs.map((faq, index) => (
            <Accordion
              key={faq.question}
              title={faq.question}
              isOpen={openIndex === index}
              onToggle={() =>
                setOpenIndex((current) =>
                  current === index ? null : index,
                )
              }
              className="desplegable--faq"
            >
              <p className="text-base leading-6 text-[#2B2B2B]">
                {faq.answer}
              </p>
            </Accordion>
          ))}
        </div>
      </div>
    </section>
  );
}
