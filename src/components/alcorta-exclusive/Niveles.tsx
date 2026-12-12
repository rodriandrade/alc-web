
import { SectionHeader } from "@/components/ui/SectionHeader";

const levels = [
  {
    name: "Nivel 1",
    threshold: "Desde 1 estrella",
    height: 56,
    color: "#F2F1EF",
    clipPath: "polygon(0 28%, 100% 0, 100% 100%, 0 100%)",
  },
  {
    name: "Nivel 2",
    threshold: "100 estrellas",
    height: 104,
    color: "#E6E5E2",
    clipPath: "polygon(0 16%, 100% 0, 100% 100%, 0 100%)",
  },
  {
    name: "Nivel 3",
    threshold: "250 estrellas",
    height: 148,
    color: "#000000",
    clipPath: "polygon(0 11%, 100% 0, 100% 100%, 0 100%)",
  },
  {
    name: "Nivel 4",
    threshold: "500 estrellas",
    height: 192,
    color: "var(--color-rosa)",
    clipPath: "polygon(0 8%, 100% 0, 100% 100%, 0 100%)",
  },
];

const actions = [
  {
    name: "Pagá el parking",
    stars: "+1",
  },
  {
    name: "Cargá una factura aprobada",
    stars: "+3 a 40",
  },
  {
    name: "Canjeá un descuento o beneficio",
    stars: "+3 a 40",
  },
  {
    name: "Participá de un concurso",
    stars: "+1",
  },
  {
    name: "Vení a un evento",
    stars: "+1",
  },
];

export function Niveles() {
  return (
    <section
      id="niveles"
      className="seccion contenedor"
    >
      <div className="grid grid-cols-1 gap-y-10 lg:grid-cols-12 lg:gap-x-6">
        {/* Niveles */}
        <div className="flex flex-col lg:col-span-6">
          <SectionHeader
            title="Niveles"
            description="Las estrellas se acumulan en 180 días. Mantené actividad en la app para no bajar de nivel."
          />

          {/* Gráfico de niveles */}
          <div
            className="mt-4 grid h-[220px] grid-cols-4 items-end gap-2 sm:gap-3"
            aria-label="Los cuatro niveles de Alcorta Exclusive"
          >
            {levels.map((level) => (
              <div
                key={level.name}
                className="flex min-w-0 flex-col gap-[6px]"
              >
                <div
                  className="w-full shrink-0"
                  style={{
                    height: `${level.height}px`,
                    backgroundColor: level.color,
                    clipPath: level.clipPath,
                  }}
                />

                <span className="text-[16px] leading-6 font-normal tracking-[-0.03em] sm:text-[18px] lg:text-[22px] lg:leading-[30px]">
                  {level.name}
                </span>

                <span className="text-[11px] leading-4 text-[#6B6B6B] sm:text-xs">
                  {level.threshold}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Cómo sumar */}
        <div className="flex flex-col lg:col-start-8 lg:col-span-5">
          <SectionHeader
            title="Cómo sumar"
            description="Las estrellas te suben de nivel. Los puntos se canjean por premios."
          />

          {/* Tabla de acciones */}
          <div className="flex flex-col">
            <div className="flex justify-between border-b border-[#E6E6E6] py-2.5">
              <span className="text-xs leading-4 font-medium tracking-[0.14em] uppercase">
                Acción
              </span>

              <span className="text-xs leading-4 font-medium tracking-[0.14em] uppercase">
                Estrellas
              </span>
            </div>

            {actions.map((action) => (
              <div
                key={action.name}
                className="flex items-center justify-between gap-4 border-b border-[#E6E6E6] py-3 text-[15px] leading-[22px] sm:text-[17px]"
              >
                <span>{action.name}</span>

                <span className="shrink-0 font-medium">
                  {action.stars}
                </span>
              </div>
            ))}
          </div>

          <p className="mt-3 text-[13px] leading-5 text-[#6B6B6B]">
            Las facturas suman según el monto de la compra.
            Los puntos vencen si no registrás actividad.
          </p>
        </div>
      </div>
    </section>
  );
}
