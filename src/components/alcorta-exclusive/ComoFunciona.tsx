
import {
    Download,
    Location,
    Receipt,
    Tag,
  } from "@carbon/icons-react";
  
  import { SectionHeader } from "@/components/ui/SectionHeader";
  
  const steps = [
    {
      number: "Paso 1",
      title: "Descargá ¡appa!",
      description:
        "Está en App Store y Google Play. Registrate con tu mail.",
      Icon: Download,
      featured: false,
    },
    {
      number: "Paso 2",
      title: "Elegí Alcorta",
      description:
        "Marcalo como tu shopping y entrá a la sección Exclusive.",
      Icon: Location,
      featured: false,
    },
    {
      number: "Paso 3",
      title: "Sumá",
      description:
        "Cargá tus facturas, pagá el parking y vení a los eventos.",
      Icon: Receipt,
      featured: false,
    },
    {
      number: "Paso 4",
      title: "Disfrutá",
      description:
        "Usá tus beneficios en los locales escaneando su QR.",
      Icon: Tag,
      featured: true,
    },
  ];
  
  export function ComoFunciona() {
    return (
      <section
        id="como-funciona"
        className="seccion contenedor"
      >
        <SectionHeader
          title="Cómo funciona"
          description="Activalo en minutos, desde tu celular."
        />
  
        {/* Mobile: filas */}
        <div className="flex flex-col border-t border-[#E6E6E6] md:hidden">
          {steps.map(({ number, title, description, Icon }) => (
            <article
              key={number}
              className="flex items-center gap-4 border-b border-[#E6E6E6] py-4"
            >
              <Icon
                size={28}
                aria-hidden="true"
                className="shrink-0"
              />
  
              <div className="flex flex-col gap-1">
                <span className="text-xs leading-4 text-[#6B6B6B]">
                  {number}
                </span>
  
                <h3 className="text-[17px] leading-6 font-medium">
                  {title}
                </h3>
  
                <p className="text-sm leading-5 text-[#2B2B2B]">
                  {description}
                </p>
              </div>
            </article>
          ))}
        </div>
  
        {/* Desktop: cuatro tarjetas */}
        <div className="hidden grid-cols-4 gap-6 md:grid">
          {steps.map(({ number, title, description, Icon, featured }) => (
            <article
              key={number}
              className={`flex min-h-[228px] flex-col gap-3 p-6 ${
                featured
                  ? "bg-[var(--color-rosa)]"
                  : "bg-[#F2F1EF]"
              }`}
            >
              <span className="text-sm leading-5 text-[#6B6B6B]">
                {number}
              </span>
  
              <Icon
                size={28}
                aria-hidden="true"
              />
  
              <h3 className="text-[26px] leading-8 font-normal tracking-[-0.03em]">
                {title}
              </h3>
  
              <p className="text-base leading-6">
                {description}
              </p>
            </article>
          ))}
        </div>
      </section>
    );
  }
  