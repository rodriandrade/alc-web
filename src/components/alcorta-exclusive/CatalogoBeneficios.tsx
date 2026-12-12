
import { SectionHeader } from "@/components/ui/SectionHeader";

const benefits = [
  {
    level: "Nivel 1",
    threshold: "Desde 1 estrella",
    color: "#F2F1EF",
    textColor: "#000000",
  },
  {
    level: "Nivel 2",
    threshold: "100 estrellas",
    color: "#E6E5E2",
    textColor: "#000000",
  },
  {
    level: "Nivel 3",
    threshold: "250 estrellas",
    color: "#000000",
    textColor: "#FFFFFF",
  },
  {
    level: "Nivel 4",
    threshold: "500 estrellas",
    color: "var(--color-rosa)",
    textColor: "#000000",
  },
];

type BeneficioCardProps = {
  level: string;
  threshold: string;
  color: string;
  textColor: string;
};

function BeneficioCard({
  level,
  threshold,
  color,
  textColor,
}: BeneficioCardProps) {
  return (
    <article className="flex min-w-0 flex-col">
      {/* Imagen / beneficio */}
      <div
        className="flex h-[200px] flex-col justify-between p-6"
        style={{
          backgroundColor: color,
          color: textColor,
        }}
      >
        <span className="text-xs leading-5 font-semibold tracking-[0.14em] uppercase">
          {level} · {threshold}
        </span>

        <p className="text-[28px] leading-9 font-normal tracking-[-0.03em] sm:text-[36px] sm:leading-[44px]">
          Beneficio a definir
        </p>
      </div>

      {/* Información del beneficio */}
      <div className="mt-4 flex flex-col gap-4">
        <h3 className="text-[22px] leading-7 font-normal tracking-[-0.03em] sm:text-[26px] sm:leading-8">
          Nombre del beneficio o premio
        </h3>

        <p className="text-base leading-7 text-[#6B6B6B]">
          Descuento, premio o experiencia del nivel. Se
          carga y se renueva desde el CMS.
        </p>
      </div>
    </article>
  );
}

export function CatalogoBeneficios() {
  return (
    <section
      id="catalogo-beneficios"
      className="seccion contenedor"
    >
      <SectionHeader
        title="Catálogo de beneficios"
        description="Descuentos y premios según tu nivel. Se renuevan todo el tiempo."
      />

      {/* Tarjetas de beneficios */}
      <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-4">
        {benefits.map((benefit) => (
          <BeneficioCard
            key={benefit.level}
            {...benefit}
          />
        ))}
      </div>

      {/* Nota informativa */}
      <div className="mt-8 border border-dashed border-[#999999] px-4 py-4 sm:px-5">
        <p className="text-sm leading-6 text-[#6B6B6B]">
          Espacio reservado: el catálogo se completa cuando
          ¡appa! pase los beneficios. Cada tarjeta es editable
          desde el CMS (nivel, puntos, nombre, imagen y
          vigencia).
        </p>
      </div>
    </section>
  );
}
