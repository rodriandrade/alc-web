
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function WishBoxSection() {
  return (
    <section id="wish-box" className="seccion">
      <div className="contenedor">
        {/* Encabezado de la sección */}
        <SectionHeader
          title="Wish Box"
          description="El sorteo de la temporada: cada compra te acerca a tu deseo."
        />

        {/* Contenido destacado */}
        <div className="grilla gap-y-8">
          {/* Fotografía pendiente */}
          <div className="relative flex min-h-[280px] items-end bg-crudo-placeholder p-6 lg:col-span-7 xl:h-[420px] xl:min-h-0">
            <span className="text-sm text-tinta-secundaria">
              Fotografía pendiente de incorporar
            </span>

            {/* Vigencia */}
            <span className="tag tag-card absolute left-0 top-4">
              1 al 30/9
            </span>
          </div>

          {/* Información del sorteo */}
          <div className="flex flex-col justify-end gap-4 lg:col-span-4 lg:col-start-9">
            <span className="t-eyebrow">
              SORTEO
            </span>

            <h3 className="text-[36px] leading-[44px] font-light tracking-titulo">
                Wish Box: participá por un total look de Magma On The Road
            </h3>

            <p className="t-bajada">
              Cada compra te acerca a tu deseo. Sumá tus facturas en ¡appa!.
            </p>

            <Button
              variant="contorno"
              size="lg"
              showArrow
              className="mt-2"
            >
              Ver la promoción
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
