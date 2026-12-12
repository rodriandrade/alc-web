
import Link from "next/link";

import { Button } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";

type HeroProps = {
  appDownloadHref: string;
};

export function Hero({ appDownloadHref }: HeroProps) {
  return (
    <section className="sobre-rosa mx-0 mb-12 bg-[var(--color-rosa)] px-4 pt-4 pb-8 lg:mx-10 lg:mb-20 lg:px-12 lg:pt-8 lg:pb-14">
      {/* Breadcrumb */}
      <nav
        aria-label="Ruta de navegación"
        className="ruta mb-4 lg:mb-8"
      >
        <Link href="/">Inicio</Link>

        <span aria-hidden="true">/</span>

        <span aria-current="page">
          Alcorta Exclusive
        </span>
      </nav>

      <div className="grilla items-end gap-y-4">
        {/* Contenido principal */}
        <div className="col-span-full flex flex-col gap-3 lg:col-span-7 lg:gap-4">
          <div>
            <Tag variant="white">
              Con ¡appa!
            </Tag>
          </div>

          <h1 className="t-h1">
            Alcorta Exclusive
          </h1>

          <p className="text-[24px] leading-8 font-light tracking-[-0.02em] lg:text-[32px] lg:leading-10">
            Cada visita suma.
          </p>

          <p className="t-bajada max-w-[540px] !text-[18px] !leading-7 !font-medium">
            El programa de beneficios de Alcorta. Sumá
            estrellas y puntos con lo que ya hacés en el
            shopping y convertilos en descuentos, premios
            y experiencias.
          </p>
        </div>

        {/* Imagen */}
        <div
          className="
            media media-provisoria
            col-span-full
            h-[200px]
            rampa-arriba rampa-sm
            lg:col-span-5
            lg:row-span-2
            lg:h-[400px]
            lg:rampa-md
          "
          role="img"
          aria-label="Clientes frente a la vidriera de Ginebra en Alcorta"
        >
          <span>Imagen de Alcorta Exclusive</span>
          <span>
            Fotografía pendiente de incorporar
          </span>
        </div>

        {/* Acciones */}
        <div className="col-span-full flex flex-col gap-3 lg:col-span-7 lg:flex-row">
          <Button
            href={appDownloadHref}
            variant="principal"
            size="lg"
            showArrow
            fullWidthMobile
          >
            Descargá ¡appa!
          </Button>

          <Button
            href="#como-funciona"
            variant="contorno-transparente"
            size="lg"
            fullWidthMobile
          >
            Cómo funciona
          </Button>
        </div>
      </div>
    </section>
  );
}
